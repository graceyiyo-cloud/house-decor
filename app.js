(()=>{var L0=Object.defineProperty;var D0=(n,t)=>{for(var e in t)L0(n,e,{get:t[e],enumerable:!0})};var Jn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},di={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},U0=0,Bf=1,N0=2;var ep=1,gu=2,Bi=3,wi=0,En=1,Nn=2,gs=0,Tr=1,Hf=2,Vf=3,Gf=4,O0=5,zs=100,z0=101,k0=102,F0=103,B0=104,H0=200,V0=201,G0=202,W0=203,Kc=204,jc=205,X0=206,q0=207,Y0=208,Z0=209,$0=210,J0=211,K0=212,j0=213,Q0=214,Qc=0,th=1,eh=2,Ir=3,nh=4,ih=5,sh=6,rh=7,_u=0,tm=1,em=2,_s=0,nm=1,im=2,sm=3,rm=4,om=5,am=6,lm=7;var np=300,Lr=301,Dr=302,oh=303,ah=304,yl=306,So=1e3,Fs=1001,lh=1002,On=1003,cm=1004;var la=1005;var bi=1006,yc=1007;var Bs=1008;var Gi=1009,ip=1010,sp=1011,Eo=1012,xu=1013,Hs=1014,Mi=1015,Bo=1016,yu=1017,vu=1018,Ur=1020,rp=35902,op=1021,ap=1022,ci=1023,lp=1024,cp=1025,Ar=1026,Nr=1027,bu=1028,Mu=1029,hp=1030,wu=1031;var Su=1033,ka=33776,Fa=33777,Ba=33778,Ha=33779,ch=35840,hh=35841,uh=35842,fh=35843,dh=36196,ph=37492,mh=37496,gh=37808,_h=37809,xh=37810,yh=37811,vh=37812,bh=37813,Mh=37814,wh=37815,Sh=37816,Eh=37817,Th=37818,Ah=37819,Ch=37820,Rh=37821,Va=36492,Ph=36494,Ih=36495,up=36283,Lh=36284,Dh=36285,Uh=36286;var Ga=2300,Nh=2301,vc=2302,Wf=2400,Xf=2401,qf=2402;var hm=3200,um=3201;var fp=0,fm=1,ps="",wn="srgb",Br="srgb-linear",vl="linear",ye="srgb";var lr=7680;var Yf=519,dm=512,pm=513,mm=514,dp=515,gm=516,_m=517,xm=518,ym=519,Zf=35044;var $f="300 es",Hi=2e3,Wa=2001,Wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jf=1234567,Cr=Math.PI/180,To=180/Math.PI;function Hr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function fn(n,t,e){return Math.max(t,Math.min(e,n))}function Eu(n,t){return(n%t+t)%t}function vm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function bm(n,t,e){return n!==t?(e-n)/(t-n):0}function Mo(n,t,e){return(1-e)*n+e*t}function Mm(n,t,e,i){return Mo(n,t,1-Math.exp(-e*i))}function wm(n,t=1){return t-Math.abs(Eu(n,t*2)-t)}function Sm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Em(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Tm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Am(n,t){return n+Math.random()*(t-n)}function Cm(n){return n*(.5-Math.random())}function Rm(n){n!==void 0&&(Jf=n);let t=Jf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Pm(n){return n*Cr}function Im(n){return n*To}function Lm(n){return(n&n-1)===0&&n!==0}function Dm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Um(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Nm(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),p=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function gn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var bl={DEG2RAD:Cr,RAD2DEG:To,generateUUID:Hr,clamp:fn,euclideanModulo:Eu,mapLinear:vm,inverseLerp:bm,lerp:Mo,damp:Mm,pingpong:wm,smoothstep:Sm,smootherstep:Em,randInt:Tm,randFloat:Am,randFloatSpread:Cm,seededRandom:Rm,degToRad:Pm,radToDeg:Im,isPowerOfTwo:Lm,ceilPowerOfTwo:Dm,floorPowerOfTwo:Um,setQuaternionFromProperEuler:Nm,normalize:gn,denormalize:wr},Nt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(fn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],g=i[8],_=s[0],m=s[3],d=s[6],w=s[1],b=s[4],x=s[7],U=s[2],E=s[5],C=s[8];return r[0]=o*_+a*w+l*U,r[3]=o*m+a*b+l*E,r[6]=o*d+a*x+l*C,r[1]=c*_+h*w+u*U,r[4]=c*m+h*b+u*E,r[7]=c*d+h*x+u*C,r[2]=f*_+p*w+g*U,r[5]=f*m+p*b+g*E,r[8]=f*d+p*x+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,g=e*u+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(bc.makeScale(t,e)),this}rotate(t){return this.premultiply(bc.makeRotation(-t)),this}translate(t,e){return this.premultiply(bc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},bc=new $t;function pp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Xa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Om(){let n=Xa("canvas");return n.style.display="block",n}var Kf={};function vo(n){n in Kf||(Kf[n]=!0,console.warn(n))}function zm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function km(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Fm(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var oe={enabled:!0,workingColorSpace:Br,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ye&&(n.r=Vi(n.r),n.g=Vi(n.g),n.b=Vi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ye&&(n.r=Rr(n.r),n.g=Rr(n.g),n.b=Rr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ps?vl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Rr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var jf=[.64,.33,.3,.6,.15,.06],Qf=[.2126,.7152,.0722],td=[.3127,.329],ed=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nd=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);oe.define({[Br]:{primaries:jf,whitePoint:td,transfer:vl,toXYZ:ed,fromXYZ:nd,luminanceCoefficients:Qf,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:jf,whitePoint:td,transfer:ye,toXYZ:ed,fromXYZ:nd,luminanceCoefficients:Qf,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}});var cr,Oh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{cr===void 0&&(cr=Xa("canvas")),cr.width=t.width,cr.height=t.height;let i=cr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=cr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Vi(e[i]/255)*255):e[i]=Vi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bm=0,qa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Hr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Mc(s[o].image)):r.push(Mc(s[o]))}else r=Mc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Mc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Oh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Hm=0,Tn=class n extends Wi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Fs,s=Fs,r=bi,o=Bs,a=ci,l=Gi,c=n.DEFAULT_ANISOTROPY,h=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Hr(),this.name="",this.source=new qa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==np)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case So:t.x=t.x-Math.floor(t.x);break;case Fs:t.x=t.x<0?0:1;break;case lh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case So:t.y=t.y-Math.floor(t.y);break;case Fs:t.y=t.y<0?0:1;break;case lh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=np;Tn.DEFAULT_ANISOTROPY=1;var ve=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],_=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,x=(p+1)/2,U=(d+1)/2,E=(h+f)/4,C=(u+_)/4,P=(g+m)/4;return b>x&&b>U?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=E/i,r=C/i):x>U?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=E/s,r=P/s):U<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),i=C/r,s=P/r),this.set(i,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-_)/w,this.z=(f-h)/w,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zh=class extends Wi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Tn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new qa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xi=class extends zh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ya=class extends Tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=Fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var kh=class extends Tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=Fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==f||c!==p||h!==g){let m=1-a,d=l*f+c*p+h*g+u*_,w=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){let U=Math.sqrt(b),E=Math.atan2(U,d*w);m=Math.sin(m*E)/U,a=Math.sin(a*E)/U}let x=a*w;if(l=l*m+f*x,c=c*m+p*x,h=h*m+g*x,u=u*m+_*x,m===1-a){let U=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=U,c*=U,h*=U,u*=U}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*p-c*f,t[e+1]=l*g+h*f+c*u-a*p,t[e+2]=c*g+h*p+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(id.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(id.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return wc.copy(this).projectOnVector(t),this.sub(wc)}reflect(t){return this.sub(wc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(fn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wc=new D,id=new kn,hi=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,oi):oi.fromBufferAttribute(r,o),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ca.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ca.copy(i.boundingBox)),ca.applyMatrix4(t.matrixWorld),this.union(ca)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(uo),ha.subVectors(this.max,uo),hr.subVectors(t.a,uo),ur.subVectors(t.b,uo),fr.subVectors(t.c,uo),ls.subVectors(ur,hr),cs.subVectors(fr,ur),Ps.subVectors(hr,fr);let e=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Ps.z,Ps.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Ps.z,0,-Ps.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Ps.y,Ps.x,0];return!Sc(e,hr,ur,fr,ha)||(e=[1,0,0,0,1,0,0,0,1],!Sc(e,hr,ur,fr,ha))?!1:(ua.crossVectors(ls,cs),e=[ua.x,ua.y,ua.z],Sc(e,hr,ur,fr,ha))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ni=[new D,new D,new D,new D,new D,new D,new D,new D],oi=new D,ca=new hi,hr=new D,ur=new D,fr=new D,ls=new D,cs=new D,Ps=new D,uo=new D,ha=new D,ua=new D,Is=new D;function Sc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Is.fromArray(n,r);let a=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),l=t.dot(Is),c=e.dot(Is),h=i.dot(Is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Vm=new hi,fo=new D,Ec=new D,Si=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Vm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fo.subVectors(t,this.center);let e=fo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(fo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ec.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fo.copy(t.center).add(Ec)),this.expandByPoint(fo.copy(t.center).sub(Ec))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Oi=new D,Tc=new D,fa=new D,hs=new D,Ac=new D,da=new D,Cc=new D,Vs=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Oi.copy(this.origin).addScaledVector(this.direction,e),Oi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Tc.copy(t).add(e).multiplyScalar(.5),fa.copy(e).sub(t).normalize(),hs.copy(this.origin).sub(Tc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(fa),a=hs.dot(this.direction),l=-hs.dot(fa),c=hs.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Tc).addScaledVector(fa,f),p}intersectSphere(t,e){Oi.subVectors(t.center,this.origin);let i=Oi.dot(this.direction),s=Oi.dot(Oi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Oi)!==null}intersectTriangle(t,e,i,s,r){Ac.subVectors(e,t),da.subVectors(i,t),Cc.crossVectors(Ac,da);let o=this.direction.dot(Cc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hs.subVectors(this.origin,t);let l=a*this.direction.dot(da.crossVectors(hs,da));if(l<0)return null;let c=a*this.direction.dot(Ac.cross(hs));if(c<0||l+c>o)return null;let h=-a*hs.dot(Cc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ne=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,f,p,g,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,p,g,_,m)}set(t,e,i,s,r,o,a,l,c,h,u,f,p,g,_,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/dr.setFromMatrixColumn(t,0).length(),r=1/dr.setFromMatrixColumn(t,1).length(),o=1/dr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,g=c*h,_=c*u;e[0]=f+_*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,g=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,p=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-p,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+g,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*l,p=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gm,t,Wm)}lookAt(t,e,i){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),us.crossVectors(i,Dn),us.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),us.crossVectors(i,Dn)),us.normalize(),pa.crossVectors(Dn,us),s[0]=us.x,s[4]=pa.x,s[8]=Dn.x,s[1]=us.y,s[5]=pa.y,s[9]=Dn.y,s[2]=us.z,s[6]=pa.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],g=i[2],_=i[6],m=i[10],d=i[14],w=i[3],b=i[7],x=i[11],U=i[15],E=s[0],C=s[4],P=s[8],M=s[12],y=s[1],A=s[5],I=s[9],L=s[13],N=s[2],q=s[6],H=s[10],J=s[14],W=s[3],rt=s[7],ct=s[11],st=s[15];return r[0]=o*E+a*y+l*N+c*W,r[4]=o*C+a*A+l*q+c*rt,r[8]=o*P+a*I+l*H+c*ct,r[12]=o*M+a*L+l*J+c*st,r[1]=h*E+u*y+f*N+p*W,r[5]=h*C+u*A+f*q+p*rt,r[9]=h*P+u*I+f*H+p*ct,r[13]=h*M+u*L+f*J+p*st,r[2]=g*E+_*y+m*N+d*W,r[6]=g*C+_*A+m*q+d*rt,r[10]=g*P+_*I+m*H+d*ct,r[14]=g*M+_*L+m*J+d*st,r[3]=w*E+b*y+x*N+U*W,r[7]=w*C+b*A+x*q+U*rt,r[11]=w*P+b*I+x*H+U*ct,r[15]=w*M+b*L+x*J+U*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],_=t[7],m=t[11],d=t[15];return g*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*p-i*l*p)+_*(+e*l*p-e*c*f+r*o*f-s*o*p+s*c*h-r*l*h)+m*(+e*c*u-e*a*p-r*o*u+i*o*p+r*a*h-i*c*h)+d*(-s*a*h-e*l*u+e*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],_=t[13],m=t[14],d=t[15],w=u*m*c-_*f*c+_*l*p-a*m*p-u*l*d+a*f*d,b=g*f*c-h*m*c-g*l*p+o*m*p+h*l*d-o*f*d,x=h*_*c-g*u*c+g*a*p-o*_*p-h*a*d+o*u*d,U=g*u*l-h*_*l-g*a*f+o*_*f+h*a*m-o*u*m,E=e*w+i*b+s*x+r*U;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/E;return t[0]=w*C,t[1]=(_*f*r-u*m*r-_*s*p+i*m*p+u*s*d-i*f*d)*C,t[2]=(a*m*r-_*l*r+_*s*c-i*m*c-a*s*d+i*l*d)*C,t[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*p-i*l*p)*C,t[4]=b*C,t[5]=(h*m*r-g*f*r+g*s*p-e*m*p-h*s*d+e*f*d)*C,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*d-e*l*d)*C,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*p+e*l*p)*C,t[8]=x*C,t[9]=(g*u*r-h*_*r-g*i*p+e*_*p+h*i*d-e*u*d)*C,t[10]=(o*_*r-g*a*r+g*i*c-e*_*c-o*i*d+e*a*d)*C,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*p-e*a*p)*C,t[12]=U*C,t[13]=(h*_*s-g*u*s+g*i*f-e*_*f-h*i*m+e*u*m)*C,t[14]=(g*a*s-o*_*s-g*i*l+e*_*l+o*i*m-e*a*m)*C,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*f+e*a*f)*C,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,g=r*u,_=o*h,m=o*u,d=a*u,w=l*c,b=l*h,x=l*u,U=i.x,E=i.y,C=i.z;return s[0]=(1-(_+d))*U,s[1]=(p+x)*U,s[2]=(g-b)*U,s[3]=0,s[4]=(p-x)*E,s[5]=(1-(f+d))*E,s[6]=(m+w)*E,s[7]=0,s[8]=(g+b)*C,s[9]=(m-w)*C,s[10]=(1-(f+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=dr.set(s[0],s[1],s[2]).length(),o=dr.set(s[4],s[5],s[6]).length(),a=dr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ai.copy(this);let c=1/r,h=1/o,u=1/a;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=u,ai.elements[9]*=u,ai.elements[10]*=u,e.setFromRotationMatrix(ai),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Hi){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),p,g;if(a===Hi)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Wa)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Hi){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),f=(e+t)*c,p=(i+s)*h,g,_;if(a===Hi)g=(o+r)*u,_=-2*u;else if(a===Wa)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},dr=new D,ai=new ne,Gm=new D(0,0,0),Wm=new D(1,1,1),us=new D,pa=new D,Dn=new D,sd=new ne,rd=new kn,Zn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(fn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(fn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(fn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-fn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return sd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rd.setFromEuler(this),this.setFromQuaternion(rd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var Ao=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xm=0,od=new D,pr=new kn,zi=new ne,ma=new D,po=new D,qm=new D,Ym=new kn,ad=new D(1,0,0),ld=new D(0,1,0),cd=new D(0,0,1),hd={type:"added"},Zm={type:"removed"},mr={type:"childadded",child:null},Rc={type:"childremoved",child:null},dn=class n extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=Hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new Zn,i=new kn,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new $t}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.multiply(pr),this}rotateOnWorldAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.premultiply(pr),this}rotateX(t){return this.rotateOnAxis(ad,t)}rotateY(t){return this.rotateOnAxis(ld,t)}rotateZ(t){return this.rotateOnAxis(cd,t)}translateOnAxis(t,e){return od.copy(t).applyQuaternion(this.quaternion),this.position.add(od.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ad,t)}translateY(t){return this.translateOnAxis(ld,t)}translateZ(t){return this.translateOnAxis(cd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ma.copy(t):ma.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(po,ma,this.up):zi.lookAt(ma,po,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(zi),this.quaternion.premultiply(pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hd),mr.child=t,this.dispatchEvent(mr),mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zm),Rc.child=t,this.dispatchEvent(Rc),Rc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hd),mr.child=t,this.dispatchEvent(mr),mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,t,qm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,Ym,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};dn.DEFAULT_UP=new D(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=new D,ki=new D,Pc=new D,Fi=new D,gr=new D,_r=new D,ud=new D,Ic=new D,Lc=new D,Dc=new D,Uc=new ve,Nc=new ve,Oc=new ve,ms=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),li.subVectors(t,e),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){li.subVectors(s,e),ki.subVectors(i,e),Pc.subVectors(t,e);let o=li.dot(li),a=li.dot(ki),l=li.dot(Pc),c=ki.dot(ki),h=ki.dot(Pc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fi.x),l.addScaledVector(o,Fi.y),l.addScaledVector(a,Fi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Uc.setScalar(0),Nc.setScalar(0),Oc.setScalar(0),Uc.fromBufferAttribute(t,e),Nc.fromBufferAttribute(t,i),Oc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Uc,r.x),o.addScaledVector(Nc,r.y),o.addScaledVector(Oc,r.z),o}static isFrontFacing(t,e,i,s){return li.subVectors(i,e),ki.subVectors(t,e),li.cross(ki).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),li.cross(ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;gr.subVectors(s,i),_r.subVectors(r,i),Ic.subVectors(t,i);let l=gr.dot(Ic),c=_r.dot(Ic);if(l<=0&&c<=0)return e.copy(i);Lc.subVectors(t,s);let h=gr.dot(Lc),u=_r.dot(Lc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(gr,o);Dc.subVectors(t,r);let p=gr.dot(Dc),g=_r.dot(Dc);if(g>=0&&p<=g)return e.copy(r);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(_r,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return ud.subVectors(r,s),a=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(ud,a);let d=1/(m+_+f);return o=_*d,a=f*d,e.copy(i).addScaledVector(gr,o).addScaledVector(_r,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},ga={h:0,s:0,l:0};function zc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=oe.workingColorSpace){if(t=Eu(t,1),e=fn(e,0,1),i=fn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=zc(o,r,t+1/3),this.g=zc(o,r,t),this.b=zc(o,r,t-1/3)}return oe.toWorkingColorSpace(this,s),this}setStyle(t,e=wn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=wn){let i=mp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}copyLinearToSRGB(t){return this.r=Rr(t.r),this.g=Rr(t.g),this.b=Rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wn){return oe.fromWorkingColorSpace(un.copy(this),t),Math.round(fn(un.r*255,0,255))*65536+Math.round(fn(un.g*255,0,255))*256+Math.round(fn(un.b*255,0,255))}getHexString(t=wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(un.copy(this),e);let i=un.r,s=un.g,r=un.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=wn){oe.fromWorkingColorSpace(un.copy(this),t);let e=un.r,i=un.g,s=un.b;return t!==wn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(fs),this.setHSL(fs.h+t,fs.s+e,fs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(fs),t.getHSL(ga);let i=Mo(fs.h,ga.h,e),s=Mo(fs.s,ga.s,e),r=Mo(fs.l,ga.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Wt;Wt.NAMES=mp;var $m=0,qi=class extends Wi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Hr(),this.name="",this.blending=Tr,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kc,this.blendDst=jc,this.blendEquation=zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lr,this.stencilZFail=lr,this.stencilZPass=lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Tr&&(i.blending=this.blending),this.side!==wi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Kc&&(i.blendSrc=this.blendSrc),this.blendDst!==jc&&(i.blendDst=this.blendDst),this.blendEquation!==zs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ir&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==lr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==lr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==lr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Gs=class extends qi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=_u,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ge=new D,_a=new Nt,zn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Zf,this.updateRanges=[],this.gpuType=Mi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)_a.fromBufferAttribute(this,e),_a.applyMatrix3(t),this.setXY(e,_a.x,_a.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=wr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=gn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wr(e,this.array)),e}setX(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wr(e,this.array)),e}setY(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wr(e,this.array)),e}setW(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),i=gn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),i=gn(i,this.array),s=gn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),i=gn(i,this.array),s=gn(s,this.array),r=gn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zf&&(t.usage=this.usage),t}};var Za=class extends zn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var $a=class extends zn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var se=class extends zn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Jm=0,Yn=new ne,kc=new dn,xr=new D,Un=new hi,mo=new hi,je=new D,Qe=class n extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=Hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pp(t)?$a:Za)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new $t().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Yn.makeRotationFromQuaternion(t),this.applyMatrix4(Yn),this}rotateX(t){return Yn.makeRotationX(t),this.applyMatrix4(Yn),this}rotateY(t){return Yn.makeRotationY(t),this.applyMatrix4(Yn),this}rotateZ(t){return Yn.makeRotationZ(t),this.applyMatrix4(Yn),this}translate(t,e,i){return Yn.makeTranslation(t,e,i),this.applyMatrix4(Yn),this}scale(t,e,i){return Yn.makeScale(t,e,i),this.applyMatrix4(Yn),this}lookAt(t){return kc.lookAt(t),kc.updateMatrix(),this.applyMatrix4(kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];mo.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(Un.min,mo.min),Un.expandByPoint(je),je.addVectors(Un.max,mo.max),Un.expandByPoint(je)):(Un.expandByPoint(mo.min),Un.expandByPoint(mo.max))}Un.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)je.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)je.fromBufferAttribute(a,c),l&&(xr.fromBufferAttribute(t,c),je.add(xr)),s=Math.max(s,i.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new D,l[P]=new D;let c=new D,h=new D,u=new D,f=new Nt,p=new Nt,g=new Nt,_=new D,m=new D;function d(P,M,y){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,y),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),p.sub(f),g.sub(f);let A=1/(p.x*g.y-g.x*p.y);isFinite(A)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(A),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(A),a[P].add(_),a[M].add(_),a[y].add(_),l[P].add(m),l[M].add(m),l[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let P=0,M=w.length;P<M;++P){let y=w[P],A=y.start,I=y.count;for(let L=A,N=A+I;L<N;L+=3)d(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let b=new D,x=new D,U=new D,E=new D;function C(P){U.fromBufferAttribute(s,P),E.copy(U);let M=a[P];b.copy(M),b.sub(U.multiplyScalar(U.dot(M))).normalize(),x.crossVectors(E,M);let A=x.dot(l[P])<0?-1:1;o.setXYZW(P,b.x,b.y,b.z,A)}for(let P=0,M=w.length;P<M;++P){let y=w[P],A=y.start,I=y.count;for(let L=A,N=A+I;L<N;L+=3)C(t.getX(L+0)),C(t.getX(L+1)),C(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new zn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new zn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fd=new ne,Ls=new Vs,xa=new Si,dd=new D,ya=new D,va=new D,ba=new D,Fc=new D,Ma=new D,pd=new D,wa=new D,Ne=class extends dn{constructor(t=new Qe,e=new Gs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ma.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Fc.fromBufferAttribute(u,t),o?Ma.addScaledVector(Fc,h):Ma.addScaledVector(Fc.sub(e),h))}e.add(Ma)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xa.copy(i.boundingSphere),xa.applyMatrix4(r),Ls.copy(t.ray).recast(t.near),!(xa.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(xa,dd)===null||Ls.origin.distanceToSquared(dd)>(t.far-t.near)**2))&&(fd.copy(r).invert(),Ls.copy(t.ray).applyMatrix4(fd),!(i.boundingBox!==null&&Ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ls)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],d=o[m.materialIndex],w=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=w,U=b;x<U;x+=3){let E=a.getX(x),C=a.getX(x+1),P=a.getX(x+2);s=Sa(this,d,t,i,c,h,u,E,C,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){let w=a.getX(m),b=a.getX(m+1),x=a.getX(m+2);s=Sa(this,o,t,i,c,h,u,w,b,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],d=o[m.materialIndex],w=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=w,U=b;x<U;x+=3){let E=x,C=x+1,P=x+2;s=Sa(this,d,t,i,c,h,u,E,C,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){let w=m,b=m+1,x=m+2;s=Sa(this,o,t,i,c,h,u,w,b,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Km(n,t,e,i,s,r,o,a){let l;if(t.side===En?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===wi,a),l===null)return null;wa.copy(a),wa.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(wa);return c<e.near||c>e.far?null:{distance:c,point:wa.clone(),object:n}}function Sa(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,ya),n.getVertexPosition(l,va),n.getVertexPosition(c,ba);let h=Km(n,t,e,i,ya,va,ba,pd);if(h){let u=new D;ms.getBarycoord(pd,ya,va,ba,u),s&&(h.uv=ms.getInterpolatedAttribute(s,a,l,c,u,new Nt)),r&&(h.uv1=ms.getInterpolatedAttribute(r,a,l,c,u,new Nt)),o&&(h.normal=ms.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new D,materialIndex:0};ms.getNormal(ya,va,ba,f.normal),h.face=f,h.barycoord=u}return h}var ui=class n extends Qe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2));function g(_,m,d,w,b,x,U,E,C,P,M){let y=x/C,A=U/P,I=x/2,L=U/2,N=E/2,q=C+1,H=P+1,J=0,W=0,rt=new D;for(let ct=0;ct<H;ct++){let st=ct*A-L;for(let Dt=0;Dt<q;Dt++){let wt=Dt*y-I;rt[_]=wt*w,rt[m]=st*b,rt[d]=N,c.push(rt.x,rt.y,rt.z),rt[_]=0,rt[m]=0,rt[d]=E>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(Dt/C),u.push(1-ct/P),J+=1}}for(let ct=0;ct<P;ct++)for(let st=0;st<C;st++){let Dt=f+st+q*ct,wt=f+st+q*(ct+1),O=f+(st+1)+q*(ct+1),G=f+(st+1)+q*ct;l.push(Dt,wt,G),l.push(wt,O,G),W+=6}a.addGroup(p,W,M),p+=W,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Or(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function _n(n){let t={};for(let e=0;e<n.length;e++){let i=Or(n[e]);for(let s in i)t[s]=i[s]}return t}function jm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function gp(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var Qm={clone:Or,merge:_n},tg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ei=class extends qi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tg,this.fragmentShader=eg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Or(t.uniforms),this.uniformsGroups=jm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ja=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=Hi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ds=new D,md=new Nt,gd=new Nt,nn=class extends Ja{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=To*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return To*2*Math.atan(Math.tan(Cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ds.x,ds.y).multiplyScalar(-t/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ds.x,ds.y).multiplyScalar(-t/ds.z)}getViewSize(t,e){return this.getViewBounds(t,md,gd),e.subVectors(gd,md)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},yr=-90,vr=1,Fh=class extends dn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(yr,vr,t,e);s.layers=this.layers,this.add(s);let r=new nn(yr,vr,t,e);r.layers=this.layers,this.add(r);let o=new nn(yr,vr,t,e);o.layers=this.layers,this.add(o);let a=new nn(yr,vr,t,e);a.layers=this.layers,this.add(a);let l=new nn(yr,vr,t,e);l.layers=this.layers,this.add(l);let c=new nn(yr,vr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Wa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ka=class extends Tn{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Lr,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bh=class extends Xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ka(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:bi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ui(5,5,5),r=new Ei({name:"CubemapFromEquirect",uniforms:Or(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:En,blending:gs});r.uniforms.tEquirect.value=e;let o=new Ne(s,r),a=e.minFilter;return e.minFilter===Bs&&(e.minFilter=bi),new Fh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Bc=new D,ng=new D,ig=new $t,Sn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Bc.subVectors(i,e).cross(ng.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Bc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ig.getNormalMatrix(t),s=this.coplanarPoint(Bc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ds=new Si,Ea=new D,Co=class{constructor(t=new Sn,e=new Sn,i=new Sn,s=new Sn,r=new Sn,o=new Sn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Hi){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],g=s[9],_=s[10],m=s[11],d=s[12],w=s[13],b=s[14],x=s[15];if(i[0].setComponents(l-r,f-c,m-p,x-d).normalize(),i[1].setComponents(l+r,f+c,m+p,x+d).normalize(),i[2].setComponents(l+o,f+h,m+g,x+w).normalize(),i[3].setComponents(l-o,f-h,m-g,x-w).normalize(),i[4].setComponents(l-a,f-u,m-_,x-b).normalize(),e===Hi)i[5].setComponents(l+a,f+u,m+_,x+b).normalize();else if(e===Wa)i[5].setComponents(a,u,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(t){return Ds.center.set(0,0,0),Ds.radius=.7071067811865476,Ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ea.x=s.normal.x>0?t.max.x:t.min.x,Ea.y=s.normal.y>0?t.max.y:t.min.y,Ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function _p(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function sg(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let _=u[p];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var zr=class n extends Qe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,p=[],g=[],_=[],m=[];for(let d=0;d<h;d++){let w=d*f-o;for(let b=0;b<c;b++){let x=b*u-r;g.push(x,-w,0),_.push(0,0,1),m.push(b/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let w=0;w<a;w++){let b=w+c*d,x=w+c*(d+1),U=w+1+c*(d+1),E=w+1+c*d;p.push(b,x,E),p.push(x,U,E)}this.setIndex(p),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},rg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,og=`#ifdef USE_ALPHAHASH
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
#endif`,ag=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ug=`#ifdef USE_AOMAP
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
#endif`,fg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dg=`#ifdef USE_BATCHING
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
#endif`,pg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_g=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xg=`#ifdef USE_IRIDESCENCE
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
#endif`,yg=`#ifdef USE_BUMPMAP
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
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ag=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cg=`#define PI 3.141592653589793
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
} // validated`,Rg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ig=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ug=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ng="gl_FragColor = linearToOutputTexel( gl_FragColor );",Og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zg=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fg=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qg=`#ifdef USE_GRADIENTMAP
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
}`,Yg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jg=`uniform bool receiveShadow;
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
#endif`,Kg=`#ifdef USE_ENVMAP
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
#endif`,jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n1=`PhysicalMaterial material;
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
#endif`,i1=`struct PhysicalMaterial {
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
}`,s1=`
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
#endif`,r1=`#if defined( RE_IndirectDiffuse )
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
#endif`,o1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,f1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,d1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,p1=`#if defined( USE_POINTS_UV )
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
#endif`,m1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,g1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,y1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v1=`#ifdef USE_MORPHTARGETS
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
#endif`,b1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,w1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,S1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,A1=`#ifdef USE_NORMALMAP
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
#endif`,C1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,P1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,I1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,G1=`float getShadowMask() {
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
}`,W1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,X1=`#ifdef USE_SKINNING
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
#endif`,q1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y1=`#ifdef USE_SKINNING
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
#endif`,Z1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,j1=`#ifdef USE_TRANSMISSION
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
#endif`,Q1=`#ifdef USE_TRANSMISSION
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
#endif`,t_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,s_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r_=`uniform sampler2D t2D;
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
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,l_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h_=`#include <common>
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
}`,u_=`#if DEPTH_PACKING == 3200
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
}`,f_=`#define DISTANCE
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
}`,d_=`#define DISTANCE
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
}`,p_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g_=`uniform float scale;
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
}`,__=`uniform vec3 diffuse;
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
}`,x_=`#include <common>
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
}`,y_=`uniform vec3 diffuse;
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
}`,v_=`#define LAMBERT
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
}`,b_=`#define LAMBERT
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
}`,M_=`#define MATCAP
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
}`,w_=`#define MATCAP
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
}`,S_=`#define NORMAL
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
}`,E_=`#define NORMAL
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
}`,T_=`#define PHONG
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
}`,A_=`#define PHONG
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
}`,C_=`#define STANDARD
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
}`,R_=`#define STANDARD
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
}`,P_=`#define TOON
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
}`,I_=`#define TOON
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
}`,L_=`uniform float size;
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
}`,D_=`uniform vec3 diffuse;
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
}`,U_=`#include <common>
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
}`,N_=`uniform vec3 color;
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
}`,O_=`uniform float rotation;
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
}`,z_=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:rg,alphahash_pars_fragment:og,alphamap_fragment:ag,alphamap_pars_fragment:lg,alphatest_fragment:cg,alphatest_pars_fragment:hg,aomap_fragment:ug,aomap_pars_fragment:fg,batching_pars_vertex:dg,batching_vertex:pg,begin_vertex:mg,beginnormal_vertex:gg,bsdfs:_g,iridescence_fragment:xg,bumpmap_pars_fragment:yg,clipping_planes_fragment:vg,clipping_planes_pars_fragment:bg,clipping_planes_pars_vertex:Mg,clipping_planes_vertex:wg,color_fragment:Sg,color_pars_fragment:Eg,color_pars_vertex:Tg,color_vertex:Ag,common:Cg,cube_uv_reflection_fragment:Rg,defaultnormal_vertex:Pg,displacementmap_pars_vertex:Ig,displacementmap_vertex:Lg,emissivemap_fragment:Dg,emissivemap_pars_fragment:Ug,colorspace_fragment:Ng,colorspace_pars_fragment:Og,envmap_fragment:zg,envmap_common_pars_fragment:kg,envmap_pars_fragment:Fg,envmap_pars_vertex:Bg,envmap_physical_pars_fragment:Kg,envmap_vertex:Hg,fog_vertex:Vg,fog_pars_vertex:Gg,fog_fragment:Wg,fog_pars_fragment:Xg,gradientmap_pars_fragment:qg,lightmap_pars_fragment:Yg,lights_lambert_fragment:Zg,lights_lambert_pars_fragment:$g,lights_pars_begin:Jg,lights_toon_fragment:jg,lights_toon_pars_fragment:Qg,lights_phong_fragment:t1,lights_phong_pars_fragment:e1,lights_physical_fragment:n1,lights_physical_pars_fragment:i1,lights_fragment_begin:s1,lights_fragment_maps:r1,lights_fragment_end:o1,logdepthbuf_fragment:a1,logdepthbuf_pars_fragment:l1,logdepthbuf_pars_vertex:c1,logdepthbuf_vertex:h1,map_fragment:u1,map_pars_fragment:f1,map_particle_fragment:d1,map_particle_pars_fragment:p1,metalnessmap_fragment:m1,metalnessmap_pars_fragment:g1,morphinstance_vertex:_1,morphcolor_vertex:x1,morphnormal_vertex:y1,morphtarget_pars_vertex:v1,morphtarget_vertex:b1,normal_fragment_begin:M1,normal_fragment_maps:w1,normal_pars_fragment:S1,normal_pars_vertex:E1,normal_vertex:T1,normalmap_pars_fragment:A1,clearcoat_normal_fragment_begin:C1,clearcoat_normal_fragment_maps:R1,clearcoat_pars_fragment:P1,iridescence_pars_fragment:I1,opaque_fragment:L1,packing:D1,premultiplied_alpha_fragment:U1,project_vertex:N1,dithering_fragment:O1,dithering_pars_fragment:z1,roughnessmap_fragment:k1,roughnessmap_pars_fragment:F1,shadowmap_pars_fragment:B1,shadowmap_pars_vertex:H1,shadowmap_vertex:V1,shadowmask_pars_fragment:G1,skinbase_vertex:W1,skinning_pars_vertex:X1,skinning_vertex:q1,skinnormal_vertex:Y1,specularmap_fragment:Z1,specularmap_pars_fragment:$1,tonemapping_fragment:J1,tonemapping_pars_fragment:K1,transmission_fragment:j1,transmission_pars_fragment:Q1,uv_pars_fragment:t_,uv_pars_vertex:e_,uv_vertex:n_,worldpos_vertex:i_,background_vert:s_,background_frag:r_,backgroundCube_vert:o_,backgroundCube_frag:a_,cube_vert:l_,cube_frag:c_,depth_vert:h_,depth_frag:u_,distanceRGBA_vert:f_,distanceRGBA_frag:d_,equirect_vert:p_,equirect_frag:m_,linedashed_vert:g_,linedashed_frag:__,meshbasic_vert:x_,meshbasic_frag:y_,meshlambert_vert:v_,meshlambert_frag:b_,meshmatcap_vert:M_,meshmatcap_frag:w_,meshnormal_vert:S_,meshnormal_frag:E_,meshphong_vert:T_,meshphong_frag:A_,meshphysical_vert:C_,meshphysical_frag:R_,meshtoon_vert:P_,meshtoon_frag:I_,points_vert:L_,points_frag:D_,shadow_vert:U_,shadow_frag:N_,sprite_vert:O_,sprite_frag:z_},ut={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},vi={basic:{uniforms:_n([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:_n([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:_n([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:_n([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:_n([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:_n([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:_n([ut.points,ut.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:_n([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:_n([ut.common,ut.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:_n([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:_n([ut.sprite,ut.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:_n([ut.common,ut.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:_n([ut.lights,ut.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};vi.physical={uniforms:_n([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Ta={r:0,b:0,g:0},Us=new Zn,k_=new ne;function F_(n,t,e,i,s,r,o){let a=new Wt(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(w){let b=w.isScene===!0?w.background:null;return b&&b.isTexture&&(b=(w.backgroundBlurriness>0?e:t).get(b)),b}function _(w){let b=!1,x=g(w);x===null?d(a,l):x&&x.isColor&&(d(x,1),b=!0);let U=n.xr.getEnvironmentBlendMode();U==="additive"?i.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(w,b){let x=g(b);x&&(x.isCubeTexture||x.mapping===yl)?(h===void 0&&(h=new Ne(new ui(1,1,1),new Ei({name:"BackgroundCubeMaterial",uniforms:Or(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Us.copy(b.backgroundRotation),Us.x*=-1,Us.y*=-1,Us.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(k_.makeRotationFromEuler(Us)),h.material.toneMapped=oe.getTransfer(x.colorSpace)!==ye,(u!==x||f!==x.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,p=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ne(new zr(2,2),new Ei({name:"BackgroundMaterial",uniforms:Or(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=oe.getTransfer(x.colorSpace)!==ye,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,p=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function d(w,b){w.getRGB(Ta,gp(n)),i.buffers.color.setClear(Ta.r,Ta.g,Ta.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),l=b,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,d(a,l)},render:_,addToRenderList:m}}function B_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(y,A,I,L,N){let q=!1,H=u(L,I,A);r!==H&&(r=H,c(r.object)),q=p(y,L,I,N),q&&g(y,L,I,N),N!==null&&t.update(N,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,x(y,A,I,L),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,A,I){let L=I.wireframe===!0,N=i[y.id];N===void 0&&(N={},i[y.id]=N);let q=N[A.id];q===void 0&&(q={},N[A.id]=q);let H=q[L];return H===void 0&&(H=f(l()),q[L]=H),H}function f(y){let A=[],I=[],L=[];for(let N=0;N<e;N++)A[N]=0,I[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:I,attributeDivisors:L,object:y,attributes:{},index:null}}function p(y,A,I,L){let N=r.attributes,q=A.attributes,H=0,J=I.getAttributes();for(let W in J)if(J[W].location>=0){let ct=N[W],st=q[W];if(st===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(st=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(st=y.instanceColor)),ct===void 0||ct.attribute!==st||st&&ct.data!==st.data)return!0;H++}return r.attributesNum!==H||r.index!==L}function g(y,A,I,L){let N={},q=A.attributes,H=0,J=I.getAttributes();for(let W in J)if(J[W].location>=0){let ct=q[W];ct===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor));let st={};st.attribute=ct,ct&&ct.data&&(st.data=ct.data),N[W]=st,H++}r.attributes=N,r.attributesNum=H,r.index=L}function _(){let y=r.newAttributes;for(let A=0,I=y.length;A<I;A++)y[A]=0}function m(y){d(y,0)}function d(y,A){let I=r.newAttributes,L=r.enabledAttributes,N=r.attributeDivisors;I[y]=1,L[y]===0&&(n.enableVertexAttribArray(y),L[y]=1),N[y]!==A&&(n.vertexAttribDivisor(y,A),N[y]=A)}function w(){let y=r.newAttributes,A=r.enabledAttributes;for(let I=0,L=A.length;I<L;I++)A[I]!==y[I]&&(n.disableVertexAttribArray(I),A[I]=0)}function b(y,A,I,L,N,q,H){H===!0?n.vertexAttribIPointer(y,A,I,N,q):n.vertexAttribPointer(y,A,I,L,N,q)}function x(y,A,I,L){_();let N=L.attributes,q=I.getAttributes(),H=A.defaultAttributeValues;for(let J in q){let W=q[J];if(W.location>=0){let rt=N[J];if(rt===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(rt=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(rt=y.instanceColor)),rt!==void 0){let ct=rt.normalized,st=rt.itemSize,Dt=t.get(rt);if(Dt===void 0)continue;let wt=Dt.buffer,O=Dt.type,G=Dt.bytesPerElement,tt=O===n.INT||O===n.UNSIGNED_INT||rt.gpuType===xu;if(rt.isInterleavedBufferAttribute){let $=rt.data,nt=$.stride,St=rt.offset;if($.isInstancedInterleavedBuffer){for(let Vt=0;Vt<W.locationSize;Vt++)d(W.location+Vt,$.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Vt=0;Vt<W.locationSize;Vt++)m(W.location+Vt);n.bindBuffer(n.ARRAY_BUFFER,wt);for(let Vt=0;Vt<W.locationSize;Vt++)b(W.location+Vt,st/W.locationSize,O,ct,nt*G,(St+st/W.locationSize*Vt)*G,tt)}else{if(rt.isInstancedBufferAttribute){for(let $=0;$<W.locationSize;$++)d(W.location+$,rt.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let $=0;$<W.locationSize;$++)m(W.location+$);n.bindBuffer(n.ARRAY_BUFFER,wt);for(let $=0;$<W.locationSize;$++)b(W.location+$,st/W.locationSize,O,ct,st*G,st/W.locationSize*$*G,tt)}}else if(H!==void 0){let ct=H[J];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv(W.location,ct);break;case 3:n.vertexAttrib3fv(W.location,ct);break;case 4:n.vertexAttrib4fv(W.location,ct);break;default:n.vertexAttrib1fv(W.location,ct)}}}}w()}function U(){P();for(let y in i){let A=i[y];for(let I in A){let L=A[I];for(let N in L)h(L[N].object),delete L[N];delete A[I]}delete i[y]}}function E(y){if(i[y.id]===void 0)return;let A=i[y.id];for(let I in A){let L=A[I];for(let N in L)h(L[N].object),delete L[N];delete A[I]}delete i[y.id]}function C(y){for(let A in i){let I=i[A];if(I[y.id]===void 0)continue;let L=I[y.id];for(let N in L)h(L[N].object),delete L[N];delete I[y.id]}}function P(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:M,dispose:U,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function H_(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,i,1)}function l(c,h,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function V_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==ci&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let P=C===Bo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Gi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Mi&&!P)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:x,vertexTextures:U,maxSamples:E}}function G_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Sn,a=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,d=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:i,b=w*4,x=d.clippingState||null;l.value=x,x=h(g,f,b,p);for(let U=0;U!==b;++U)x[U]=e[U];d.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let d=p+_*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,x=p;b!==_;++b,x+=4)o.copy(u[b]).applyMatrix4(w,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function W_(n){let t=new WeakMap;function e(o,a){return a===oh?o.mapping=Lr:a===ah&&(o.mapping=Dr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===oh||a===ah)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Bh(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ja=class extends Ja{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Sr=4,_d=[.125,.215,.35,.446,.526,.582],ks=20,Hc=new ja,xd=new Wt,Vc=null,Gc=0,Wc=0,Xc=!1,Os=(1+Math.sqrt(5))/2,br=1/Os,yd=[new D(-Os,br,0),new D(Os,br,0),new D(-br,0,Os),new D(br,0,Os),new D(0,Os,-br),new D(0,Os,br),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Qa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Vc=this._renderer.getRenderTarget(),Gc=this._renderer.getActiveCubeFace(),Wc=this._renderer.getActiveMipmapLevel(),Xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Md(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Vc,Gc,Wc),this._renderer.xr.enabled=Xc,t.scissorTest=!1,Aa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Lr||t.mapping===Dr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vc=this._renderer.getRenderTarget(),Gc=this._renderer.getActiveCubeFace(),Wc=this._renderer.getActiveMipmapLevel(),Xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:bi,minFilter:bi,generateMipmaps:!1,type:Bo,format:ci,colorSpace:Br,depthBuffer:!1},s=vd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vd(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=X_(r)),this._blurMaterial=q_(r,t,e)}return s}_compileMaterial(t){let e=new Ne(this._lodPlanes[0],t);this._renderer.compile(e,Hc)}_sceneToCubeUV(t,e,i,s){let a=new nn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(xd),h.toneMapping=_s,h.autoClear=!1;let p=new Gs({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1}),g=new Ne(new ui,p),_=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(xd),_=!0);for(let d=0;d<6;d++){let w=d%3;w===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):w===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));let b=this._cubeSize;Aa(s,w*b,d>2?b:0,b,b),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Lr||t.mapping===Dr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Md()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ne(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Aa(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Hc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=yd[(s-r-1)%yd.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ne(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ks-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):ks;m>ks&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ks}`);let d=[],w=0;for(let C=0;C<ks;++C){let P=C/_,M=Math.exp(-P*P/2);d.push(M),C===0?w+=M:C<m&&(w+=2*M)}for(let C=0;C<d.length;C++)d[C]=d[C]/w;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-i;let x=this._sizeLods[s],U=3*x*(s>b-Sr?s-b+Sr:0),E=4*(this._cubeSize-x);Aa(e,U,E,3*x,2*x),l.setRenderTarget(e),l.render(u,Hc)}};function X_(n){let t=[],e=[],i=[],s=n,r=n-Sr+1+_d.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Sr?l=_d[o-n+Sr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,d=1,w=new Float32Array(_*g*p),b=new Float32Array(m*g*p),x=new Float32Array(d*g*p);for(let E=0;E<p;E++){let C=E%3*2/3-1,P=E>2?0:-1,M=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];w.set(M,_*g*E),b.set(f,m*g*E);let y=[E,E,E,E,E,E];x.set(y,d*g*E)}let U=new Qe;U.setAttribute("position",new zn(w,_)),U.setAttribute("uv",new zn(b,m)),U.setAttribute("faceIndex",new zn(x,d)),t.push(U),s>Sr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function vd(n,t,e){let i=new Xi(n,t,e);return i.texture.mapping=yl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Aa(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function q_(n,t,e){let i=new Float32Array(ks),s=new D(0,1,0);return new Ei({name:"SphericalGaussianBlur",defines:{n:ks,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Tu(),fragmentShader:`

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
		`,blending:gs,depthTest:!1,depthWrite:!1})}function bd(){return new Ei({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tu(),fragmentShader:`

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
		`,blending:gs,depthTest:!1,depthWrite:!1})}function Md(){return new Ei({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gs,depthTest:!1,depthWrite:!1})}function Tu(){return`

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
	`}function Y_(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===oh||l===ah,h=l===Lr||l===Dr;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Qa(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Qa(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Z_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&vo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function $_(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let m=0,d=_.length;m<d;m++)t.remove(_[m])}f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],n.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let _=p[g];for(let m=0,d=_.length;m<d;m++)t.update(_[m],n.ARRAY_BUFFER)}}function c(u){let f=[],p=u.index,g=u.attributes.position,_=0;if(p!==null){let w=p.array;_=p.version;for(let b=0,x=w.length;b<x;b+=3){let U=w[b+0],E=w[b+1],C=w[b+2];f.push(U,E,E,C,C,U)}}else if(g!==void 0){let w=g.array;_=g.version;for(let b=0,x=w.length/3-1;b<x;b+=3){let U=b+0,E=b+1,C=b+2;f.push(U,E,E,C,C,U)}}else return;let m=new(pp(f)?$a:Za)(f,1);m.version=_;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function J_(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){n.drawElements(i,p,r,f*o),e.update(p,i,1)}function c(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,f*o,g),e.update(p,i,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,i,1)}function u(f,p,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,_,0,g);let d=0;for(let w=0;w<g;w++)d+=p[w]*_[w];e.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function K_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function j_(n,t,e){let i=new WeakMap,s=new ve;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let M=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let x=a.attributes.position.count*b,U=1;x>t.maxTextureSize&&(U=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let E=new Float32Array(x*U*4*u),C=new Ya(E,x,U,u);C.type=Mi,C.needsUpdate=!0;let P=b*4;for(let y=0;y<u;y++){let A=m[y],I=d[y],L=w[y],N=x*U*4*y;for(let q=0;q<A.count;q++){let H=q*P;p===!0&&(s.fromBufferAttribute(A,q),E[N+H+0]=s.x,E[N+H+1]=s.y,E[N+H+2]=s.z,E[N+H+3]=0),g===!0&&(s.fromBufferAttribute(I,q),E[N+H+4]=s.x,E[N+H+5]=s.y,E[N+H+6]=s.z,E[N+H+7]=0),_===!0&&(s.fromBufferAttribute(L,q),E[N+H+8]=s.x,E[N+H+9]=s.y,E[N+H+10]=s.z,E[N+H+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new Nt(x,U)},i.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Q_(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var tl=class extends Tn{constructor(t,e,i,s,r,o,a,l,c,h=Ar){if(h!==Ar&&h!==Nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ar&&(i=Hs),i===void 0&&h===Nr&&(i=Ur),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:On,this.minFilter=l!==void 0?l:On,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},xp=new Tn,wd=new tl(1,1),yp=new Ya,vp=new kh,bp=new Ka,Sd=[],Ed=[],Td=new Float32Array(16),Ad=new Float32Array(9),Cd=new Float32Array(4);function Vr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Sd[s];if(r===void 0&&(r=new Float32Array(s),Sd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ye(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ml(n,t){let e=Ed[t];e===void 0&&(e=new Int32Array(t),Ed[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function tx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ex(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2fv(this.addr,t),Ye(e,t)}}function nx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;n.uniform3fv(this.addr,t),Ye(e,t)}}function ix(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4fv(this.addr,t),Ye(e,t)}}function sx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;Cd.set(i),n.uniformMatrix2fv(this.addr,!1,Cd),Ye(e,i)}}function rx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;Ad.set(i),n.uniformMatrix3fv(this.addr,!1,Ad),Ye(e,i)}}function ox(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;Td.set(i),n.uniformMatrix4fv(this.addr,!1,Td),Ye(e,i)}}function ax(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function lx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2iv(this.addr,t),Ye(e,t)}}function cx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3iv(this.addr,t),Ye(e,t)}}function hx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4iv(this.addr,t),Ye(e,t)}}function ux(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function fx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2uiv(this.addr,t),Ye(e,t)}}function dx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3uiv(this.addr,t),Ye(e,t)}}function px(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4uiv(this.addr,t),Ye(e,t)}}function mx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(wd.compareFunction=dp,r=wd):r=xp,e.setTexture2D(t||r,s)}function gx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||vp,s)}function _x(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||bp,s)}function xx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||yp,s)}function yx(n){switch(n){case 5126:return tx;case 35664:return ex;case 35665:return nx;case 35666:return ix;case 35674:return sx;case 35675:return rx;case 35676:return ox;case 5124:case 35670:return ax;case 35667:case 35671:return lx;case 35668:case 35672:return cx;case 35669:case 35673:return hx;case 5125:return ux;case 36294:return fx;case 36295:return dx;case 36296:return px;case 35678:case 36198:case 36298:case 36306:case 35682:return mx;case 35679:case 36299:case 36307:return gx;case 35680:case 36300:case 36308:case 36293:return _x;case 36289:case 36303:case 36311:case 36292:return xx}}function vx(n,t){n.uniform1fv(this.addr,t)}function bx(n,t){let e=Vr(t,this.size,2);n.uniform2fv(this.addr,e)}function Mx(n,t){let e=Vr(t,this.size,3);n.uniform3fv(this.addr,e)}function wx(n,t){let e=Vr(t,this.size,4);n.uniform4fv(this.addr,e)}function Sx(n,t){let e=Vr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ex(n,t){let e=Vr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Tx(n,t){let e=Vr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Ax(n,t){n.uniform1iv(this.addr,t)}function Cx(n,t){n.uniform2iv(this.addr,t)}function Rx(n,t){n.uniform3iv(this.addr,t)}function Px(n,t){n.uniform4iv(this.addr,t)}function Ix(n,t){n.uniform1uiv(this.addr,t)}function Lx(n,t){n.uniform2uiv(this.addr,t)}function Dx(n,t){n.uniform3uiv(this.addr,t)}function Ux(n,t){n.uniform4uiv(this.addr,t)}function Nx(n,t,e){let i=this.cache,s=t.length,r=Ml(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||xp,r[o])}function Ox(n,t,e){let i=this.cache,s=t.length,r=Ml(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||vp,r[o])}function zx(n,t,e){let i=this.cache,s=t.length,r=Ml(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||bp,r[o])}function kx(n,t,e){let i=this.cache,s=t.length,r=Ml(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||yp,r[o])}function Fx(n){switch(n){case 5126:return vx;case 35664:return bx;case 35665:return Mx;case 35666:return wx;case 35674:return Sx;case 35675:return Ex;case 35676:return Tx;case 5124:case 35670:return Ax;case 35667:case 35671:return Cx;case 35668:case 35672:return Rx;case 35669:case 35673:return Px;case 5125:return Ix;case 36294:return Lx;case 36295:return Dx;case 36296:return Ux;case 35678:case 36198:case 36298:case 36306:case 35682:return Nx;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return kx}}var Hh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=yx(e.type)}},Vh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fx(e.type)}},Gh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},qc=/(\w+)(\])?(\[|\.)?/g;function Rd(n,t){n.seq.push(t),n.map[t.id]=t}function Bx(n,t,e){let i=n.name,s=i.length;for(qc.lastIndex=0;;){let r=qc.exec(i),o=qc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Rd(e,c===void 0?new Hh(a,n,t):new Vh(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Gh(a),Rd(e,u)),e=u}}}var Pr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Bx(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Pd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Hx=37297,Vx=0;function Gx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Id=new $t;function Wx(n){oe._getMatrix(Id,oe.workingColorSpace,n);let t=`mat3( ${Id.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(n)){case vl:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ld(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Gx(n.getShaderSource(t),o)}else return s}function Xx(n,t){let e=Wx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function qx(n,t){let e;switch(t){case nm:e="Linear";break;case im:e="Reinhard";break;case sm:e="Cineon";break;case rm:e="ACESFilmic";break;case am:e="AgX";break;case lm:e="Neutral";break;case om:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ca=new D;function Yx(){oe.getLuminanceCoefficients(Ca);let n=Ca.x.toFixed(4),t=Ca.y.toFixed(4),e=Ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bo).join(`
`)}function $x(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Jx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function bo(n){return n!==""}function Dd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ud(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Kx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wh(n){return n.replace(Kx,Qx)}var jx=new Map;function Qx(n,t){let e=Qt[t];if(e===void 0){let i=jx.get(t);if(i!==void 0)e=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Wh(e)}var ty=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nd(n){return n.replace(ty,ey)}function ey(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Od(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function ny(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ep?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===gu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Bi&&(t="SHADOWMAP_TYPE_VSM"),t}function iy(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Lr:case Dr:t="ENVMAP_TYPE_CUBE";break;case yl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function sy(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Dr&&(t="ENVMAP_MODE_REFRACTION"),t}function ry(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case _u:t="ENVMAP_BLENDING_MULTIPLY";break;case tm:t="ENVMAP_BLENDING_MIX";break;case em:t="ENVMAP_BLENDING_ADD";break}return t}function oy(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function ay(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=ny(e),c=iy(e),h=sy(e),u=ry(e),f=oy(e),p=Zx(e),g=$x(r),_=s.createProgram(),m,d,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(bo).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(bo).join(`
`),d.length>0&&(d+=`
`)):(m=[Od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bo).join(`
`),d=[Od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_s?"#define TONE_MAPPING":"",e.toneMapping!==_s?Qt.tonemapping_pars_fragment:"",e.toneMapping!==_s?qx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Xx("linearToOutputTexel",e.outputColorSpace),Yx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(bo).join(`
`)),o=Wh(o),o=Dd(o,e),o=Ud(o,e),a=Wh(a),a=Dd(a,e),a=Ud(a,e),o=Nd(o),a=Nd(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===$f?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$f?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=w+m+o,x=w+d+a,U=Pd(s,s.VERTEX_SHADER,b),E=Pd(s,s.FRAGMENT_SHADER,x);s.attachShader(_,U),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(A){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(_).trim(),L=s.getShaderInfoLog(U).trim(),N=s.getShaderInfoLog(E).trim(),q=!0,H=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,U,E);else{let J=Ld(s,U,"vertex"),W=Ld(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+J+`
`+W)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(L===""||N==="")&&(H=!1);H&&(A.diagnostics={runnable:q,programLog:I,vertexShader:{log:L,prefix:m},fragmentShader:{log:N,prefix:d}})}s.deleteShader(U),s.deleteShader(E),P=new Pr(s,_),M=Jx(s,_)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,Hx)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=U,this.fragmentShader=E,this}var ly=0,Xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new qh(t),e.set(t,i)),i}},qh=class{constructor(t){this.id=ly++,this.code=t,this.usedTimes=0}};function cy(n,t,e,i,s,r,o){let a=new Ao,l=new Xh,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,y,A,I,L){let N=I.fog,q=L.geometry,H=M.isMeshStandardMaterial?I.environment:null,J=(M.isMeshStandardMaterial?e:t).get(M.envMap||H),W=J&&J.mapping===yl?J.image.height:null,rt=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let ct=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,st=ct!==void 0?ct.length:0,Dt=0;q.morphAttributes.position!==void 0&&(Dt=1),q.morphAttributes.normal!==void 0&&(Dt=2),q.morphAttributes.color!==void 0&&(Dt=3);let wt,O,G,tt;if(rt){let pe=vi[rt];wt=pe.vertexShader,O=pe.fragmentShader}else wt=M.vertexShader,O=M.fragmentShader,l.update(M),G=l.getVertexShaderID(M),tt=l.getFragmentShaderID(M);let $=n.getRenderTarget(),nt=n.state.buffers.depth.getReversed(),St=L.isInstancedMesh===!0,Vt=L.isBatchedMesh===!0,_e=!!M.map,zt=!!M.matcap,ee=!!J,k=!!M.aoMap,Xe=!!M.lightMap,Yt=!!M.bumpMap,bt=!!M.normalMap,ht=!!M.displacementMap,xe=!!M.emissiveMap,Ut=!!M.metalnessMap,R=!!M.roughnessMap,v=M.anisotropy>0,V=M.clearcoat>0,j=M.dispersion>0,it=M.iridescence>0,K=M.sheen>0,Rt=M.transmission>0,dt=v&&!!M.anisotropyMap,xt=V&&!!M.clearcoatMap,re=V&&!!M.clearcoatNormalMap,at=V&&!!M.clearcoatRoughnessMap,yt=it&&!!M.iridescenceMap,Bt=it&&!!M.iridescenceThicknessMap,Gt=K&&!!M.sheenColorMap,vt=K&&!!M.sheenRoughnessMap,ie=!!M.specularMap,jt=!!M.specularColorMap,Se=!!M.specularIntensityMap,z=Rt&&!!M.transmissionMap,ft=Rt&&!!M.thicknessMap,Z=!!M.gradientMap,et=!!M.alphaMap,gt=M.alphaTest>0,pt=!!M.alphaHash,Jt=!!M.extensions,ke=_s;M.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ke=n.toneMapping);let cn={shaderID:rt,shaderType:M.type,shaderName:M.name,vertexShader:wt,fragmentShader:O,defines:M.defines,customVertexShaderID:G,customFragmentShaderID:tt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Vt,batchingColor:Vt&&L._colorsTexture!==null,instancing:St,instancingColor:St&&L.instanceColor!==null,instancingMorph:St&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Br,alphaToCoverage:!!M.alphaToCoverage,map:_e,matcap:zt,envMap:ee,envMapMode:ee&&J.mapping,envMapCubeUVHeight:W,aoMap:k,lightMap:Xe,bumpMap:Yt,normalMap:bt,displacementMap:f&&ht,emissiveMap:xe,normalMapObjectSpace:bt&&M.normalMapType===fm,normalMapTangentSpace:bt&&M.normalMapType===fp,metalnessMap:Ut,roughnessMap:R,anisotropy:v,anisotropyMap:dt,clearcoat:V,clearcoatMap:xt,clearcoatNormalMap:re,clearcoatRoughnessMap:at,dispersion:j,iridescence:it,iridescenceMap:yt,iridescenceThicknessMap:Bt,sheen:K,sheenColorMap:Gt,sheenRoughnessMap:vt,specularMap:ie,specularColorMap:jt,specularIntensityMap:Se,transmission:Rt,transmissionMap:z,thicknessMap:ft,gradientMap:Z,opaque:M.transparent===!1&&M.blending===Tr&&M.alphaToCoverage===!1,alphaMap:et,alphaTest:gt,alphaHash:pt,combine:M.combine,mapUv:_e&&_(M.map.channel),aoMapUv:k&&_(M.aoMap.channel),lightMapUv:Xe&&_(M.lightMap.channel),bumpMapUv:Yt&&_(M.bumpMap.channel),normalMapUv:bt&&_(M.normalMap.channel),displacementMapUv:ht&&_(M.displacementMap.channel),emissiveMapUv:xe&&_(M.emissiveMap.channel),metalnessMapUv:Ut&&_(M.metalnessMap.channel),roughnessMapUv:R&&_(M.roughnessMap.channel),anisotropyMapUv:dt&&_(M.anisotropyMap.channel),clearcoatMapUv:xt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:re&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:vt&&_(M.sheenRoughnessMap.channel),specularMapUv:ie&&_(M.specularMap.channel),specularColorMapUv:jt&&_(M.specularColorMap.channel),specularIntensityMapUv:Se&&_(M.specularIntensityMap.channel),transmissionMapUv:z&&_(M.transmissionMap.channel),thicknessMapUv:ft&&_(M.thicknessMap.channel),alphaMapUv:et&&_(M.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(bt||v),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!q.attributes.uv&&(_e||et),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:nt,skinning:L.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:Dt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:ke,decodeVideoTexture:_e&&M.map.isVideoTexture===!0&&oe.getTransfer(M.map.colorSpace)===ye,decodeVideoTextureEmissive:xe&&M.emissiveMap.isVideoTexture===!0&&oe.getTransfer(M.emissiveMap.colorSpace)===ye,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Nn,flipSided:M.side===En,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Jt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&M.extensions.multiDraw===!0||Vt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return cn.vertexUv1s=c.has(1),cn.vertexUv2s=c.has(2),cn.vertexUv3s=c.has(3),c.clear(),cn}function d(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let A in M.defines)y.push(A),y.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(w(y,M),b(y,M),y.push(n.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function w(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function b(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){let y=g[M.type],A;if(y){let I=vi[y];A=Qm.clone(I.uniforms)}else A=M.uniforms;return A}function U(M,y){let A;for(let I=0,L=h.length;I<L;I++){let N=h[I];if(N.cacheKey===y){A=N,++A.usedTimes;break}}return A===void 0&&(A=new ay(n,y,M,r),h.push(A)),A}function E(M){if(--M.usedTimes===0){let y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function C(M){l.remove(M)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:U,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:P}}function hy(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function uy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function zd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function kd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,p,g,_,m){let d=n[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=_,d.group=m),t++,d}function a(u,f,p,g,_,m){let d=o(u,f,p,g,_,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(u,f,p,g,_,m){let d=o(u,f,p,g,_,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||uy),i.length>1&&i.sort(f||zd),s.length>1&&s.sort(f||zd)}function h(){for(let u=t,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function fy(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new kd,n.set(i,[o])):s>=r.length?(o=new kd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function dy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Wt};break;case"SpotLight":e={position:new D,direction:new D,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function py(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var my=0;function gy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function _y(n){let t=new dy,e=py(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let s=new D,r=new ne,o=new ne;function a(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let p=0,g=0,_=0,m=0,d=0,w=0,b=0,x=0,U=0,E=0,C=0;c.sort(gy);for(let M=0,y=c.length;M<y;M++){let A=c[M],I=A.color,L=A.intensity,N=A.distance,q=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=I.r*L,u+=I.g*L,f+=I.b*L;else if(A.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(A.sh.coefficients[H],L);C++}else if(A.isDirectionalLight){let H=t.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let J=A.shadow,W=e.get(A);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=q,i.directionalShadowMatrix[p]=A.shadow.matrix,w++}i.directional[p]=H,p++}else if(A.isSpotLight){let H=t.get(A);H.position.setFromMatrixPosition(A.matrixWorld),H.color.copy(I).multiplyScalar(L),H.distance=N,H.coneCos=Math.cos(A.angle),H.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),H.decay=A.decay,i.spot[_]=H;let J=A.shadow;if(A.map&&(i.spotLightMap[U]=A.map,U++,J.updateMatrices(A),A.castShadow&&E++),i.spotLightMatrix[_]=J.matrix,A.castShadow){let W=e.get(A);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=q,x++}_++}else if(A.isRectAreaLight){let H=t.get(A);H.color.copy(I).multiplyScalar(L),H.halfWidth.set(A.width*.5,0,0),H.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=H,m++}else if(A.isPointLight){let H=t.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),H.distance=A.distance,H.decay=A.decay,A.castShadow){let J=A.shadow,W=e.get(A);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=A.shadow.matrix,b++}i.point[g]=H,g++}else if(A.isHemisphereLight){let H=t.get(A);H.skyColor.copy(A.color).multiplyScalar(L),H.groundColor.copy(A.groundColor).multiplyScalar(L),i.hemi[d]=H,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ut.LTC_FLOAT_1,i.rectAreaLTC2=ut.LTC_FLOAT_2):(i.rectAreaLTC1=ut.LTC_HALF_1,i.rectAreaLTC2=ut.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let P=i.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==d||P.numDirectionalShadows!==w||P.numPointShadows!==b||P.numSpotShadows!==x||P.numSpotMaps!==U||P.numLightProbes!==C)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=x+U-E,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=C,P.directionalLength=p,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=d,P.numDirectionalShadows=w,P.numPointShadows=b,P.numSpotShadows=x,P.numSpotMaps=U,P.numLightProbes=C,i.version=my++)}function l(c,h){let u=0,f=0,p=0,g=0,_=0,m=h.matrixWorldInverse;for(let d=0,w=c.length;d<w;d++){let b=c[d];if(b.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(b.isSpotLight){let x=i.spot[p];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(b.width*.5,0,0),x.halfHeight.set(0,b.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let x=i.point[f];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let x=i.hemi[_];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function Fd(n){let t=new _y(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function xy(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Fd(n),t.set(s,[a])):r>=o.length?(a=new Fd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Yh=class extends qi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=hm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zh=class extends qi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},yy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vy=`uniform sampler2D shadow_pass;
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
}`;function by(n,t,e){let i=new Co,s=new Nt,r=new Nt,o=new ve,a=new Yh({depthPacking:um}),l=new Zh,c={},h=e.maxTextureSize,u={[wi]:En,[En]:wi,[Nn]:Nn},f=new Ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:yy,fragmentShader:vy}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Qe;g.setAttribute("position",new zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ne(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ep;let d=this.type;this.render=function(E,C,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let M=n.getRenderTarget(),y=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),I=n.state;I.setBlending(gs),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let L=d!==Bi&&this.type===Bi,N=d===Bi&&this.type!==Bi;for(let q=0,H=E.length;q<H;q++){let J=E[q],W=J.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let rt=W.getFrameExtents();if(s.multiply(rt),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,W.mapSize.y=r.y)),W.map===null||L===!0||N===!0){let st=this.type!==Bi?{minFilter:On,magFilter:On}:{};W.map!==null&&W.map.dispose(),W.map=new Xi(s.x,s.y,st),W.map.texture.name=J.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let ct=W.getViewportCount();for(let st=0;st<ct;st++){let Dt=W.getViewport(st);o.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),I.viewport(o),W.updateMatrices(J,st),i=W.getFrustum(),x(C,P,W.camera,J,this.type)}W.isPointLightShadow!==!0&&this.type===Bi&&w(W,P),W.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(M,y,A)};function w(E,C){let P=t.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Xi(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(C,null,P,f,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(C,null,P,p,_,null)}function b(E,C,P,M){let y=null,A=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(A!==void 0)y=A;else if(y=P.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let I=y.uuid,L=C.uuid,N=c[I];N===void 0&&(N={},c[I]=N);let q=N[L];q===void 0&&(q=y.clone(),N[L]=q,C.addEventListener("dispose",U)),y=q}if(y.visible=C.visible,y.wireframe=C.wireframe,M===Bi?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:u[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let I=n.properties.get(y);I.light=P}return y}function x(E,C,P,M,y){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===Bi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let L=t.update(E),N=E.material;if(Array.isArray(N)){let q=L.groups;for(let H=0,J=q.length;H<J;H++){let W=q[H],rt=N[W.materialIndex];if(rt&&rt.visible){let ct=b(E,rt,M,y);E.onBeforeShadow(n,E,C,P,L,ct,W),n.renderBufferDirect(P,null,L,ct,E,W),E.onAfterShadow(n,E,C,P,L,ct,W)}}}else if(N.visible){let q=b(E,N,M,y);E.onBeforeShadow(n,E,C,P,L,q,null),n.renderBufferDirect(P,null,L,q,E,null),E.onAfterShadow(n,E,C,P,L,q,null)}}let I=E.children;for(let L=0,N=I.length;L<N;L++)x(I[L],C,P,M,y)}function U(E){E.target.removeEventListener("dispose",U);for(let P in c){let M=c[P],y=E.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var My={[Qc]:th,[eh]:sh,[nh]:rh,[Ir]:ih,[th]:Qc,[sh]:eh,[rh]:nh,[ih]:Ir};function wy(n,t){function e(){let z=!1,ft=new ve,Z=null,et=new ve(0,0,0,0);return{setMask:function(gt){Z!==gt&&!z&&(n.colorMask(gt,gt,gt,gt),Z=gt)},setLocked:function(gt){z=gt},setClear:function(gt,pt,Jt,ke,cn){cn===!0&&(gt*=ke,pt*=ke,Jt*=ke),ft.set(gt,pt,Jt,ke),et.equals(ft)===!1&&(n.clearColor(gt,pt,Jt,ke),et.copy(ft))},reset:function(){z=!1,Z=null,et.set(-1,0,0,0)}}}function i(){let z=!1,ft=!1,Z=null,et=null,gt=null;return{setReversed:function(pt){if(ft!==pt){let Jt=t.get("EXT_clip_control");ft?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT);let ke=gt;gt=null,this.setClear(ke)}ft=pt},getReversed:function(){return ft},setTest:function(pt){pt?$(n.DEPTH_TEST):nt(n.DEPTH_TEST)},setMask:function(pt){Z!==pt&&!z&&(n.depthMask(pt),Z=pt)},setFunc:function(pt){if(ft&&(pt=My[pt]),et!==pt){switch(pt){case Qc:n.depthFunc(n.NEVER);break;case th:n.depthFunc(n.ALWAYS);break;case eh:n.depthFunc(n.LESS);break;case Ir:n.depthFunc(n.LEQUAL);break;case nh:n.depthFunc(n.EQUAL);break;case ih:n.depthFunc(n.GEQUAL);break;case sh:n.depthFunc(n.GREATER);break;case rh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}et=pt}},setLocked:function(pt){z=pt},setClear:function(pt){gt!==pt&&(ft&&(pt=1-pt),n.clearDepth(pt),gt=pt)},reset:function(){z=!1,Z=null,et=null,gt=null,ft=!1}}}function s(){let z=!1,ft=null,Z=null,et=null,gt=null,pt=null,Jt=null,ke=null,cn=null;return{setTest:function(pe){z||(pe?$(n.STENCIL_TEST):nt(n.STENCIL_TEST))},setMask:function(pe){ft!==pe&&!z&&(n.stencilMask(pe),ft=pe)},setFunc:function(pe,si,Di){(Z!==pe||et!==si||gt!==Di)&&(n.stencilFunc(pe,si,Di),Z=pe,et=si,gt=Di)},setOp:function(pe,si,Di){(pt!==pe||Jt!==si||ke!==Di)&&(n.stencilOp(pe,si,Di),pt=pe,Jt=si,ke=Di)},setLocked:function(pe){z=pe},setClear:function(pe){cn!==pe&&(n.clearStencil(pe),cn=pe)},reset:function(){z=!1,ft=null,Z=null,et=null,gt=null,pt=null,Jt=null,ke=null,cn=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,w=null,b=null,x=null,U=null,E=null,C=new Wt(0,0,0),P=0,M=!1,y=null,A=null,I=null,L=null,N=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,J=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=J>=2);let rt=null,ct={},st=n.getParameter(n.SCISSOR_BOX),Dt=n.getParameter(n.VIEWPORT),wt=new ve().fromArray(st),O=new ve().fromArray(Dt);function G(z,ft,Z,et){let gt=new Uint8Array(4),pt=n.createTexture();n.bindTexture(z,pt),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Jt=0;Jt<Z;Jt++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(ft,0,n.RGBA,1,1,et,0,n.RGBA,n.UNSIGNED_BYTE,gt):n.texImage2D(ft+Jt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,gt);return pt}let tt={};tt[n.TEXTURE_2D]=G(n.TEXTURE_2D,n.TEXTURE_2D,1),tt[n.TEXTURE_CUBE_MAP]=G(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[n.TEXTURE_2D_ARRAY]=G(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),tt[n.TEXTURE_3D]=G(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(n.DEPTH_TEST),o.setFunc(Ir),Yt(!1),bt(Bf),$(n.CULL_FACE),k(gs);function $(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function nt(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function St(z,ft){return u[z]!==ft?(n.bindFramebuffer(z,ft),u[z]=ft,z===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ft),z===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ft),!0):!1}function Vt(z,ft){let Z=p,et=!1;if(z){Z=f.get(ft),Z===void 0&&(Z=[],f.set(ft,Z));let gt=z.textures;if(Z.length!==gt.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let pt=0,Jt=gt.length;pt<Jt;pt++)Z[pt]=n.COLOR_ATTACHMENT0+pt;Z.length=gt.length,et=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,et=!0);et&&n.drawBuffers(Z)}function _e(z){return g!==z?(n.useProgram(z),g=z,!0):!1}let zt={[zs]:n.FUNC_ADD,[z0]:n.FUNC_SUBTRACT,[k0]:n.FUNC_REVERSE_SUBTRACT};zt[F0]=n.MIN,zt[B0]=n.MAX;let ee={[H0]:n.ZERO,[V0]:n.ONE,[G0]:n.SRC_COLOR,[Kc]:n.SRC_ALPHA,[$0]:n.SRC_ALPHA_SATURATE,[Y0]:n.DST_COLOR,[X0]:n.DST_ALPHA,[W0]:n.ONE_MINUS_SRC_COLOR,[jc]:n.ONE_MINUS_SRC_ALPHA,[Z0]:n.ONE_MINUS_DST_COLOR,[q0]:n.ONE_MINUS_DST_ALPHA,[J0]:n.CONSTANT_COLOR,[K0]:n.ONE_MINUS_CONSTANT_COLOR,[j0]:n.CONSTANT_ALPHA,[Q0]:n.ONE_MINUS_CONSTANT_ALPHA};function k(z,ft,Z,et,gt,pt,Jt,ke,cn,pe){if(z===gs){_===!0&&(nt(n.BLEND),_=!1);return}if(_===!1&&($(n.BLEND),_=!0),z!==O0){if(z!==m||pe!==M){if((d!==zs||x!==zs)&&(n.blendEquation(n.FUNC_ADD),d=zs,x=zs),pe)switch(z){case Tr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hf:n.blendFunc(n.ONE,n.ONE);break;case Vf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hf:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Vf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}w=null,b=null,U=null,E=null,C.set(0,0,0),P=0,m=z,M=pe}return}gt=gt||ft,pt=pt||Z,Jt=Jt||et,(ft!==d||gt!==x)&&(n.blendEquationSeparate(zt[ft],zt[gt]),d=ft,x=gt),(Z!==w||et!==b||pt!==U||Jt!==E)&&(n.blendFuncSeparate(ee[Z],ee[et],ee[pt],ee[Jt]),w=Z,b=et,U=pt,E=Jt),(ke.equals(C)===!1||cn!==P)&&(n.blendColor(ke.r,ke.g,ke.b,cn),C.copy(ke),P=cn),m=z,M=!1}function Xe(z,ft){z.side===Nn?nt(n.CULL_FACE):$(n.CULL_FACE);let Z=z.side===En;ft&&(Z=!Z),Yt(Z),z.blending===Tr&&z.transparent===!1?k(gs):k(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let et=z.stencilWrite;a.setTest(et),et&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),xe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(z){y!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),y=z)}function bt(z){z!==U0?($(n.CULL_FACE),z!==A&&(z===Bf?n.cullFace(n.BACK):z===N0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):nt(n.CULL_FACE),A=z}function ht(z){z!==I&&(H&&n.lineWidth(z),I=z)}function xe(z,ft,Z){z?($(n.POLYGON_OFFSET_FILL),(L!==ft||N!==Z)&&(n.polygonOffset(ft,Z),L=ft,N=Z)):nt(n.POLYGON_OFFSET_FILL)}function Ut(z){z?$(n.SCISSOR_TEST):nt(n.SCISSOR_TEST)}function R(z){z===void 0&&(z=n.TEXTURE0+q-1),rt!==z&&(n.activeTexture(z),rt=z)}function v(z,ft,Z){Z===void 0&&(rt===null?Z=n.TEXTURE0+q-1:Z=rt);let et=ct[Z];et===void 0&&(et={type:void 0,texture:void 0},ct[Z]=et),(et.type!==z||et.texture!==ft)&&(rt!==Z&&(n.activeTexture(Z),rt=Z),n.bindTexture(z,ft||tt[z]),et.type=z,et.texture=ft)}function V(){let z=ct[rt];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function j(){try{n.compressedTexImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function it(){try{n.compressedTexImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{n.texSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Rt(){try{n.texSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function dt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function re(){try{n.texStorage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function at(){try{n.texStorage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function yt(){try{n.texImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Bt(){try{n.texImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Gt(z){wt.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),wt.copy(z))}function vt(z){O.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),O.copy(z))}function ie(z,ft){let Z=c.get(ft);Z===void 0&&(Z=new WeakMap,c.set(ft,Z));let et=Z.get(z);et===void 0&&(et=n.getUniformBlockIndex(ft,z.name),Z.set(z,et))}function jt(z,ft){let et=c.get(ft).get(z);l.get(ft)!==et&&(n.uniformBlockBinding(ft,et,z.__bindingPointIndex),l.set(ft,et))}function Se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},rt=null,ct={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,w=null,b=null,x=null,U=null,E=null,C=new Wt(0,0,0),P=0,M=!1,y=null,A=null,I=null,L=null,N=null,wt.set(0,0,n.canvas.width,n.canvas.height),O.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:nt,bindFramebuffer:St,drawBuffers:Vt,useProgram:_e,setBlending:k,setMaterial:Xe,setFlipSided:Yt,setCullFace:bt,setLineWidth:ht,setPolygonOffset:xe,setScissorTest:Ut,activeTexture:R,bindTexture:v,unbindTexture:V,compressedTexImage2D:j,compressedTexImage3D:it,texImage2D:yt,texImage3D:Bt,updateUBOMapping:ie,uniformBlockBinding:jt,texStorage2D:re,texStorage3D:at,texSubImage2D:K,texSubImage3D:Rt,compressedTexSubImage2D:dt,compressedTexSubImage3D:xt,scissor:Gt,viewport:vt,reset:Se}}function Bd(n,t,e,i){let s=Sy(i);switch(e){case op:return n*t;case lp:return n*t;case cp:return n*t*2;case bu:return n*t/s.components*s.byteLength;case Mu:return n*t/s.components*s.byteLength;case hp:return n*t*2/s.components*s.byteLength;case wu:return n*t*2/s.components*s.byteLength;case ap:return n*t*3/s.components*s.byteLength;case ci:return n*t*4/s.components*s.byteLength;case Su:return n*t*4/s.components*s.byteLength;case ka:case Fa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ba:case Ha:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hh:case fh:return Math.max(n,16)*Math.max(t,8)/4;case ch:case uh:return Math.max(n,8)*Math.max(t,8)/2;case dh:case ph:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case mh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case gh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _h:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case xh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case yh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case vh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case bh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Mh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case wh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Sh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Eh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Th:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ah:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ch:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Rh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Va:case Ph:case Ih:return Math.ceil(n/4)*Math.ceil(t/4)*16;case up:case Lh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Dh:case Uh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sy(n){switch(n){case Gi:case ip:return{byteLength:1,components:1};case Eo:case sp:case Bo:return{byteLength:2,components:1};case yu:case vu:return{byteLength:2,components:4};case Hs:case xu:case Mi:return{byteLength:4,components:1};case rp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Ey(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Nt,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,v){return p?new OffscreenCanvas(R,v):Xa("canvas")}function _(R,v,V){let j=1,it=Ut(R);if((it.width>V||it.height>V)&&(j=V/Math.max(it.width,it.height)),j<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let K=Math.floor(j*it.width),Rt=Math.floor(j*it.height);u===void 0&&(u=g(K,Rt));let dt=v?g(K,Rt):u;return dt.width=K,dt.height=Rt,dt.getContext("2d").drawImage(R,0,0,K,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+K+"x"+Rt+")."),dt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),R;return R}function m(R){return R.generateMipmaps}function d(R){n.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(R,v,V,j,it=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let K=v;if(v===n.RED&&(V===n.FLOAT&&(K=n.R32F),V===n.HALF_FLOAT&&(K=n.R16F),V===n.UNSIGNED_BYTE&&(K=n.R8)),v===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.R8UI),V===n.UNSIGNED_SHORT&&(K=n.R16UI),V===n.UNSIGNED_INT&&(K=n.R32UI),V===n.BYTE&&(K=n.R8I),V===n.SHORT&&(K=n.R16I),V===n.INT&&(K=n.R32I)),v===n.RG&&(V===n.FLOAT&&(K=n.RG32F),V===n.HALF_FLOAT&&(K=n.RG16F),V===n.UNSIGNED_BYTE&&(K=n.RG8)),v===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RG8UI),V===n.UNSIGNED_SHORT&&(K=n.RG16UI),V===n.UNSIGNED_INT&&(K=n.RG32UI),V===n.BYTE&&(K=n.RG8I),V===n.SHORT&&(K=n.RG16I),V===n.INT&&(K=n.RG32I)),v===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RGB8UI),V===n.UNSIGNED_SHORT&&(K=n.RGB16UI),V===n.UNSIGNED_INT&&(K=n.RGB32UI),V===n.BYTE&&(K=n.RGB8I),V===n.SHORT&&(K=n.RGB16I),V===n.INT&&(K=n.RGB32I)),v===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),V===n.UNSIGNED_INT&&(K=n.RGBA32UI),V===n.BYTE&&(K=n.RGBA8I),V===n.SHORT&&(K=n.RGBA16I),V===n.INT&&(K=n.RGBA32I)),v===n.RGB&&V===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),v===n.RGBA){let Rt=it?vl:oe.getTransfer(j);V===n.FLOAT&&(K=n.RGBA32F),V===n.HALF_FLOAT&&(K=n.RGBA16F),V===n.UNSIGNED_BYTE&&(K=Rt===ye?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function x(R,v){let V;return R?v===null||v===Hs||v===Ur?V=n.DEPTH24_STENCIL8:v===Mi?V=n.DEPTH32F_STENCIL8:v===Eo&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Hs||v===Ur?V=n.DEPTH_COMPONENT24:v===Mi?V=n.DEPTH_COMPONENT32F:v===Eo&&(V=n.DEPTH_COMPONENT16),V}function U(R,v){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==On&&R.minFilter!==bi?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function E(R){let v=R.target;v.removeEventListener("dispose",E),P(v),v.isVideoTexture&&h.delete(v)}function C(R){let v=R.target;v.removeEventListener("dispose",C),y(v)}function P(R){let v=i.get(R);if(v.__webglInit===void 0)return;let V=R.source,j=f.get(V);if(j){let it=j[v.__cacheKey];it.usedTimes--,it.usedTimes===0&&M(R),Object.keys(j).length===0&&f.delete(V)}i.remove(R)}function M(R){let v=i.get(R);n.deleteTexture(v.__webglTexture);let V=R.source,j=f.get(V);delete j[v.__cacheKey],o.memory.textures--}function y(R){let v=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let it=0;it<v.__webglFramebuffer[j].length;it++)n.deleteFramebuffer(v.__webglFramebuffer[j][it]);else n.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)n.deleteFramebuffer(v.__webglFramebuffer[j]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let V=R.textures;for(let j=0,it=V.length;j<it;j++){let K=i.get(V[j]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(V[j])}i.remove(R)}let A=0;function I(){A=0}function L(){let R=A;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),A+=1,R}function N(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function q(R,v){let V=i.get(R);if(R.isVideoTexture&&ht(R),R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){let j=R.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(V,R,v);return}}e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+v)}function H(R,v){let V=i.get(R);if(R.version>0&&V.__version!==R.version){O(V,R,v);return}e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+v)}function J(R,v){let V=i.get(R);if(R.version>0&&V.__version!==R.version){O(V,R,v);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+v)}function W(R,v){let V=i.get(R);if(R.version>0&&V.__version!==R.version){G(V,R,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+v)}let rt={[So]:n.REPEAT,[Fs]:n.CLAMP_TO_EDGE,[lh]:n.MIRRORED_REPEAT},ct={[On]:n.NEAREST,[cm]:n.NEAREST_MIPMAP_NEAREST,[la]:n.NEAREST_MIPMAP_LINEAR,[bi]:n.LINEAR,[yc]:n.LINEAR_MIPMAP_NEAREST,[Bs]:n.LINEAR_MIPMAP_LINEAR},st={[dm]:n.NEVER,[ym]:n.ALWAYS,[pm]:n.LESS,[dp]:n.LEQUAL,[mm]:n.EQUAL,[xm]:n.GEQUAL,[gm]:n.GREATER,[_m]:n.NOTEQUAL};function Dt(R,v){if(v.type===Mi&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===bi||v.magFilter===yc||v.magFilter===la||v.magFilter===Bs||v.minFilter===bi||v.minFilter===yc||v.minFilter===la||v.minFilter===Bs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,rt[v.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,rt[v.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,rt[v.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ct[v.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ct[v.minFilter]),v.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,st[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===On||v.minFilter!==la&&v.minFilter!==Bs||v.type===Mi&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function wt(R,v){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",E));let j=v.source,it=f.get(j);it===void 0&&(it={},f.set(j,it));let K=N(v);if(K!==R.__cacheKey){it[K]===void 0&&(it[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),it[K].usedTimes++;let Rt=it[R.__cacheKey];Rt!==void 0&&(it[R.__cacheKey].usedTimes--,Rt.usedTimes===0&&M(v)),R.__cacheKey=K,R.__webglTexture=it[K].texture}return V}function O(R,v,V){let j=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(j=n.TEXTURE_3D);let it=wt(R,v),K=v.source;e.bindTexture(j,R.__webglTexture,n.TEXTURE0+V);let Rt=i.get(K);if(K.version!==Rt.__version||it===!0){e.activeTexture(n.TEXTURE0+V);let dt=oe.getPrimaries(oe.workingColorSpace),xt=v.colorSpace===ps?null:oe.getPrimaries(v.colorSpace),re=v.colorSpace===ps||dt===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let at=_(v.image,!1,s.maxTextureSize);at=xe(v,at);let yt=r.convert(v.format,v.colorSpace),Bt=r.convert(v.type),Gt=b(v.internalFormat,yt,Bt,v.colorSpace,v.isVideoTexture);Dt(j,v);let vt,ie=v.mipmaps,jt=v.isVideoTexture!==!0,Se=Rt.__version===void 0||it===!0,z=K.dataReady,ft=U(v,at);if(v.isDepthTexture)Gt=x(v.format===Nr,v.type),Se&&(jt?e.texStorage2D(n.TEXTURE_2D,1,Gt,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,Gt,at.width,at.height,0,yt,Bt,null));else if(v.isDataTexture)if(ie.length>0){jt&&Se&&e.texStorage2D(n.TEXTURE_2D,ft,Gt,ie[0].width,ie[0].height);for(let Z=0,et=ie.length;Z<et;Z++)vt=ie[Z],jt?z&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,vt.width,vt.height,yt,Bt,vt.data):e.texImage2D(n.TEXTURE_2D,Z,Gt,vt.width,vt.height,0,yt,Bt,vt.data);v.generateMipmaps=!1}else jt?(Se&&e.texStorage2D(n.TEXTURE_2D,ft,Gt,at.width,at.height),z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,at.width,at.height,yt,Bt,at.data)):e.texImage2D(n.TEXTURE_2D,0,Gt,at.width,at.height,0,yt,Bt,at.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){jt&&Se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ft,Gt,ie[0].width,ie[0].height,at.depth);for(let Z=0,et=ie.length;Z<et;Z++)if(vt=ie[Z],v.format!==ci)if(yt!==null)if(jt){if(z)if(v.layerUpdates.size>0){let gt=Bd(vt.width,vt.height,v.format,v.type);for(let pt of v.layerUpdates){let Jt=vt.data.subarray(pt*gt/vt.data.BYTES_PER_ELEMENT,(pt+1)*gt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,pt,vt.width,vt.height,1,yt,Jt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,vt.width,vt.height,at.depth,yt,vt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,Gt,vt.width,vt.height,at.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else jt?z&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,vt.width,vt.height,at.depth,yt,Bt,vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Z,Gt,vt.width,vt.height,at.depth,0,yt,Bt,vt.data)}else{jt&&Se&&e.texStorage2D(n.TEXTURE_2D,ft,Gt,ie[0].width,ie[0].height);for(let Z=0,et=ie.length;Z<et;Z++)vt=ie[Z],v.format!==ci?yt!==null?jt?z&&e.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,vt.width,vt.height,yt,vt.data):e.compressedTexImage2D(n.TEXTURE_2D,Z,Gt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?z&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,vt.width,vt.height,yt,Bt,vt.data):e.texImage2D(n.TEXTURE_2D,Z,Gt,vt.width,vt.height,0,yt,Bt,vt.data)}else if(v.isDataArrayTexture)if(jt){if(Se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ft,Gt,at.width,at.height,at.depth),z)if(v.layerUpdates.size>0){let Z=Bd(at.width,at.height,v.format,v.type);for(let et of v.layerUpdates){let gt=at.data.subarray(et*Z/at.data.BYTES_PER_ELEMENT,(et+1)*Z/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,at.width,at.height,1,yt,Bt,gt)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,yt,Bt,at.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Gt,at.width,at.height,at.depth,0,yt,Bt,at.data);else if(v.isData3DTexture)jt?(Se&&e.texStorage3D(n.TEXTURE_3D,ft,Gt,at.width,at.height,at.depth),z&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,yt,Bt,at.data)):e.texImage3D(n.TEXTURE_3D,0,Gt,at.width,at.height,at.depth,0,yt,Bt,at.data);else if(v.isFramebufferTexture){if(Se)if(jt)e.texStorage2D(n.TEXTURE_2D,ft,Gt,at.width,at.height);else{let Z=at.width,et=at.height;for(let gt=0;gt<ft;gt++)e.texImage2D(n.TEXTURE_2D,gt,Gt,Z,et,0,yt,Bt,null),Z>>=1,et>>=1}}else if(ie.length>0){if(jt&&Se){let Z=Ut(ie[0]);e.texStorage2D(n.TEXTURE_2D,ft,Gt,Z.width,Z.height)}for(let Z=0,et=ie.length;Z<et;Z++)vt=ie[Z],jt?z&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,yt,Bt,vt):e.texImage2D(n.TEXTURE_2D,Z,Gt,yt,Bt,vt);v.generateMipmaps=!1}else if(jt){if(Se){let Z=Ut(at);e.texStorage2D(n.TEXTURE_2D,ft,Gt,Z.width,Z.height)}z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,yt,Bt,at)}else e.texImage2D(n.TEXTURE_2D,0,Gt,yt,Bt,at);m(v)&&d(j),Rt.__version=K.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function G(R,v,V){if(v.image.length!==6)return;let j=wt(R,v),it=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+V);let K=i.get(it);if(it.version!==K.__version||j===!0){e.activeTexture(n.TEXTURE0+V);let Rt=oe.getPrimaries(oe.workingColorSpace),dt=v.colorSpace===ps?null:oe.getPrimaries(v.colorSpace),xt=v.colorSpace===ps||Rt===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let re=v.isCompressedTexture||v.image[0].isCompressedTexture,at=v.image[0]&&v.image[0].isDataTexture,yt=[];for(let et=0;et<6;et++)!re&&!at?yt[et]=_(v.image[et],!0,s.maxCubemapSize):yt[et]=at?v.image[et].image:v.image[et],yt[et]=xe(v,yt[et]);let Bt=yt[0],Gt=r.convert(v.format,v.colorSpace),vt=r.convert(v.type),ie=b(v.internalFormat,Gt,vt,v.colorSpace),jt=v.isVideoTexture!==!0,Se=K.__version===void 0||j===!0,z=it.dataReady,ft=U(v,Bt);Dt(n.TEXTURE_CUBE_MAP,v);let Z;if(re){jt&&Se&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ft,ie,Bt.width,Bt.height);for(let et=0;et<6;et++){Z=yt[et].mipmaps;for(let gt=0;gt<Z.length;gt++){let pt=Z[gt];v.format!==ci?Gt!==null?jt?z&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt,0,0,pt.width,pt.height,Gt,pt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt,ie,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt,0,0,pt.width,pt.height,Gt,vt,pt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt,ie,pt.width,pt.height,0,Gt,vt,pt.data)}}}else{if(Z=v.mipmaps,jt&&Se){Z.length>0&&ft++;let et=Ut(yt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ft,ie,et.width,et.height)}for(let et=0;et<6;et++)if(at){jt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,yt[et].width,yt[et].height,Gt,vt,yt[et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ie,yt[et].width,yt[et].height,0,Gt,vt,yt[et].data);for(let gt=0;gt<Z.length;gt++){let Jt=Z[gt].image[et].image;jt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt+1,0,0,Jt.width,Jt.height,Gt,vt,Jt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt+1,ie,Jt.width,Jt.height,0,Gt,vt,Jt.data)}}else{jt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Gt,vt,yt[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ie,Gt,vt,yt[et]);for(let gt=0;gt<Z.length;gt++){let pt=Z[gt];jt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt+1,0,0,Gt,vt,pt.image[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt+1,ie,Gt,vt,pt.image[et])}}}m(v)&&d(n.TEXTURE_CUBE_MAP),K.__version=it.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function tt(R,v,V,j,it,K){let Rt=r.convert(V.format,V.colorSpace),dt=r.convert(V.type),xt=b(V.internalFormat,Rt,dt,V.colorSpace),re=i.get(v),at=i.get(V);if(at.__renderTarget=v,!re.__hasExternalTextures){let yt=Math.max(1,v.width>>K),Bt=Math.max(1,v.height>>K);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,K,xt,yt,Bt,v.depth,0,Rt,dt,null):e.texImage2D(it,K,xt,yt,Bt,0,Rt,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),bt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,it,at.__webglTexture,0,Yt(v)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,it,at.__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function $(R,v,V){if(n.bindRenderbuffer(n.RENDERBUFFER,R),v.depthBuffer){let j=v.depthTexture,it=j&&j.isDepthTexture?j.type:null,K=x(v.stencilBuffer,it),Rt=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=Yt(v);bt(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt,K,v.width,v.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,K,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,K,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Rt,n.RENDERBUFFER,R)}else{let j=v.textures;for(let it=0;it<j.length;it++){let K=j[it],Rt=r.convert(K.format,K.colorSpace),dt=r.convert(K.type),xt=b(K.internalFormat,Rt,dt,K.colorSpace),re=Yt(v);V&&bt(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,re,xt,v.width,v.height):bt(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,re,xt,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,xt,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function nt(R,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(v.depthTexture);j.__renderTarget=v,(!j.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),q(v.depthTexture,0);let it=j.__webglTexture,K=Yt(v);if(v.depthTexture.format===Ar)bt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(v.depthTexture.format===Nr)bt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function St(R){let v=i.get(R),V=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let j=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),j){let it=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,j.removeEventListener("dispose",it)};j.addEventListener("dispose",it),v.__depthDisposeCallback=it}v.__boundDepthTexture=j}if(R.depthTexture&&!v.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");nt(v.__webglFramebuffer,R)}else if(V){v.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[j]),v.__webglDepthbuffer[j]===void 0)v.__webglDepthbuffer[j]=n.createRenderbuffer(),$(v.__webglDepthbuffer[j],R,!1);else{let it=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=v.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,K)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),$(v.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,it)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Vt(R,v,V){let j=i.get(R);v!==void 0&&tt(j.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&St(R)}function _e(R){let v=R.texture,V=i.get(R),j=i.get(v);R.addEventListener("dispose",C);let it=R.textures,K=R.isWebGLCubeRenderTarget===!0,Rt=it.length>1;if(Rt||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=v.version,o.memory.textures++),K){V.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer[dt]=[];for(let xt=0;xt<v.mipmaps.length;xt++)V.__webglFramebuffer[dt][xt]=n.createFramebuffer()}else V.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer=[];for(let dt=0;dt<v.mipmaps.length;dt++)V.__webglFramebuffer[dt]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Rt)for(let dt=0,xt=it.length;dt<xt;dt++){let re=i.get(it[dt]);re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&bt(R)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let dt=0;dt<it.length;dt++){let xt=it[dt];V.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[dt]);let re=r.convert(xt.format,xt.colorSpace),at=r.convert(xt.type),yt=b(xt.internalFormat,re,at,xt.colorSpace,R.isXRRenderTarget===!0),Bt=Yt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Bt,yt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,V.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),$(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),Dt(n.TEXTURE_CUBE_MAP,v);for(let dt=0;dt<6;dt++)if(v.mipmaps&&v.mipmaps.length>0)for(let xt=0;xt<v.mipmaps.length;xt++)tt(V.__webglFramebuffer[dt][xt],R,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,xt);else tt(V.__webglFramebuffer[dt],R,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(v)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let dt=0,xt=it.length;dt<xt;dt++){let re=it[dt],at=i.get(re);e.bindTexture(n.TEXTURE_2D,at.__webglTexture),Dt(n.TEXTURE_2D,re),tt(V.__webglFramebuffer,R,re,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,0),m(re)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(dt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,j.__webglTexture),Dt(dt,v),v.mipmaps&&v.mipmaps.length>0)for(let xt=0;xt<v.mipmaps.length;xt++)tt(V.__webglFramebuffer[xt],R,v,n.COLOR_ATTACHMENT0,dt,xt);else tt(V.__webglFramebuffer,R,v,n.COLOR_ATTACHMENT0,dt,0);m(v)&&d(dt),e.unbindTexture()}R.depthBuffer&&St(R)}function zt(R){let v=R.textures;for(let V=0,j=v.length;V<j;V++){let it=v[V];if(m(it)){let K=w(R),Rt=i.get(it).__webglTexture;e.bindTexture(K,Rt),d(K),e.unbindTexture()}}}let ee=[],k=[];function Xe(R){if(R.samples>0){if(bt(R)===!1){let v=R.textures,V=R.width,j=R.height,it=n.COLOR_BUFFER_BIT,K=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=i.get(R),dt=v.length>1;if(dt)for(let xt=0;xt<v.length;xt++)e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let xt=0;xt<v.length;xt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[xt]);let re=i.get(v[xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,re,0)}n.blitFramebuffer(0,0,V,j,0,0,V,j,it,n.NEAREST),l===!0&&(ee.length=0,k.length=0,ee.push(n.COLOR_ATTACHMENT0+xt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ee.push(K),k.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,k)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ee))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let xt=0;xt<v.length;xt++){e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[xt]);let re=i.get(v[xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,re,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let v=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Yt(R){return Math.min(s.maxSamples,R.samples)}function bt(R){let v=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ht(R){let v=o.render.frame;h.get(R)!==v&&(h.set(R,v),R.update())}function xe(R,v){let V=R.colorSpace,j=R.format,it=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==Br&&V!==ps&&(oe.getTransfer(V)===ye?(j!==ci||it!==Gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),v}function Ut(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=I,this.setTexture2D=q,this.setTexture2DArray=H,this.setTexture3D=J,this.setTextureCube=W,this.rebindTextures=Vt,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=zt,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=bt}function Ty(n,t){function e(i,s=ps){let r,o=oe.getTransfer(s);if(i===Gi)return n.UNSIGNED_BYTE;if(i===yu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===rp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ip)return n.BYTE;if(i===sp)return n.SHORT;if(i===Eo)return n.UNSIGNED_SHORT;if(i===xu)return n.INT;if(i===Hs)return n.UNSIGNED_INT;if(i===Mi)return n.FLOAT;if(i===Bo)return n.HALF_FLOAT;if(i===op)return n.ALPHA;if(i===ap)return n.RGB;if(i===ci)return n.RGBA;if(i===lp)return n.LUMINANCE;if(i===cp)return n.LUMINANCE_ALPHA;if(i===Ar)return n.DEPTH_COMPONENT;if(i===Nr)return n.DEPTH_STENCIL;if(i===bu)return n.RED;if(i===Mu)return n.RED_INTEGER;if(i===hp)return n.RG;if(i===wu)return n.RG_INTEGER;if(i===Su)return n.RGBA_INTEGER;if(i===ka||i===Fa||i===Ba||i===Ha)if(o===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ch||i===hh||i===uh||i===fh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ch)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===uh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===dh||i===ph||i===mh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===dh||i===ph)return o===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===mh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===gh||i===_h||i===xh||i===yh||i===vh||i===bh||i===Mh||i===wh||i===Sh||i===Eh||i===Th||i===Ah||i===Ch||i===Rh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===gh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_h)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Sh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Eh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Th)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ah)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ch)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rh)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Va||i===Ph||i===Ih)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Va)return o===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ph)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ih)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===up||i===Lh||i===Dh||i===Uh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Va)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Lh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Dh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Uh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ur?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var $h=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},He=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ay={type:"move"},wo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),d=this._getHandJoint(c,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ay)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new He;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Cy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ry=`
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

}`,Jh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Tn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ei({vertexShader:Cy,fragmentShader:Ry,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new zr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kh=class extends Wi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,_=new Jh,m=e.getContextAttributes(),d=null,w=null,b=[],x=[],U=new Nt,E=null,C=new nn;C.viewport=new ve;let P=new nn;P.viewport=new ve;let M=[C,P],y=new $h,A=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let G=b[O];return G===void 0&&(G=new wo,b[O]=G),G.getTargetRaySpace()},this.getControllerGrip=function(O){let G=b[O];return G===void 0&&(G=new wo,b[O]=G),G.getGripSpace()},this.getHand=function(O){let G=b[O];return G===void 0&&(G=new wo,b[O]=G),G.getHandSpace()};function L(O){let G=x.indexOf(O.inputSource);if(G===-1)return;let tt=b[G];tt!==void 0&&(tt.update(O.inputSource,O.frame,c||o),tt.dispatchEvent({type:O.type,data:O.inputSource}))}function N(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",q);for(let O=0;O<b.length;O++){let G=x[O];G!==null&&(x[O]=null,b[O].disconnect(G))}A=null,I=null,_.reset(),t.setRenderTarget(d),p=null,f=null,u=null,s=null,w=null,wt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",N),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(U),s.renderState.layers===void 0){let G={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,G),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Xi(p.framebufferWidth,p.framebufferHeight,{format:ci,type:Gi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let G=null,tt=null,$=null;m.depth&&($=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,G=m.stencil?Nr:Ar,tt=m.stencil?Ur:Hs);let nt={colorFormat:e.RGBA8,depthFormat:$,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(nt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new Xi(f.textureWidth,f.textureHeight,{format:ci,type:Gi,depthTexture:new tl(f.textureWidth,f.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),wt.setContext(s),wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(O){for(let G=0;G<O.removed.length;G++){let tt=O.removed[G],$=x.indexOf(tt);$>=0&&(x[$]=null,b[$].disconnect(tt))}for(let G=0;G<O.added.length;G++){let tt=O.added[G],$=x.indexOf(tt);if($===-1){for(let St=0;St<b.length;St++)if(St>=x.length){x.push(tt),$=St;break}else if(x[St]===null){x[St]=tt,$=St;break}if($===-1)break}let nt=b[$];nt&&nt.connect(tt)}}let H=new D,J=new D;function W(O,G,tt){H.setFromMatrixPosition(G.matrixWorld),J.setFromMatrixPosition(tt.matrixWorld);let $=H.distanceTo(J),nt=G.projectionMatrix.elements,St=tt.projectionMatrix.elements,Vt=nt[14]/(nt[10]-1),_e=nt[14]/(nt[10]+1),zt=(nt[9]+1)/nt[5],ee=(nt[9]-1)/nt[5],k=(nt[8]-1)/nt[0],Xe=(St[8]+1)/St[0],Yt=Vt*k,bt=Vt*Xe,ht=$/(-k+Xe),xe=ht*-k;if(G.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(xe),O.translateZ(ht),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),nt[10]===-1)O.projectionMatrix.copy(G.projectionMatrix),O.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let Ut=Vt+ht,R=_e+ht,v=Yt-xe,V=bt+($-xe),j=zt*_e/R*Ut,it=ee*_e/R*Ut;O.projectionMatrix.makePerspective(v,V,j,it,Ut,R),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function rt(O,G){G===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(G.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let G=O.near,tt=O.far;_.texture!==null&&(_.depthNear>0&&(G=_.depthNear),_.depthFar>0&&(tt=_.depthFar)),y.near=P.near=C.near=G,y.far=P.far=C.far=tt,(A!==y.near||I!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),A=y.near,I=y.far),C.layers.mask=O.layers.mask|2,P.layers.mask=O.layers.mask|4,y.layers.mask=C.layers.mask|P.layers.mask;let $=O.parent,nt=y.cameras;rt(y,$);for(let St=0;St<nt.length;St++)rt(nt[St],$);nt.length===2?W(y,C,P):y.projectionMatrix.copy(C.projectionMatrix),ct(O,y,$)};function ct(O,G,tt){tt===null?O.matrix.copy(G.matrixWorld):(O.matrix.copy(tt.matrixWorld),O.matrix.invert(),O.matrix.multiply(G.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(G.projectionMatrix),O.projectionMatrixInverse.copy(G.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=To*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(O){l=O,f!==null&&(f.fixedFoveation=O),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=O)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let st=null;function Dt(O,G){if(h=G.getViewerPose(c||o),g=G,h!==null){let tt=h.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let $=!1;tt.length!==y.cameras.length&&(y.cameras.length=0,$=!0);for(let St=0;St<tt.length;St++){let Vt=tt[St],_e=null;if(p!==null)_e=p.getViewport(Vt);else{let ee=u.getViewSubImage(f,Vt);_e=ee.viewport,St===0&&(t.setRenderTargetTextures(w,ee.colorTexture,f.ignoreDepthValues?void 0:ee.depthStencilTexture),t.setRenderTarget(w))}let zt=M[St];zt===void 0&&(zt=new nn,zt.layers.enable(St),zt.viewport=new ve,M[St]=zt),zt.matrix.fromArray(Vt.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(Vt.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(_e.x,_e.y,_e.width,_e.height),St===0&&(y.matrix.copy(zt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),$===!0&&y.cameras.push(zt)}let nt=s.enabledFeatures;if(nt&&nt.includes("depth-sensing")){let St=u.getDepthInformation(tt[0]);St&&St.isValid&&St.texture&&_.init(t,St,s.renderState)}}for(let tt=0;tt<b.length;tt++){let $=x[tt],nt=b[tt];$!==null&&nt!==void 0&&nt.update($,G,c||o)}st&&st(O,G),G.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:G}),g=null}let wt=new _p;wt.setAnimationLoop(Dt),this.setAnimationLoop=function(O){st=O},this.dispose=function(){}}},Ns=new Zn,Py=new ne;function Iy(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,gp(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,w,b,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,x)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,w,b):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===En&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===En&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let w=t.get(d),b=w.envMap,x=w.envMapRotation;b&&(m.envMap.value=b,Ns.copy(x),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),m.envMapRotation.value.setFromMatrix4(Py.makeRotationFromEuler(Ns)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,w,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*w,m.scale.value=b*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,w){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===En&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){let w=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ly(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,b){let x=b.program;i.uniformBlockBinding(w,x)}function c(w,b){let x=s[w.id];x===void 0&&(g(w),x=h(w),s[w.id]=x,w.addEventListener("dispose",m));let U=b.program;i.updateUBOMapping(w,U);let E=t.render.frame;r[w.id]!==E&&(f(w),r[w.id]=E)}function h(w){let b=u();w.__bindingPointIndex=b;let x=n.createBuffer(),U=w.__size,E=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,U,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,x),x}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let b=s[w.id],x=w.uniforms,U=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let E=0,C=x.length;E<C;E++){let P=Array.isArray(x[E])?x[E]:[x[E]];for(let M=0,y=P.length;M<y;M++){let A=P[M];if(p(A,E,M,U)===!0){let I=A.__offset,L=Array.isArray(A.value)?A.value:[A.value],N=0;for(let q=0;q<L.length;q++){let H=L[q],J=_(H);typeof H=="number"||typeof H=="boolean"?(A.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,I+N,A.__data)):H.isMatrix3?(A.__data[0]=H.elements[0],A.__data[1]=H.elements[1],A.__data[2]=H.elements[2],A.__data[3]=0,A.__data[4]=H.elements[3],A.__data[5]=H.elements[4],A.__data[6]=H.elements[5],A.__data[7]=0,A.__data[8]=H.elements[6],A.__data[9]=H.elements[7],A.__data[10]=H.elements[8],A.__data[11]=0):(H.toArray(A.__data,N),N+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(w,b,x,U){let E=w.value,C=b+"_"+x;if(U[C]===void 0)return typeof E=="number"||typeof E=="boolean"?U[C]=E:U[C]=E.clone(),!0;{let P=U[C];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return U[C]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function g(w){let b=w.uniforms,x=0,U=16;for(let C=0,P=b.length;C<P;C++){let M=Array.isArray(b[C])?b[C]:[b[C]];for(let y=0,A=M.length;y<A;y++){let I=M[y],L=Array.isArray(I.value)?I.value:[I.value];for(let N=0,q=L.length;N<q;N++){let H=L[N],J=_(H),W=x%U,rt=W%J.boundary,ct=W+rt;x+=rt,ct!==0&&U-ct<J.storage&&(x+=U-ct),I.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=J.storage}}}let E=x%U;return E>0&&(x+=U-E),w.__size=x,w.__cache={},this}function _(w){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function m(w){let b=w.target;b.removeEventListener("dispose",m);let x=o.indexOf(b.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(let w in s)n.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Ro=class{constructor(t={}){let{canvas:e=Om(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,d=null,w=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=wn,this.toneMapping=_s,this.toneMappingExposure=1;let x=this,U=!1,E=0,C=0,P=null,M=-1,y=null,A=new ve,I=new ve,L=null,N=new Wt(0),q=0,H=e.width,J=e.height,W=1,rt=null,ct=null,st=new ve(0,0,H,J),Dt=new ve(0,0,H,J),wt=!1,O=new Co,G=!1,tt=!1,$=new ne,nt=new ne,St=new D,Vt=new ve,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zt=!1;function ee(){return P===null?W:1}let k=i;function Xe(S,F){return e.getContext(S,F)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),k===null){let F="webgl2";if(k=Xe(F,S),k===null)throw Xe(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Yt,bt,ht,xe,Ut,R,v,V,j,it,K,Rt,dt,xt,re,at,yt,Bt,Gt,vt,ie,jt,Se,z;function ft(){Yt=new Z_(k),Yt.init(),jt=new Ty(k,Yt),bt=new V_(k,Yt,t,jt),ht=new wy(k,Yt),bt.reverseDepthBuffer&&f&&ht.buffers.depth.setReversed(!0),xe=new K_(k),Ut=new hy,R=new Ey(k,Yt,ht,Ut,bt,jt,xe),v=new W_(x),V=new Y_(x),j=new sg(k),Se=new B_(k,j),it=new $_(k,j,xe,Se),K=new Q_(k,it,j,xe),Gt=new j_(k,bt,R),at=new G_(Ut),Rt=new cy(x,v,V,Yt,bt,Se,at),dt=new Iy(x,Ut),xt=new fy,re=new xy(Yt),Bt=new F_(x,v,V,ht,K,p,l),yt=new by(x,K,bt),z=new Ly(k,xe,bt,ht),vt=new H_(k,Yt,xe),ie=new J_(k,Yt,xe),xe.programs=Rt.programs,x.capabilities=bt,x.extensions=Yt,x.properties=Ut,x.renderLists=xt,x.shadowMap=yt,x.state=ht,x.info=xe}ft();let Z=new Kh(x,k);this.xr=Z,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let S=Yt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Yt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(S){S!==void 0&&(W=S,this.setSize(H,J,!1))},this.getSize=function(S){return S.set(H,J)},this.setSize=function(S,F,X=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=S,J=F,e.width=Math.floor(S*W),e.height=Math.floor(F*W),X===!0&&(e.style.width=S+"px",e.style.height=F+"px"),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(H*W,J*W).floor()},this.setDrawingBufferSize=function(S,F,X){H=S,J=F,W=X,e.width=Math.floor(S*X),e.height=Math.floor(F*X),this.setViewport(0,0,S,F)},this.getCurrentViewport=function(S){return S.copy(A)},this.getViewport=function(S){return S.copy(st)},this.setViewport=function(S,F,X,Y){S.isVector4?st.set(S.x,S.y,S.z,S.w):st.set(S,F,X,Y),ht.viewport(A.copy(st).multiplyScalar(W).round())},this.getScissor=function(S){return S.copy(Dt)},this.setScissor=function(S,F,X,Y){S.isVector4?Dt.set(S.x,S.y,S.z,S.w):Dt.set(S,F,X,Y),ht.scissor(I.copy(Dt).multiplyScalar(W).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(S){ht.setScissorTest(wt=S)},this.setOpaqueSort=function(S){rt=S},this.setTransparentSort=function(S){ct=S},this.getClearColor=function(S){return S.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor.apply(Bt,arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha.apply(Bt,arguments)},this.clear=function(S=!0,F=!0,X=!0){let Y=0;if(S){let B=!1;if(P!==null){let lt=P.texture.format;B=lt===Su||lt===wu||lt===Mu}if(B){let lt=P.texture.type,mt=lt===Gi||lt===Hs||lt===Eo||lt===Ur||lt===yu||lt===vu,Et=Bt.getClearColor(),Tt=Bt.getClearAlpha(),Zt=Et.r,Kt=Et.g,At=Et.b;mt?(g[0]=Zt,g[1]=Kt,g[2]=At,g[3]=Tt,k.clearBufferuiv(k.COLOR,0,g)):(_[0]=Zt,_[1]=Kt,_[2]=At,_[3]=Tt,k.clearBufferiv(k.COLOR,0,_))}else Y|=k.COLOR_BUFFER_BIT}F&&(Y|=k.DEPTH_BUFFER_BIT),X&&(Y|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),xt.dispose(),re.dispose(),Ut.dispose(),v.dispose(),V.dispose(),K.dispose(),Se.dispose(),z.dispose(),Rt.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Lf),Z.removeEventListener("sessionend",Df),Rs.stop()};function et(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;let S=xe.autoReset,F=yt.enabled,X=yt.autoUpdate,Y=yt.needsUpdate,B=yt.type;ft(),xe.autoReset=S,yt.enabled=F,yt.autoUpdate=X,yt.needsUpdate=Y,yt.type=B}function pt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Jt(S){let F=S.target;F.removeEventListener("dispose",Jt),ke(F)}function ke(S){cn(S),Ut.remove(S)}function cn(S){let F=Ut.get(S).programs;F!==void 0&&(F.forEach(function(X){Rt.releaseProgram(X)}),S.isShaderMaterial&&Rt.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,X,Y,B,lt){F===null&&(F=_e);let mt=B.isMesh&&B.matrixWorld.determinant()<0,Et=R0(S,F,X,Y,B);ht.setMaterial(Y,mt);let Tt=X.index,Zt=1;if(Y.wireframe===!0){if(Tt=it.getWireframeAttribute(X),Tt===void 0)return;Zt=2}let Kt=X.drawRange,At=X.attributes.position,le=Kt.start*Zt,Ee=(Kt.start+Kt.count)*Zt;lt!==null&&(le=Math.max(le,lt.start*Zt),Ee=Math.min(Ee,(lt.start+lt.count)*Zt)),Tt!==null?(le=Math.max(le,0),Ee=Math.min(Ee,Tt.count)):At!=null&&(le=Math.max(le,0),Ee=Math.min(Ee,At.count));let Te=Ee-le;if(Te<0||Te===1/0)return;Se.setup(B,Y,Et,X,Tt);let Mn,ue=vt;if(Tt!==null&&(Mn=j.get(Tt),ue=ie,ue.setIndex(Mn)),B.isMesh)Y.wireframe===!0?(ht.setLineWidth(Y.wireframeLinewidth*ee()),ue.setMode(k.LINES)):ue.setMode(k.TRIANGLES);else if(B.isLine){let Pt=Y.linewidth;Pt===void 0&&(Pt=1),ht.setLineWidth(Pt*ee()),B.isLineSegments?ue.setMode(k.LINES):B.isLineLoop?ue.setMode(k.LINE_LOOP):ue.setMode(k.LINE_STRIP)}else B.isPoints?ue.setMode(k.POINTS):B.isSprite&&ue.setMode(k.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ue.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Yt.get("WEBGL_multi_draw"))ue.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Pt=B._multiDrawStarts,Ui=B._multiDrawCounts,fe=B._multiDrawCount,ri=Tt?j.get(Tt).bytesPerElement:1,ar=Ut.get(Y).currentProgram.getUniforms();for(let Ln=0;Ln<fe;Ln++)ar.setValue(k,"_gl_DrawID",Ln),ue.render(Pt[Ln]/ri,Ui[Ln])}else if(B.isInstancedMesh)ue.renderInstances(le,Te,B.count);else if(X.isInstancedBufferGeometry){let Pt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ui=Math.min(X.instanceCount,Pt);ue.renderInstances(le,Te,Ui)}else ue.render(le,Te)};function pe(S,F,X){S.transparent===!0&&S.side===Nn&&S.forceSinglePass===!1?(S.side=En,S.needsUpdate=!0,aa(S,F,X),S.side=wi,S.needsUpdate=!0,aa(S,F,X),S.side=Nn):aa(S,F,X)}this.compile=function(S,F,X=null){X===null&&(X=S),d=re.get(X),d.init(F),b.push(d),X.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),S!==X&&S.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),d.setupLights();let Y=new Set;return S.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let lt=B.material;if(lt)if(Array.isArray(lt))for(let mt=0;mt<lt.length;mt++){let Et=lt[mt];pe(Et,X,B),Y.add(Et)}else pe(lt,X,B),Y.add(lt)}),b.pop(),d=null,Y},this.compileAsync=function(S,F,X=null){let Y=this.compile(S,F,X);return new Promise(B=>{function lt(){if(Y.forEach(function(mt){Ut.get(mt).currentProgram.isReady()&&Y.delete(mt)}),Y.size===0){B(S);return}setTimeout(lt,10)}Yt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let si=null;function Di(S){si&&si(S)}function Lf(){Rs.stop()}function Df(){Rs.start()}let Rs=new _p;Rs.setAnimationLoop(Di),typeof self<"u"&&Rs.setContext(self),this.setAnimationLoop=function(S){si=S,Z.setAnimationLoop(S),S===null?Rs.stop():Rs.start()},Z.addEventListener("sessionstart",Lf),Z.addEventListener("sessionend",Df),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(F),F=Z.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,F,P),d=re.get(S,b.length),d.init(F),b.push(d),nt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),O.setFromProjectionMatrix(nt),tt=this.localClippingEnabled,G=at.init(this.clippingPlanes,tt),m=xt.get(S,w.length),m.init(),w.push(m),Z.enabled===!0&&Z.isPresenting===!0){let lt=x.xr.getDepthSensingMesh();lt!==null&&xc(lt,F,-1/0,x.sortObjects)}xc(S,F,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(rt,ct),zt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,zt&&Bt.addToRenderList(m,S),this.info.render.frame++,G===!0&&at.beginShadows();let X=d.state.shadowsArray;yt.render(X,S,F),G===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,B=m.transmissive;if(d.setupLights(),F.isArrayCamera){let lt=F.cameras;if(B.length>0)for(let mt=0,Et=lt.length;mt<Et;mt++){let Tt=lt[mt];Nf(Y,B,S,Tt)}zt&&Bt.render(S);for(let mt=0,Et=lt.length;mt<Et;mt++){let Tt=lt[mt];Uf(m,S,Tt,Tt.viewport)}}else B.length>0&&Nf(Y,B,S,F),zt&&Bt.render(S),Uf(m,S,F);P!==null&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(x,S,F),Se.resetDefaultState(),M=-1,y=null,b.pop(),b.length>0?(d=b[b.length-1],G===!0&&at.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function xc(S,F,X,Y){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)d.pushLight(S),S.castShadow&&d.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||O.intersectsSprite(S)){Y&&Vt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(nt);let mt=K.update(S),Et=S.material;Et.visible&&m.push(S,mt,Et,X,Vt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||O.intersectsObject(S))){let mt=K.update(S),Et=S.material;if(Y&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Vt.copy(S.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Vt.copy(mt.boundingSphere.center)),Vt.applyMatrix4(S.matrixWorld).applyMatrix4(nt)),Array.isArray(Et)){let Tt=mt.groups;for(let Zt=0,Kt=Tt.length;Zt<Kt;Zt++){let At=Tt[Zt],le=Et[At.materialIndex];le&&le.visible&&m.push(S,mt,le,X,Vt.z,At)}}else Et.visible&&m.push(S,mt,Et,X,Vt.z,null)}}let lt=S.children;for(let mt=0,Et=lt.length;mt<Et;mt++)xc(lt[mt],F,X,Y)}function Uf(S,F,X,Y){let B=S.opaque,lt=S.transmissive,mt=S.transparent;d.setupLightsView(X),G===!0&&at.setGlobalState(x.clippingPlanes,X),Y&&ht.viewport(A.copy(Y)),B.length>0&&oa(B,F,X),lt.length>0&&oa(lt,F,X),mt.length>0&&oa(mt,F,X),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Nf(S,F,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Y.id]===void 0&&(d.state.transmissionRenderTarget[Y.id]=new Xi(1,1,{generateMipmaps:!0,type:Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float")?Bo:Gi,minFilter:Bs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));let lt=d.state.transmissionRenderTarget[Y.id],mt=Y.viewport||A;lt.setSize(mt.z,mt.w);let Et=x.getRenderTarget();x.setRenderTarget(lt),x.getClearColor(N),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),zt&&Bt.render(X);let Tt=x.toneMapping;x.toneMapping=_s;let Zt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),d.setupLightsView(Y),G===!0&&at.setGlobalState(x.clippingPlanes,Y),oa(S,X,Y),R.updateMultisampleRenderTarget(lt),R.updateRenderTargetMipmap(lt),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let At=0,le=F.length;At<le;At++){let Ee=F[At],Te=Ee.object,Mn=Ee.geometry,ue=Ee.material,Pt=Ee.group;if(ue.side===Nn&&Te.layers.test(Y.layers)){let Ui=ue.side;ue.side=En,ue.needsUpdate=!0,Of(Te,X,Y,Mn,ue,Pt),ue.side=Ui,ue.needsUpdate=!0,Kt=!0}}Kt===!0&&(R.updateMultisampleRenderTarget(lt),R.updateRenderTargetMipmap(lt))}x.setRenderTarget(Et),x.setClearColor(N,q),Zt!==void 0&&(Y.viewport=Zt),x.toneMapping=Tt}function oa(S,F,X){let Y=F.isScene===!0?F.overrideMaterial:null;for(let B=0,lt=S.length;B<lt;B++){let mt=S[B],Et=mt.object,Tt=mt.geometry,Zt=Y===null?mt.material:Y,Kt=mt.group;Et.layers.test(X.layers)&&Of(Et,F,X,Tt,Zt,Kt)}}function Of(S,F,X,Y,B,lt){S.onBeforeRender(x,F,X,Y,B,lt),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),B.onBeforeRender(x,F,X,Y,S,lt),B.transparent===!0&&B.side===Nn&&B.forceSinglePass===!1?(B.side=En,B.needsUpdate=!0,x.renderBufferDirect(X,F,Y,B,S,lt),B.side=wi,B.needsUpdate=!0,x.renderBufferDirect(X,F,Y,B,S,lt),B.side=Nn):x.renderBufferDirect(X,F,Y,B,S,lt),S.onAfterRender(x,F,X,Y,B,lt)}function aa(S,F,X){F.isScene!==!0&&(F=_e);let Y=Ut.get(S),B=d.state.lights,lt=d.state.shadowsArray,mt=B.state.version,Et=Rt.getParameters(S,B.state,lt,F,X),Tt=Rt.getProgramCacheKey(Et),Zt=Y.programs;Y.environment=S.isMeshStandardMaterial?F.environment:null,Y.fog=F.fog,Y.envMap=(S.isMeshStandardMaterial?V:v).get(S.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,Zt===void 0&&(S.addEventListener("dispose",Jt),Zt=new Map,Y.programs=Zt);let Kt=Zt.get(Tt);if(Kt!==void 0){if(Y.currentProgram===Kt&&Y.lightsStateVersion===mt)return kf(S,Et),Kt}else Et.uniforms=Rt.getUniforms(S),S.onBeforeCompile(Et,x),Kt=Rt.acquireProgram(Et,Tt),Zt.set(Tt,Kt),Y.uniforms=Et.uniforms;let At=Y.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(At.clippingPlanes=at.uniform),kf(S,Et),Y.needsLights=I0(S),Y.lightsStateVersion=mt,Y.needsLights&&(At.ambientLightColor.value=B.state.ambient,At.lightProbe.value=B.state.probe,At.directionalLights.value=B.state.directional,At.directionalLightShadows.value=B.state.directionalShadow,At.spotLights.value=B.state.spot,At.spotLightShadows.value=B.state.spotShadow,At.rectAreaLights.value=B.state.rectArea,At.ltc_1.value=B.state.rectAreaLTC1,At.ltc_2.value=B.state.rectAreaLTC2,At.pointLights.value=B.state.point,At.pointLightShadows.value=B.state.pointShadow,At.hemisphereLights.value=B.state.hemi,At.directionalShadowMap.value=B.state.directionalShadowMap,At.directionalShadowMatrix.value=B.state.directionalShadowMatrix,At.spotShadowMap.value=B.state.spotShadowMap,At.spotLightMatrix.value=B.state.spotLightMatrix,At.spotLightMap.value=B.state.spotLightMap,At.pointShadowMap.value=B.state.pointShadowMap,At.pointShadowMatrix.value=B.state.pointShadowMatrix),Y.currentProgram=Kt,Y.uniformsList=null,Kt}function zf(S){if(S.uniformsList===null){let F=S.currentProgram.getUniforms();S.uniformsList=Pr.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function kf(S,F){let X=Ut.get(S);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function R0(S,F,X,Y,B){F.isScene!==!0&&(F=_e),R.resetTextureUnits();let lt=F.fog,mt=Y.isMeshStandardMaterial?F.environment:null,Et=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Br,Tt=(Y.isMeshStandardMaterial?V:v).get(Y.envMap||mt),Zt=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Kt=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),At=!!X.morphAttributes.position,le=!!X.morphAttributes.normal,Ee=!!X.morphAttributes.color,Te=_s;Y.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Te=x.toneMapping);let Mn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ue=Mn!==void 0?Mn.length:0,Pt=Ut.get(Y),Ui=d.state.lights;if(G===!0&&(tt===!0||S!==y)){let qn=S===y&&Y.id===M;at.setState(Y,S,qn)}let fe=!1;Y.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==Ui.state.version||Pt.outputColorSpace!==Et||B.isBatchedMesh&&Pt.batching===!1||!B.isBatchedMesh&&Pt.batching===!0||B.isBatchedMesh&&Pt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Pt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Pt.instancing===!1||!B.isInstancedMesh&&Pt.instancing===!0||B.isSkinnedMesh&&Pt.skinning===!1||!B.isSkinnedMesh&&Pt.skinning===!0||B.isInstancedMesh&&Pt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Pt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Pt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Pt.instancingMorph===!1&&B.morphTexture!==null||Pt.envMap!==Tt||Y.fog===!0&&Pt.fog!==lt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==at.numPlanes||Pt.numIntersection!==at.numIntersection)||Pt.vertexAlphas!==Zt||Pt.vertexTangents!==Kt||Pt.morphTargets!==At||Pt.morphNormals!==le||Pt.morphColors!==Ee||Pt.toneMapping!==Te||Pt.morphTargetsCount!==ue)&&(fe=!0):(fe=!0,Pt.__version=Y.version);let ri=Pt.currentProgram;fe===!0&&(ri=aa(Y,F,B));let ar=!1,Ln=!1,co=!1,Ae=ri.getUniforms(),yi=Pt.uniforms;if(ht.useProgram(ri.program)&&(ar=!0,Ln=!0,co=!0),Y.id!==M&&(M=Y.id,Ln=!0),ar||y!==S){ht.buffers.depth.getReversed()?($.copy(S.projectionMatrix),km($),Fm($),Ae.setValue(k,"projectionMatrix",$)):Ae.setValue(k,"projectionMatrix",S.projectionMatrix),Ae.setValue(k,"viewMatrix",S.matrixWorldInverse);let os=Ae.map.cameraPosition;os!==void 0&&os.setValue(k,St.setFromMatrixPosition(S.matrixWorld)),bt.logarithmicDepthBuffer&&Ae.setValue(k,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ae.setValue(k,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,Ln=!0,co=!0)}if(B.isSkinnedMesh){Ae.setOptional(k,B,"bindMatrix"),Ae.setOptional(k,B,"bindMatrixInverse");let qn=B.skeleton;qn&&(qn.boneTexture===null&&qn.computeBoneTexture(),Ae.setValue(k,"boneTexture",qn.boneTexture,R))}B.isBatchedMesh&&(Ae.setOptional(k,B,"batchingTexture"),Ae.setValue(k,"batchingTexture",B._matricesTexture,R),Ae.setOptional(k,B,"batchingIdTexture"),Ae.setValue(k,"batchingIdTexture",B._indirectTexture,R),Ae.setOptional(k,B,"batchingColorTexture"),B._colorsTexture!==null&&Ae.setValue(k,"batchingColorTexture",B._colorsTexture,R));let ho=X.morphAttributes;if((ho.position!==void 0||ho.normal!==void 0||ho.color!==void 0)&&Gt.update(B,X,ri),(Ln||Pt.receiveShadow!==B.receiveShadow)&&(Pt.receiveShadow=B.receiveShadow,Ae.setValue(k,"receiveShadow",B.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(yi.envMap.value=Tt,yi.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&F.environment!==null&&(yi.envMapIntensity.value=F.environmentIntensity),Ln&&(Ae.setValue(k,"toneMappingExposure",x.toneMappingExposure),Pt.needsLights&&P0(yi,co),lt&&Y.fog===!0&&dt.refreshFogUniforms(yi,lt),dt.refreshMaterialUniforms(yi,Y,W,J,d.state.transmissionRenderTarget[S.id]),Pr.upload(k,zf(Pt),yi,R)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Pr.upload(k,zf(Pt),yi,R),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ae.setValue(k,"center",B.center),Ae.setValue(k,"modelViewMatrix",B.modelViewMatrix),Ae.setValue(k,"normalMatrix",B.normalMatrix),Ae.setValue(k,"modelMatrix",B.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let qn=Y.uniformsGroups;for(let os=0,as=qn.length;os<as;os++){let Ff=qn[os];z.update(Ff,ri),z.bind(Ff,ri)}}return ri}function P0(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function I0(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,F,X){Ut.get(S.texture).__webglTexture=F,Ut.get(S.depthTexture).__webglTexture=X;let Y=Ut.get(S);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=X===void 0,Y.__autoAllocateDepthBuffer||Yt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,F){let X=Ut.get(S);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(S,F=0,X=0){P=S,E=F,C=X;let Y=!0,B=null,lt=!1,mt=!1;if(S){let Tt=Ut.get(S);if(Tt.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(k.FRAMEBUFFER,null),Y=!1;else if(Tt.__webglFramebuffer===void 0)R.setupRenderTarget(S);else if(Tt.__hasExternalTextures)R.rebindTextures(S,Ut.get(S.texture).__webglTexture,Ut.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let At=S.depthTexture;if(Tt.__boundDepthTexture!==At){if(At!==null&&Ut.has(At)&&(S.width!==At.image.width||S.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(S)}}let Zt=S.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(mt=!0);let Kt=Ut.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Kt[F])?B=Kt[F][X]:B=Kt[F],lt=!0):S.samples>0&&R.useMultisampledRTT(S)===!1?B=Ut.get(S).__webglMultisampledFramebuffer:Array.isArray(Kt)?B=Kt[X]:B=Kt,A.copy(S.viewport),I.copy(S.scissor),L=S.scissorTest}else A.copy(st).multiplyScalar(W).floor(),I.copy(Dt).multiplyScalar(W).floor(),L=wt;if(ht.bindFramebuffer(k.FRAMEBUFFER,B)&&Y&&ht.drawBuffers(S,B),ht.viewport(A),ht.scissor(I),ht.setScissorTest(L),lt){let Tt=Ut.get(S.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,Tt.__webglTexture,X)}else if(mt){let Tt=Ut.get(S.texture),Zt=F||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Tt.__webglTexture,X||0,Zt)}M=-1},this.readRenderTargetPixels=function(S,F,X,Y,B,lt,mt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Ut.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&mt!==void 0&&(Et=Et[mt]),Et){ht.bindFramebuffer(k.FRAMEBUFFER,Et);try{let Tt=S.texture,Zt=Tt.format,Kt=Tt.type;if(!bt.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!bt.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-Y&&X>=0&&X<=S.height-B&&k.readPixels(F,X,Y,B,jt.convert(Zt),jt.convert(Kt),lt)}finally{let Tt=P!==null?Ut.get(P).__webglFramebuffer:null;ht.bindFramebuffer(k.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(S,F,X,Y,B,lt,mt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Ut.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&mt!==void 0&&(Et=Et[mt]),Et){let Tt=S.texture,Zt=Tt.format,Kt=Tt.type;if(!bt.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!bt.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=S.width-Y&&X>=0&&X<=S.height-B){ht.bindFramebuffer(k.FRAMEBUFFER,Et);let At=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,At),k.bufferData(k.PIXEL_PACK_BUFFER,lt.byteLength,k.STREAM_READ),k.readPixels(F,X,Y,B,jt.convert(Zt),jt.convert(Kt),0);let le=P!==null?Ut.get(P).__webglFramebuffer:null;ht.bindFramebuffer(k.FRAMEBUFFER,le);let Ee=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await zm(k,Ee,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,At),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,lt),k.deleteBuffer(At),k.deleteSync(Ee),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,F=null,X=0){S.isTexture!==!0&&(vo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,S=arguments[1]);let Y=Math.pow(2,-X),B=Math.floor(S.image.width*Y),lt=Math.floor(S.image.height*Y),mt=F!==null?F.x:0,Et=F!==null?F.y:0;R.setTexture2D(S,0),k.copyTexSubImage2D(k.TEXTURE_2D,X,0,0,mt,Et,B,lt),ht.unbindTexture()},this.copyTextureToTexture=function(S,F,X=null,Y=null,B=0){S.isTexture!==!0&&(vo("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,S=arguments[1],F=arguments[2],B=arguments[3]||0,X=null);let lt,mt,Et,Tt,Zt,Kt,At,le,Ee,Te=S.isCompressedTexture?S.mipmaps[B]:S.image;X!==null?(lt=X.max.x-X.min.x,mt=X.max.y-X.min.y,Et=X.isBox3?X.max.z-X.min.z:1,Tt=X.min.x,Zt=X.min.y,Kt=X.isBox3?X.min.z:0):(lt=Te.width,mt=Te.height,Et=Te.depth||1,Tt=0,Zt=0,Kt=0),Y!==null?(At=Y.x,le=Y.y,Ee=Y.z):(At=0,le=0,Ee=0);let Mn=jt.convert(F.format),ue=jt.convert(F.type),Pt;F.isData3DTexture?(R.setTexture3D(F,0),Pt=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(R.setTexture2DArray(F,0),Pt=k.TEXTURE_2D_ARRAY):(R.setTexture2D(F,0),Pt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);let Ui=k.getParameter(k.UNPACK_ROW_LENGTH),fe=k.getParameter(k.UNPACK_IMAGE_HEIGHT),ri=k.getParameter(k.UNPACK_SKIP_PIXELS),ar=k.getParameter(k.UNPACK_SKIP_ROWS),Ln=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Te.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Te.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Tt),k.pixelStorei(k.UNPACK_SKIP_ROWS,Zt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Kt);let co=S.isDataArrayTexture||S.isData3DTexture,Ae=F.isDataArrayTexture||F.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let yi=Ut.get(S),ho=Ut.get(F),qn=Ut.get(yi.__renderTarget),os=Ut.get(ho.__renderTarget);ht.bindFramebuffer(k.READ_FRAMEBUFFER,qn.__webglFramebuffer),ht.bindFramebuffer(k.DRAW_FRAMEBUFFER,os.__webglFramebuffer);for(let as=0;as<Et;as++)co&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ut.get(S).__webglTexture,B,Kt+as),S.isDepthTexture?(Ae&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ut.get(F).__webglTexture,B,Ee+as),k.blitFramebuffer(Tt,Zt,lt,mt,At,le,lt,mt,k.DEPTH_BUFFER_BIT,k.NEAREST)):Ae?k.copyTexSubImage3D(Pt,B,At,le,Ee+as,Tt,Zt,lt,mt):k.copyTexSubImage2D(Pt,B,At,le,Ee+as,Tt,Zt,lt,mt);ht.bindFramebuffer(k.READ_FRAMEBUFFER,null),ht.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ae?S.isDataTexture||S.isData3DTexture?k.texSubImage3D(Pt,B,At,le,Ee,lt,mt,Et,Mn,ue,Te.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(Pt,B,At,le,Ee,lt,mt,Et,Mn,Te.data):k.texSubImage3D(Pt,B,At,le,Ee,lt,mt,Et,Mn,ue,Te):S.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,B,At,le,lt,mt,Mn,ue,Te.data):S.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,B,At,le,Te.width,Te.height,Mn,Te.data):k.texSubImage2D(k.TEXTURE_2D,B,At,le,lt,mt,Mn,ue,Te);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ui),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,fe),k.pixelStorei(k.UNPACK_SKIP_PIXELS,ri),k.pixelStorei(k.UNPACK_SKIP_ROWS,ar),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ln),B===0&&F.generateMipmaps&&k.generateMipmap(Pt),ht.unbindTexture()},this.copyTextureToTexture3D=function(S,F,X=null,Y=null,B=0){return S.isTexture!==!0&&(vo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Y=arguments[1]||null,S=arguments[2],F=arguments[3],B=arguments[4]||0),vo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,F,X,Y,B)},this.initRenderTarget=function(S){Ut.get(S).__webglFramebuffer===void 0&&R.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?R.setTextureCube(S,0):S.isData3DTexture?R.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?R.setTexture2DArray(S,0):R.setTexture2D(S,0),ht.unbindTexture()},this.resetState=function(){E=0,C=0,P=null,ht.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var Po=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var jh=class extends Tn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=On,h=On,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var el=class extends zn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Mr=new ne,Hd=new ne,Ra=[],Vd=new hi,Dy=new ne,go=new Ne,_o=new Si,nl=class extends Ne{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new el(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Dy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Mr),Vd.copy(t.boundingBox).applyMatrix4(Mr),this.boundingBox.union(Vd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Mr),_o.copy(t.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(_o)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(go.geometry=this.geometry,go.material=this.material,go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_o.copy(this.boundingSphere),_o.applyMatrix4(i),t.ray.intersectsSphere(_o)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Mr),Hd.multiplyMatrices(i,Mr),go.matrixWorld=Hd,go.raycast(t,Ra);for(let o=0,a=Ra.length;o<a;o++){let l=Ra[o];l.instanceId=r,l.object=this,e.push(l)}Ra.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new el(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new jh(new Float32Array(s*this.count),s,this.count,bu,Mi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var kr=class extends qi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},il=new D,sl=new D,Gd=new ne,xo=new Vs,Pa=new Si,Yc=new D,Wd=new D,Qh=class extends dn{constructor(t=new Qe,e=new kr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)il.fromBufferAttribute(e,s-1),sl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=il.distanceTo(sl);t.setAttribute("lineDistance",new se(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pa.copy(i.boundingSphere),Pa.applyMatrix4(s),Pa.radius+=r,t.ray.intersectsSphere(Pa)===!1)return;Gd.copy(s).invert(),xo.copy(t.ray).applyMatrix4(Gd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){let d=h.getX(_),w=h.getX(_+1),b=Ia(this,t,xo,l,d,w);b&&e.push(b)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(p),d=Ia(this,t,xo,l,_,m);d&&e.push(d)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){let d=Ia(this,t,xo,l,_,_+1);d&&e.push(d)}if(this.isLineLoop){let _=Ia(this,t,xo,l,g-1,p);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ia(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(il.fromBufferAttribute(o,s),sl.fromBufferAttribute(o,r),e.distanceSqToSegment(il,sl,Yc,Wd)>i)return;Yc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Yc);if(!(l<t.near||l>t.far))return{distance:l,point:Wd.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Xd=new D,qd=new D,Io=class extends Qh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Xd.fromBufferAttribute(e,s),qd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Xd.distanceTo(qd);t.setAttribute("lineDistance",new se(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var rl=class extends Tn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Lo=class n extends Qe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,_=[],m=i/2,d=0;w(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(f,3)),this.setAttribute("uv",new se(p,2));function w(){let x=new D,U=new D,E=0,C=(e-t)/i;for(let P=0;P<=r;P++){let M=[],y=P/r,A=y*(e-t)+t;for(let I=0;I<=s;I++){let L=I/s,N=L*l+a,q=Math.sin(N),H=Math.cos(N);U.x=A*q,U.y=-y*i+m,U.z=A*H,u.push(U.x,U.y,U.z),x.set(q,C,H).normalize(),f.push(x.x,x.y,x.z),p.push(L,1-y),M.push(g++)}_.push(M)}for(let P=0;P<s;P++)for(let M=0;M<r;M++){let y=_[M][P],A=_[M+1][P],I=_[M+1][P+1],L=_[M][P+1];(t>0||M!==0)&&(h.push(y,A,L),E+=3),(e>0||M!==r-1)&&(h.push(A,I,L),E+=3)}c.addGroup(d,E,0),d+=E}function b(x){let U=g,E=new Nt,C=new D,P=0,M=x===!0?t:e,y=x===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;let A=g;for(let I=0;I<=s;I++){let N=I/s*l+a,q=Math.cos(N),H=Math.sin(N);C.x=M*H,C.y=m*y,C.z=M*q,u.push(C.x,C.y,C.z),f.push(0,y,0),E.x=q*.5+.5,E.y=H*.5*y+.5,p.push(E.x,E.y),g++}for(let I=0;I<s;I++){let L=U+I,N=A+I;x===!0?h.push(N,N+1,L):h.push(N+1,N,L),P+=3}c.addGroup(d,P,x===!0?1:2),d+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ol=class n extends Lo{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},tu=class n extends Qe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let b=new D,x=new D,U=new D;for(let E=0;E<e.length;E+=3)p(e[E+0],b),p(e[E+1],x),p(e[E+2],U),l(b,x,U,w)}function l(w,b,x,U){let E=U+1,C=[];for(let P=0;P<=E;P++){C[P]=[];let M=w.clone().lerp(x,P/E),y=b.clone().lerp(x,P/E),A=E-P;for(let I=0;I<=A;I++)I===0&&P===E?C[P][I]=M:C[P][I]=M.clone().lerp(y,I/A)}for(let P=0;P<E;P++)for(let M=0;M<2*(E-P)-1;M++){let y=Math.floor(M/2);M%2===0?(f(C[P][y+1]),f(C[P+1][y]),f(C[P][y])):(f(C[P][y+1]),f(C[P+1][y+1]),f(C[P+1][y]))}}function c(w){let b=new D;for(let x=0;x<r.length;x+=3)b.x=r[x+0],b.y=r[x+1],b.z=r[x+2],b.normalize().multiplyScalar(w),r[x+0]=b.x,r[x+1]=b.y,r[x+2]=b.z}function h(){let w=new D;for(let b=0;b<r.length;b+=3){w.x=r[b+0],w.y=r[b+1],w.z=r[b+2];let x=m(w)/2/Math.PI+.5,U=d(w)/Math.PI+.5;o.push(x,1-U)}g(),u()}function u(){for(let w=0;w<o.length;w+=6){let b=o[w+0],x=o[w+2],U=o[w+4],E=Math.max(b,x,U),C=Math.min(b,x,U);E>.9&&C<.1&&(b<.2&&(o[w+0]+=1),x<.2&&(o[w+2]+=1),U<.2&&(o[w+4]+=1))}}function f(w){r.push(w.x,w.y,w.z)}function p(w,b){let x=w*3;b.x=t[x+0],b.y=t[x+1],b.z=t[x+2]}function g(){let w=new D,b=new D,x=new D,U=new D,E=new Nt,C=new Nt,P=new Nt;for(let M=0,y=0;M<r.length;M+=9,y+=6){w.set(r[M+0],r[M+1],r[M+2]),b.set(r[M+3],r[M+4],r[M+5]),x.set(r[M+6],r[M+7],r[M+8]),E.set(o[y+0],o[y+1]),C.set(o[y+2],o[y+3]),P.set(o[y+4],o[y+5]),U.copy(w).add(b).add(x).divideScalar(3);let A=m(U);_(E,y+0,w,A),_(C,y+2,b,A),_(P,y+4,x,A)}}function _(w,b,x,U){U<0&&w.x===1&&(o[b]=w.x-1),x.x===0&&x.z===0&&(o[b]=U/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function d(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var La=new D,Da=new D,Zc=new D,Ua=new ms,al=class extends Qe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Cr*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f={},p=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:_,b:m,c:d}=Ua;if(_.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),d.fromBufferAttribute(a,c[2]),Ua.getNormal(Zc),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(d.x*s)},${Math.round(d.y*s)},${Math.round(d.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let w=0;w<3;w++){let b=(w+1)%3,x=u[w],U=u[b],E=Ua[h[w]],C=Ua[h[b]],P=`${x}_${U}`,M=`${U}_${x}`;M in f&&f[M]?(Zc.dot(f[M].normal)<=r&&(p.push(E.x,E.y,E.z),p.push(C.x,C.y,C.z)),f[M]=null):P in f||(f[P]={index0:c[w],index1:c[b],normal:Zc.clone()})}}for(let g in f)if(f[g]){let{index0:_,index1:m}=f[g];La.fromBufferAttribute(a,_),Da.fromBufferAttribute(a,m),p.push(La.x,La.y,La.z),p.push(Da.x,Da.y,Da.z)}this.setAttribute("position",new se(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var Uy={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Mp(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,p;if(i&&(r=Fy(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let g=e;g<s;g+=e)u=n[g],f=n[g+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return Do(r,o,e,a,l,p,0),o}};function Mp(n,t,e,i,s){let r,o;if(s===Jy(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Yd(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Yd(r,n[r],n[r+1],o);return o&&wl(o,o.next)&&(No(o),o=o.next),o}function Ws(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(wl(e,e.next)||Ue(e.prev,e,e.next)===0)){if(No(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Do(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Wy(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?Oy(n,i,s,r):Ny(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),No(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=zy(Ws(n),t,e),Do(n,t,e,i,s,r,2)):o===2&&ky(n,t,e,i,s,r):Do(Ws(n),t,e,i,s,r,1);break}}}function Ny(n){let t=n.prev,e=n,i=n.next;if(Ue(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,p=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=p&&Er(s,a,r,l,o,c,g.x,g.y)&&Ue(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Oy(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ue(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,p=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,_=a>l?a>c?a:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,d=eu(p,g,t,e,i),w=eu(_,m,t,e,i),b=n.prevZ,x=n.nextZ;for(;b&&b.z>=d&&x&&x.z<=w;){if(b.x>=p&&b.x<=_&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&Er(a,h,l,u,c,f,b.x,b.y)&&Ue(b.prev,b,b.next)>=0||(b=b.prevZ,x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Er(a,h,l,u,c,f,x.x,x.y)&&Ue(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;b&&b.z>=d;){if(b.x>=p&&b.x<=_&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&Er(a,h,l,u,c,f,b.x,b.y)&&Ue(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;x&&x.z<=w;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Er(a,h,l,u,c,f,x.x,x.y)&&Ue(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function zy(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!wl(s,r)&&wp(s,i,i.next,r)&&Uo(s,r)&&Uo(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),No(i),No(i.next),i=n=r),i=i.next}while(i!==n);return Ws(i)}function ky(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Yy(o,a)){let l=Sp(o,a);o=Ws(o,o.next),l=Ws(l,l.next),Do(o,t,e,i,s,r,0),Do(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Fy(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Mp(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(qy(c));for(s.sort(By),r=0;r<s.length;r++)e=Hy(s[r],e);return e}function By(n,t){return n.x-t.x}function Hy(n,t){let e=Vy(n,t);if(!e)return t;let i=Sp(e,n);return Ws(i,i.next),Ws(e,e.next)}function Vy(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Er(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Uo(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Gy(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Gy(n,t){return Ue(n.prev,n,t.prev)<0&&Ue(t.next,n,n.next)<0}function Wy(n,t,e,i){let s=n;do s.z===0&&(s.z=eu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Xy(s)}function Xy(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function eu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function qy(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Er(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Yy(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Zy(n,t)&&(Uo(n,t)&&Uo(t,n)&&$y(n,t)&&(Ue(n.prev,n,t.prev)||Ue(n,t.prev,t))||wl(n,t)&&Ue(n.prev,n,n.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function wl(n,t){return n.x===t.x&&n.y===t.y}function wp(n,t,e,i){let s=Oa(Ue(n,t,e)),r=Oa(Ue(n,t,i)),o=Oa(Ue(e,i,n)),a=Oa(Ue(e,i,t));return!!(s!==r&&o!==a||s===0&&Na(n,e,t)||r===0&&Na(n,i,t)||o===0&&Na(e,n,i)||a===0&&Na(e,t,i))}function Na(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Oa(n){return n>0?1:n<0?-1:0}function Zy(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&wp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Uo(n,t){return Ue(n.prev,n,n.next)<0?Ue(n,t,n.next)>=0&&Ue(n,n.prev,t)>=0:Ue(n,t,n.prev)<0||Ue(n,n.next,t)<0}function $y(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Sp(n,t){let e=new nu(n.i,n.x,n.y),i=new nu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Yd(n,t,e,i){let s=new nu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function No(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function nu(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Jy(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var ll=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Zd(t),$d(i,t);let o=t.length;e.forEach(Zd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,$d(i,e[l]);let a=Uy.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Zd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function $d(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var cl=class n extends tu{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var hl=class n extends Qe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,f=new D,p=[],g=[],_=[],m=[];for(let d=0;d<=i;d++){let w=[],b=d/i,x=0;d===0&&o===0?x=.5/e:d===i&&l===Math.PI&&(x=-.5/e);for(let U=0;U<=e;U++){let E=U/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(E+x,1-b),w.push(c++)}h.push(w)}for(let d=0;d<i;d++)for(let w=0;w<e;w++){let b=h[d][w+1],x=h[d][w],U=h[d+1][w],E=h[d+1][w+1];(d!==0||o>0)&&p.push(b,x,E),(d!==i-1||l<Math.PI)&&p.push(x,U,E)}this.setIndex(p),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ul=class n extends Qe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new D,u=new D,f=new D;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let _=g/s*r,m=p/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,w=(s+1)*p+g;o.push(_,m,w),o.push(m,d,w)}this.setIndex(o),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var fl=class extends qi{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new Wt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var $n=class extends qi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fp,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=_u,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function za(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ky(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Fr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},iu=class extends Fr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wf,endingEnd:Wf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xf:r=t,a=2*e-i;break;case qf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Xf:o=t,l=2*i-e;break;case qf:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),_=g*g,m=_*g,d=-f*m+2*f*_-f*g,w=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,b=(-1-p)*m+(1.5+p)*_+.5*g,x=p*m-p*_;for(let U=0;U!==a;++U)r[U]=d*o[h+U]+w*o[c+U]+b*o[l+U]+x*o[u+U];return r}},su=class extends Fr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},ru=class extends Fr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},fi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=za(e,this.TimeBufferType),this.values=za(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:za(t.times,Array),values:za(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ru(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new su(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new iu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ga:e=this.InterpolantFactoryMethodDiscrete;break;case Nh:e=this.InterpolantFactoryMethodLinear;break;case vc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ga;case this.InterpolantFactoryMethodLinear:return Nh;case this.InterpolantFactoryMethodSmooth:return vc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Ky(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===vc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,p=u+i;for(let g=0;g!==i;++g){let _=e[u+g];if(_!==e[f+g]||_!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let p=0;p!==i;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=Nh;var Xs=class extends fi{constructor(t,e,i){super(t,e,i)}};Xs.prototype.ValueTypeName="bool";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=Ga;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var ou=class extends fi{};ou.prototype.ValueTypeName="color";var au=class extends fi{};au.prototype.ValueTypeName="number";var lu=class extends Fr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)kn.slerpFlat(r,0,o,c-a,o,c,l);return r}},dl=class extends fi{InterpolantFactoryMethodLinear(t){return new lu(this.times,this.values,this.getValueSize(),t)}};dl.prototype.ValueTypeName="quaternion";dl.prototype.InterpolantFactoryMethodSmooth=void 0;var qs=class extends fi{constructor(t,e,i){super(t,e,i)}};qs.prototype.ValueTypeName="string";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=Ga;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var cu=class extends fi{};cu.prototype.ValueTypeName="vector";var hu=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},jy=new hu,uu=class{constructor(t){this.manager=t!==void 0?t:jy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};uu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oo=class extends dn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},zo=class extends Oo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},$c=new ne,Jd=new D,Kd=new D,pl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Co,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Jd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jd),Kd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Kd),e.updateMatrixWorld(),$c.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($c),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply($c)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var jd=new ne,yo=new D,Jc=new D,fu=class extends pl{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Nt(4,2),this._viewportCount=6,this._viewports=[new ve(2,1,1,1),new ve(0,1,1,1),new ve(3,1,1,1),new ve(1,1,1,1),new ve(3,0,1,1),new ve(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),yo.setFromMatrixPosition(t.matrixWorld),i.position.copy(yo),Jc.copy(i.position),Jc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Jc),i.updateMatrixWorld(),s.makeTranslation(-yo.x,-yo.y,-yo.z),jd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jd)}},ml=class extends Oo{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new fu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},du=class extends pl{constructor(){super(new ja(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ko=class extends Oo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new du}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Au="\\[\\]\\.:\\/",Qy=new RegExp("["+Au+"]","g"),Cu="[^"+Au+"]",tv="[^"+Au.replace("\\.","")+"]",ev=/((?:WC+[\/:])*)/.source.replace("WC",Cu),nv=/(WCOD+)?/.source.replace("WCOD",tv),iv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cu),sv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cu),rv=new RegExp("^"+ev+nv+iv+sv+"$"),ov=["material","materials","bones","map"],pu=class{constructor(t,e,i){let s=i||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Re=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qy,"")}static parseTrackName(t){let e=rv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ov.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=pu;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kb=new Float32Array(1);var Qd=new ne,gl=class{constructor(t,e,i=0,s=1/0){this.ray=new Vs(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ao,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Qd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qd),this}intersectObject(t,e=!0,i=[]){return mu(t,this,i,e),i.sort(tp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)mu(t[s],this,i,e);return i.sort(tp),i}};function tp(n,t){return n.distance-t.distance}function mu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)mu(r[o],t,e,!0)}}var Fo=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(fn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var _l=class extends Io{constructor(t=10,e=10,i=4473924,s=8947848){i=new Wt(i),s=new Wt(s);let r=e/2,o=t/e,a=t/2,l=[],c=[];for(let f=0,p=0,g=-a;f<=e;f++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);let _=f===r?i:s;_.toArray(c,p),p+=3,_.toArray(c,p),p+=3,_.toArray(c,p),p+=3,_.toArray(c,p),p+=3}let h=new Qe;h.setAttribute("position",new se(l,3)),h.setAttribute("color",new se(c,3));let u=new kr({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var xl=class extends Wi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Ep={type:"change"},Pu={type:"start"},Ap={type:"end"},El=new Vs,Tp=new Sn,av=Math.cos(70*bl.DEG2RAD),Ze=new D,An=2*Math.PI,be={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ru=1e-6,Tl=class extends xl{constructor(t,e=null){super(t,e),this.state=be.NONE,this.enabled=!0,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Jn.ROTATE,MIDDLE:Jn.DOLLY,RIGHT:Jn.PAN},this.touches={ONE:di.ROTATE,TWO:di.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new kn,this._lastTargetPosition=new D,this._quat=new kn().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Fo,this._sphericalDelta=new Fo,this._scale=1,this._panOffset=new D,this._rotateStart=new Nt,this._rotateEnd=new Nt,this._rotateDelta=new Nt,this._panStart=new Nt,this._panEnd=new Nt,this._panDelta=new Nt,this._dollyStart=new Nt,this._dollyEnd=new Nt,this._dollyDelta=new Nt,this._dollyDirection=new D,this._mouse=new Nt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=cv.bind(this),this._onPointerDown=lv.bind(this),this._onPointerUp=hv.bind(this),this._onContextMenu=_v.bind(this),this._onMouseWheel=dv.bind(this),this._onKeyDown=pv.bind(this),this._onTouchStart=mv.bind(this),this._onTouchMove=gv.bind(this),this._onMouseDown=uv.bind(this),this._onMouseMove=fv.bind(this),this._interceptControlDown=xv.bind(this),this._interceptControlUp=yv.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ep),this.update(),this.state=be.NONE}update(t=null){let e=this.object.position;Ze.copy(e).sub(this.target),Ze.applyQuaternion(this._quat),this._spherical.setFromVector3(Ze),this.autoRotate&&this.state===be.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=An:i>Math.PI&&(i-=An),s<-Math.PI?s+=An:s>Math.PI&&(s-=An),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ze.setFromSpherical(this._spherical),Ze.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ze),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ze.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ze.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(El.origin.copy(this.object.position),El.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(El.direction))<av?this.object.lookAt(this.target):(Tp.setFromNormalAndCoplanarPoint(this.object.up,this.target),El.intersectPlane(Tp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ru||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ru||this._lastTargetPosition.distanceToSquared(this.target)>Ru?(this.dispatchEvent(Ep),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?An/60*this.autoRotateSpeed*t:An/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ze.setFromMatrixColumn(e,0),Ze.multiplyScalar(-t),this._panOffset.add(Ze)}_panUp(t,e){this.screenSpacePanning===!0?Ze.setFromMatrixColumn(e,1):(Ze.setFromMatrixColumn(e,0),Ze.crossVectors(this.object.up,Ze)),Ze.multiplyScalar(t),this._panOffset.add(Ze)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ze.copy(s).sub(this.target);let r=Ze.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(An*this._rotateDelta.x/e.clientHeight),this._rotateUp(An*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(An*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-An*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(An*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-An*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(An*this._rotateDelta.x/e.clientHeight),this._rotateUp(An*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Nt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function lv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function cv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function hv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ap),this.state=be.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function uv(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Jn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=be.DOLLY;break;case Jn.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=be.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=be.ROTATE}break;case Jn.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=be.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=be.PAN}break;default:this.state=be.NONE}this.state!==be.NONE&&this.dispatchEvent(Pu)}function fv(n){switch(this.state){case be.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case be.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case be.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function dv(n){this.enabled===!1||this.enableZoom===!1||this.state!==be.NONE||(n.preventDefault(),this.dispatchEvent(Pu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Ap))}function pv(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function mv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case di.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=be.TOUCH_ROTATE;break;case di.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=be.TOUCH_PAN;break;default:this.state=be.NONE}break;case 2:switch(this.touches.TWO){case di.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=be.TOUCH_DOLLY_PAN;break;case di.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=be.TOUCH_DOLLY_ROTATE;break;default:this.state=be.NONE}break;default:this.state=be.NONE}this.state!==be.NONE&&this.dispatchEvent(Pu)}function gv(n){switch(this._trackPointer(n),this.state){case be.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case be.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case be.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case be.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=be.NONE}}function _v(n){this.enabled!==!1&&n.preventDefault()}function xv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function yv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ho=new D;function Kn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ho.copy(t),Ho[i]=0,Ho.normalize();let c=.5*o/(o+a),h=1-Ho.angleTo(n)/l;return Math.sign(Ho[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Ys=class extends ui{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new D,l=new D,c=new D(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,g=new D,_=.5/s;for(let m=0,d=0;m<h.length;m+=3,d+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/p)){case 0:g.set(1,0,0),f[d+0]=Kn(g,l,"z","y",r,i),f[d+1]=1-Kn(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),f[d+0]=1-Kn(g,l,"z","y",r,i),f[d+1]=1-Kn(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),f[d+0]=1-Kn(g,l,"x","z",r,t),f[d+1]=Kn(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),f[d+0]=1-Kn(g,l,"x","z",r,t),f[d+1]=1-Kn(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),f[d+0]=1-Kn(g,l,"x","y",r,t),f[d+1]=1-Kn(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),f[d+0]=Kn(g,l,"x","y",r,t),f[d+1]=1-Kn(g,l,"y","x",r,e);break}}};var Cp={"rotate-3d":'<path d="m15.194 13.707 3.814 1.86-1.86 3.814" /> <path d="M16.472 7.528A5 10 0 1 0 13 21.798" /> <path d="M21.798 11A10 5 0 1 0 19 15.57" />',armchair:'<path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3" /> <path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z" /> <path d="M5 18v2" /> <path d="M19 18v2" />',"chevron-right":'<path d="m9 18 6-6-6-6" />',"chevron-left":'<path d="m15 18-6-6 6-6" />',"layout-panel-left":'<rect width="7" height="18" x="3" y="3" rx="1" /> <rect width="7" height="7" x="14" y="3" rx="1" /> <rect width="7" height="7" x="14" y="14" rx="1" />',"undo-2":'<path d="M9 14 4 9l5-5" /> <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11" />',"redo-2":'<path d="m15 14 5-5-5-5" /> <path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13" />',house:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /> <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />',trees:'<path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0" /> <path d="M7 16v6" /> <path d="M13 19v3" /> <path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5" />',"door-open":'<path d="M10 21H2" /> <path d="M10 3H7a2 2 0 0 0-2 2v16" /> <path d="M14 12h.01" /> <path d="M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z" /> <path d="M22 21h-3" />',"paint-roller":'<rect width="16" height="6" x="2" y="2" rx="2" /> <path d="M10 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" /> <rect width="4" height="6" x="8" y="16" rx="1" />',"grid-3x3":'<rect width="18" height="18" x="3" y="3" rx="2" /> <path d="M3 9h18" /> <path d="M3 15h18" /> <path d="M9 3v18" /> <path d="M15 3v18" />',sofa:'<path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3" /> <path d="M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z" /> <path d="M4 18v2" /> <path d="M20 18v2" /> <path d="M12 4v9" />',"brick-wall":'<rect width="18" height="18" x="3" y="3" rx="2" /> <path d="M12 9v6" /> <path d="M16 15v6" /> <path d="M16 3v6" /> <path d="M3 15h18" /> <path d="M3 9h18" /> <path d="M8 15v6" /> <path d="M8 3v6" />',tent:'<path d="M3.5 21 14 3" /> <path d="M20.5 21 10 3" /> <path d="M15.5 21 12 15l-3.5 6" /> <path d="M2 21h20" />',sun:'<circle cx="12" cy="12" r="4" /> <path d="M12 2v2" /> <path d="M12 20v2" /> <path d="m4.93 4.93 1.41 1.41" /> <path d="m17.66 17.66 1.41 1.41" /> <path d="M2 12h2" /> <path d="M20 12h2" /> <path d="m6.34 17.66-1.41 1.41" /> <path d="m19.07 4.93-1.41 1.41" />',sunset:'<path d="M12 9V3" /> <path d="m15 6-3 3-3-3" /> <path d="M16 17a4 4 0 0 0-8 0" /> <path d="m19.07 9.93-1.41 1.41" /> <path d="M2 17h2" /> <path d="M20 17h2" /> <path d="M22 21H2" /> <path d="m4.93 9.93 1.41 1.41" />',moon:'<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />',camera:'<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" /> <circle cx="12" cy="13" r="3" />',footprints:'<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0" /> <path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0" /> <path d="M16 17h4" /> <path d="M4 13h4" />',"trash-2":'<path d="M10 11v6" /> <path d="M14 11v6" /> <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /> <path d="M3 6h18" /> <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />',"rotate-cw":'<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" /> <path d="M21 3v5h-5" />',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /> <path d="M3 3v5h5" />',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2" /> <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />',check:'<path d="M20 6 9 17l-5-5" />',"chevron-up":'<path d="m18 15-6-6-6 6" />',"chevron-down":'<path d="m6 9 6 6 6-6" />',x:'<path d="M18 6 6 18" /> <path d="m6 6 12 12" />',plus:'<path d="M5 12h14" /> <path d="M12 5v14" />',menu:'<path d="M4 5h16" /> <path d="M4 12h16" /> <path d="M4 19h16" />',eraser:'<path d="M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21" /> <path d="m5.082 11.09 8.828 8.828" />',"square-dashed":'<path d="M5 3a2 2 0 0 0-2 2" /> <path d="M19 3a2 2 0 0 1 2 2" /> <path d="M21 19a2 2 0 0 1-2 2" /> <path d="M5 21a2 2 0 0 1-2-2" /> <path d="M9 3h1" /> <path d="M9 21h1" /> <path d="M14 3h1" /> <path d="M14 21h1" /> <path d="M3 9v1" /> <path d="M21 9v1" /> <path d="M3 14v1" /> <path d="M21 14v1" />',fence:'<path d="M4 3 2 5v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z" /> <path d="M6 8h4" /> <path d="M6 18h4" /> <path d="m12 3-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z" /> <path d="M14 8h4" /> <path d="M14 18h4" /> <path d="m20 3-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z" />',eye:'<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /> <circle cx="12" cy="12" r="3" />',layers:'<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" /> <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" /> <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />',download:'<path d="M12 15V3" /> <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /> <path d="m7 10 5 5 5-5" />',upload:'<path d="M12 3v12" /> <path d="m17 8-5-5-5 5" /> <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" /> <path d="m15 5 4 4" />',warehouse:'<path d="M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11" /> <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z" /> <path d="M6 13h12" /> <path d="M6 17h12" />',"arrow-up":'<path d="m5 12 7-7 7 7" /> <path d="M12 19V5" />',"arrow-down":'<path d="M12 5v14" /> <path d="m19 12-7 7-7-7" />',"folder-open":'<path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" />',minus:'<path d="M5 12h14" />',triangle:'<path d="M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />'};var Al=new ne,Iu=new kn,vv=new Zn,Yi=new D,Lu=new D,Rp=new $t,Cl=new Wt;function Rl(n,t){let e=new Wt(n);return t<0?e.multiplyScalar(1+t):e.lerp(new Wt("#ffffff"),t),"#"+e.getHexString()}var Cn=class{constructor(t="#ffffff"){this.main=t,this.base=null,this.layers={}}color(t){return t==="C"?this.main:t==="D"?Rl(this.main,-.28):t==="L"?Rl(this.main,.45):t}add(t,e,i,s,r,o,a){let l="solid",c=r.indexOf(":");c>0&&(l=r.slice(0,c),r=r.slice(c+1));let h=this.layers[l]||(this.layers[l]={p:[],n:[],c:[]});o?Iu.setFromEuler(vv.set(o[0],o[1],o[2])):Iu.identity(),a?Lu.set(a[0],a[1],a[2]):Lu.set(1,1,1),Al.compose(Yi.set(e,i,s),Iu,Lu),this.base&&Al.premultiply(this.base),Rp.getNormalMatrix(Al);let u=t.index?t.toNonIndexed():t,f=u.attributes.position,p=u.attributes.normal;Cl.set(this.color(r));for(let g=0;g<f.count;g++)Yi.fromBufferAttribute(f,g).applyMatrix4(Al),h.p.push(Yi.x,Yi.y,Yi.z),Yi.fromBufferAttribute(p,g).applyMatrix3(Rp).normalize(),h.n.push(Yi.x,Yi.y,Yi.z),h.c.push(Cl.r,Cl.g,Cl.b);return this}box(t,e,i,s,r,o,a,l=.03,c){l=Math.min(l,t/2.1,e/2.1,i/2.1);let h=l>.008?new Ys(t,e,i,2,l):new ui(t,e,i);return this.add(h,s,r+e/2,o,a,c)}cyl(t,e,i,s,r,o,a,l,c=18){return this.add(new Lo(t,e,i,c),s,r+i/2,o,a,l)}sph(t,e,i,s,r,o,a){return this.add(new hl(t,16,12),e,i,s,r,a,o)}blob(t,e,i,s,r,o){return this.add(new cl(t,2),e,i,s,r,null,o)}tor(t,e,i,s,r,o,a,l=Math.PI*2){return this.add(new ul(t,e,8,24,l),i,s,r,o,a)}legs(t,e,i,s,r=.05,o=.06){for(let a of[-1,1])for(let l of[-1,1])this.cyl(r/2,r/2.6,i,a*(t/2-o),0,l*(e/2-o),s,null,10);return this}geometries(){let t={};for(let e in this.layers){let i=this.layers[e],s=new Qe;s.setAttribute("position",new se(i.p,3)),s.setAttribute("normal",new se(i.n,3)),s.setAttribute("color",new se(i.c,3)),t[e]=s}return t}},Zi={solid:new $n({vertexColors:!0}),glass:new $n({vertexColors:!0,transparent:!0,opacity:.42,depthWrite:!1,side:Nn}),glow:new $n({vertexColors:!0,emissive:"#ffdf9e",emissiveIntensity:.12})};function pi(n,t,e=!0){let i=n.geometries();for(let s in i){let r=new Ne(i[s],Zi[s]);e&&s!=="glass"&&(r.castShadow=!0),r.receiveShadow=s==="solid",t.add(r)}return t}var zu=["#f7f3ec","#e6d8c3","#cdb59a","#b98f68","#7d5e48","#a9bba0","#6f8a72","#a9c0cb","#5f7688","#e3bdb8","#c98f8a","#ebd59b","#cfa85a","#bdb2cb","#b9b7b2","#55534f"],Ct=256,Ou=7,Fe=()=>(Ou=Ou*16807%2147483647)/2147483647,kt=(n,t=1)=>`rgba(${n},${n},${n},${t})`,sn=(n,t,e,i,s,r=2,o=kt(120,.45))=>{n.strokeStyle=o,n.lineWidth=r,n.beginPath(),n.moveTo(t,e),n.lineTo(i,s),n.stroke()},Pl=(n,t,e,i,s=1.5)=>{for(let r=0;r<t;r++)n.fillStyle=kt(e+Fe()*(i-e)|0,.35),n.fillRect(Fe()*Ct,Fe()*Ct,s,s)},Pp=(n,t,e)=>{let i=Ct/t;for(let s=0;s<t;s++){n.fillStyle=kt(228+Fe()*27|0),e?n.fillRect(s*i,0,i,Ct):n.fillRect(0,s*i,Ct,i);for(let r=0;r<3;r++){let o=s*i+Fe()*i;e?sn(n,o,0,o,Ct,1,kt(170,.25)):sn(n,0,o,Ct,o,1,kt(170,.25))}e?sn(n,s*i,0,s*i,Ct):sn(n,0,s*i,Ct,s*i)}},Zs={paint:{n:"素色",size:2,d(){}},stripe:{n:"直條",size:1,d(n){n.fillStyle=kt(226);for(let t=0;t<4;t++)n.fillRect(t*64,0,32,Ct)}},dots:{n:"點點",size:1,d(n){n.fillStyle=kt(214);for(let t=0;t<4;t++)for(let e=0;e<4;e++)n.beginPath(),n.arc(t*64+(e%2?48:16),e*64+32,8,0,7),n.fill()}},flower:{n:"小花",size:1,d(n){for(let t=0;t<3;t++)for(let e=0;e<4;e++){let i=t*Ct/3+(e%2?64:21),s=e*64+32;n.fillStyle=kt(205);for(let r=0;r<5;r++)n.beginPath(),n.arc(i+Math.cos(r*1.257)*8,s+Math.sin(r*1.257)*8,6,0,7),n.fill();n.fillStyle=kt(245),n.beginPath(),n.arc(i,s,5,0,7),n.fill()}}},check:{n:"格紋",size:1,d(n){n.fillStyle=kt(150,.22);for(let t=0;t<4;t++)n.fillRect(t*64,0,28,Ct),n.fillRect(0,t*64,Ct,28)}},panel:{n:"線板",size:1,d(n){for(let[t,e,i,s]of[[24,20,208,130],[24,170,208,66]])n.strokeStyle=kt(185),n.lineWidth=5,n.strokeRect(t,e,i,s),n.strokeStyle=kt(225),n.lineWidth=3,n.strokeRect(t+9,e+9,i-18,s-18)}},slat:{n:"木格柵",size:1,d(n){for(let t=0;t<8;t++)n.fillStyle=kt(150),n.fillRect(t*32+24,0,8,Ct),n.fillStyle=kt(235),n.fillRect(t*32,0,6,Ct)}},siding:{n:"橫木板",size:1,d(n){for(let t=0;t<6;t++){let e=Ct/6;n.fillStyle=kt(240+t%2*10),n.fillRect(0,t*e,Ct,e),n.fillStyle=kt(198),n.fillRect(0,(t+1)*e-5,Ct,5)}}},brick:{n:"磚牆",size:1,d(n){n.fillStyle=kt(250),n.fillRect(0,0,Ct,Ct);for(let t=0;t<8;t++)for(let e=-1;e<4;e++){let i=196+((e+4)*7+t*13)%34;n.fillStyle=kt(i),n.fillRect(e*64+(t%2?34:2),t*32+2,60,28),e===3&&t%2&&(n.fillStyle=kt(196+(21+t*13)%34))}}},tile:{n:"方磚",size:1,d(n){for(let t=0;t<5;t++)sn(n,t*64,0,t*64,Ct,4,kt(195)),sn(n,0,t*64,Ct,t*64,4,kt(195))}},subway:{n:"地鐵磚",size:1,d(n){for(let t=0;t<8;t++){sn(n,0,t*32,Ct,t*32,3,kt(200));for(let e=0;e<3;e++)sn(n,e*128+(t%2?64:0),t*32,e*128+(t%2?64:0),t*32+32,3,kt(200))}}},stone:{n:"石牆",size:1.5,d(n){n.fillStyle=kt(180),n.fillRect(0,0,Ct,Ct);for(let t=0;t<5;t++)for(let e=0;e<4;e++)n.fillStyle=kt(215+Fe()*38|0),n.beginPath(),n.roundRect(e*64+3+t%2*5,t*51.2+3,54,45,14),n.fill()}},concrete:{n:"清水模",size:2,d(n){Pl(n,1500,170,240,3),sn(n,0,1,Ct,1,3,kt(190)),sn(n,1,0,1,Ct,3,kt(190)),n.fillStyle=kt(185);for(let t of[64,192])for(let e of[64,192])n.beginPath(),n.arc(t,e,4,0,7),n.fill()}}},Pe={plank:{n:"木地板",size:1.2,c:"#cda780",d(n){Pp(n,6);for(let t=0;t<6;t++)sn(n,t*97%Ct,t*Ct/6,t*97%Ct,(t+1)*Ct/6)}},herring:{n:"人字拼",size:1,c:"#c39a72",d(n){for(let t=-1;t<9;t++)for(let e=0;e<4;e++){let i=e*64,s=t*32,r=e%2?1:-1;n.fillStyle=kt(218+((t+9)%8*11+e*9)%36),n.beginPath();let o=r>0?0:64,a=r>0?64:0;n.moveTo(i,s+o),n.lineTo(i+64,s+a),n.lineTo(i+64,s+a+32),n.lineTo(i,s+o+32),n.closePath(),n.fill(),n.strokeStyle=kt(130,.4),n.lineWidth=1.5,n.stroke()}}},tile:{n:"磁磚",size:1,c:"#ece7de",d(n){for(let t=0;t<3;t++)sn(n,t*128,0,t*128,Ct,4,kt(195)),sn(n,0,t*128,Ct,t*128,4,kt(195))}},checker:{n:"棋盤格",size:1,c:"#dbe2d8",d(n){n.fillStyle=kt(185),n.fillRect(0,0,128,128),n.fillRect(128,128,128,128)}},terrazzo:{n:"磨石子",size:1.5,c:"#ece6dc",d(n){for(let t=0;t<190;t++)n.fillStyle=["#c9a79b","#9fae9a","#b8b2a6","#d8c08d"][t%4],n.beginPath(),n.ellipse(Fe()*Ct,Fe()*Ct,2+Fe()*5,2+Fe()*3,Fe()*3,0,7),n.fill()}},carpet:{n:"地毯",size:1,c:"#cdc6d2",d(n){Pl(n,5e3,190,255,2)}},tatami:{n:"榻榻米",size:2,c:"#cfd0a2",d(n){for(let t=0;t<64;t++)sn(n,0,t*4,Ct,t*4,1,kt(170,.4));n.fillStyle="#7d8a68";for(let t of[0,124])n.fillRect(0,t,Ct,7);n.fillRect(0,0,4,Ct)}},concrete:{n:"水泥",size:2,c:"#c9c6c0",d(n){Pl(n,2500,170,245,3)}},deck:{n:"戶外木板",size:1,c:"#b99878",out:1,d(n){Pp(n,8);for(let t=0;t<8;t++)sn(n,0,t*32,Ct,t*32,4,kt(90,.6))}},paving:{n:"石板路",size:1,c:"#cfcac0",out:1,d(n){n.fillStyle=kt(195),n.fillRect(0,0,Ct,Ct);for(let[t,e,i,s]of[[4,4,120,88],[132,4,120,120],[4,100,120,152],[132,132,120,120]])n.fillStyle=kt(228+Fe()*26|0),n.beginPath(),n.roundRect(t,e,i,s,12),n.fill()}},redbrick:{n:"紅磚道",size:1,c:"#c99a86",out:1,d(n){Zs.brick.d(n)}},gravel:{n:"碎石",size:1,c:"#d3cec4",out:1,d(n){for(let t=0;t<700;t++)n.fillStyle=kt(185+Fe()*70|0),n.beginPath(),n.arc(Fe()*Ct,Fe()*Ct,3+Fe()*4,0,7),n.fill()}},soil:{n:"泥土",size:1,c:"#a5866c",out:1,d(n){Pl(n,1600,150,250,5)}},water:{n:"水池",size:2,c:"#9cc4cc",out:1,d(n){for(let t=0;t<16;t++){n.strokeStyle=kt(255,.8),n.lineWidth=3,n.beginPath();let e=Fe()*200,i=Fe()*Ct;n.moveTo(e,i),n.quadraticCurveTo(e+22,i-8,e+44,i),n.stroke()}n.fillStyle=kt(120,.12),n.fillRect(0,0,Ct,Ct)}}},Ll={shingle:{n:"魚鱗瓦",size:1.9,d(n){for(let t=7;t>=0;t--)for(let e=-1;e<5;e++)n.fillStyle=kt(205+((e+2)*17+t*11)%45),n.strokeStyle=kt(150,.7),n.lineWidth=2,n.beginPath(),n.arc(e*64+(t%2?64:32),t*32+8,32,0,Math.PI),n.fill(),n.stroke()}},clay:{n:"日式瓦",size:1,d(n){for(let t=0;t<6;t++){let e=Ct/6,i=n.createLinearGradient(t*e,0,(t+1)*e,0);i.addColorStop(0,kt(170)),i.addColorStop(.5,kt(255)),i.addColorStop(1,kt(170)),n.fillStyle=i,n.fillRect(t*e,0,e,Ct)}for(let t=0;t<4;t++)sn(n,0,t*64,Ct,t*64,4,kt(120,.5))}},metal:{n:"鐵皮",size:1,d(n){for(let t=0;t<4;t++)n.fillStyle=kt(180),n.fillRect(t*64,0,5,Ct),n.fillStyle=kt(255),n.fillRect(t*64+5,0,4,Ct)}},thatch:{n:"茅草",size:1,d(n){for(let t=0;t<1100;t++){let e=Fe()*Ct,i=Fe()*Ct;sn(n,e,i,e+Fe()*6-3,i+26,2,kt(170+Fe()*80|0,.6))}}},slab:{n:"平滑",size:2,d(){}}},Gr={grass:{n:"草地",c:"#b9c9a4",side:"#a58f78"},meadow:{n:"春天",c:"#c9d3a0",side:"#a58f78"},autumn:{n:"秋天",c:"#d6bd8c",side:"#97795f"},snow:{n:"雪地",c:"#f1f3f3",side:"#b9bfc2"},sand:{n:"沙灘",c:"#eadcb9",side:"#cdb68c"}},Il={w:Zs,f:Pe,r:Ll},Du={},Uu={},Nu={};function Ip(n,t){let e=n+t;if(Du[e])return Du[e];let i=document.createElement("canvas");i.width=i.height=Ct;let s=i.getContext("2d");return s.fillStyle="#fff",s.fillRect(0,0,Ct,Ct),Ou=7,Il[n][t].d(s),Du[e]=i}function Wr(n,t){let e=n+t;if(Nu[e])return Nu[e];let[i,s]=t.split("|");Il[n][i]||(i=Object.keys(Il[n])[0]);let r=n+i;if(!Uu[r]){let o=new rl(Ip(n,i));o.wrapS=o.wrapT=So,o.colorSpace=wn,o.anisotropy=4,o.repeat.setScalar(1/Il[n][i].size),Uu[r]=o}return Nu[e]=new $n({map:Uu[r],color:s,side:n==="r"?Nn:wi})}function Vo(n,t,e){let i=document.createElement("canvas");i.width=i.height=112;let s=i.getContext("2d");return s.drawImage(Ip(n,t),0,0,Ct,Ct,0,0,112,112),s.globalCompositeOperation="multiply",s.fillStyle=e,s.fillRect(0,0,112,112),i}Pe.deck.deck=1;for(let n of["paving","redbrick","gravel","soil","water"])Pe[n+"2"]={...Pe[n],deck:1};var Dl=n=>!!(n&&Pe[n.split("|")[0]]?.deck),Ti=n=>!!(n&&Pe[n.split("|")[0]]?.out);var Xt="#c9a57f",Me="#8f6d52",It="#f8f5ef",Ie="#b8b8b4",de="#5a5752",rn="#8fa983",xs="#a9bd93",bv="#d9b59c",ku=n=>t=>{t.box(n,.26,.85,0,.12,0,"D",.06).box(n,.5,.22,0,.32,-.33,"C",.09);for(let s of[-1,1])t.box(.2,.42,.85,s*(n/2-.1),.18,0,"C",.08);let e=Math.max(1,Math.round((n-.4)/.65)),i=(n-.4)/e;for(let s=0;s<e;s++)t.box(i-.02,.16,.6,-n/2+.2+i*(s+.5),.34,.1,"L",.06);t.box(.32,.3,.12,-n/2+.38,.5,-.12,"#ebd9b4",.05,[-.25,.2,.1]),t.legs(n,.85,.12,Me)},Fu=(n,t)=>e=>{e.box(n,.24,2,0,.1,0,Xt,.04).box(n,.9,.1,0,.1,-.98,Xt,.06),e.box(n-.06,.2,1.9,0,.32,.03,It,.08).box(n,.16,1.25,0,.4,.38,"C",.07).box(n,.06,.28,0,.53,-.2,"L",.03);for(let i of t?[-n/4,n/4]:[0])e.box(.56,.14,.36,i,.5,-.66,It,.07);e.legs(n,2,.1,Me)},$s=(n,t,e,i,s,r,o,a=.05)=>{n.box(t,e-a,i,0,a,0,s,.025);let l=t/r,c=(e-a)/o;for(let h=0;h<r;h++)for(let u=0;u<o;u++){let f=-t/2+l*(h+.5),p=a+c*u;n.box(l-.05,c-.05,.03,f,p+.025,i/2,"L",.012).sph(.018,f+(r>1?(h%2?-1:1)*(l/2-.08):0),p+c*.55,i/2+.03,Me)}},Bu=n=>{$s(n,1,.84,.6,"C",2,1),n.box(1,.05,.64,0,.84,.01,It,.012)},Ul=(n,t,e,i=bv)=>n.cyl(t,t*.75,e,0,0,0,i).cyl(t*.9,t*.9,.01,0,e,0,"#86705c"),Go=(n,t,e,i,s=7)=>{let r=["#c98f8a","#a9bba0","#ebd59b","#a9c0cb","#e6d8c3","#bdb2cb"];for(let o=0;o<s;o++)n.box(t/s*.8,.17+o*7%5*.018,.16,-t/2+t/s*(o+.5),e,i,r[o%6],.006)},Mv=n=>{n.legs(.44,.44,.43,Xt,.045,.04).box(.46,.07,.46,0,.42,0,"C",.03).box(.44,.26,.05,0,.66,-.2,Xt,.025);for(let t of[-1,1])n.box(.04,.45,.04,t*.19,.44,-.2,Xt,.012)},wv=(n,t,e=.74)=>i=>{i.box(n,.06,t,0,e-.06,0,"C",.028).box(n-.2,.06,t-.2,0,e-.12,0,"D",.01).legs(n,t,e-.06,"D",.07,.1)},Lp=(n,t,e,i,s,r=.05)=>{n.cyl(.008,.008,i,t,0,e,rn,null,6);for(let o=0;o<5;o++)n.sph(r*.6,t+Math.cos(o*1.257)*r*.7,i,e+Math.sin(o*1.257)*r*.7,s,[1,.6,1]);n.sph(r*.45,t,i+r*.2,e,"#ebd08a")},Hu=(n,t)=>e=>{if(e.cyl(.09,.14,1.2,0,0,0,"#93735a"),[[0,1.9,0,.72],[.5,1.55,.2,.5],[-.48,1.6,.12,.52],[.05,1.5,-.45,.5],[.1,2.4,.05,.48]].forEach(([s,r,o,a],l)=>e.blob(a,s,r,o,n||(l%2,"C"))),t)for(let s=0;s<16;s++){let r=s*2.4,o=.72*Math.sqrt(1-(s/16-.4)**2);e.sph(.06,Math.cos(r)*o,1.5+s/16,Math.sin(r)*o,t)}},Sv=n=>{n.sph(.14,0,.14,0,"C",[.95,1,1.25]).sph(.105,0,.32,.13,"C").sph(.05,0,.29,.21,"L",[1,.7,.8]);for(let t of[-1,1])n.cyl(.001,.04,.08,t*.06,.39,.12,"D",[0,0,-t*.2],4).sph(.013,t*.042,.34,.222,de).cyl(.03,.03,.12,t*.06,0,.15,"L",null,8);n.tor(.12,.024,.1,.12,-.16,"D",[0,.6,0],3.4)},Mt={sofa1:{n:"單人沙發",g:"living",w:.95,d:.85,c:"#a9bba0",b:ku(.95)},sofa2:{n:"雙人沙發",g:"living",w:1.7,d:.85,c:"#a9c0cb",b:ku(1.7)},sofa3:{n:"三人沙發",g:"living",w:2.35,d:.85,c:"#e3bdb8",b:ku(2.35)},sofaL:{n:"L 型沙發",g:"living",w:2.4,d:1.7,c:"#cdb59a",b(n){n.box(2.4,.3,.85,0,.1,-.42,"D",.06).box(.9,.3,.9,.75,.1,.4,"D",.06).box(2.4,.5,.2,0,.32,-.75,"C",.09).box(.2,.4,.85,-1.1,.2,-.42,"C",.08),n.box(.72,.16,.6,-.62,.36,-.34,"L",.06).box(.72,.16,.6,.12,.36,-.34,"L",.06).box(.76,.16,1.4,.8,.36,.06,"L",.06).box(.34,.3,.12,.85,.5,-.55,"#c98f8a",.05,[-.2,0,.1])}},egg:{n:"蛋殼椅",g:"living",w:.8,d:.8,c:"#ebd59b",b(n){n.cyl(.05,.28,.2,0,0,0,It).sph(.4,0,.58,-.05,"C",[1,1,.9]).sph(.33,0,.6,.13,"L",[1,.95,.85]).box(.5,.1,.45,0,.33,.14,"C",.05)}},pouf:{n:"懶骨頭",g:"living",w:.7,d:.7,c:"#bdb2cb",b(n){n.sph(.37,0,.22,.03,"C",[1,.62,1]).sph(.24,0,.42,-.14,"C",[1.15,.8,.7])}},coffee:{n:"圓茶几",g:"living",w:.9,d:.9,c:"#cda780",top:.4,b(n){n.cyl(.45,.45,.05,0,.35,0,"C",null,32).legs(.72,.72,.35,"D",.05)}},coffee2:{n:"長茶几",g:"living",w:1.2,d:.6,c:"#b98f68",top:.4,b(n){n.box(1.2,.05,.6,0,.35,0,"C",.02).box(1.06,.03,.48,0,.14,0,"D",.01).legs(1.2,.6,.35,"D")}},tv:{n:"電視櫃",g:"living",w:1.8,d:.42,c:"#cda780",b(n){$s(n,1.8,.45,.42,"C",3,1,.1),n.legs(1.8,.42,.1,Me).box(.4,.03,.2,0,.45,0,de,.01).box(1.3,.75,.05,0,.52,0,de,.02).box(1.23,.67,.01,0,.56,.026,"#87989c",0)}},shelf:{n:"書櫃",g:"living",w:1,d:.32,c:"#cda780",b(n){n.box(1,1.9,.03,0,0,-.14,"D",.005);for(let t of[-1,1])n.box(.04,1.9,.32,t*.48,0,0,"C",.01);for(let t=0;t<6;t++)n.box(.94,.035,.3,0,t*.373,0,"C",.008);Go(n,.85,.42,.02,9),Go(n,.5,.79,.02,6),Go(n,.8,1.16,.02,8),n.sph(.09,.3,.88,.02,"#e3bdb8").cyl(.06,.045,.1,-.2,1.53,.02,It).blob(.1,-.2,1.7,.02,rn)}},fire:{n:"壁爐",g:"living",w:1.4,d:.45,c:"#f7f3ec",top:1.12,light:.5,b(n){for(let t of[-1,1])n.box(.3,1.05,.42,t*.5,0,0,"C",.02);n.box(1.3,.35,.42,0,.7,0,"C",.02).box(1.45,.07,.48,0,1.05,0,Xt,.02).box(.75,.75,.04,0,0,-.17,"#6b625a",0).cyl(.05,.05,.5,0,.07,.02,Me,[0,0,1.57]).cyl(.001,.13,.36,0,.12,0,"glow:#efb36b").cyl(.001,.08,.25,.13,.12,.03,"glow:#f2cf85")}},piano:{n:"鋼琴",g:"living",w:1.45,d:.65,c:"#7d5e48",top:1.15,b(n){n.box(1.45,1.1,.36,0,.03,-.14,"C",.03).box(1.5,.05,.4,0,1.1,-.14,"D",.015).box(1.45,.12,.32,0,.6,.17,"C",.02).box(1.32,.03,.2,0,.71,.2,It,.005);for(let t=0;t<16;t++)t%7!==2&&t%7!==6&&n.box(.035,.025,.11,-.6+t*.08,.735,.16,de,0);for(let t of[-1,1])n.box(.07,.6,.07,t*.66,0,.27,"D",.01)}},rug:{n:"方地毯",g:"living",w:2.4,d:1.6,c:"#e6d8c3",flat:1,b(n){n.box(2.4,.025,1.6,0,0,0,"C",.012).box(2.2,.006,1.4,0,.024,0,"D",0).box(2.12,.007,1.32,0,.0245,0,"L",0)}},rug2:{n:"圓地毯",g:"living",w:2,d:2,c:"#e3bdb8",flat:1,b(n){n.cyl(1,1,.024,0,0,0,"C",null,48).cyl(.82,.82,.004,0,.024,0,"L",null,48).cyl(.55,.55,.004,0,.027,0,"C",null,48)}},bed1:{n:"單人床",g:"bed",w:1.1,d:2.05,c:"#a9c0cb",b:Fu(1.1)},bed2:{n:"雙人床",g:"bed",w:1.7,d:2.05,c:"#a9bba0",b:Fu(1.7,1)},canopy:{n:"紗帳床",g:"bed",w:1.7,d:2.05,c:"#e3bdb8",b(n){Fu(1.7,1)(n);for(let t of[-.83,.83])for(let e of[-.98,.98])n.cyl(.025,.025,2.1,t,0,e,It).box(.14,1.85,.14,t*.95,.2,e*.95,"glass:#ffffff",.05);for(let t of[-.98,.98])n.box(1.7,.04,.04,0,2.08,t,It,.01);for(let t of[-.83,.83])n.box(.04,.04,2,t,2.08,0,It,.01);n.box(1.7,.03,2,0,2.12,0,"glass:#ffffff",0)}},bunk:{n:"上下舖",g:"bed",w:1.1,d:2.05,c:"#ebd59b",b(n){for(let t of[.25,1.25])n.box(1.1,.12,2,0,t,0,Xt,.02).box(1,.14,1.9,0,t+.1,0,It,.05).box(1.02,.1,1.2,0,t+.18,.3,"C",.05).box(.5,.1,.3,0,t+.24,-.72,It,.05);for(let t of[-.52,.52])for(let e of[-.97,.97])n.box(.07,1.75,.07,t,0,e,Xt,.015);n.box(.04,.05,1.9,-.52,1.65,0,Xt,.01).box(.04,.05,1.2,.52,1.65,-.35,Xt,.01);for(let t=0;t<4;t++)n.box(.04,.04,.4,.56,.3+t*.28,.7,Xt,.01)}},night:{n:"床頭櫃",g:"bed",w:.48,d:.42,c:"#cda780",top:.5,b(n){$s(n,.48,.5,.4,"C",1,2,.1),n.legs(.48,.4,.1,Me)}},ward:{n:"衣櫃",g:"bed",w:1.4,d:.6,c:"#e6d8c3",b(n){$s(n,1.4,2.05,.58,"C",3,1,.08),n.legs(1.4,.58,.08,Me)}},dresser:{n:"梳妝台",g:"bed",w:1,d:.45,c:"#f7f3ec",top:.74,b(n){n.box(1,.16,.45,0,.58,0,"C",.02).legs(1,.45,.58,Xt).cyl(.34,.34,.03,0,.8,-.2,Xt,[1.57,0,0],32),n.cyl(.3,.3,.03,0,.8,-.185,"#dbe7e8",[1.57,0,0],32).cyl(.18,.18,.07,0,.38,.5,"#e3bdb8").cyl(.03,.06,.38,0,0,.5,Xt)}},drawer:{n:"斗櫃",g:"bed",w:1,d:.45,c:"#a9c0cb",top:.92,b(n){$s(n,1,.92,.45,"C",2,3,.1),n.legs(1,.45,.1,Me)}},crib:{n:"嬰兒床",g:"bed",w:.75,d:1.25,c:"#ebd59b",b(n){n.box(.72,.06,1.2,0,.3,0,It,.02).box(.64,.1,1.1,0,.35,0,"C",.04);for(let t of[-.35,.35]){n.box(.04,.04,1.2,t,.86,0,It,.01);for(let e=0;e<9;e++)n.cyl(.012,.012,.55,t,.32,-.52+e*.13,It,null,6)}for(let t of[-.6,.6])n.box(.74,.95,.04,0,0,t,It,.02)}},counter:{n:"流理台",g:"kitchen",w:1,d:.62,c:"#a9bba0",top:.89,b:Bu},sink:{n:"水槽",g:"kitchen",w:1,d:.62,c:"#a9bba0",b(n){Bu(n),n.box(.6,.012,.38,0,.885,.03,"#a7aeae",0).cyl(.018,.018,.26,0,.89,-.2,Ie).cyl(.015,.015,.2,0,1.03,-.11,Ie,[1.57,0,0])}},stove:{n:"瓦斯爐",g:"kitchen",w:1,d:.62,c:"#a9bba0",b(n){Bu(n),n.box(.75,.025,.45,0,.89,.02,de,.01);for(let t of[-1,1])n.tor(.09,.012,t*.19,.925,.02,Ie,[1.57,0,0]);n.cyl(.13,.12,.13,.19,.93,.02,"#c98f8a").cyl(.135,.135,.02,.19,1.06,.02,"#e3bdb8").sph(.022,.19,1.1,.02,Me)}},oven:{n:"烤箱",g:"kitchen",w:.7,d:.62,c:"#f7f3ec",top:.9,b(n){n.box(.7,.9,.6,0,0,0,"C",.03).box(.54,.4,.02,0,.18,.3,"#6b6964",.01).box(.5,.03,.04,0,.62,.33,Ie,.01);for(let t=0;t<4;t++)n.cyl(.03,.03,.03,-.21+t*.14,.75,.31,"D",[1.57,0,0])}},fridge:{n:"冰箱",g:"kitchen",w:.75,d:.68,c:"#a9c0cb",b(n){n.box(.75,.62,.64,0,.04,0,"C",.07).box(.75,1.1,.64,0,.68,0,"C",.07),n.box(.03,.2,.05,-.28,.42,.34,It,.012).box(.03,.34,.05,-.28,.85,.34,It,.012).box(.1,.12,.01,.12,1.35,.322,"#ebd59b",0).box(.08,.08,.01,.2,1.2,.322,"#e3bdb8",0)}},island:{n:"中島",g:"kitchen",w:1.8,d:.85,c:"#e6d8c3",top:.95,b(n){$s(n,1.7,.9,.7,"C",4,1),n.box(1.8,.05,.85,0,.9,0,It,.015)}},dine:{n:"長餐桌",g:"kitchen",w:1.7,d:.85,c:"#cda780",top:.74,b:wv(1.7,.85)},round:{n:"圓餐桌",g:"kitchen",w:1.15,d:1.15,c:"#f7f3ec",top:.74,b(n){n.cyl(.57,.57,.05,0,.69,0,"C",null,36).cyl(.05,.07,.68,0,.02,0,"D").cyl(.1,.32,.05,0,0,0,"D")}},chair:{n:"餐椅",g:"kitchen",w:.48,d:.48,c:"#ebd59b",b:Mv},stool:{n:"吧台椅",g:"kitchen",w:.4,d:.4,c:"#c98f8a",b(n){n.legs(.4,.4,.66,Xt,.045,.05).cyl(.2,.18,.08,0,.65,0,"C").tor(.15,.012,0,.25,0,Xt,[1.57,0,0])}},cup:{n:"吊櫃",g:"kitchen",w:1,d:.35,c:"#a9bba0",wall:1.5,b(n){n.box(1,.65,.34,0,0,.17,"C",.02);for(let t of[-1,1])n.box(.45,.58,.03,t*.24,.035,.34,"L",.012).sph(.018,t*.06,.12,.37,Me)}},hood:{n:"抽油煙機",g:"kitchen",w:.8,d:.45,c:"#f7f3ec",wall:1.55,b(n){n.box(.8,.12,.45,0,0,.225,"C",.02).box(.28,.85,.26,0,.1,.13,"C",.02)}},tub:{n:"浴缸",g:"bath",w:1.7,d:.8,c:"#f7f3ec",b(n){n.box(1.7,.5,.8,0,.08,0,"C",.2).box(1.45,.02,.56,0,.57,0,"#bcd6da",.009).cyl(.02,.02,.3,-.72,.55,0,Ie);for(let t=0;t<9;t++)n.sph(.05+t%3*.02,.2+t*.13%.45,.6,-.18+t*.17%.36,"#ffffff");n.legs(1.5,.7,.12,Ie,.07)}},shower:{n:"淋浴間",g:"bath",w:1,d:1,c:"#e6d8c3",b(n){n.box(1,.08,1,0,0,0,"C",.02).box(1,2,.03,0,.08,.48,"glass:#cfe3e4",0).box(.03,2,1,.48,.08,0,"glass:#cfe3e4",0).cyl(.015,.015,1.9,-.35,.1,-.44,Ie).cyl(.02,.11,.05,-.35,1.95,-.28,Ie).cyl(.012,.012,.2,-.35,1.9,-.35,Ie,[1.57,0,0])}},toilet:{n:"馬桶",g:"bath",w:.42,d:.7,c:"#f7f3ec",b(n){n.box(.42,.42,.2,0,.36,-.25,"C",.05).cyl(.2,.14,.38,0,0,.08,"C").cyl(.21,.21,.05,0,.38,.1,"D",null,24).cyl(.2,.2,.03,0,.43,.1,"C",null,24).sph(.025,0,.79,-.25,Ie)}},basin:{n:"洗手台",g:"bath",w:.8,d:.5,c:"#cda780",b(n){$s(n,.8,.72,.48,"C",2,1,.1),n.box(.82,.05,.5,0,.72,0,It,.015).cyl(.22,.16,.12,0,.77,.03,It,null,28).cyl(.18,.18,.005,0,.888,.03,"#c3dadd",null,28).cyl(.014,.014,.25,0,.77,-.2,Ie).cyl(.012,.012,.14,0,.94,-.14,Ie,[1.57,0,0])}},wash:{n:"洗衣機",g:"bath",w:.62,d:.6,c:"#f7f3ec",top:.86,b(n){n.box(.62,.86,.6,0,0,0,"C",.04).tor(.19,.03,0,.4,.3,Ie).cyl(.18,.18,.02,0,.39,.295,"#a4bcc4",[1.57,0,0],28).box(.5,.08,.01,0,.72,.3,"D",0).sph(.03,.18,.76,.31,It)}},towel:{n:"毛巾架",g:"bath",w:.7,d:.12,c:"#e3bdb8",wall:1.1,b(n){n.cyl(.012,.012,.7,0,.1,.08,Ie,[0,0,1.57]).box(.34,.5,.05,-.08,-.02,.08,"C",.02).box(.34,.05,.054,-.08,.06,.08,"L",.01)}},desk:{n:"書桌",g:"study",w:1.3,d:.6,c:"#cda780",top:.74,b(n){n.box(1.3,.05,.6,0,.69,0,"C",.02).legs(1.3,.6,.69,"D").box(.4,.3,.5,.4,.38,0,"L",.02).sph(.02,.4,.54,.26,Me)}},pc:{n:"電腦桌",g:"study",w:1.4,d:.65,c:"#f7f3ec",b(n){n.box(1.4,.05,.65,0,.69,0,"C",.02).legs(1.4,.65,.69,Xt).box(.2,.02,.15,0,.74,-.12,Ie,.008).cyl(.02,.02,.15,0,.75,-.15,Ie).box(.72,.42,.03,0,.86,-.13,de,.015).box(.67,.37,.006,0,.885,-.112,"glow:#c7d8da",0).box(.44,.02,.14,0,.74,.12,It,.008).box(.07,.025,.1,.32,.74,.12,"#e3bdb8",.012).box(.2,.42,.42,.55,.1,0,"L",.02)}},ochair:{n:"辦公椅",g:"study",w:.6,d:.6,c:"#6f8a72",b(n){for(let t=0;t<5;t++){let e=t*1.257;n.box(.28,.03,.05,Math.cos(e)*.14,.05,Math.sin(e)*.14,de,.01,[0,-e,0]).sph(.03,Math.cos(e)*.27,.03,Math.sin(e)*.27,de)}n.cyl(.025,.025,.36,0,.06,0,Ie).box(.5,.1,.48,0,.42,0,"C",.05).box(.46,.52,.08,0,.6,-.22,"C",.04)}},lowshelf:{n:"矮書櫃",g:"study",w:1.2,d:.34,c:"#cda780",top:.82,b(n){n.box(1.2,.8,.03,0,0,-.15,"D",.005);for(let t of[-.58,0,.58])n.box(.035,.8,.33,t,0,0,"C",.01);for(let t of[0,.39,.785])n.box(1.2,.035,.34,0,t,0,"C",.01);Go(n,1.05,.425,.02,14),Go(n,1.05,.035,.02,12)}},easel:{n:"畫架",g:"study",w:.7,d:.6,c:"#a9c0cb",b(n){for(let t of[-1,1])n.box(.04,1.5,.04,t*.22,0,.05,Xt,.01,[-.12,0,-t*.12]);n.box(.04,1.4,.04,0,0,-.25,Xt,.01,[.2,0,0]).box(.62,.04,.08,0,.58,.1,Xt,.01).box(.62,.5,.03,0,.62,.05,It,.005,[-.12,0,0]).sph(.12,-.08,.88,.075,"C",[1,1,.05]).sph(.08,.13,.8,.085,"#ebd59b",[1,1,.05])}},globe:{n:"地球儀",g:"study",w:.25,d:.25,c:"#a9c0cb",small:1,b(n){n.cyl(.03,.09,.04,0,0,0,Xt).sph(.12,0,.2,0,"C").blob(.07,.06,.24,.06,xs).blob(.06,-.07,.17,.06,xs).tor(.135,.008,0,.2,0,Me,[0,0,.4])}},laptop:{n:"筆電",g:"study",w:.36,d:.28,c:"#b9b7b2",small:1,b(n){n.box(.36,.018,.24,0,0,.02,"C",.008).box(.31,.004,.11,0,.018,0,"D",0).box(.36,.24,.014,0,.01,-.13,"C",.006,[-.25,0,0]).box(.32,.2,.004,0,.03,-.12,"glow:#dbe3dd",0,[-.25,0,0])}},books:{n:"一疊書",g:"study",w:.28,d:.22,c:"#c98f8a",small:1,b(n){n.box(.27,.045,.2,0,0,0,"C",.008).box(.25,.04,.18,.01,.045,0,"#ebd59b",.008,[0,.15,0]).box(.23,.04,.17,0,.085,0,"#a9bba0",.008,[0,-.2,0])}},cat:{n:"貓咪",g:"kids",w:.35,d:.5,c:"#e6d8c3",small:1,b:Sv},dog:{n:"小狗",g:"kids",w:.35,d:.6,c:"#cda780",b(n){n.sph(.16,0,.27,-.04,"C",[.9,.9,1.35]).sph(.13,0,.45,.2,"C").sph(.065,0,.42,.32,"L").sph(.022,0,.445,.38,de);for(let t of[-1,1]){n.sph(.06,t*.13,.45,.19,"D",[.45,1.4,.8]).sph(.015,t*.05,.49,.31,de);for(let e of[-.18,.1])n.cyl(.035,.035,.2,t*.08,0,e,"L",null,10)}n.cyl(.015,.03,.2,0,.36,-.28,"D",[-.7,0,0]).tor(.095,.018,0,.36,.14,"#c98f8a",[1.2,0,0])}},bunny:{n:"兔子",g:"kids",w:.28,d:.36,c:"#f7f3ec",small:1,b(n){n.sph(.12,0,.12,-.03,"C",[.95,1,1.2]).sph(.085,0,.25,.1,"C").sph(.04,0,.12,-.18,"L");for(let t of[-1,1])n.sph(.03,t*.035,.39,.08,"C",[.8,3,.6]).sph(.018,t*.035,.39,.096,"#e3bdb8",[.7,3.2,.4]).sph(.011,t*.04,.27,.175,de)}},cattree:{n:"貓跳台",g:"kids",w:.7,d:.55,c:"#cdb59a",b(n){n.box(.7,.06,.55,0,0,0,"C",.02).cyl(.05,.05,1.35,-.18,.05,0,"#e6d8c3").cyl(.05,.05,.75,.2,.05,0,"#e6d8c3").box(.36,.3,.36,.16,.75,0,"C",.05).cyl(.09,.09,.02,.16,.8,.18,de,[1.57,0,0]).cyl(.23,.2,.1,-.18,1.38,0,"C").cyl(.003,.003,.2,-.32,1.18,.1,Me).sph(.035,-.32,1.17,.1,"#c98f8a")}},petbed:{n:"寵物窩",g:"kids",w:.7,d:.7,c:"#a9c0cb",b(n){n.cyl(.28,.28,.08,0,0,0,"L").tor(.27,.08,0,.09,0,"C",[1.57,0,0])}},teddy:{n:"大熊",g:"kids",w:.6,d:.6,c:"#cda780",b(n){n.sph(.24,0,.25,0,"C").sph(.15,0,.24,.12,"L").sph(.2,0,.6,.02,"C").sph(.08,0,.56,.18,"L").sph(.022,0,.59,.25,de);for(let t of[-1,1])n.sph(.07,t*.15,.76,0,"C").sph(.018,t*.075,.65,.2,de).sph(.09,t*.24,.35,.08,"C",[.8,1.4,.8]).sph(.1,t*.15,.09,.24,"C",[.9,.9,1.3])}},teepee:{n:"小帳篷",g:"kids",w:1.2,d:1.2,c:"#f7f3ec",b(n){n.cyl(.04,.72,1.45,0,.02,0,"C",[0,.785,0],4).cyl(.02,.36,.95,0,.02,.27,"#cdb59a",[-.33,.785,0],3);for(let[t,e]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.cyl(.015,.015,.35,t*.06,1.38,e*.06,Xt,[e*.35,0,-t*.35],6);n.sph(.05,.35,.72,.38,"#c98f8a").sph(.05,-.35,.72,.38,"#a9bba0")}},blocks:{n:"積木",g:"kids",w:.5,d:.4,c:"#ebd59b",b(n){n.box(.15,.15,.15,-.12,0,0,"C",.015).box(.15,.15,.15,.07,0,.03,"#a9c0cb",.015,[0,.3,0]).box(.15,.15,.15,-.03,.15,0,"#c98f8a",.015,[0,.15,0]).cyl(.001,.09,.12,-.03,.3,0,"#a9bba0",null,4).sph(.07,.24,.07,-.08,"#bdb2cb")}},horse:{n:"搖搖馬",g:"kids",w:.4,d:.9,c:"#e3bdb8",b(n){for(let t of[-1,1])n.tor(.75,.025,t*.14,.77,0,Xt,[0,1.57,0],.01).box(.05,.05,.85,t*.14,.02,0,Xt,.02).box(.05,.36,.05,t*.12,.06,.2,Xt,.01).box(.05,.36,.05,t*.12,.06,-.2,Xt,.01);n.sph(.18,0,.5,0,"C",[.8,.85,1.6]).box(.13,.4,.17,0,.55,.27,"C",.06,[.35,0,0]).box(.13,.15,.3,0,.84,.42,"C",.06,[.3,0,0]).box(.05,.4,.09,0,.62,.2,It,.02,[.35,0,0]).box(.2,.05,.26,0,.64,-.02,"#a9bba0",.02)}},lamp:{n:"落地燈",g:"deco",w:.42,d:.42,c:"#f7f3ec",light:1.45,b(n){n.cyl(.14,.16,.03,0,0,0,Me).cyl(.012,.012,1.35,0,.02,0,Me).cyl(.13,.21,.28,0,1.3,0,"glow:#f7ead0").cyl(.135,.135,.015,0,1.58,0,"C").cyl(.213,.213,.015,0,1.295,0,"C")}},tlamp:{n:"桌燈",g:"deco",w:.26,d:.26,c:"#a9bba0",small:1,light:.35,b(n){n.sph(.08,0,.08,0,"C").cyl(.012,.012,.1,0,.14,0,Me).cyl(.08,.13,.17,0,.21,0,"glow:#f7ead0")}},pend:{n:"吊燈",g:"deco",w:.45,d:.45,c:"#cfa85a",hang:1.75,light:0,b(n){n.cyl(.006,.006,.62,0,.23,0,de).sph(.23,0,0,0,"C",[1,.75,1]).sph(.2,0,-.05,0,"glow:#f9ecd0",[1,.7,1])}},pend2:{n:"紙燈籠",g:"deco",w:.55,d:.55,c:"#f7f3ec",hang:1.75,light:0,b(n){n.cyl(.006,.006,.6,0,.25,0,de).sph(.28,0,0,0,"glow:#f9f0dd");for(let t=-2;t<3;t++)n.tor(.28*Math.sqrt(1-(t/3.2)**2),.004,0,t*.087,0,"D",[1.57,0,0])}},plant:{n:"龜背芋",g:"deco",w:.7,d:.7,c:"#f7f3ec",b(n){Ul(n,.2,.32,"C");for(let t=0;t<9;t++){let e=t*2.4,i=.14+t*.018,s=1.15-t*.075;n.cyl(.01,.01,s-.3,Math.cos(e)*i*.5,.3,Math.sin(e)*i*.5,rn,[Math.sin(e)*.25,0,-Math.cos(e)*.25],6).sph(.15,Math.cos(e)*i*1.5,s,Math.sin(e)*i*1.5,t%2?rn:"#7d9a76",[1,.12,.8],[Math.sin(e)*.5,-e,-Math.cos(e)*.5])}}},fig:{n:"小樹盆栽",g:"deco",w:.6,d:.6,c:"#d9b59c",b(n){Ul(n,.18,.28,"C"),n.cyl(.02,.03,.85,0,.25,0,Me).blob(.26,0,1.25,0,rn).blob(.18,.17,1.08,.06,xs).blob(.18,-.15,1.05,-.05,rn)}},cactus:{n:"仙人掌",g:"deco",w:.2,d:.2,c:"#d9b59c",small:1,b(n){Ul(n,.075,.1,"C"),n.sph(.055,0,.18,0,rn,[1,1.7,1]).sph(.03,.06,.19,0,xs,[1,1.5,1]).sph(.02,0,.275,0,"#e3bdb8")}},vase:{n:"花瓶",g:"deco",w:.25,d:.25,c:"#a9c0cb",small:1,b(n){[[0,0,.38,"#e3bdb8"],[.07,.03,.33,"#ebd59b"],[-.07,.03,.34,"#f7f3ec"],[.02,-.06,.32,"#c98f8a"]].forEach(t=>Lp(n,...t,.055)),n.sph(.075,0,.075,0,"C").cyl(.035,.05,.1,0,.1,0,"C")}},candle:{n:"蠟燭",g:"deco",w:.2,d:.2,c:"#f7f3ec",small:1,light:.2,b(n){n.cyl(.09,.08,.015,0,0,0,Xt).cyl(.03,.03,.12,0,.015,0,"C").cyl(.001,.011,.04,0,.14,0,"glow:#f2cf85")}},tea:{n:"茶具",g:"deco",w:.4,d:.3,c:"#a9bba0",small:1,b(n){n.box(.4,.02,.27,0,0,0,Xt,.009).sph(.07,-.08,.08,0,"C").cyl(.02,.012,.09,.005,.07,0,"C",[0,0,-.9]).sph(.014,-.08,.155,0,Me).cyl(.035,.025,.05,.11,.02,.05,It).cyl(.035,.025,.05,.11,.02,-.06,It)}},cake:{n:"草莓蛋糕",g:"deco",w:.3,d:.3,c:"#f7f3ec",small:1,b(n){n.cyl(.15,.15,.015,0,.05,0,"C").cyl(.03,.07,.05,0,0,0,"C").cyl(.11,.11,.09,0,.065,0,"#f6e8d5").cyl(.113,.113,.03,0,.14,0,It);for(let t=0;t<6;t++)n.sph(.022,Math.cos(t*1.047)*.075,.185,Math.sin(t*1.047)*.075,"#c9736f",[1,1.2,1])}},fruit:{n:"水果盤",g:"deco",w:.32,d:.32,c:"#cda780",small:1,b(n){n.cyl(.15,.08,.06,0,0,0,"C"),[["#c98f8a",-.05,.03],["#e2b06f",.06,.02],["#a9bba0",0,-.06],["#ebd59b",0,.01]].forEach(([t,e,i],s)=>n.sph(.05,e,.085+(s===3?.06:0),i,t))}},record:{n:"唱盤",g:"deco",w:.42,d:.34,c:"#b98f68",small:1,b(n){n.box(.42,.09,.34,0,0,0,"C",.02).cyl(.14,.14,.01,-.04,.09,0,de,null,32).cyl(.045,.045,.012,-.04,.09,0,"#e3bdb8").box(.012,.012,.18,.13,.11,0,Ie,0,[0,.4,0])}},paint1:{n:"風景畫",g:"wallart",w:.8,d:.05,c:"#cda780",wall:1.15,b(n){n.box(.8,.6,.04,0,0,.02,"C",.012).box(.7,.5,.01,0,.05,.04,"#dfe8e6",0).box(.7,.16,.012,0,.05,.041,"#a9bba0",0).sph(.09,.16,.37,.042,"#ebd59b",[1,1,.08]).cyl(.001,.2,.22,-.13,.2,.046,"#8aa28c",[0,0,0],3)}},paint2:{n:"三連畫",g:"wallart",w:1.3,d:.05,c:"#f7f3ec",wall:1.2,b(n){["#e3bdb8","#a9c0cb","#ebd59b"].forEach((t,e)=>{let i=(e-1)*.45;n.box(.38,.52,.035,i,0,.018,"C",.01).sph(.1,i,.29-e%2*.05,.036,t,[1,1,.06]).box(.02,.18,.006,i,.08,.036,rn,0)})}},photo:{n:"照片牆",g:"wallart",w:1,d:.05,c:"#b98f68",wall:1.1,b(n){[[-.33,.35,.28,.34],[0,.42,.26,.26],[.32,.3,.3,.38],[-.28,0,.36,.28],[.1,.05,.28,.3]].forEach(([t,e,i,s],r)=>n.box(i,s,.03,t,e,.015,r%2?It:"C",.008).box(i-.08,s-.08,.006,t,e+.04,.03,["#e3bdb8","#a9c0cb","#a9bba0","#ebd59b","#bdb2cb"][r],0))}},mirror:{n:"圓鏡",g:"wallart",w:.7,d:.05,c:"#cda780",wall:1.15,b(n){n.cyl(.35,.35,.03,0,.33,.02,"C",[1.57,0,0],40).cyl(.31,.31,.03,0,.33,.028,"#dce8e9",[1.57,0,0],40)}},clock:{n:"時鐘",g:"wallart",w:.4,d:.05,c:"#6f8a72",wall:1.65,b(n){n.cyl(.2,.2,.04,0,.18,.02,"C",[1.57,0,0],32).cyl(.17,.17,.04,0,.18,.026,It,[1.57,0,0],32).box(.014,.12,.006,0,.2,.048,de,0).box(.085,.014,.006,.04,.193,.048,de,0)}},wshelf:{n:"層板",g:"wallart",w:1,d:.25,c:"#cda780",wall:1.35,b(n){n.box(1,.04,.24,0,0,.12,"C",.01);for(let t of[-1,1])n.box(.03,.12,.16,t*.38,-.12,.08,"D",.005);n.cyl(.05,.04,.09,-.35,.04,.12,It).blob(.08,-.35,.19,.12,rn).sph(.06,.38,.1,.12,"#e3bdb8"),["#c98f8a","#a9c0cb","#ebd59b","#a9bba0"].forEach((t,e)=>n.box(.045,.2+e%2*.03,.15,.02+e*.055,.04,.12,t,.005))}},curtain:{n:"窗簾",g:"wallart",w:1.5,d:.15,c:"#e3bdb8",wall:.12,b(n){n.cyl(.018,.018,1.6,0,1.4,.1,Xt,[0,0,1.57]);for(let t of[-1,1]){n.sph(.035,t*.8,2.2,.1,Xt);for(let e=0;e<4;e++)n.cyl(.05,.06,2.15,t*(.72-e*.085),.03,.09+e%2*.02,e%2?"C":"L",null,10)}}},wlamp:{n:"壁燈",g:"wallart",w:.2,d:.25,c:"#cfa85a",wall:1.55,light:.1,b(n){n.cyl(.05,.05,.03,0,0,.015,"C",[1.57,0,0]).cyl(.01,.01,.12,0,-.02,.07,"C",[1.57,0,0]).sph(.085,0,.1,.14,"glow:#f9ecd0")}},ac:{n:"冷氣",g:"wallart",w:.9,d:.25,c:"#f7f3ec",wall:2.05,b(n){n.box(.9,.29,.22,0,0,.11,"C",.05).box(.8,.03,.02,0,.04,.215,"D",.005)}},garland:{n:"小旗串",g:"wallart",w:1.8,d:.05,c:"#ebd59b",wall:1.7,b(n){["C","#a9c0cb","#e3bdb8","#a9bba0","C","#a9c0cb","#e3bdb8"].forEach((t,e)=>{let i=(e-3)*.26,s=.2+i*i*.3;n.cyl(.11,.001,.2,i,s,.02,t,[0,0,0],3)});for(let t=0;t<6;t++){let e=(t-3)*.26,i=e+.26,s=e*e*.3,r=i*i*.3;n.cyl(.005,.005,Math.hypot(.26,r-s),(e+i)/2,.4+(s+r)/2-Math.hypot(.26,r-s)/2,.02,Me,[0,0,Math.atan2(r-s,.26)-1.57],5)}}},xmas:{n:"聖誕樹",g:"fest",w:1.1,d:1.1,c:"#6f8a72",light:1,b(n){n.cyl(.07,.09,.25,0,0,0,Me),[[.55,.7,.2],[.44,.62,.62],[.31,.55,1.02]].forEach(([t,e,i])=>n.cyl(.02,t,e,0,i,0,"C",null,14));for(let t=0;t<20;t++){let e=t/20,i=t*2.4,s=.5*(1-e)+.05;n.sph(.04,Math.cos(i)*s,.32+e*1.15,Math.sin(i)*s,t%3?["#c98f8a","#ebd59b","#f7f3ec"][t%3]:"glow:#f7dc9a")}n.sph(.09,0,1.6,0,"glow:#f2cf85",[1,1,.4])}},gift:{n:"禮物",g:"fest",w:.6,d:.45,c:"#c98f8a",b(n){n.box(.32,.26,.32,-.1,0,0,"C",.015).box(.05,.265,.325,-.1,0,0,It,0).box(.325,.265,.05,-.1,0,0,It,0).sph(.05,-.15,.3,0,It,[1.2,.7,.7]).sph(.05,-.05,.3,0,It,[1.2,.7,.7]).box(.2,.18,.2,.19,0,.1,"#a9bba0",.012,[0,.4,0]).box(.035,.185,.205,.19,0,.1,"#ebd59b",0,[0,.4,0])}},wreath:{n:"花圈",g:"fest",w:.5,d:.1,c:"#6f8a72",wall:1.35,b(n){n.tor(.18,.055,0,.22,.05,"C");for(let t=0;t<8;t++)n.sph(.025,Math.cos(t*.785)*.18,.22+Math.sin(t*.785)*.18,.1,t%2?"#c98f8a":"#ebd59b");n.sph(.045,-.05,.04,.09,"#c98f8a",[1.3,.8,.5]).sph(.045,.05,.04,.09,"#c98f8a",[1.3,.8,.5])}},snowman:{n:"雪人",g:"fest",w:.7,d:.7,c:"#c98f8a",b(n){n.sph(.34,0,.3,0,"#fbfbf9").sph(.24,0,.78,0,"#fbfbf9").cyl(.001,.03,.16,0,.71,.29,"#e0a36c",[1.57,0,0]).tor(.2,.05,0,.6,0,"C",[1.57,0,0]).box(.09,.26,.05,.1,.36,.27,"C",.02,[-.3,0,0]).cyl(.22,.22,.03,0,.96,0,de).cyl(.14,.14,.2,0,.98,0,de);for(let t of[-1,1])n.sph(.022,t*.08,.84,.215,de).cyl(.012,.012,.4,t*.42,.45,0,Me,[0,0,-t*1],6)}},pumpkin:{n:"南瓜燈",g:"fest",w:.4,d:.4,c:"#dba36c",small:1,light:.2,b(n){for(let t=0;t<7;t++)n.sph(.12,Math.cos(t*.898)*.08,.13,Math.sin(t*.898)*.08,"C",[.9,1.05,.9]);n.cyl(.015,.025,.09,0,.23,0,rn,[.2,0,0]);for(let t of[-1,1])n.cyl(.001,.03,.045,t*.06,.14,.18,"glow:#f7dc9a",[0,0,0],3);n.box(.1,.025,.03,0,.08,.175,"glow:#f7dc9a",.01)}},tree:{n:"大樹",g:"green",w:1.5,d:1.5,c:"#a3b88c",b:Hu()},cherry:{n:"櫻花樹",g:"green",w:1.5,d:1.5,c:"#ecc9c8",b:Hu(null,"#f8e6e4")},apple:{n:"蘋果樹",g:"green",w:1.5,d:1.5,c:"#8fa983",b:Hu(null,"#c9736f")},pine:{n:"松樹",g:"green",w:1.3,d:1.3,c:"#7f9a83",b(n){n.cyl(.09,.12,.6,0,0,0,"#93735a"),[[.68,1,.45],[.54,.9,1.05],[.38,.85,1.6]].forEach(([t,e,i])=>n.cyl(.02,t,e,0,i,0,"C",null,12))}},palm:{n:"椰子樹",g:"green",w:1.4,d:1.4,c:"#9db382",b(n){for(let t=0;t<7;t++)n.cyl(.075,.1,.36,t*t*.008,t*.34,0,t%2?"#b0937a":"#a5876d");for(let t=0;t<8;t++){let e=t*.785;n.sph(.45,.33+Math.cos(e)*.42,2.42,Math.sin(e)*.42,t%2?"C":"D",[1,.07,.25],[0,-e,-.35])}n.sph(.08,.4,2.3,.08,Me).sph(.08,.25,2.3,.06,Me)}},bush:{n:"灌木",g:"green",w:.9,d:.7,c:"#9db38a",b(n){n.blob(.32,0,.27,0,"C").blob(.24,.27,.2,.06,"C").blob(.24,-.27,.2,.03,"C")}},topiary:{n:"圓球樹",g:"green",w:.55,d:.55,c:"#8fa983",b(n){Ul(n,.2,.3),n.cyl(.025,.03,.5,0,.28,0,Me).blob(.27,0,.95,0,"C").blob(.17,0,1.3,0,"C")}},tulip:{n:"鬱金香",g:"green",w:.9,d:.5,c:"#e3aeb0",b(n){for(let t=0;t<14;t++){let e=-.38+t%7*.126,i=(t>6?.12:-.12)+t%2*.05,s=.26+t*5%4*.025;n.cyl(.008,.008,s,e,0,i,rn,null,6).sph(.045,e,s+.03,i,t%3?"C":"L",[.85,1.3,.85]).sph(.06,e+.03,.09,i,xs,[.25,1.5,.5])}}},daisy:{n:"小雛菊",g:"green",w:.8,d:.6,c:"#fbf9f3",b(n){for(let t=0;t<12;t++)Lp(n,Math.cos(t*2.4)*.1*Math.sqrt(t),Math.sin(t*2.4)*.075*Math.sqrt(t),.13+t%4*.03,"C",.06)}},sunf:{n:"向日葵",g:"green",w:.9,d:.4,c:"#ebc868",b(n){for(let t=0;t<4;t++){let e=-.33+t*.22,i=.95+t%2*.2;n.cyl(.015,.018,i,e,0,0,rn,null,6).cyl(.13,.13,.025,e,i-.02,.04,"C",[1.3,0,0],12).cyl(.07,.07,.035,e,i-.02,.05,Me,[1.3,0,0]).sph(.09,e+.07,i*.5,0,xs,[1,.2,.6],[0,0,.4])}}},lav:{n:"薰衣草",g:"green",w:.9,d:.5,c:"#b3a5c9",b(n){for(let t=0;t<26;t++){let e=-.4+t%9*.1,i=-.15+Math.floor(t/9)*.15,s=.25+t*7%5*.03;n.cyl(.006,.008,s,e,0,i,rn,null,5).sph(.028,e,s+.05,i,t%2?"C":"D",[.9,2.4,.9])}}},bedf:{n:"花圃",g:"green",w:1.4,d:.5,c:"#b98f68",b(n){n.box(1.4,.22,.5,0,0,0,"C",.02).box(1.3,.02,.4,0,.21,0,"#86705c",0);let t=["#e3bdb8","#ebd59b","#f7f3ec","#bdb2cb","#c98f8a"];for(let e=0;e<14;e++){let i=-.58+e%7*.19,s=e>6?.1:-.1;n.sph(.085,i,.27,s,rn).sph(.055,i,.36+e%3*.02,s,t[e%5])}}},veg:{n:"菜園",g:"green",w:1.4,d:.9,c:"#b98f68",b(n){n.box(1.4,.16,.9,0,0,0,"C",.02).box(1.3,.02,.8,0,.15,0,"#86705c",0);for(let t=0;t<5;t++){let e=-.5+t*.25;n.blob(.1,e,.23,-.24,xs).cyl(.03,.01,.06,e,.16,.02,"#dba36c").sph(.05,e,.28,.02,rn,[.7,1.4,.7]).sph(.045,e,.26,.27,"#c9736f").sph(.06,e+.04,.2,.3,rn)}}},rock:{n:"石頭",g:"green",w:.8,d:.6,c:"#c2beb6",b(n){n.sph(.27,-.08,.13,0,"C",[1.1,.7,.9]).sph(.16,.24,.08,.1,"L",[1,.7,1]).sph(.1,.05,.05,.27,"D",[1,.7,1])}},bench:{n:"長椅",g:"yard",w:1.4,d:.55,c:"#b98f68",b(n){for(let t=0;t<3;t++)n.box(1.4,.04,.13,0,.42,-.1+t*.15,"C",.012);for(let t=0;t<2;t++)n.box(1.4,.13,.035,0,.56+t*.17,-.22,"C",.012,[-.12,0,0]);for(let t of[-1,1])n.box(.05,.42,.42,t*.58,0,.02,de,.012).box(.04,.5,.04,t*.58,.4,-.24,de,.01,[-.12,0,0])}},parasol:{n:"陽傘桌椅",g:"yard",w:1.9,d:1.9,c:"#e3bdb8",b(n){n.cyl(.45,.45,.04,0,.68,0,It,null,32).cyl(.03,.03,2.2,0,0,0,Xt).cyl(.2,.24,.06,0,0,0,Ie);for(let t=0;t<8;t++){let e=t*.785;n.sph(.5,Math.cos(e)*.42,2.02,Math.sin(e)*.42,t%2?"C":It,[1.05,.08,.72],[0,-e,-.32])}for(let[t,e]of[[-.72,0],[.72,0],[0,.72]])n.cyl(.2,.17,.07,t,.4,e,"C").cyl(.03,.05,.4,t,0,e,Xt)}},lounge:{n:"躺椅",g:"yard",w:.7,d:1.8,c:"#a9c0cb",b(n){n.box(.7,.06,1.2,0,.28,.28,Xt,.02).box(.62,.09,1.15,0,.33,.28,"C",.04).box(.7,.06,.75,0,.45,-.58,Xt,.02,[.65,0,0]).box(.62,.09,.72,0,.51,-.55,"C",.04,[.65,0,0]).box(.4,.09,.18,0,.75,-.72,It,.04,[.65,0,0]),n.legs(.7,1.3,.3,Xt)}},swing:{n:"鞦韆",g:"yard",w:1.9,d:1.1,c:"#cda780",b(n){for(let t of[-1,1])for(let e of[-1,1])n.cyl(.035,.04,2.1,t*.85,0,e*.22,"C",[-e*.21,0,0]);n.cyl(.035,.035,1.85,0,1.12,0,"C",[0,0,1.57]);for(let t of[-1,1])n.cyl(.008,.008,1.6,t*.3,.45,0,It,null,6);n.box(.7,.05,.28,0,.42,0,"#e3bdb8",.02)}},slide:{n:"溜滑梯",g:"yard",w:.75,d:2.3,c:"#ebd59b",b(n){n.box(.6,.05,1.75,0,.62,.32,"C",.02,[.68,0,0]);for(let t of[-1,1])n.box(.05,.16,1.75,t*.3,.6,.34,"#a9c0cb",.02,[.68,0,0]).box(.05,1.7,.05,t*.3,0,-.62,Xt,.015).box(.05,1.7,.05,t*.3,0,-.98,Xt,.015);n.box(.62,.05,.42,0,1.16,-.8,Xt,.015).box(.62,.05,.04,0,1.6,-.8,Xt,.01);for(let t=0;t<4;t++)n.box(.55,.04,.05,0,.2+t*.25,-1,Xt,.01)}},slamp:{n:"庭園燈",g:"yard",w:.35,d:.35,c:"#6f8a72",light:1.9,b(n){n.cyl(.1,.13,.12,0,0,0,"C").cyl(.03,.04,1.7,0,.1,0,"C").cyl(.12,.09,.26,0,1.8,0,"glow:#f9ecd0",null,6).cyl(.02,.17,.12,0,2.06,0,"C",null,6)}},pathl:{n:"小地燈",g:"yard",w:.2,d:.2,c:"#55534f",light:.35,b(n){n.cyl(.02,.02,.28,0,0,0,"C").cyl(.06,.06,.09,0,.26,0,"glow:#f9ecd0").cyl(.03,.09,.04,0,.35,0,"C")}},mail:{n:"信箱",g:"yard",w:.3,d:.45,c:"#c98f8a",b(n){n.box(.07,.9,.07,0,0,0,Xt,.012).box(.26,.18,.42,0,.88,0,"C",.02).cyl(.13,.13,.42,0,.85,0,"C",[1.57,0,0]).box(.02,.16,.06,.145,1.06,0,"#ebd59b",.005).box(.16,.02,.01,0,1,.215,de,0)}},fount:{n:"噴水池",g:"yard",w:1.8,d:1.8,c:"#d8d4cb",b(n){n.cyl(.9,.95,.35,0,0,0,"C",null,36).cyl(.78,.78,.01,0,.35,0,"#a9cfd6",null,36).cyl(.09,.14,.75,0,.3,0,"C").cyl(.42,.2,.14,0,.95,0,"C",null,28).cyl(.36,.36,.01,0,1.09,0,"#a9cfd6",null,28).cyl(.02,.05,.4,0,1.08,0,"glass:#d5ecf0").sph(.09,0,1.5,0,"glass:#e5f4f6")}},pool:{n:"泳池",g:"yard",w:3.6,d:2.2,c:"#f7f3ec",b(n){n.box(3.6,.12,2.2,0,0,0,"C",.05).box(3.2,.01,1.8,0,.115,0,"#a5d0d8",0);for(let t=0;t<5;t++)n.box(.4,.004,.025,-1.1+t*.55,.124,-.5+t*.37%1,"#e0f1f3",0);n.tor(.22,.07,.8,.17,.3,"#e3bdb8",[1.57,0,0]);for(let t of[-1,1])n.tor(.18,.02,-1.72,.3,t*.18,Ie,[0,0,0],3.14)}},bbq:{n:"烤肉架",g:"yard",w:.8,d:.55,c:"#c98f8a",b(n){n.legs(.6,.45,.62,de).box(.65,.2,.45,0,.58,0,"C",.07).box(.6,.015,.4,0,.78,0,Ie,0).cyl(.03,.03,.14,-.1,.74,.02,"#a5674e",[1.57,0,0]).cyl(.03,.03,.14,0,.74,.02,"#a5674e",[1.57,0,0]).cyl(.035,.035,.03,.14,.8,0,"#ebd59b").box(.2,.03,.4,.42,.72,0,Xt,.01)}},camp:{n:"營火",g:"yard",w:.8,d:.8,c:"#c2beb6",light:.5,b(n){for(let t=0;t<9;t++)n.sph(.1,Math.cos(t*.698)*.34,.06,Math.sin(t*.698)*.34,"C",[1,.75,1]);for(let t=0;t<3;t++)n.cyl(.04,.04,.5,0,-.15,0,Me,[1.35,0,t*2.09]);n.cyl(.001,.15,.48,0,.08,0,"glow:#efb36b",null,8).cyl(.001,.08,.3,.07,.08,.07,"glow:#f7dc9a",null,8)}},doghouse:{n:"狗屋",g:"yard",w:.9,d:1,c:"#c98f8a",b(n){n.box(.75,.55,.85,0,0,0,It,.02);for(let t of[-1,1])n.box(.62,.05,1,t*.23,.69,0,"C",.015,[0,0,-t*.72]);n.cyl(.001,.4,.34,0,.54,.41,It,[0,0,0],3),n.box(.32,.26,.02,0,.02,.42,de,0).cyl(.16,.16,.02,0,.27,.42,de,[1.57,0,0])}},car:{n:"小車",g:"yard",w:1.7,d:3.3,c:"#a9c0cb",b(n){n.box(1.6,.55,3.2,0,.28,0,"C",.22).box(1.4,.62,1.7,0,.75,-.2,"L",.22).box(1.24,.36,1.74,0,.88,-.2,"#8fa5ab",.1).box(1.44,.36,1.35,0,.88,-.2,"#8fa5ab",.1);for(let t of[-.75,.75])for(let e of[-1,1])n.cyl(.3,.3,.2,t,.2,e,de,[0,0,1.57],24).cyl(.15,.15,.22,t,.19,e,It,[0,0,1.57]);for(let t of[-1,1])n.sph(.13,t*.52,.6,1.55,"glow:#fbf3df",[1,1,.5]).sph(.09,t*.58,.6,-1.57,"#c9736f",[1,1,.5]);n.box(1.5,.12,.1,0,.3,1.58,It,.04).box(1.5,.12,.1,0,.3,-1.58,It,.04)}},bike:{n:"腳踏車",g:"yard",w:.5,d:1.6,c:"#a9bba0",b(n){for(let e of[-.5,.5])n.tor(.3,.022,0,.32,e,de,[0,1.57,0]).sph(.04,0,.32,e,Ie);let t=(e,i,s,r)=>{let o=Math.hypot(s-e,r-i);n.cyl(.02,.02,o,0,(e+s)/2-o/2,(i+r)/2,"C",[Math.atan2(r-i,s-e),0,0],8)};t(.32,-.5,.35,0),t(.35,0,.75,.36),t(.35,0,.8,-.18),t(.72,-.15,.75,.36),t(.32,-.5,.72,-.15),t(.32,.5,.92,.32),n.box(.14,.05,.24,0,.8,-.2,Me,.02).cyl(.014,.014,.46,0,.69,.32,Ie,[0,0,1.57]).box(.3,.2,.22,0,.66,.52,Xt,.02)}},laundry:{n:"曬衣架",g:"yard",w:1.7,d:.5,c:"#e3bdb8",b(n){for(let t of[-1,1])n.box(.05,1.5,.05,t*.82,0,0,Xt,.012).box(.05,.05,.5,t*.82,0,0,Xt,.012);n.cyl(.012,.012,1.65,0,.63,0,Ie,[0,0,1.57]),n.box(.42,.55,.03,-.45,.9,0,"C",.012).box(.38,.7,.03,.05,.75,0,"#a9c0cb",.012).box(.34,.45,.03,.5,1,0,It,.012)}},gtent:{n:"露營帳",g:"yard",w:2,d:2,c:"#cfc39a",light:.6,b(n){n.cyl(.03,1.25,1.5,0,0,0,"C",[0,.785,0],4).cyl(.02,.5,1,0,.01,.52,"glow:#f4e3bd",[-.36,0,0],3).sph(.05,0,1.52,0,It)}},arch:{n:"花拱門",g:"yard",w:1.4,d:.5,c:"#e3bdb8",b(n){for(let t of[-1,1])for(let e of[-.18,.18])n.box(.05,1.6,.05,t*.6,0,e,It,.012);for(let t of[-.18,.18])n.tor(.6,.03,0,1.6,t,It,[0,0,0],3.1416);for(let t=0;t<22;t++){let e=t/21,i=e*3.1416,s=Math.cos(i)*.62,r=1.6+Math.sin(i)*.62;n.blob(.11,s,r,(t%3-1)*.12,xs).sph(.05,s*1.12,r+.05,(t%2?1:-1)*.18,t%3?"C":It)}for(let t of[-1,1])for(let e=0;e<6;e++)n.blob(.11,t*.62,.15+e*.27,(e%3-1)*.12,rn).sph(.045,t*.7,.2+e*.27,(e%2?1:-1)*.16,"C")}},awning:{n:"遮陽棚",g:"yard",w:1.6,d:.8,c:"#a9bba0",wall:2.05,b(n){for(let t=0;t<8;t++)n.box(.2,.03,.85,-.7+t*.2,.1,.38,t%2?It:"C",0,[.42,0,0]).box(.2,.14,.02,-.7+t*.2,-.18,.76,t%2?It:"C",.008)}},plate:{n:"木招牌",g:"yard",w:.8,d:.08,c:"#b98f68",wall:1.75,b(n){n.box(.8,.3,.05,0,0,.03,"C",.03).box(.1,.09,.02,-.22,.09,.055,It,.005).cyl(.001,.09,.07,-.22,.17,.055,It,null,4);for(let t=0;t<2;t++)n.box(.32,.03,.01,.12,.1+t*.09,.057,It,.003)}},stair:{n:"樓梯",g:"struct",w:1,d:3,c:"#cda780",stair:1,b(n){for(let s=0;s<12;s++){let r=.21666666666666667*(s+1),o=1.5-(s+.5)*3/12;n.box(.9,.05,.28,0,r-.05,o,"C",.01).box(.86,.21666666666666667,.02,0,r-.21666666666666667,o+.115,It,0)}let e=Math.hypot(3,2.6),i=Math.atan2(2.6,3);for(let s of[-1,1]){n.box(.05,.22,e,s*.46,1.1,.02,It,.01,[i,0,0]).box(.05,.05,e,s*.46,2.12,0,"D",.02,[i,0,0]);for(let r=0;r<7;r++){let o=(r+.5)/7;n.box(.03,.85,.03,s*.46,o*2.6,1.5-o*3,It,.006)}}}},pillar:{n:"柱子",g:"struct",w:.35,d:.35,c:"#f7f3ec",b(n){n.box(.34,.1,.34,0,0,0,"C",.02).cyl(.11,.13,2.4,0,.1,0,"C").box(.34,.1,.34,0,2.5,0,"C",.02)}}},Xr={indoor:[["living","客廳"],["bed","臥室"],["kitchen","餐廚"],["bath","衛浴"],["study","書房"],["kids","童趣寵物"],["deco","燈與小物"],["wallart","牆飾"],["fest","節慶"]],garden:[["green","植栽"],["yard","設施"]]};var Xo="glass:#cfe4e8",Ev="#cfa85a",on=(n,t,e,i,s,r,o=.05,a=.16,l=!0)=>{n.box(o,s-i,a,t+o/2,i,0,r,.008).box(o,s-i,a,e-o/2,i,0,r,.008).box(e-t,o,a,(t+e)/2,s-o,0,r,.008),l&&n.box(e-t,o,a,(t+e)/2,i,0,r,.008)},Ai=(n,t,e,i,s,r=0)=>n.box(e-t,s-i,.02,(t+e)/2,i,r,Xo,0),ys=(n,t,e,i,s)=>t.forEach(r=>n.box(.025,i-e,.05,r,e,0,s,0)),Js=(n,t,e,i,s)=>t.forEach(r=>n.box(i-e,.025,.05,(e+i)/2,r-.012,0,s,0)),Wo=(n,t,e,i,s)=>n.box(e-t+.1,.035,.12,(t+e)/2,i-.03,s*.1,"#f7f3ec",.01),qr=(n,t,e=.95)=>{for(let i of[-1,1])n.sph(.03,t,e,i*.06,Ev)},Vu=(n,t,e,i,s,r,o=.16)=>{let a=(e-t)/2,l=s-a;n.box(.05,l-i,o,t+.025,i,0,r,.008).box(.05,l-i,o,e-.025,i,0,r,.008).tor(a-.02,.035,(t+e)/2,l,0,r,[0,0,0],Math.PI)},Nl=(n,t,e,i,s)=>n.box(e-t,i,.05,(t+e)/2,.02,0,s,.012),$e={door:{n:"木門",g:"door",len:1,r:[.08,.92,0,2.08],c:"#b98f68",b(n){on(n,.08,.92,0,2.08,"#f7f3ec",.05,.16,!1),Nl(n,.13,.87,2,"C");for(let[t,e]of[[.2,.7],[1.1,.75]])n.box(.5,e,.064,.5,t,0,"L",.01);qr(n,.8)}},doorg:{n:"玻璃門",g:"door",len:1,r:[.08,.92,0,2.08],c:"#6f8a72",b(n){on(n,.08,.92,0,2.08,"C",.05,.16,!1),on(n,.13,.87,.02,2.03,"C",.09,.05),Ai(n,.2,.8,.1,1.95),Js(n,[.7,1.32],.2,.8,"C"),qr(n,.82)}},doorw:{n:"圓窗門",g:"door",len:1,r:[.08,.92,0,2.08],c:"#a9c0cb",b(n){on(n,.08,.92,0,2.08,"#f7f3ec",.05,.16,!1),Nl(n,.13,.87,2,"C"),n.cyl(.17,.17,.06,.5,1.47,0,"#dce9ea",[1.57,0,0],28).tor(.17,.02,.5,1.5,0,"#f7f3ec"),qr(n,.8)}},doora:{n:"拱形門",g:"door",len:1,r:[.08,.92,0,2.2],shape:"arch",c:"#c98f8a",b(n){Vu(n,.08,.92,0,2.2,"#f7f3ec"),Nl(n,.12,.88,1.78,"C"),n.cyl(.38,.38,.05,.5,1.755,0,"C",[1.57,0,0],32);for(let t of[.31,.5,.69])n.box(.012,2,.054,t,.05,0,"D",0);qr(n,.8)}},shoji:{n:"和室拉門",g:"door",len:2,r:[.08,1.92,0,2.08],c:"#b98f68",b(n){on(n,.08,1.92,0,2.08,"C",.05,.16,!1),[[.13,1.02,-.025],[.98,1.87,.025]].forEach(([t,e,i])=>{n.box(e-t,2,.02,(t+e)/2,.02,i,"#fbf8ef",0);for(let s=0;s<4;s++)n.box(.025,2,.035,t+(e-t)*s/3+(s===0?.012:s===3?-.012:0),.02,i,"C",0);for(let s=0;s<6;s++)n.box(e-t,.025,.035,(t+e)/2,.02+s*.394,i,"C",0)})}},double:{n:"雙開門",g:"door",len:2,r:[.2,1.8,0,2.15],c:"#7d5e48",b(n){on(n,.2,1.8,0,2.15,"#f7f3ec",.05,.16,!1);for(let t of[0,1]){let e=t?1.015:.25;Nl(n,e,e+.735,2.07,"C"),n.box(.5,.65,.064,e+.367,.18,0,"L",.01).box(.46,.85,.056,e+.367,1.05,0,"#dce9ea",0).box(.02,.85,.064,e+.367,1.05,0,"C",0).box(.46,.02,.064,e+.367,1.46,0,"C",0)}qr(n,.92),qr(n,1.08)}},slide:{n:"落地拉門",g:"door",len:2,r:[.06,1.94,0,2.2],c:"#f7f3ec",b(n){on(n,.06,1.94,0,2.2,"C",.05,.16,!1);for(let[t,e]of[[.11,1.02],[.98,1.89]])on(n,t,e,.02,2.15,"C",.045,.045);Ai(n,.15,1.85,.06,2.1)}},pass:{n:"方門洞",g:"door",len:1,r:[.08,.92,0,2.15],c:"#f7f3ec",b(n){on(n,.08,.92,0,2.15,"C",.05,.16,!1)}},passa:{n:"拱門洞",g:"door",len:2,r:[.25,1.75,0,2.35],shape:"arch",c:"#f7f3ec",b(n){Vu(n,.25,1.75,0,2.35,"C")}},garage:{n:"車庫門",g:"door",len:2,r:[.06,1.94,0,2.2],c:"#e6d8c3",b(n){on(n,.06,1.94,0,2.2,"C",.05,.16,!1);for(let t=0;t<5;t++)n.box(1.78,.42,.05,1,.02+t*.426,0,t%2?"C":"L",.012)}},win:{n:"方窗",g:"win",len:1,r:[.14,.86,.85,1.95],c:"#f7f3ec",b(n,t){on(n,.14,.86,.85,1.95,"C"),Ai(n,.18,.82,.9,1.9),ys(n,[.5],.9,1.9,"C"),Wo(n,.14,.86,.85,t)}},grid:{n:"格子窗",g:"win",len:1,r:[.12,.88,.8,2.05],c:"#6f8a72",b(n,t){on(n,.12,.88,.8,2.05,"C"),Ai(n,.16,.84,.85,2),ys(n,[.375,.625],.85,2,"C"),Js(n,[1.23,1.62],.16,.84,"C"),Wo(n,.12,.88,.8,t)}},arch:{n:"拱窗",g:"win",len:1,r:[.14,.86,.75,2.1],shape:"arch",c:"#f7f3ec",b(n,t){Vu(n,.14,.86,.75,2.1,"C"),n.box(.72,.05,.16,.5,.75,0,"C",.008),Ai(n,.17,.83,.8,1.74),n.cyl(.34,.34,.02,.5,1.73,0,Xo,[1.57,0,0],28),ys(n,[.5],.8,2.07,"C"),Js(n,[1.27,1.74],.17,.83,"C"),Wo(n,.14,.86,.75,t)}},round:{n:"圓窗",g:"win",len:1,r:[.15,.85,1.05,1.75],shape:"round",c:"#b98f68",b(n){n.tor(.34,.045,.5,1.4,0,"C"),n.cyl(.33,.33,.02,.5,1.39,0,Xo,[1.57,0,0],28),ys(n,[.5],1.07,1.73,"C"),Js(n,[1.4],.17,.83,"C")}},shut:{n:"百葉窗",g:"win",len:1,r:[.22,.78,.85,1.95],c:"#a9c0cb",b(n,t){on(n,.22,.78,.85,1.95,"#f7f3ec"),Ai(n,.26,.74,.9,1.9),ys(n,[.5],.9,1.9,"#f7f3ec"),Js(n,[1.4],.26,.74,"#f7f3ec");for(let e of[.1,.9]){n.box(.2,1.14,.03,e,.83,t*.08,"C",.008);for(let i=0;i<8;i++)n.box(.15,.03,.02,e,.92+i*.13,t*.1,"D",0)}Wo(n,.22,.78,.85,t)}},fbox:{n:"花台窗",g:"win",len:1,r:[.14,.86,.9,1.95],c:"#b98f68",b(n,t){on(n,.14,.86,.9,1.95,"#f7f3ec"),Ai(n,.18,.82,.95,1.9),ys(n,[.5],.95,1.9,"#f7f3ec"),Js(n,[1.45],.18,.82,"#f7f3ec"),n.box(.8,.17,.2,.5,.68,t*.17,"C",.012);for(let e=0;e<7;e++)n.sph(.065,.17+e*.11,.88,t*.17,"#8fa983").sph(.045,.17+e*.11,.95,t*(.17+e%2*.05),["#e3bdb8","#f7f3ec","#ebd59b"][e%3])}},wide:{n:"寬景窗",g:"win",len:2,r:[.14,1.86,.75,2.05],c:"#f7f3ec",b(n,t){on(n,.14,1.86,.75,2.05,"C"),Ai(n,.18,1.82,.8,2),ys(n,[.6,1.4],.8,2,"C"),Wo(n,.14,1.86,.75,t)}},bay:{n:"凸窗",g:"win",len:2,r:[.2,1.8,.6,2.1],c:"#f7f3ec",b(n,t){let e=t*.42;n.box(1.7,.08,.5,1,.55,t*.25,"C",.012).box(1.76,.1,.54,1,2.08,t*.25,"D",.02);for(let i of[.2,.73,1.27,1.8])n.box(.05,1.46,.05,i,.63,e,"C",.008);n.box(1.6,1.44,.02,1,.63,e,Xo,0);for(let i of[.2,1.8])n.box(.02,1.44,.36,i,.63,t*.24,Xo,0);n.box(1.64,.04,.04,1,1.35,e,"C",0)}},tall:{n:"落地窗",g:"win",len:1,r:[.06,.94,.08,2.2],c:"#55534f",b(n){on(n,.06,.94,.08,2.2,"C",.04),Ai(n,.1,.9,.12,2.16),Js(n,[1.6],.1,.9,"C")}},strip:{n:"高窗",g:"win",len:2,r:[.12,1.88,1.65,2.15],c:"#55534f",b(n){on(n,.12,1.88,1.65,2.15,"C",.04),Ai(n,.15,1.85,1.69,2.11),ys(n,[.7,1.3],1.69,2.11,"C")}}};function Dp(n){let[t,e,i,s]=n.r,r=[];if(n.shape==="round"){let o=(e-t)/2;for(let a=0;a<28;a++)r.push([(t+e)/2+Math.cos(a/28*6.2832)*o,(i+s)/2+Math.sin(a/28*6.2832)*o]);return r}if(r.push([t,i],[e,i]),n.shape==="arch"){let o=(e-t)/2;for(let a=0;a<=16;a++)r.push([(t+e)/2+Math.cos(a/16*Math.PI)*o,s-o+Math.sin(a/16*Math.PI)*o])}else r.push([e,s],[t,s]);return r}var $u={};D0($u,{H:()=>Ji,IN0:()=>Ci,MAXF:()=>zl,N:()=>Je,OUT0:()=>Np,RAILS:()=>js,T:()=>xn,addWalls:()=>ts,attach:()=>Pi,balcony:()=>tr,cellOf:()=>Fn,cleanup:()=>Bn,clearOpening:()=>vs,defaultFloor:()=>Bl,edgeOk:()=>qo,ek:()=>Ft,enclosed:()=>Ke,footprint:()=>Zr,inLot:()=>Ks,itemY:()=>Zu,mainEdge:()=>ji,nameSpace:()=>Yu,newFloor:()=>Ki,newHouse:()=>Rn,nextEdge:()=>$i,nid:()=>mi,paint:()=>Ri,paintSpace:()=>zp,pe:()=>ce,perimeter:()=>kl,rectOf:()=>Zo,region:()=>Qs,removeEdge:()=>Qi,riders:()=>$r,room:()=>Qn,sameTiles:()=>Gu,sanitize:()=>Hl,setEdge:()=>Yr,setOpening:()=>Yo,spaces:()=>Fl,stairHoles:()=>er,tileTop:()=>kp,wallLine:()=>Wu,wallsOf:()=>qu});var Je=20,Ji=2.6,xn=.12,zl=3,Ci="paint|#f7f3ec",Np="siding|#f7f3ec",js={wall:{n:"牆"},half:{n:"矮牆"},rail:{n:"木欄杆"},iron:{n:"鐵欄杆"},glass:{n:"玻璃欄杆"},fence:{n:"木柵欄"},hedge:{n:"樹籬"}},Tv={rail:"#f7f3ec",iron:"#55534f",glass:"#cdb59a",fence:"#f7f3ec",hedge:"#8fa983",half:"#f7f3ec"},Ki=()=>({t:{},w:{},i:[]}),Rn=n=>({v:1,name:n,floors:[Ki()],roof:{s:"hip",p:"shingle",c:"#c98f8a",ch:0},ground:"grass"}),Av=Date.now()%1e7,mi=()=>(++Av).toString(36),Ft=(n,t,e)=>`${n},${t},${e}`,ce=n=>{let[t,e,i]=n.split(",");return{o:t,x:+e,z:+i}},Ks=(n,t)=>n>=0&&t>=0&&n<Je&&t<Je,qo=(n,t,e)=>n==="h"?t>=0&&t<Je&&e>=0&&e<=Je:e>=0&&e<Je&&t>=0&&t<=Je,$i=(n,t=1)=>{let e=ce(n);return e.o==="h"?Ft("h",e.x+t,e.z):Ft("v",e.x,e.z+t)},ji=(n,t)=>n.w[t]?.p?$i(t,-1):t,jn=(n,t,e,i)=>n.w[Ft(t,e,i)]?.k==="wall";function Qs(n,t,e){let i=new Set([t+","+e]),s=[[t,e]],r=!1;for(;s.length;){let[o,a]=s.pop();Ks(o,a)||(r=!0);let l=(c,h,u)=>{if(u||c<-1||h<-1||c>Je||h>Je)return;let f=c+","+h;i.has(f)||(i.add(f),s.push([c,h]))};l(o+1,a,jn(n,"v",o+1,a)),l(o-1,a,jn(n,"v",o,a)),l(o,a+1,jn(n,"h",o,a+1)),l(o,a-1,jn(n,"h",o,a))}return{cells:i,out:r}}function Gu(n,t){let e=n.t[t],i=new Set([t]),s=[t];if(!e)return i;let r=(o,a,l)=>{let c=o+","+a;!l&&n.t[c]===e&&!i.has(c)&&(i.add(c),s.push(c))};for(;s.length;){let[o,a]=s.pop().split(",").map(Number);r(o+1,a,jn(n,"v",o+1,a)),r(o-1,a,jn(n,"v",o,a)),r(o,a+1,jn(n,"h",o,a+1)),r(o,a-1,jn(n,"h",o,a))}return i}function Ke(n){let t=Qs(n,-1,-1).cells,e=new Set;for(let i=0;i<Je;i++)for(let s=0;s<Je;s++)t.has(i+","+s)||e.add(i+","+s);return e}function Op(n){let t={},e=Np,i=0;for(let s in n.w){let r=n.w[s];if(r.k==="wall")for(let o of[r.a,r.b])o.startsWith("paint")||(t[o]=(t[o]||0)+1,t[o]>i&&(i=t[o],e=o))}return e}function Yr(n,t,e,i,s){let r=ce(t);if(!qo(r.o,r.x,r.z))return;let o=n.w[t];if(o&&o.k===e)return;o&&vs(n,t);let a="paint|"+(Tv[e]||"#f7f3ec");n.w[t]={k:e,a:i||(e==="wall"?Ci:a),b:s||(e==="wall"?Ci:a)}}function Qi(n,t){n.w[t]&&(vs(n,t),delete n.w[t])}function vs(n,t){t=ji(n,t);let e=n.w[t];if(!e)return;let i=$i(t);n.w[i]?.p&&delete n.w[i].p,delete e.o,delete e.oc}function Yo(n,t,e,i,s){if(n.w[t]?.k!=="wall")return null;t=ji(n,t);let r=t;if(i===2){let o=a=>n.w[a]?.k==="wall"&&!(n.w[a].o&&a!==t)&&!(n.w[a].p&&$i(a,-1)!==t);if(!o($i(t))&&(r=$i(t,-1),!o(r)))return null}return vs(n,t),vs(n,r),n.w[r].o=e,n.w[r].oc=s,i===2&&(n.w[$i(r)].p=1),r}var Zo=(n,t)=>({x0:Math.min(n.x,t.x),z0:Math.min(n.z,t.z),x1:Math.max(n.x,t.x),z1:Math.max(n.z,t.z)});function kl(n){let t=[];for(let e=n.x0;e<n.x1;e++)t.push([Ft("h",e,n.z0),"a"]),t.push([Ft("h",e,n.z1),"b"]);for(let e=n.z0;e<n.z1;e++)t.push([Ft("v",n.x0,e),"a"]),t.push([Ft("v",n.x1,e),"b"]);return t}function Qn(n,t,e="plank|#cda780",i=Ci){let s=Op(n),r=Ke(n);for(let[o,a]of kl(t)){let l=ce(o),c=a==="a"?l.o==="h"?[l.x,l.z-1]:[l.x-1,l.z]:[l.x,l.z],h=r.has(c.join(","))?Ci:s;n.w[o]?n.w[o].k!=="wall"?Yr(n,o,"wall",a==="a"?h:i,a==="b"?h:i):n.w[o][a==="a"?"b":"a"]=i:Yr(n,o,"wall",a==="a"?h:i,a==="b"?h:i)}for(let o=t.x0;o<t.x1;o++)for(let a=t.z0;a<t.z1;a++){let l=o+","+a;(!n.t[l]||Ti(n.t[l]))&&(n.t[l]=e)}}function tr(n,t,e="rail",i="deck|#b99878"){let s=Ke(n);for(let r=t.x0;r<t.x1;r++)for(let o=t.z0;o<t.z1;o++){let a=r+","+o;!s.has(a)&&!(n.t[a]&&!Ti(n.t[a]))&&(n.t[a]=i)}for(let r=t.x0;r<t.x1;r++)for(let o=t.z0;o<t.z1;o++)if(!s.has(r+","+o))for(let[a,l,c]of[[Ft("h",r,o),r,o-1],[Ft("h",r,o+1),r,o+1],[Ft("v",r,o),r-1,o],[Ft("v",r+1,o),r+1,o]])n.t[l+","+c]||s.has(l+","+c)?n.w[a]&&n.w[a].k!=="wall"&&!s.has(l+","+c)&&Qi(n,a):n.w[a]||Yr(n,a,e)}function Wu(n,t){let e=[];if(Math.abs(t.x-n.x)>=Math.abs(t.z-n.z))for(let i=Math.min(n.x,t.x);i<Math.max(n.x,t.x);i++)e.push(Ft("h",i,n.z));else for(let i=Math.min(n.z,t.z);i<Math.max(n.z,t.z);i++)e.push(Ft("v",n.x,i));return e}function ts(n,t,e){let i=Ke(n),s=Op(n);for(let r of t){let o=ce(r),a=(l,c)=>i.has(l+","+c)||n.t[l+","+c]&&!Ti(n.t[l+","+c])?Ci:s;e==="wall"?Yr(n,r,e,o.o==="h"?a(o.x,o.z-1):a(o.x-1,o.z),a(o.x,o.z)):Yr(n,r,e)}}function zp(n,t,e){let i=(s,r)=>{n.w[s]?.k==="wall"&&(n.w[s][r]=e)};for(let s of t){let[r,o]=s.split(",").map(Number);i(Ft("h",r,o),"b"),i(Ft("h",r,o+1),"a"),i(Ft("v",r,o),"b"),i(Ft("v",r+1,o),"a")}}function Ri(n,t,e,i,s){t=ji(n,t);let r=n.w[t];if(!r)return;if(r.k!=="wall"){if(!s){r.a=r.b=i;return}for(let c in n.w)n.w[c].k===r.k&&(n.w[c].a=n.w[c].b=i);return}let o=(c,h)=>{n.w[c]?.k==="wall"&&(n.w[c][h]=i)};if(o(t,e),r.o&&n.w[$i(t)]?.p&&o($i(t),e),!s)return;let a=ce(t),l=e==="b"?[a.x,a.z]:a.o==="h"?[a.x,a.z-1]:[a.x-1,a.z];zp(n,Qs(n,l[0],l[1]).cells,i)}var Xu={living:"客廳",dining:"餐廳",kitchen:"廚房",bed:"臥室",kids:"兒童房",study:"書房",bath:"浴室",stair:"樓梯間",room:"房間",deck:"陽台",yard:"庭院"},Up=Object.keys(Xu),Ol={living:{sofa1:2,sofa2:4,sofa3:5,sofaL:5,tv:4,fire:3,piano:2,egg:1,coffee:1,coffee2:1},dining:{dine:3,round:3,chair:.5},kitchen:{sink:4,stove:4,fridge:3,oven:2,island:2,counter:1},bed:{bed1:6,bed2:7,canopy:7,ward:2,night:1,dresser:1},kids:{bunk:8,crib:7,teepee:3,horse:2,blocks:1,teddy:1},study:{desk:3,pc:4,easel:3,ochair:1,shelf:1,lowshelf:1},bath:{tub:6,shower:6,toilet:6,basin:3}},Cv=[[/兒童|小孩/,"kids"],[/臥|睡|衣|套房/,"bed"],[/浴|廁|衛/,"bath"],[/廚/,"kitchen"],[/餐/,"dining"],[/書|茶|工作/,"study"],[/客|玄關|起居/,"living"],[/樓梯/,"stair"]];function Fn(n){if(!n.e)return Math.floor(n.x)+","+Math.floor(n.z);let t=ce(n.e);return n.s==="b"?t.x+","+t.z:t.o==="h"?t.x+","+(t.z-1):t.x-1+","+t.z}function qu(n,t){let e=[];for(let i of t){let[s,r]=i.split(",").map(Number);for(let[o,a]of[[Ft("h",s,r),"b"],[Ft("h",s,r+1),"a"],[Ft("v",s,r),"b"],[Ft("v",s+1,r),"a"]])n.w[o]?.k==="wall"&&e.push([o,a])}return e}function Fl(n){let t=[];n.floors.forEach((i,s)=>{let r=Ke(i),o=new Set,a=c=>r.has(c)||i.t[c]&&!Ti(i.t[c]),l=c=>!a(c)&&i.t[c]&&(s>0||Dl(i.t[c]));for(let[c,h]of[["room",a],["deck",l]])for(let u=0;u<Je;u++)for(let f=0;f<Je;f++){let p=u+","+f;if(o.has(p)||!h(p))continue;let g=new Set([p]),_=[[u,f]];for(;_.length;){let[m,d]=_.pop();for(let[w,b,x]of[[m+1,d,jn(i,"v",m+1,d)],[m-1,d,jn(i,"v",m,d)],[m,d+1,jn(i,"h",m,d+1)],[m,d-1,jn(i,"h",m,d)]]){let U=w+","+b;!x&&Ks(w,b)&&!g.has(U)&&h(U)&&(g.add(U),_.push([w,b]))}}g.forEach(m=>o.add(m)),t.push(Rv(i,s,c,g))}}),t.sort((i,s)=>i.f-s.f||Up.indexOf(i.kind)-Up.indexOf(s.kind)||s.cells.size-i.cells.size);let e={};for(let i of t){let s=i.f+i.name;e[s]=(e[s]||0)+1,e[s]>1&&(i.name+=" "+e[s])}return t.push({k:"yard",kind:"yard",f:0,name:Xu.yard}),t}function Rv(n,t,e,i){let s=[...i].map(d=>d.split(",").map(Number)),r=s.map(d=>d[0]),o=s.map(d=>d[1]),a=r.reduce((d,w)=>d+w,0)/s.length,l=o.reduce((d,w)=>d+w,0)/s.length,c=d=>Math.hypot(d[0]-a,d[1]-l),h=s.reduce((d,w)=>c(w)<c(d)-.01?w:d),u={k:e,f:t,cells:i,c:h.join(","),x0:Math.min(...r),z0:Math.min(...o),x1:Math.max(...r)+1,z1:Math.max(...o)+1},f=Object.keys(n.n||{}).find(d=>i.has(d));f&&(u.own=n.n[f]);let p=e,g={},_=n.i.filter(d=>i.has(Fn(d)));for(let d of _)for(let w in Ol)Ol[w][d.t]&&(g[w]=(g[w]||0)+Ol[w][d.t]);if(e==="room"){let d=1.9;for(let w in Ol)g[w]>d&&(d=g[w],p=w);p==="room"&&_.some(w=>Mt[w.t].stair)&&(p="stair"),p==="bed"&&g.kids>4&&(p="kids")}let m=e==="room"&&g.bed>=6&&(p==="kitchen"||p==="living");return m&&(p="bed"),u.name=u.own||(m?"套房":e==="deck"&&!t?"露台":Xu[p]),u.own&&e==="room"&&(p=Cv.find(([d])=>d.test(u.own))?.[1]||p),u.kind=p,u}function Yu(n,t,e){for(let i in n.n||{})t.cells.has(i)&&delete n.n[i];e&&((n.n||(n.n={}))[t.c]=e)}function Zr(n,t=0){let e=Mt[n.t],i=n.r*Math.PI/4;return(s,r)=>{let o=s-n.x,a=r-n.z,l=Math.cos(i),c=Math.sin(i);return Math.abs(o*l-a*c)<=e.w/2+t&&Math.abs(o*c+a*l)<=e.d/2+t}}function er(n,t){let e=new Set;if(t>0){for(let i of n.floors[t-1].i)if(Mt[i.t]?.stair){let s=Zr(i);for(let r=0;r<Je;r++)for(let o=0;o<Je;o++)s(r+.5,o+.5)&&e.add(r+","+o)}}return e}var kp=(n,t,e,i)=>{let s=n.floors[t].t[Math.floor(e)+","+Math.floor(i)];return s?Ti(s)&&t===0?.03:.08:t?.08:0};function Zu(n,t,e){let i=Mt[e.t];if(i.wall!=null)return t*Ji+i.wall+(e.y||0);if(i.hang)return t*Ji+i.hang+(e.y||0);let s=0;if(i.small)for(let r of n.floors[t].i){let o=Mt[r.t];r!==e&&o?.top&&o.top>s&&Zr(r)(e.x,e.z)&&(s=o.top)}return t*Ji+kp(n,t,e.x,e.z)+s+(i.flat?.002:0)}function $r(n,t){if(!Mt[t.t].top)return[];let e=Zr(t);return n.i.filter(i=>i!==t&&Mt[i.t]?.small&&e(i.x,i.z))}function Pi(n,t,e,i){let s=ce(t),r=e==="b"?1:-1,o=r*(xn/2+.004);s.o==="h"?(n.x=i,n.z=s.z+o,n.r=r>0?0:4):(n.z=i,n.x=s.x+o,n.r=r>0?2:6),n.e=t,n.s=e}function Bn(n){for(let t of n.floors)t.i=t.i.filter(e=>Mt[e.t]&&(Mt[e.t].wall==null||t.w[e.e]?.k==="wall"))}var Bl=n=>n+"|"+Pe[n].c;function Hl(n){if(!n||!Array.isArray(n.floors)||!n.floors.length)return null;let t=Rn(String(n.name||"我的房子").slice(0,20)),e=s=>typeof s=="string"&&/^\w+\|#[0-9a-f]{6}$/i.test(s),i=s=>/^#[0-9a-f]{6}$/i.test(s);return t.floors=n.floors.slice(0,zl).map(s=>{let r=Ki();for(let o in s.t||{}){let[a,l]=o.split(",").map(Number);Ks(a,l)&&e(s.t[o])&&(r.t[a+","+l]=s.t[o])}for(let o in s.w||{}){let a=ce(o),l=s.w[o];(a.o==="h"||a.o==="v")&&qo(a.o,a.x,a.z)&&js[l.k]&&e(l.a)&&e(l.b)&&(r.w[Ft(a.o,a.x,a.z)]={k:l.k,a:l.a,b:l.b,...l.o?{o:String(l.o),oc:i(l.oc)?l.oc:"#f7f3ec"}:{},...l.p?{p:1}:{}})}for(let o in s.n||{}){let[a,l]=o.split(",").map(Number),c=String(s.n[o]).trim().slice(0,8);Ks(a,l)&&c&&((r.n||(r.n={}))[a+","+l]=c)}return r.i=(s.i||[]).filter(o=>Mt[o.t]&&isFinite(o.x)&&isFinite(o.z)).map(o=>({id:mi(),t:o.t,x:+o.x,z:+o.z,r:(o.r|0)&7,c:i(o.c)?o.c:Mt[o.t].c,...o.y?{y:+o.y}:{},...o.e?{e:String(o.e),s:o.s==="a"?"a":"b"}:{}})),r}),Object.assign(t.roof,{s:n.roof?.s||"hip",p:n.roof?.p||"shingle",c:i(n.roof?.c)?n.roof.c:"#c98f8a",ch:n.roof?.ch?1:0}),t.ground=n.ground||"grass",Bn(t),t}var Vl=.32,Gl="#e9e1d4",bs="#f7f3ec",Le=(n,t,e)=>new D(n,t,e),Jr=class{constructor(){this.m=new Map}tri(t,e,i,s,r,o,a,l){let c=this.m.get(t);c||this.m.set(t,c={p:[],n:[],u:[]}),Le().subVectors(i,e).cross(Le().subVectors(s,e)).dot(r)<0&&([i,s]=[s,i],[a,l]=[l,a]);for(let u of[e,i,s])c.p.push(u.x,u.y,u.z),c.n.push(r.x,r.y,r.z);c.u.push(...o,...a,...l)}quad(t,e,i,s,r,o,a,l,c,h){this.tri(t,e,i,s,o,a,l,c),this.tri(t,e,s,r,o,a,c,h)}into(t){for(let[e,i]of this.m){let s=new Qe;s.setAttribute("position",new se(i.p,3)),s.setAttribute("normal",new se(i.n,3)),s.setAttribute("uv",new se(i.u,2));let r=new Ne(s,e);r.castShadow=r.receiveShadow=!0,t.add(r)}}};function Pv(n,t){let e=new ne;return n.o==="v"&&e.makeRotationY(-Math.PI/2),e.setPosition(n.x,t,n.z)}function Ju(n,t,e,i,s,r,o,a,l,c){let h=Le(0,0,1).transformDirection(e),u=h.clone().negate(),f=i.o==="h"?i.x:i.z,p=l[0]?-xn/2:0,g=s+(l[1]?xn/2:0),_,m=[];o&&a?_=[[p,0],o[0],...o.slice(1).reverse(),[g,0],[g,c],[p,c]]:(_=[[p,0],[g,0],[g,c],[p,c]],o&&(m=[o]));let d=C=>C.map(P=>new Nt(P[0],P[1])),w=[..._,...m.flat()],b=ll.triangulateShape(d(_),m.map(d)),[x,U]=i.o==="h"?[r.b,r.a]:[r.a,r.b];for(let[C,P,M]of[[x,xn/2,h],[U,-xn/2,u]]){let y=Wr("w",C),A=w.map(L=>Le(L[0],L[1],P).applyMatrix4(e)),I=w.map(L=>[L[0]+f,L[1]]);for(let[L,N,q]of b)n.tri(y,A[L],A[N],A[q],M,I[L],I[N],I[q])}t.base=e,t.box(g-p,.004,xn,(p+g)/2,c-.002,0,Gl,0);let E=.003;if(t.box(.004,c,xn-E,p+E+.002,0,0,Gl,0).box(.004,c,xn-E,g-E-.002,0,0,Gl,0),o)for(let C=0;C<o.length;C++){if(a&&C===0)continue;let P=o[C],M=o[(C+1)%o.length],y=Math.hypot(M[0]-P[0],M[1]-P[1]);t.box(y,.006,xn,(P[0]+M[0])/2,(P[1]+M[1])/2-.003,0,Gl,0,[0,0,Math.atan2(M[1]-P[1],M[0]-P[0])])}}function Ku(n,t,e,i=0,s=0){if(n.main=e,t==="half")return n.box(1+xn,.95,xn,.5,0,0,"C",0).box(1+xn+.03,.05,xn+.05,.5,.95,0,bs,.01);if(t==="hedge"){n.box(1.04,.85,.36,.5,0,0,"C",.12);for(let o=0;o<5;o++)n.blob(.14,.1+o*.2,.8,(o%2-.5)*.1,o%2?"C":"L",[1,.7,1]);return n}if(t==="fence"){for(let o of[.25,.62])n.box(1,.06,.03,.5,o,-.02,"C",0);for(let o=0;o<5;o++)n.box(.12,.78,.03,.1+o*.2,.04,.01,"C",.008).cyl(.001,.084,.1,.1+o*.2,.81,.01,"C",[0,.785,0],4);return n}for(let o of[0,1])n.box(.07,1.02,.07,o,.04,0,"C",.012);if(n.box(1,.05,.08,.5,.97,0,"C",.012),t==="glass")return n.box(.9,.78,.02,.5,.15,0,"glass:#d3e6e8",0);n.box(1,.035,.04,.5,.14,0,"C",0);let r=t==="iron"?7:5;for(let o=1;o<r;o++)t==="iron"?n.cyl(.01,.01,.82,o/r,.16,0,"C",null,6):n.box(.045,.82,.03,o/r,.16,0,"C",0);return n}function Fp(n,t,e){let i=n.floors[t],s=t*Ji,r=Ke(i),o=new He,a=new Map,l={},c=er(n,t),h=(E,C)=>{let P=E+","+C;return e?e.has(P):r.has(P)||i.t[P]&&!Ti(i.t[P])},u=E=>[h(...E.o==="h"?[E.x,E.z-1]:[E.x-1,E.z])?1:0,h(E.x,E.z)?1:0],f=E=>e&&!u(E).some(Boolean),p=new Jr,g=new Cn,_=t?Ke(n.floors[t-1]):null;for(let E in i.t){if(c.has(E)||e&&!e.has(E))continue;let[C,P]=E.split(",").map(Number),M=Ti(i.t[E]),y=M&&!t?.03:.08,A=i.t[E].startsWith("water"),I=s+y;p.quad(Wr("f",i.t[E]),Le(C,I,P),Le(C+1,I,P),Le(C+1,I,P+1),Le(C,I,P+1),Le(0,1,0),[C,P],[C+1,P],[C+1,P+1],[C,P+1]);let L=t?s-.08:-.02,N=A?"#d8d4cb":t?bs:"#d8d0c3";t&&g.box(1,.01,1,C+.5,L,P+.5,bs,0);for(let[q,H]of[[1,0],[-1,0],[0,1],[0,-1]]){let J=C+q+","+(P+H);i.t[J]&&!c.has(J)&&!(e&&!e.has(J))||g.box(q?.02:1,I-L-.001,H?.02:1,C+.5+q*.49,L,P+.5+H*.49,N,0)}}if(t===1&&!e)for(let E=0;E<=Je;E++)for(let C=0;C<=Je;C++){let P=[[E-1,C-1],[E,C-1],[E-1,C],[E,C]].map(y=>y.join(",")),M=P.filter(y=>i.t[y]);if(M.length===1&&Ti(i.t[M[0]])&&!P.some(y=>_.has(y))){let[y,A]=M[0].split(",").map(Number);g.box(.14,Ji-.08,.14,E+(y<E?-.1:.1),0,C+(A<C?-.1:.1),bs,.015)}}let m=new He;p.into(m),pi(g,m),o.add(m);let d=new Cn,w=(E,C,P)=>{let M=E+C+P;return a.has(M)||a.set(M,{o:E,nf:C,pf:P,ff:new Jr,fb:new Cn,lf:new Jr,lb:new Cn}),a.get(M)},b=(E,C,P)=>i.w[Ft(E,C,P)]?.k==="wall"&&!f({o:E,x:C,z:P});for(let E in i.w){let C=i.w[E],P=ce(E),M=Pv(P,s);if(f(P))continue;if(C.k!=="wall"){d.base=M,Ku(d,C.k,C.b.split("|")[1]);continue}if(C.p)continue;let y=C.o&&$e[C.o],A=y?y.len:1,[I,L]=u(P),N=w(P.o,I,L),q=(W,rt)=>{let[ct,st]=P.o==="h"?[P.x+W,P.z]:[P.x,P.z+W],Dt=P.o==="h"?b("h",rt<0?ct-1:ct,st):b("v",ct,rt<0?st-1:st),wt=P.o==="h"?b("v",ct,st)||b("v",ct,st-1):b("h",ct,st)||b("h",ct-1,st);return!Dt&&wt},H=[q(0,-1),q(A,1)],J=y&&y.r[2]===0;if(Ju(N.ff,N.fb,M,P,A,C,y&&Dp(y),J,H,Ji),J){let[W,rt]=y.r,ct=[[W,0],[rt,0],[rt,Vl],[W,Vl]];for(let[st,Dt,wt]of[[0,W,[H[0],0]],[rt,A,[0,H[1]]]]){let O=M.clone().multiply(new ne().makeTranslation(st,0,0));Ju(N.lf,N.lb,O,{...P,[P.o==="h"?"x":"z"]:(P.o==="h"?P.x:P.z)+st},Dt-st,C,null,!1,wt,Vl)}}else Ju(N.lf,N.lb,M,P,A,C,null,!1,H,Vl);if(y){let W=P.o==="h"?L:I;N.fb.base=M,N.fb.main=C.oc||y.c,y.b(N.fb,W?-1:1)}}let x=[];for(let E of a.values()){let C=new He,P=new He;E.ff.into(C),pi(E.fb,C),E.lf.into(P),pi(E.lb,P),P.visible=!1,C.userData.wall=P.userData.wall=!0,o.add(C,P),x.push({o:E.o,nf:E.nf,pf:E.pf,full:C,low:P})}let U=new He;return pi(d,U),U.userData.wall=!0,o.add(U),m.userData.slab=!0,{root:o,classes:x,inside:h}}function ju(n,t,e=!0){let{s:i,p:s,c:r}=n.roof,o=n.roof.ch&&e,a=new He,l=Ke(n.floors[t]);if(i==="none"||!l.size)return a;let c=n.floors[t+1],h=c?Ke(c):new Set,u=(t+1)*Ji,f=2*(Je+2),p=new Uint8Array(f*f),g=new Uint8Array(f*f),_=new Uint8Array(f*f),m=new Uint8Array(f*f),d=(O,G,tt)=>G<0||tt<0||G>=f||tt>=f?0:O[G*f+tt],w=!1,b=!1,x=(O,G)=>{let[tt,$]=G.split(",").map(Number);for(let nt of[0,1])for(let St of[0,1])O[((tt+1)*2+nt)*f+($+1)*2+St]=1};if(c)for(let O in c.t)x(m,O);for(let O of h)x(g,O),b=!0;for(let O of l)!(c&&c.t[O])&&!h.has(O)&&(x(p,O),w=!0);if(!w)return a;let U=i==="flat";for(let O=0;O<f;O++)for(let G=0;G<f;G++){if(d(g,O,G)||d(m,O,G))continue;let tt=d(p,O,G);if(!tt&&!U)for(let $=-1;$<2;$++)for(let nt=-1;nt<2;nt++)d(p,O+$,G+nt)&&(tt=1);_[O*f+G]=tt}let E=new Jr,C=new Cn(Rl(r,-.12)),P=Wr("r",s+"|"+r),M=O=>O/2-1,y=(()=>{for(let O in n.floors[t].w){let G=n.floors[t].w[O],tt=ce(O);if(G.k!=="wall")continue;let $=l.has(tt.x+","+tt.z),nt=l.has(tt.o==="h"?tt.x+","+(tt.z-1):tt.x-1+","+tt.z);if($&&!nt)return G.a;if(nt&&!$)return G.b}return"paint|#f7f3ec"})(),A=Wr("w",y),I=new Cn,L={h:-1},N=i==="steep"?1.15:.62,q=u-N*.5+.05,H=b?1.9:4.2,J=(O,G)=>d(_,O,G)||b&&d(g,O,G),W=(O,G,tt)=>{let $=0;for(;;$++){for(let nt=O-$-(tt?0:1);nt<=O+$;nt++)for(let St=G-$-(tt?0:1);St<=G+$;St++)if((nt===O+$||St===G+$||nt===O-$-(tt?0:1)||St===G-$-(tt?0:1))&&!J(nt,St))return tt?($-.5)/2:$/2;if($>40)return 20}},rt=new Map,ct=(O,G)=>{let tt=O*999+G;return rt.has(tt)||rt.set(tt,q+Math.min(H,N*W(O,G))),rt.get(tt)},st=(O,G,tt)=>{let $=0,nt=0;if(tt==="x"){for(;J(O,G-$-1);)$++;for(;J(O,G+nt+1);)nt++}else{for(;J(O-$-1,G);)$++;for(;J(O+nt+1,G);)nt++}return[$,nt+1]},Dt=(O,G)=>{if(U)return[u+.12,u+.12,u+.12,u+.12];if(i==="gx"||i==="gz"){let[tt,$]=st(O,G,i==="gx"?"x":"z"),nt=(_e,zt)=>q+Math.min(H,N*Math.min(_e,zt)/2),St=nt(tt,$),Vt=nt(tt+1,$-1);return i==="gx"?[St,St,Vt,Vt]:[St,Vt,Vt,St]}return[ct(O,G),ct(O+1,G),ct(O+1,G+1),ct(O,G+1)]},wt=Math.sqrt(1+1/N**2);for(let O=0;O<f;O++)for(let G=0;G<f;G++){if(!d(_,O,G))continue;let tt=M(O),$=M(G),nt=Dt(O,G),St=[Le(tt,nt[0],$),Le(tt+.5,nt[1],$),Le(tt+.5,nt[2],$+.5),Le(tt,nt[3],$+.5)],Vt=!0;if(!U&&i!=="gx"&&i!=="gz"){let zt=q+Math.min(H,N*W(O,G,!0));Vt=Math.abs((nt[0]+nt[2])/2-zt)<=Math.abs((nt[1]+nt[3])/2-zt)}for(let zt of Vt?[[0,1,2],[0,2,3]]:[[0,1,3],[1,2,3]]){let[ee,k,Xe]=zt.map(ht=>St[ht]),Yt=Le().subVectors(k,ee).cross(Le().subVectors(Xe,ee)).normalize();Yt.y<0&&Yt.negate();let bt=ht=>Yt.y>.99?[ht.x,ht.z]:[Math.abs(Yt.x)>Math.abs(Yt.z)?ht.z:ht.x,ht.y*wt];E.tri(P,ee,k,Xe,Yt,bt(ee),bt(k),bt(Xe))}let _e=Math.max(...nt);d(p,O,G)&&_e>L.h&&(L={h:_e,x:tt,z:$}),[[0,-1,0,1,0,3,2],[1,0,1,2,1,0,3],[0,1,3,2,3,0,1],[-1,0,0,3,0,1,2]].forEach(([zt,ee,k,Xe])=>{let Yt=Le(zt,0,ee),bt=St[k],ht=St[Xe],xe=(R,v,V,j=1)=>E.quad(V,Le(bt.x,bt.y,bt.z),Le(ht.x,ht.y,ht.z),Le(ht.x,v,ht.z),Le(bt.x,R,bt.z),Yt,[bt.x+bt.z,bt.y],[ht.x+ht.z,ht.y],[ht.x+ht.z,v],[bt.x+bt.z,R]);if(J(O+zt,G+ee)){if(d(_,O+zt,G+ee)&&(i==="gx"||i==="gz")){let R=Dt(O+zt,G+ee),v={0:{0:3,1:2},1:{1:0,2:3},2:{3:0,2:1},3:{0:1,3:2}}[ee<0?0:zt>0?1:ee>0?2:3],V=R[v[k]],j=R[v[Xe]];(bt.y-V>.02||ht.y-j>.02)&&xe(Math.min(V,bt.y),Math.min(j,ht.y),A)}}else{let R=U?.2:.1;xe(bt.y-R,ht.y-R,Wr("w","paint|"+(U?"#f7f3ec":bs))),U&&C.box(zt?.1:.6,.3,ee?.1:.6,tt+.25+zt*.25,u+.05,$+.25+ee*.25,bs,0)}if(!U&&d(p,O,G)&&!d(p,O+zt,G+ee)&&!d(g,O+zt,G+ee)&&(bt.y>u+.03||ht.y>u+.03)){let R=bt.y-.02,v=ht.y-.02;E.quad(A,Le(bt.x,R,bt.z),Le(ht.x,v,ht.z),Le(ht.x,u-.02,ht.z),Le(bt.x,u-.02,bt.z),Yt,[bt.x+bt.z,R],[ht.x+ht.z,v],[ht.x+ht.z,u],[bt.x+bt.z,u])}}),d(p,O,G)&&I.box(.5,.02,.5,tt+.25,u-.03,$+.25,bs,0)}if(o&&L.h>0){let O=L.x+.25,G=L.z+.25,tt=Math.max(u,L.h-.8);C.box(.5,L.h-tt+.65,.5,O,tt,G,"#c9a292",.02).box(.6,.1,.6,O,L.h+.62,G,bs,.02).cyl(.1,.12,.2,O,L.h+.7,G,"#b98f7c")}return E.into(a),pi(C,a),pi(I,a,!1),a.userData.roof=!0,a}var Ve=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),gi=n=>({put:(t,e,i,s=0,r)=>n.i.push({id:mi(),t,x:e,z:i,r:s,c:r||Mt[t].c}),hang:(t,e,i,s,r)=>{let o={id:mi(),t,x:0,z:0,r:0,c:r||Mt[t].c};Pi(o,e,i,s),n.i.push(o)},open:(t,e,i)=>Yo(n,t,e,$e[e].len,i||$e[e].c),tiles:(t,e)=>{for(let i=t.x0;i<t.x1;i++)for(let s=t.z0;s<t.z1;s++)n.t[i+","+s]=e},line:(t,e)=>ts(n,t,e)}),Hn=(n,t,e)=>Array.from({length:t-n},(i,s)=>`h,${n+s},${e}`),ti=(n,t,e)=>Array.from({length:t-n},(i,s)=>`v,${e},${n+s}`);function Iv(n,[t,e,i,s]){let r=gi(n),o=c=>.08+Mt[c].d/2,a=(c,h)=>c==="n"?`h,${t+h},${e}`:c==="s"?`h,${t+h},${s}`:`v,${c==="w"?t:i},${e+h}`,l={at:(c,h,u,f=0,p)=>(r.put(c,t+h,e+u,f,p),l),n:(c,h,u)=>l.at(c,h,o(c),0,u),s:(c,h,u)=>l.at(c,h,s-e-o(c),4,u),w:(c,h,u)=>l.at(c,o(c),h,2,u),e:(c,h,u)=>l.at(c,i-t-o(c),h,6,u),art:(c,h,u,f)=>(r.hang(h,a(c,Math.floor(u)),"nw".includes(c)?"b":"a",("ns".includes(c)?t:e)+u,f),l),hole:(c,h,u,f)=>(r.open(a(c,h),u,f)||console.warn("門窗放不下",c,h,u),l)};return l}var Qu=(n,t,e)=>((n.n||(n.n={}))[t[0]+","+t[1]]=e,Iv(n,t)),me=(n,t,e,i,s)=>(Qn(n,Ve(...e),i,s),Qu(n,e,t)),Kr=(n,t,e,i,s)=>(tr(n,Ve(...e),i,s),Qu(n,e,t)),Ms=(n,t)=>{let e=Ke(n);for(let i in n.w){let s=n.w[i],r=ce(i);s.k==="wall"&&(e.has(r.x+","+r.z)||(s.b=t),e.has(r.o==="h"?r.x+","+(r.z-1):r.x-1+","+r.z)||(s.a=t))}},jr=(n,[t,e,i,s],r,o)=>ts(n,[...Hn(t,i,e),...Hn(t,i,s).filter(a=>!o.includes(ce(a).x)),...ti(e,s,t),...ti(e,s,i)],r);function Lv(){let n=Rn("小套房"),t=n.floors[0],e="#dcc09a",i="#f7f3ec",s="#a9bba0";n.roof={s:"gx",p:"metal",c:"#a3b09c",ch:0},n.ground="meadow",me(t,"套房",[6,4,11,11],"plank|#dcc09a","paint|#f4ecdf").hole("n",2,"arch").n("bed2",1.15,"#e6d8c3").n("night",2.3,e).at("tlamp",2.3,.3,0,s).n("ward",4.1,i).art("n","paint1",1.15,e).e("sink",2.65,"#cdb59a").e("stove",3.65,"#cdb59a").e("fridge",4.62,i).art("e","cup",2.65,"#cdb59a").art("e","hood",3.65).hole("w",3,"wide").w("sofa2",4,"#cdb59a").at("rug",1.95,4,2,i).at("coffee",1.85,4,0,e).at("tea",1.85,4,0,s).at("pouf",2.95,4.75,5,s).at("cat",2.75,3.2,7).w("desk",6.1,e).at("laptop",.42,6.3,2).at("ochair",1.12,6.1,6,s).art("w","wshelf",6.1,e).at("fig",4.55,6.5,0,i).at("pend2",2.6,3).hole("e",5,"doorg","#b98f68").hole("s",2,"door","#b98f68").hole("s",0,"grid","#b98f68").hole("s",4,"grid","#b98f68"),me(t,"浴室",[11,4,13,7],"tile|#ddd2c3","tile|#efe8dc").hole("n",0,"strip","#b98f68").at("shower",.56,.56).n("toilet",1.55).e("basin",1.55,e).art("e","mirror",1.55,e).e("wash",2.5).art("w","towel",2.5,s).hole("w",1,"doorw",e),Kr(t,"陽台",[11,7,13,11],"rail","deck|#c9a985").at("lounge",1.45,1.15,0,s).at("topiary",.42,.45).at("bedf",1,3.65),Ms(t,"siding|#f3ead9");let r=gi(t);return r.tiles(Ve(8,11,9,18),"paving|#d8d2c6"),jr(t,[3,2,16,18],"fence",[8]),r.put("tree",4.4,5),r.put("cherry",4.6,14.8),r.put("bush",5.2,11.6),r.put("lav",7.1,11.55),r.put("tulip",9.8,11.55),r.put("daisy",10.2,16.6),r.put("bike",14.6,12.8,1),r.put("slamp",7.4,14.6),r.put("mail",9.5,17.3),r.put("apple",14.2,15.6),Bn(n),n}function Dv(){let n=Rn("一房一廳"),t=n.floors[0],e="#dcc3a8",i="#f7f3ec",s="#e3bdb8";n.roof={s:"steep",p:"shingle",c:"#98a0ad",ch:0},me(t,"客廳",[5,4,10,11],"herring|#d5b591","panel|#f6efe7").hole("n",3,"arch").n("fridge",.5,"#ecdfda").n("sink",1.42,i).n("stove",2.42,i).n("counter",3.42,i).art("n","cup",1.42,i).art("n","hood",2.42).at("cake",3.45,.38).at("plant",4.5,.5,0,s).at("round",1.5,2.45).at("vase",1.5,2.45,0,s).at("chair",.75,2.45,2,s).at("chair",2.25,2.45,6,s).at("chair",1.5,3.18,4,s).at("pend",1.5,2.45).hole("w",4,"wide").art("w","curtain",5,"#ecd0cb").w("sofa3",5,s).at("rug",1.95,5,2,"#f0e2da").at("coffee2",1.9,5,2,e).at("tea",1.9,4.8,2,s).at("lamp",.4,3.5).at("pouf",2,6.5,4,"#bdb2cb").hole("e",2,"doorw",i).e("tv",3.95,i).hole("e",5,"doorw",i).art("e","photo",6.5,"#cfa85a").art("n","clock",4.5,"#cfa85a").hole("s",3,"doora","#c98f8a").hole("s",0,"arch").hole("s",1,"arch").hole("s",4,"arch"),me(t,"臥室",[10,4,14,8],"herring|#d5b591","flower|#f2ded9").hole("n",0,"arch").hole("n",3,"arch").n("canopy",2,s).n("night",.82,i).n("night",3.18,i).at("tlamp",.82,.3,0,s).at("books",3.18,.3).e("ward",1.42,i).e("dresser",2.85,i).at("rug2",1.85,2.9,0,"#ecd0cb").at("bunny",1.35,2.85,1).art("w","paint1",1.1,"#cfa85a").hole("s",2,"doorg",i),me(t,"浴室",[10,8,12,11],"checker|#f0e4e1","tile|#f3e4e0").n("tub",1).e("toilet",1.4).e("basin",2.3,s).art("e","mirror",2.3,"#cfa85a").art("w","towel",2.5,s).hole("s",0,"round",i),Kr(t,"陽台",[12,8,14,11],"iron","deck|#cbb197").at("bench",1.62,1.55,6,i).at("topiary",.42,2.55).at("lav",1.35,2.65),Ms(t,"paint|#f5e6e0");let r=gi(t);return r.tiles(Ve(8,11,9,18),"redbrick|#d9b3a4"),jr(t,[3,2,17,18],"hedge",[8]),r.put("arch",8.5,14.6),r.put("topiary",7.6,11.5),r.put("topiary",9.4,11.5),r.put("fount",12.8,14.4),r.put("cherry",5,15.4),r.put("cherry",15.6,5.6),r.put("tulip",6.3,11.5),r.put("tulip",5.4,11.5,0,"#ebd59b"),r.put("daisy",7.2,16.6),r.put("lav",10.2,16.8),r.put("slamp",9.6,16.4,0,"#55534f"),r.put("parasol",15,16),Bn(n),n}function Uv(){let n=Rn("兩房一廳"),t=n.floors[0],e="#dcc3a0",i="#f7f3ec",s="#a9bba0";n.roof={s:"gx",p:"shingle",c:"#8b9d8c",ch:0},me(t,"廚房",[5,3,10,6],"checker|#dfe6d8","subway|#f7f3ec").hole("n",3,"wide").n("fridge",.5,i).n("sink",1.42).n("stove",2.42).n("counter",3.42).n("oven",4.3).art("n","cup",1.42).art("n","hood",2.42).at("fruit",3.35,.38).at("cactus",4.3,.38).at("island",2,1.95,0,e).at("cake",2.35,1.95).at("stool",1.55,2.64,4,s).at("stool",2.45,2.64,4,s).hole("s",3,"passa",i),me(t,"客廳",[5,6,10,12],"plank|#dcc3a0","paint|#e7ece0").n("tv",1.3,e).at("fig",2.62,.42,0,i).at("rug",1.5,1.7,0,i).at("coffee2",1.5,1.45,0,"#cda780").at("tea",1.5,1.45).at("sofa3",1.5,2.75,4,s).at("egg",3.35,1.8,6,"#ebd59b").at("dine",1.75,4.42,0,"#cda780").at("vase",1.75,4.42).at("chair",1.35,3.84,0,s).at("chair",2.15,3.84,0,s).at("chair",1.35,5,4,s).at("chair",2.15,5,4,s).at("pend",1.75,4.42,0,"#6f8a72").at("lamp",.4,3.55).hole("e",0,"doorw",e).art("e","clock",1.5).hole("e",2,"doorw",e).art("e","photo",3.5).hole("e",4,"doorw",e).art("e","paint1",5.5).hole("w",1,"wide").art("w","curtain",2,s).hole("w",4,"grid").hole("s",0,"slide",i).hole("s",3,"doorg"),me(t,"主臥",[10,3,14,7],"plank|#dcc3a0","panel|#e3e9db").hole("n",1,"wide").art("n","curtain",2,i).n("bed2",2,s).n("night",.85,e).n("night",3.15,e).at("tlamp",.85,.3,0,i).at("books",3.15,.3).e("ward",1.7,i).e("drawer",3.1,e).at("record",3.68,3.1,6).art("e","mirror",3.1,e).art("w","paint2",1.5).at("rug2",1.9,2.9,0,"#eef1e8"),me(t,"浴室",[10,7,14,9],"tile|#cfdacf","tile|#e6eee7").n("wash",.45).n("basin",1.27,e).art("n","mirror",1.27,e).n("toilet",1.98).n("tub",3.05).art("n","towel",3.05,s).hole("e",0,"strip",i),me(t,"兒童房",[10,9,14,12],"plank|#e6d2b3","check|#f7efda").n("bunk",3.36,"#ebd59b").n("desk",1.8,e).at("globe",1.45,.3).at("ochair",1.8,1.12,4,"#a9c0cb").art("n","wshelf",1.8,e).at("teddy",.5,.45).at("rug",1.65,2.1,0,"#f0dfae").at("blocks",1.3,2.05).at("horse",2.2,2.2,7).hole("s",1,"wide"),Kr(t,"門廊",[5,12,10,14],"rail","deck|#cdb08c").at("bench",1,1.6,4).at("topiary",2.45,1.55).at("topiary",4.55,1.55),Qi(t,"h,8,14"),Ms(t,"siding|#dde5d5");let r=gi(t);return r.tiles(Ve(8,14,9,19),"paving|#d8d2c6"),jr(t,[3,1,17,19],"fence",[8]),r.put("tree",4,4.4),r.put("pine",15.7,3.2),r.put("apple",15.6,14),r.put("bush",10.8,12.6),r.put("lav",12.4,12.5),r.put("sunf",13.6,12.5),r.put("veg",12.4,16.2),r.put("swing",5.2,16.6,1),r.put("slamp",9.5,16),r.put("mail",9.5,18.3),r.put("tulip",7.2,14.5),r.put("laundry",15.6,8.6,2),Bn(n),n}function Nv(){let n=Rn("三房兩廳"),t=n.floors[0],e="#cfae86",i="#f7f3ec",s="#e6d8c3",r="#cdb59a";n.roof={s:"gx",p:"metal",c:"#ab9079",ch:0},me(t,"餐廚",[8,3,13,7],"plank|#cfae86","paint|#f2e9dc").hole("n",3,"wide",e).n("fridge",.5,i).n("sink",1.42,s).n("stove",2.42,s).n("counter",3.42,s).n("oven",4.3,s).art("n","cup",1.42,s).art("n","hood",2.42).at("cactus",3.4,.35).at("dine",2.3,2.5,0,e).at("fruit",2.3,2.5).at("chair",1.85,1.9,0,r).at("chair",2.75,1.9,0,r).at("chair",1.85,3.1,4,r).at("chair",2.75,3.1,4,r).at("pend2",2.3,2.5).hole("w",3,"door",e).hole("e",1,"doorw",e).e("drawer",3.3,s).at("vase",4.7,3.3,0,"#a9bba0").hole("s",2,"passa",i),me(t,"客廳",[8,7,13,12],"plank|#cfae86","paint|#f2e9dc").w("sofa3",1.95,s).art("w","paint2",1.95).at("rug",2,1.95,2,i).at("coffee2",1.9,1.95,2,"#b98f68").at("tea",1.9,1.7,2).at("books",1.9,2.25,2).at("lamp",.4,.45).at("fig",.45,3.55,0,i).at("pouf",1.4,4.1,4,r).e("tv",1,e).hole("e",2,"doorw",e).hole("e",3,"slide",i).hole("w",4,"doorw",e).hole("s",2,"door","#b98f68").hole("s",0,"wide",e).hole("s",3,"wide",e),me(t,"主臥",[4,3,8,8],"plank|#cfae86","paint|#ebdfce").n("bed2",2,i).n("night",.85,e).n("night",3.15,e).at("tlamp",.85,.3,0,r).at("books",3.15,.3).art("n","paint2",2,e).hole("w",1,"wide",e).art("w","curtain",2,s).e("ward",1.55,s).w("dresser",3.7,e).at("rug",2,3.05,0,i).at("plant",3.45,4.48,0,i),me(t,"兒童房",[4,8,8,12],"plank|#dcc3a0","dots|#f6eedd").n("bunk",.68,"#a9c0cb").n("desk",2.5,e).at("globe",2.12,.3).at("ochair",2.5,1.12,4,"#ebd59b").art("n","wshelf",2.5,e).e("lowshelf",1.9,e).at("bunny",3.72,1.6,6).at("teepee",.74,3.05).at("rug2",2.2,2.75,0,"#ebd59b").at("blocks",1.95,2.6).at("horse",2.75,2.8,7).hole("w",2,"win",e).hole("s",1,"wide",e),me(t,"書房",[13,6,16,10],"plank|#b98f68","paint|#e7ddcd").n("pc",.85,e).at("ochair",.85,1.2,4).art("n","wshelf",.85,"#b98f68").n("shelf",2.3,"#b98f68").hole("e",1,"wide",e).e("lowshelf",1.9,"#b98f68").at("globe",2.75,1.6).at("record",2.75,2.1,6).at("rug2",1.35,2.6,0,s).at("sofa1",2.32,3.05,6).at("lamp",2.68,3.72),me(t,"浴室",[13,3,16,6],"tile|#ded3c4","tile|#f0e8dc").hole("n",0,"strip",e).n("tub",1).n("toilet",2.4).e("basin",1.55,e).art("e","mirror",1.55,e).e("wash",2.5).art("w","towel",2.5,r),Kr(t,"陽台",[13,10,16,12],"glass","deck|#b99878").at("lounge",2.45,1,0,i).at("topiary",1.35,.42).at("lav",1.35,1.65),Ms(t,"paint|#efe2d0");let o=gi(t);return o.tiles(Ve(10,12,11,19),"paving|#d8d0c2"),jr(t,[2,1,18,19],"fence",[10]),o.put("tree",3.4,14.4),o.put("apple",16.6,14.6),o.put("bush",5,12.6),o.put("lav",6.6,12.5),o.put("bush",8.6,12.6),o.put("tulip",11.8,12.5),o.put("daisy",12.4,17.6),o.put("parasol",7,16.4,0,s),o.put("car",14.4,16.6,0,"#e6d8c3"),o.put("slamp",9.4,15.4),o.put("mail",11.5,18.2),Bn(n),n}function Ov(){let n=Rn("日式平房"),t=n.floors[0],e="#b98f68",i="#8f6d52",s="#f7f3ec",r="#5f7688",o="#6f8a72";n.roof={s:"hip",p:"clay",c:"#6d7985",ch:0},me(t,"廚房",[4,3,9,6],"plank|#b08a66","paint|#f6efe0").hole("n",3,"win",e).n("fridge",.5,s).n("sink",1.42,e).n("stove",2.42,e).n("counter",3.42,e).n("shelf",4.42,e).art("n","cup",1.42,e).art("n","hood",2.42).at("cactus",3.4,.35).at("dine",1.95,1.9,0,e).at("fruit",1.95,1.9).at("chair",1.5,2.5,4,o).at("chair",2.4,2.5,4,o).hole("e",1,"doorw",e).hole("s",3,"shoji",e),me(t,"客廳",[4,6,9,11],"tatami|#d3d3a8","paint|#f6efe0").n("tv",1.3,e).at("fig",2.68,.42,0,i).at("rug",2.3,2.5,0,"#ece5cd").at("coffee2",2.3,2.5,0,i).at("tea",2.05,2.5).at("fruit",2.6,2.5).at("pouf",1.3,2.5,2,r).at("pouf",3.3,2.5,6,r).at("pouf",2.3,3.3,4,o).at("pend2",2.3,2.5).hole("w",2,"round",i).w("drawer",4.2,e).at("vase",.3,4.2,0,o).hole("e",2,"shoji",e).hole("s",1,"shoji",e).hole("s",4,"doorw",i),me(t,"臥室",[9,6,14,11],"tatami|#d3d3a8","paint|#f6efe0").n("bed2",1.55,r).art("n","paint1",1.55,e).n("night",2.68,e).at("tlamp",2.68,.3,0,s).hole("n",3,"shoji",e).e("ward",1.6,e).hole("e",3,"wide",i).e("lowshelf",3.7,e).at("globe",4.75,3.4).at("record",4.75,3.95,6).at("coffee",2.6,3.4,0,i).at("tea",2.6,3.4,0,r).at("pouf",1.75,3.4,2,"#c98f8a").at("pouf",3.45,3.4,6,"#c98f8a").hole("s",1,"shoji",e).hole("s",3,"wide",i),me(t,"浴室",[9,3,11,6],"tile|#c4c2bb","slat|#d3b08a").hole("n",0,"strip",i).n("tub",1,e).e("toilet",1.4).e("basin",2.3,i).art("e","mirror",2.3,i).art("w","towel",2.5,s),me(t,"茶室",[11,3,14,6],"tatami|#c9cf9f","paint|#ede6d2").hole("n",1,"round",i).n("night",.4,i).at("vase",.4,.3,0,r).at("topiary",2.58,.42).at("coffee",1.5,1.55,0,i).at("tea",1.5,1.55,0,o).at("pouf",.68,1.55,2,o).at("pouf",2.32,1.55,6,r).art("w","paint1",1.6,i),gi(t).tiles(Ve(4,11,14,13),"deck|#b58d66"),Qu(t,[4,11,14,13],"緣廊").at("bench",9,.5,0,i).at("topiary",.45,.45).at("cat",5.2,.9,1),Ms(t,"slat|#b9956f");let a=gi(t);return a.tiles(Ve(8,13,9,19),"paving|#cfcac0"),a.tiles(Ve(10,14,16,18),"gravel|#dcd8ce"),a.tiles(Ve(4,15,7,17),"water|#9cc4cc"),jr(t,[2,1,17,19],"hedge",[8]),a.put("rock",11.4,15.2),a.put("rock",12.5,16.1,3),a.put("rock",14.6,17),a.put("pine",14.4,15.2),a.put("rock",7.1,15.2,2),a.put("rock",3.9,17,1),a.put("tree",3.4,13,0,"#cf9f7c"),a.put("cherry",15.6,11.6),a.put("pine",3,4),a.put("slamp",9.6,17.4,0,"#8d8a83"),a.put("bush",7.2,17.8),a.put("bush",15.4,4),Bn(n),n}function zv(){let n=Rn("透天厝");n.floors.push(Ki(),Ki()),n.roof={s:"flat",p:"slab",c:"#e6dfd3",ch:0};let[t,e,i]=n.floors,s="#b98f68",r="#f7f3ec",o="#cdb59a",a="#55534f",l="paint|#f4eee3";me(t,"餐廚",[7,3,12,8],"tile|#e8e1d5",l).at("stair",.5,2.5,0,s).n("fridge",1.5,"#b9b7b2").n("sink",2.4,o).n("stove",3.4,o).n("counter",4.4,o).art("n","cup",2.4,o).art("n","hood",3.4).hole("n",4,"win",a).at("cactus",4.5,.35).at("round",3.1,2.8).at("fruit",3.1,2.8).at("chair",2.36,2.8,2,"#a9bba0").at("chair",3.84,2.8,6,"#a9bba0").at("chair",3.1,2.06,0,"#a9bba0").at("chair",3.1,3.54,4,"#a9bba0").at("pend",3.1,2.8).hole("e",2,"grid",a).hole("s",3,"passa",r),me(t,"客廳",[7,8,12,13],"tile|#e8e1d5",l).n("sofaL",1.4,"#b9b7b2").art("n","paint2",1.4,s).at("rug",1.6,2.55,0,r).at("coffee",1.15,2.4,0,s).at("tea",1.15,2.4).e("tv",1.85,s).at("lamp",.36,2.15).at("plant",4.45,3.5,0,r).hole("w",3,"wide",a).w("lowshelf",4,s).at("globe",.26,3.7).at("record",.26,4.25,2).hole("s",2,"double",s).hole("s",0,"grid",a).hole("s",1,"grid",a).hole("s",4,"grid",a),me(e,"樓梯間",[7,3,9,8],"plank|#cfb08b",l).at("stair",.5,2.5,0,s).hole("n",1,"win",a).hole("e",1,"doorw",s).art("e","paint1",3.5,s).hole("s",1,"doorw",s).hole("w",4,"win",a),me(e,"浴室",[9,3,12,6],"tile|#cfd9dc","tile|#e9efef").hole("n",0,"strip",a).n("tub",1).n("toilet",2.4).e("basin",1.55,s).art("e","mirror",1.55,s).e("wash",2.5).art("w","towel",2.4,"#a9c0cb"),me(e,"更衣室",[9,6,12,8],"plank|#cfb08b","paint|#efe7db").n("ward",.8,"#e6d8c3").n("ward",2.2,"#e6d8c3").e("dresser",1.4,r).hole("s",1,"doorw",s),me(e,"主臥",[7,8,12,13],"plank|#cfb08b","paint|#e6e2d8").hole("e",2,"wide",a).e("bed2",2.5,"#5f7688").e("night",1.38,s).e("night",3.62,s).at("tlamp",4.7,1.38,0,r).at("books",4.7,3.62,6).w("tv",2.5,s).at("rug",2.35,2.5,2,r).at("plant",.5,4.4,0,r).at("lamp",4.6,4.5).hole("s",2,"slide",a).hole("s",0,"tall").hole("s",4,"tall"),Kr(e,"陽台",[7,13,12,15],"glass","deck|#b99878").at("lounge",4.45,1,0,r).at("bedf",1.2,1.65).at("topiary",.42,.42),me(i,"樓梯間",[7,3,9,8],"plank|#cfb08b",l).e("lowshelf",1.5,s).at("cactus",1.75,1.2).at("globe",1.75,1.8).hole("n",1,"win",a).hole("e",3,"doorg",a).hole("s",1,"doorw",s),ts(i,ti(4,7,8),"rail"),me(i,"兒童房",[7,8,12,13],"plank|#dcc3a0","paint|#e4ecee").n("bunk",4.32,"#a9c0cb").n("desk",2.9,"#dcc3a0").at("globe",2.5,.3).at("ochair",2.9,1.12,4,"#ebd59b").art("n","wshelf",2.9,s).w("lowshelf",2.1,"#dcc3a0").at("bunny",.28,1.8,2).art("w","paint2",2.1).at("rug2",2.5,2.9,0,"#ebd59b").at("blocks",2.2,2.7).at("horse",3.1,3.1,7).at("teepee",.9,4).at("teddy",4.4,4.3,7).hole("e",2,"wide",a).hole("s",1,"wide",a).hole("s",3,"wide",a),Kr(i,"露台",[9,3,12,8],"glass","deck|#b99878").at("laundry",1.5,.6).at("veg",2.3,2.3,2).at("bbq",2.5,3.8,6).at("bench",1.5,4.5,4),Ms(t,"stone|#dcd5c8"),Ms(e,"paint|#f4eee3"),Ms(i,"paint|#f4eee3");for(let h of[e,i])for(let u of Hn(7,12,13))h.w[u].b="slat|#c39d78";let c=gi(t);return c.tiles(Ve(7,13,12,19),"paving|#d3cec4"),jr(t,[4,1,15,19],"fence",[7,8,9,10,11]),c.put("car",8.1,16.9,0,"#f7f3ec"),c.put("topiary",11.5,13.5),c.put("mail",12.5,18.2),c.put("tree",5.4,4),c.put("bush",6.2,12.4),c.put("lav",6.2,14.5,2),c.put("cherry",13.6,15.4),c.put("tulip",12.8,13.6),c.put("slamp",12.6,16.8,0,a),c.put("bike",5.6,16.6,0),c.put("pine",13.6,4),Bn(n),n}function kv(){let n=Rn("陽台小屋");n.floors.push(Ki()),n.roof.ch=1;let t=n.floors[0],e=gi(t),i=n.floors[1],s=gi(i);Qn(t,Ve(6,5,11,11)),Qn(t,Ve(11,5,14,8),"checker|#dbe2d8"),Qn(t,Ve(11,8,14,11),"tile|#a9c0cb");for(let[r,o]of[...Hn(6,11,5).map(a=>[a,"b"]),...Hn(6,14,11).map(a=>[a,"b"]),...ti(5,11,6).map(a=>[a,"a"]),...ti(5,11,14).map(a=>[a,"b"]),...Hn(6,14,5).map(a=>[a,"a"])])t.w[r][o]="siding|#f7f3ec";Ri(t,"h,8,5","b","panel|#dde3d5",!0),Ri(t,"h,12,5","b","subway|#f7f3ec",!0),Ri(t,"h,12,8","b","tile|#dfe8ea",!0),e.open("h,7,11","doora"),e.open("h,9,11","wide"),e.open("h,12,11","round"),e.open("v,6,9","grid"),e.open("v,14,6","fbox"),e.open("v,14,9","win"),e.open("h,7,5","grid"),e.open("v,11,6","passa"),e.open("v,11,9","doorw"),e.put("stair",6.5,7.5),e.put("rug",9.2,6.7),e.put("sofa2",9.2,5.55),e.put("coffee",9.2,6.8),e.put("tea",9.2,6.8),e.put("egg",10.4,8.55,6),e.put("plant",10.55,5.45),e.put("lamp",7.85,5.4),e.put("cat",8.3,7.3,1),e.hang("paint2","h,9,5","b",9.2),e.put("round",8.9,9.5),e.put("vase",8.9,9.5),e.put("pend",8.9,9.5),e.put("chair",8.9,8.8),e.put("chair",8.9,10.2,4),e.put("chair",8.2,9.5,2),e.put("chair",9.6,9.5,6),e.put("fridge",11.5,5.42),e.put("sink",12.4,5.39),e.put("stove",13.4,5.39),e.hang("cup","h,12,5","b",12.4),e.hang("hood","h,13,5","b",13.4),e.put("island",12.7,6.9),e.put("fruit",12.4,6.9),e.put("stool",12.3,7.6,4),e.put("stool",13.1,7.6,4),e.put("tub",13.5,9.85,2),e.put("toilet",11.55,8.45),e.put("basin",12.4,8.35),e.hang("mirror","h,12,8","b",12.4),e.put("rug2",12.3,9.8,0,"#f7f3ec"),t.i.pop(),Qn(i,Ve(6,5,11,9),"herring|#c39a72"),Qn(i,Ve(11,5,14,9),"plank|#e6d8c3");for(let[r,o]of[...Hn(6,14,5).map(a=>[a,"a"]),...Hn(6,14,9).map(a=>[a,"b"]),...ti(5,9,6).map(a=>[a,"a"]),...ti(5,9,14).map(a=>[a,"b"])])i.w[r][o]="siding|#f7f3ec";return Ri(i,"h,8,5","b","flower|#ecd6d2",!0),Ri(i,"h,12,5","b","paint|#d5dfe2",!0),tr(i,Ve(6,9,14,11)),s.open("h,8,9","slide"),s.open("h,12,9","doorg"),s.open("v,11,7","door"),s.open("v,6,5","win"),s.open("h,9,5","wide"),s.open("v,14,6","arch"),s.open("h,12,5","arch"),s.line(ti(6,9,7),"rail"),s.put("bed2",9.25,6.1),s.put("night",8.1,5.35),s.put("tlamp",8.1,5.35),s.put("night",10.4,5.35),s.put("books",10.4,5.35),s.put("rug2",9.2,7.6),s.put("pouf",10.4,8.45,5),s.put("desk",12.5,5.5),s.put("laptop",12.4,5.5,4),s.put("ochair",12.5,6.2,4),s.put("shelf",11.25,6,2),s.put("cattree",13.5,8.4,6),s.put("dog",12.5,7.6,1),s.put("lounge",12.9,10.1,6),s.put("topiary",6.5,10.5),s.put("bench",10.95,9.5),s.put("bedf",9.6,10.65),e.tiles(Ve(7,11,8,18),"paving|#cfcac0"),e.line([...Hn(2,7,18),...Hn(8,18,18),...ti(3,18,2),...Hn(2,18,3)],"fence"),e.line(ti(3,18,18),"hedge"),e.put("cherry",4,14.5),e.put("tree",16.2,5),e.put("pine",4,4.8),e.put("bush",5.2,11.7),e.put("bush",11.3,11.7),e.put("lav",9.3,11.55),e.put("tulip",10.2,11.5),e.put("tulip",5.9,17.3),e.put("daisy",9.3,17.2),e.put("parasol",13.6,14.6),e.put("mail",8.5,17.4),e.put("slamp",6.5,13.6),e.put("swing",4.3,9,2),e.put("veg",16.2,9.5,2),e.put("fount",10.6,14.6),e.put("doghouse",16.5,16.5,7),t.n={"6,5":"客廳","11,5":"廚房","11,8":"浴室"},i.n={"6,5":"臥室","11,5":"書房","6,9":"陽台"},Bn(n),n}function Fv(){let n=Rn("森林平房");n.roof={s:"gz",p:"clay",c:"#6f8a72",ch:1},n.ground="autumn";let t=n.floors[0],e=gi(t);Qn(t,Ve(7,6,13,12),"plank|#b98f68");for(let i of Hn(7,13,6))t.w[i].a="brick|#cdb59a";for(let i of Hn(7,13,12))t.w[i].b="brick|#cdb59a";for(let i of ti(6,12,7))t.w[i].a="brick|#cdb59a";for(let i of ti(6,12,13))t.w[i].b="brick|#cdb59a";return Ri(t,"h,8,6","b","check|#e6d8c3",!0),e.open("h,9,12","double"),e.open("h,7,12","shut"),e.open("h,12,12","shut"),e.open("v,13,8","bay"),e.open("v,7,9","arch"),e.open("h,8,6","win"),e.put("fire",10.6,6.3),e.put("rug2",10.6,8),e.put("sofa1",9.1,8,2),e.put("sofa1",12.1,8,6),e.put("bed1",7.75,7.2),e.put("shelf",12.4,6.3),e.put("dine",9.9,10.2),e.put("chair",9.5,9.6),e.put("chair",10.3,9.6),e.put("chair",9.5,10.8,4),e.put("chair",10.3,10.8,4),e.put("candle",9.6,10.2),e.put("cake",10.2,10.2),e.put("pend2",9.9,10.2),e.put("plant",7.5,11.4),e.tiles(Ve(8,12,12,14),"deck|#b99878"),e.tiles(Ve(9,14,11,20),"gravel|#d3cec4"),e.put("camp",5.2,15.5),e.put("gtent",3.6,12.4,1),e.put("pine",4,5),e.put("pine",15.8,5.5),e.put("pine",16.8,9),e.put("apple",15.5,14.8),e.put("sunf",13.7,12.6),e.put("bike",13.6,15,1),e.put("slamp",8.5,15),e.put("rock",12.2,16.2),t.n={"7,6":"小木屋","8,12":"露台"},Bn(n),n}var tf=[{im:"studio",n:"小套房",d:"奶油木質",f:Lv},{im:"one",n:"一房一廳",d:"霧粉法式",f:Dv},{im:"two",n:"兩房一廳",d:"鼠尾草綠",f:Uv},{im:"three",n:"三房兩廳",d:"奶茶原木",f:Nv},{im:"wa",n:"日式平房",d:"榻榻米、緣廊",f:Ov},{im:"town",n:"透天厝",d:"三層樓、停車位",f:zv},{im:"family",n:"陽台小屋",d:"兩層樓、庭院",f:kv},{im:"cottage",n:"森林平房",d:"壁爐木屋",f:Fv},{im:"empty",n:"空地",d:"從第一面牆開始",f:()=>Rn("我的房子")}];var Xl=n=>new Set(n.split(" ")),Bv=Xl("coffee coffee2 egg pouf rug rug2 island dine round chair stool ochair easel dog teepee blocks horse teddy petbed gift snowman pillar parasol swing slide fount pool camp gtent car bike"),Hv=Xl("plant fig lamp xmas cattree topiary slamp fridge ward shelf"),Bp=Xl("ward shelf fridge bunk canopy xmas"),Vv=Xl("cat bunny pumpkin"),es=["sofa3","sofa2","sofaL","sofa1"],to=["bed2","canopy","bed1"],Gv={chair:{dine:[[-.4,.62,4],[.4,.62,4],[-.4,-.62,0],[.4,-.62,0],[-1.04,0,2],[1.04,0,6]],round:[[0,.76,4],[0,-.76,0],[-.76,0,2],[.76,0,6]]},stool:{island:[[-.45,.69,4],[.45,.69,4],[0,.69,4]]},ochair:{desk:[[0,.62,4]],pc:[[0,.68,4]]},pouf:{coffee2:[[0,.75,4],[-1,0,2],[1,0,6]],coffee:[[0,.86,4],[-.86,0,2],[.86,0,6]]}},Wv={coffee:es,coffee2:es,rug:[...es,...to],rug2:[...es,...to]},Xv={hood:["stove"],cup:["sink","counter","stove","oven"],mirror:["basin","dresser","drawer"],wshelf:["desk","pc"],towel:["tub","wash"],paint1:[...to,...es,"drawer"],paint2:[...es,...to],photo:[...es,"drawer","lowshelf"],garland:["bunk","crib",...to]},qv={tv:es,fire:es,sofa2:["tv","fire"],sofa3:["tv","fire"],sofaL:["tv","fire"]},Qr=n=>{let t=Mt[n.t],e=n.r*Math.PI/4,i=Math.abs(Math.cos(e)),s=Math.abs(Math.sin(e)),r=(t.w*i+t.d*s)/2,o=(t.w*s+t.d*i)/2;return[n.x-r,n.z-o,n.x+r,n.z+o]},$o=(n,t,e=.02)=>Math.min(n[2],t[2])-Math.max(n[0],t[0])>e&&Math.min(n[3],t[3])-Math.max(n[1],t[1])>e,Yv=n=>{let t=Mt[n.t];return!t.flat&&!t.hang&&t.wall==null&&!t.small},Hp={hb:0,ha:4,vb:2,va:6};function ql(n,t,e){let i=new Map;for(let r of t){let[o,a]=r.split(",").map(Number);for(let[l,c,h,u,f]of[["h",o,a,"b",[o,a-1]],["h",o,a+1,"a",[o,a+1]],["v",o,a,"b",[o-1,a]],["v",o+1,a,"a",[o+1,a]]]){let p=n.w[Ft(l,c,h)];if(!p||p.k!=="wall"&&!(e&&!t.has(f.join())))continue;let g=l+u+(l==="h"?h:c);(i.get(g)||i.set(g,[]).get(g)).push(l==="h"?c:h)}}let s=[];for(let[r,o]of i){o.sort((l,c)=>l-c);let a;for(let l of o)a&&l===a.b?a.b++:s.push(a={o:r[0],s:r[1],at:+r.slice(2),a:l,b:l+1})}return s}var Yl=(n,t,e,i)=>{let s=ce(e),r=s.o==="h";return ql(n,t).find(o=>o.o===s.o&&o.s===i&&o.at===(r?s.z:s.x)&&(r?s.x:s.z)>=o.a&&(r?s.x:s.z)<o.b)},Zl=n=>Array.from({length:n.b-n.a},(t,e)=>n.o==="h"?Ft("h",n.a+e,n.at):Ft("v",n.at,n.a+e)),ef=(n,t,e)=>{let i=n.s==="b"?e:-e;return n.o==="h"?{x:t,z:n.at+i}:{x:n.at+i,z:t}},nr=(n,t)=>n.o==="h"?t.x:t.z,Wl=(n,t)=>Math.abs((n.o==="h"?t.z:t.x)-n.at);function Vp(n,t,e,i){let s=n.floors[t.f],r=Mt[e],o={id:mi(),t:e,x:0,z:0,r:0,c:r.c},a=t.k==="deck",l=er(n,t.f),c=s.i.filter(A=>t.cells.has(Fn(A))),h=c.filter(Yv),u=ql(s,t.cells,a),f=A=>(A.o==="h"?i.z:i.x)>0==(A.s==="a"),p=[...t.cells].reduce((A,I)=>{let[L,N]=I.split(",").map(Number);return[A[0]+(L+.5)/t.cells.size,A[1]+(N+.5)/t.cells.size]},[0,0]),g=u.map(A=>Zl(A).flatMap((I,L)=>{let N=s.w[I];if(!N.o)return[];let q=$e[N.o];return[{g:q.g,a:A.a+L+q.r[0],b:A.a+L+q.r[1],y:q.r}]})),_=u.flatMap((A,I)=>g[I].filter(L=>L.g==="door").map(L=>{let N=ef(A,L.a,0),q=ef(A,L.b,.65);return[Math.min(N.x,q.x),Math.min(N.z,q.z),Math.max(N.x,q.x),Math.max(N.z,q.z)]})),m=(A,I=a?0:.05)=>{let L=Math.ceil((A[2]-A[0]+2*I)/.8),N=Math.ceil((A[3]-A[1]+2*I)/.8);for(let q=0;q<=L;q++)for(let H=0;H<=N;H++){let J=Math.floor(A[0]-I+(A[2]-A[0]+2*I)*q/L)+","+Math.floor(A[1]-I+(A[3]-A[1]+2*I)*H/N);if(!t.cells.has(J)||l.has(J))return!1}return!0},d=null,w=1e9,b=[],x=(A,I,L,N)=>{N<w&&b.push([N,A,I,L])},U=A=>{b.sort((I,L)=>I[0]-L[0]);for(let[I,L,N,q]of b){if(I>=w)break;if(Object.assign(o,{x:L,z:N,r:q}),A(Qr(o))){w=I,d=[L,N,q];break}}b.length=0},E=A=>I=>m(I)&&!h.some(L=>L!==A&&$o(I,Qr(L)))&&(A||!_.some(L=>$o(I,L))),C=(A,I,L)=>{let N=A.r*Math.PI/4;return[A.x+I*Math.cos(N)+L*Math.sin(N),A.z-I*Math.sin(N)+L*Math.cos(N)]};if(r.wall!=null){let A=c.filter(H=>H.e),I=null;u.forEach((H,J)=>{let W=(H.a+H.b)/2,rt=Hp[H.o+H.s],ct=c.filter(wt=>Xv[e]?.includes(wt.t)&&wt.r===rt&&Wl(H,wt)<1.3),st=A.filter(wt=>wt.r===rt&&Wl(H,wt)<.1),Dt=[...ct.map(wt=>[nr(H,wt),-6]),...e==="curtain"?g[J].filter(wt=>wt.g==="win").map(wt=>[(wt.a+wt.b)/2,-6]):[]];for(let wt=H.a+.08+r.w/2;wt<=H.b-.08-r.w/2+1e-6;wt+=.125)Dt.push([wt,0]);for(let[wt,O]of Dt){let G=wt-r.w/2,tt=wt+r.w/2;if(G<H.a+.03||tt>H.b-.03||e!=="curtain"&&g[J].some(nt=>nt.b>G&&nt.a<tt&&nt.y[3]>r.wall-.1&&nt.y[2]<r.wall+.55)||st.some(nt=>Math.abs(nr(H,nt)-wt)<(Mt[nt.t].w+r.w)/2&&(e==="curtain"?nt.t==="curtain":nt.t!=="curtain"&&Math.abs(Mt[nt.t].wall-r.wall)<.6))||r.wall<2&&h.some(nt=>Bp.has(nt.t)&&Wl(H,nt)<.6&&Math.abs(nr(H,nt)-wt)<((nt.r%4?Mt[nt.t].d:Mt[nt.t].w)+r.w)/2))continue;let $=O+(f(H)?5:0)+Math.abs(wt-W)*.3;$<w&&(w=$,I=[H,wt])}});let[L,N]=I||[u.find(H=>!f(H))||u[0]];if(!L)return null;let q=N??(L.a+L.b)/2;return Pi(o,L.o==="h"?Ft("h",Math.min(L.b-1,Math.floor(q)),L.at):Ft("v",L.at,Math.min(L.b-1,Math.floor(q))),L.s,q),{it:o,ok:!!I}}if(r.small&&!Vv.has(e)){for(let A of c)if(Mt[A.t].top){let I=Mt[A.t],L=$r(s,A);for(let N of[0,-.3,.3,-.15,.15])for(let q of I.d>.7?[0,.22,-.22]:[0]){let[H,J]=C(A,N*I.w,q),W=[H-r.w/2,J-r.d/2,H+r.w/2,J+r.d/2];!L.some(rt=>$o(W,Qr(rt),0))&&Math.abs(N*I.w)+r.w/2<=I.w/2+.02&&x(H,J,A.r,Math.hypot(A.x-p[0],A.z-p[1])+L.length*1.5+Math.abs(N)+Math.abs(q))}}U(()=>!0)}if(r.hang){for(let A of c)["dine","round","island","coffee","coffee2"].includes(A.t)&&x(A.x,A.z,0,A.t.startsWith("coffee")?1:0);for(let A of[0,-1.2,1.2])for(let I of[0,-1.2,1.2])x(p[0]+A,p[1]+I,0,2+Math.abs(A)+Math.abs(I));U(A=>m(A)&&!c.some(I=>Mt[I.t].hang&&$o(A,Qr(I))))}else if(!d){for(let I of h)for(let[L,N,q]of Gv[e]?.[I.t]||[]){let[H,J]=C(I,L,N);x(H,J,(I.r+q)%8,-9+Math.hypot(I.x-p[0],I.z-p[1])*.1),U(E(I))}for(let I of c)if(Wv[e]?.includes(I.t)){let[L,N]=C(I,0,r.flat?to.includes(I.t)?.7:Mt[I.t].d/2+r.d/2-.25:Mt[I.t].d/2+.35+r.d/2);x(L,N,I.r,-8)}!Bv.has(e)&&!r.small&&u.forEach((I,L)=>{let N=Hp[I.o+I.s],q=(a?.1:.08)+r.d/2,H=(I.a+I.b)/2,J=a?.06:.08,W=h.filter(st=>st.r===N&&Wl(I,st)<Mt[st.t].d/2+.2),rt=h.filter(st=>qv[e]?.includes(st.t)&&st.r===(N+4)%8),ct=[...rt.map(st=>nr(I,st)),...W.flatMap(st=>[-1,1].map(Dt=>nr(I,st)+Dt*(Mt[st.t].w+r.w)/2))];for(let st=I.a+J+r.w/2;st<=I.b-J-r.w/2+1e-6;st+=.125)ct.push(st);ct.push(I.b-J-r.w/2);for(let st of ct){let{x:Dt,z:wt}=ef(I,st,q),O=W.some($=>Mt[$.t].g===r.g&&Math.abs(Math.abs(nr(I,$)-st)-(Mt[$.t].w+r.w)/2)<.03),G=rt.some($=>Math.abs(nr(I,$)-st)<.4),tt=Bp.has(e)&&g[L].some($=>$.g==="win"&&$.b>st-r.w/2&&$.a<st+r.w/2);x(Dt,wt,N,(f(I)?5:0)+(Hv.has(e)?Math.min(st-r.w/2-I.a,I.b-st-r.w/2):Math.abs(st-H))*.5-(O?3:0)-(G?4:0)+(tt?4:0))}});let A=Math.abs(i.x)>Math.abs(i.z)?i.x>0?2:6:i.z>0?0:4;for(let I=t.x0+.25;I<t.x1;I+=.25)for(let L=t.z0+.25;L<t.z1;L+=.25)for(let N of r.w===r.d?[A]:[A,(A+2)%8])x(I,L,N,12+Math.hypot(I-p[0],L-p[1])+(N===A?0:.1));U(r.flat?I=>m(I)&&!c.some(L=>Mt[L.t].flat&&$o(I,Qr(L),.5)):E())}let[P,M,y]=d||[p[0],p[1],0];if(Object.assign(o,{x:P,z:M,r:y}),!d&&!t.cells.has(Fn(o))){let[A,I]=t.c.split(",").map(Number);o.x=A+.5,o.z=I+.5}return{it:o,ok:!!d}}function nf(n,t){let e=Qr(t),i=n.k==="deck"?.02:.08,s=(e[2]-e[0])/2+i,r=(e[3]-e[1])/2+i,o=(a,l,c,h)=>c-l<2*h?(l+c)/2:Math.min(c-h,Math.max(l+h,a));t.x=o(t.x,n.x0,n.x1,s),t.z=o(t.z,n.z0,n.z1,r)}var{N:Ht,H:Ce,T:bM}=$u,Ot=n=>document.querySelector(n),we=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${Cp[n]||""}</svg>`,_t=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e!=null&&(i.innerHTML=e),i},ge=(n,t,e)=>Math.min(e,Math.max(t,n)),cc=matchMedia("(prefers-reduced-motion:reduce)").matches,hc="house-decor.v1",he={cur:null,list:{}};try{let n=JSON.parse(localStorage.getItem(hc));n&&n.list&&(he=n)}catch{}var ot,ei=[],Ii=-1,sf=!1,T={room:null,face:null,bare:!1,seen:!1,view:"in",f:0,tab:null,tool:null,time:"day",cut:!0,sel:null,walk:!1,grp:{build:"",deck:"yard",open:"door",floor:"in",indoor:"living",garden:"green",roof:"s"},wall:"paint",wallC:"#a9bba0",whole:!0,floor:"plank",floorC:null,openC:null,railC:null};try{let n=JSON.parse(localStorage.getItem(hc+".ui"));n&&(T.view=n.v===2&&n.view==="out"?"out":"in",T.seen=!!n.seen,T.f=n.f|0,T.time=["day","dusk","night"].includes(n.time)?n.time:"day",T.cut=n.cut!==!1)}catch{}function na(){he.list[he.cur]={...he.list[he.cur],s:ot,at:Date.now()};try{localStorage.setItem(hc,JSON.stringify(he)),sf=!1}catch{sf||De("儲存空間已滿，請先匯出並刪除不用的房子"),sf=!0}}var ia=()=>{try{localStorage.setItem(hc+".ui",JSON.stringify({v:2,seen:T.seen,view:T.view,f:T.f,time:T.time,cut:T.cut}))}catch{}},_i=Ot("#c"),Wn;try{Wn=new Ro({canvas:_i,antialias:!0})}catch{throw document.body.innerHTML='<p style="padding:40px">這個瀏覽器無法顯示 3D，請改用新版 Chrome 或 Samsung Internet。</p>',new Error("no webgl")}Wn.setPixelRatio(Math.min(devicePixelRatio,2));Wn.shadowMap.enabled=!0;Wn.shadowMap.type=gu;Wn.shadowMap.autoUpdate=!1;var ii=new Po;ii.background=new Wt("#dbe7e3");var Lt=new nn(32,1,.5,200),te=new Tl(Lt,_i.parentNode?_i:void 0),ff=new zo("#ffffff","#d9d2c4",2),bn=new ko("#fff4e2",2);bn.castShadow=!0;bn.shadow.mapSize.set(2048,2048);bn.shadow.bias=-6e-4;bn.shadow.normalBias=.03;Object.assign(bn.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:1,far:70});bn.position.set(Ht/2+9,24,Ht/2+14);bn.target.position.set(Ht/2,0,Ht/2);ii.add(ff,bn,bn.target);var Zv=Array.from({length:6},()=>{let n=new ml("#ffd59a",0,6,1.6);return ii.add(n),n}),io=new He;ii.add(io);var Li=new He;ii.add(Li);var Qo=new Ne(new zr(80,80).rotateX(-Math.PI/2),new fl({opacity:.12}));Qo.receiveShadow=!0;Qo.visible=!1;ii.add(Qo);var is=new _l(Ht,Ht,"#ffffff","#ffffff");is.material.transparent=!0;is.material.opacity=.55;is.position.set(Ht/2,0,Ht/2);is.visible=!1;ii.add(is);var Ql=new He;ii.add(Ql);var $v=new Gs({color:"#7d9a83",transparent:!0,opacity:.55,depthTest:!1}),Jv=new Gs({color:"#cf7f79",transparent:!0,opacity:.6,depthTest:!1}),e0=new ui(1,1,1),tn=new Io(new al(e0),new kr({color:"#c26f69",depthTest:!1,transparent:!0}));tn.visible=!1;tn.renderOrder=9;ii.add(tn);var ir=!0,n0=0,rs=()=>{ir=!0},uc=()=>{Wn.shadowMap.needsUpdate=!0,ir=!0},vf=n=>n.traverse(t=>{t.isMesh&&!t.userData.shared&&t.geometry.dispose()});function bf(){vf(io),io.clear();let n=Gr[ot.ground]||Gr.grass,t=new Ne(new Ys(Ht+2.4,.5,Ht+2.4,4,.24),new $n({color:n.c}));t.position.set(Ht/2,-.251,Ht/2),t.receiveShadow=!0;let e=new Ne(new Ys(Ht+1.9,1.1,Ht+1.9,4,.5),new $n({color:n.side}));e.position.set(Ht/2,-.8,Ht/2),io.add(t,e);let i=new nl(new ol(.045,.05,5),new $n({color:new Wt(n.c).multiplyScalar(.86)}),260),s=new ne,r=5,o=()=>(r=r*16807%2147483647)/2147483647;for(let a=0;a<260;a++)i.setMatrixAt(a,s.makeTranslation(o()*Ht,.018,o()*Ht));io.add(i)}var so=[],Kl=[],Xn=new Map,rf=new Map;function i0(n,t){let e=n+t;if(!rf.has(e)){let r=new Cn(t);Mt[n].b(r),rf.set(e,r.geometries())}let i=new He,s=rf.get(e);for(let r in s){let o=new Ne(s[r],Zi[r]);o.userData.shared=1,o.userData.l=r,o.castShadow=r!=="glass"&&!Mt[n].flat,o.receiveShadow=r==="solid",i.add(o)}return i}var ln=[],Q=null,Oe=()=>!!Q&&Q.k!=="yard"&&!T.walk;function Kv(){let n=T.room;if(ln=Fl(ot),Q=n&&ln.find(e=>n.k==="yard"?e.k==="yard":e.f===n.f&&e.cells?.has(n.c))||null,!Q?.cells)return;let t=ot.floors[Q.f];Q.edges=new Map;for(let e of Q.cells){let[i,s]=e.split(",").map(Number);for(let[r,o]of[[Ft("h",i,s),"b"],[Ft("h",i,s+1),"a"],[Ft("v",i,s),"b"],[Ft("v",i+1,s),"a"]])t.w[r]&&Q.edges.set(r,(Q.edges.get(r)||"")+o)}}var jv=(n,t)=>t===Q.f-1&&!!Mt[n.t].stair,Qv=(n,t)=>(t===Q.f||jv(n,t))&&Q.cells.has(Fn(n)),s0=new Sn(new D(0,1,0),0),df={};Wn.localClippingEnabled=!0;for(let n in Zi)df[n]=Zi[n].clone(),df[n].clippingPlanes=[s0];function Be(){Bn(ot),Kv();let n=Oe();so.forEach(t=>{vf(t.root),Li.remove(t.root)}),so=[],ot.floors.forEach((t,e)=>{if(n&&e!==Q.f)return;let i=Fp(ot,e,n?Q.cells:null);i.root.userData.f=e,Li.add(i.root),so[e]=i}),n||r0(),tb(n),eb(),We()}function tb(n){let[t,e,i,s]=n?[(Q.x0+Q.x1)/2,Q.f*Ce,(Q.z0+Q.z1)/2,Math.max(Q.x1-Q.x0,Q.z1-Q.z0)/2+4]:[Ht/2,0,Ht/2,16];bn.target.position.set(t,e,i),bn.position.set(t+9,e+24,i+14),Object.assign(bn.shadow.camera,{left:-s,right:s,top:s,bottom:-s}),bn.shadow.camera.updateProjectionMatrix()}function r0(){for(let t of Kl)vf(t),Li.remove(t);Kl=[];let n=!0;for(let t=ot.floors.length-1;t>=0;t--){let e=ju(ot,t,n);e.children.length&&(n=!1),Li.add(e),Kl[t]=e}}function pf(n,t,e){n.position.set(e.x,Zu(ot,t,e),e.z),n.rotation.y=e.r*Math.PI/4}function eb(){let n=new Set;ot.floors.forEach((t,e)=>t.i.forEach(i=>{n.add(i.id);let s=Xn.get(i.id);s&&s.userData.k!==i.t+i.c&&(Li.remove(s),s=null),s||(s=i0(i.t,i.c),s.userData.k=i.t+i.c,Xn.set(i.id,s),Li.add(s)),s.userData.item=i,s.userData.f=e,pf(s,e,i)}));for(let[t,e]of Xn)n.has(t)||(Li.remove(e),Xn.delete(t))}var o0="";function We(){let n=T.view==="in"&&!T.walk,t=Oe(),e=T.cut||t;io.visible=!t,Qo.visible=t,t&&(Qo.position.y=Q.f*Ce-(Q.f?.09:.03),s0.constant=1.1-Q.f*Ce);let i=Lt.position.x-te.target.x,s=Lt.position.z-te.target.z;o0=(i>0?1:0)+","+(s>0?1:0),so.forEach((r,o)=>{r.root.visible=!n||o<=T.f;for(let a of r.classes){let l=n&&e&&o===T.f&&((a.o==="h"?s:i)>0?a.nf:a.pf);a.full.visible=!l,a.low.visible=!!l,a.isLow=!!l}}),Kl.forEach(r=>{r.visible=!n});for(let r of Xn.values()){let o=r.userData.item,a=r.userData.f,l=t?Qv(o,a):!n||a<=T.f;if(l&&n&&e&&a===T.f&&o.e){let c=ce(o.e),h=so[a],u=h.inside(...c.o==="h"?[c.x,c.z-1]:[c.x-1,c.z])?1:0,f=h.inside(c.x,c.z)?1:0;((c.o==="h"?s:i)>0?u:f)&&(l=!1)}T.sel?.id===o.id&&(l=!0),r.visible=l,Mt[o.t].stair&&r.children.forEach(c=>{c.material=(t&&a<Q.f?df:Zi)[c.userData.l]})}is.position.y=T.f*Ce+.1,is.visible=!T.walk&&!!T.tool&&dc.has(T.tool.k),Mf(),_0(),_b(),uc()}var mf={day:{bg:"#dbe7e3",h:2.45,hc:"#ffffff",s:1.9,sc:"#fff3df",glow:.1,n:"白天",i:"sun"},dusk:{bg:"#ecd6cc",h:1.55,hc:"#ffe9dc",s:1.5,sc:"#ffc49a",glow:.55,n:"黃昏",i:"sunset"},night:{bg:"#435064",h:.75,hc:"#aebfdc",s:.4,sc:"#b9c9ea",glow:1,n:"夜晚",i:"moon"}};function Mf(){let n=mf[T.time];ii.background.set(n.bg),ff.intensity=n.h,ff.color.set(n.hc),bn.intensity=n.s,bn.color.set(n.sc),Zi.glow.emissiveIntensity=n.glow,Zi.glass.emissive.set("#ffd48c"),Zi.glass.emissiveIntensity=T.time==="night"&&T.view==="out"?.75:T.time==="dusk"?.2:0,is.material.opacity=T.time==="night"?.25:.55,document.querySelector("meta[name=theme-color]").content=n.bg;let t=T.walk?Lt.position:te.target,e=[];if(T.time!=="day")for(let i of Xn.values()){let s=Mt[i.userData.item.t].light;s!=null&&i.visible&&e.push([i.position.x,i.position.y+s,i.position.z])}e.sort((i,s)=>Math.hypot(i[0]-t.x,i[1]-t.y,i[2]-t.z)-Math.hypot(s[0]-t.x,s[1]-t.y,s[2]-t.z)),Zv.forEach((i,s)=>{e[s]?(i.position.set(...e[s]),i.intensity=T.time==="night"?7:3):i.intensity=0})}function en(){ei=ei.slice(0,Ii+1),ei.push(JSON.stringify(ot)),ei.length>80&&ei.shift(),Ii=ei.length-1,delete he.list[he.cur]?.tpl,na(),xi()}var vn=n=>{n(ot.floors[T.f]),Be(),en()},Gp=()=>{let n=ot.floors[Q.f];return JSON.stringify([n.i.filter(t=>Q.cells.has(Fn(t))),[...Q.cells].map(t=>n.t[t]),[...Q.edges.keys()].map(t=>n.w[t])])};function tc(n){if(!ei[Ii+n])return;let t=Oe()&&Gp();Ii+=n;let e=ot.ground,i=ot.floors.length;if(ot=JSON.parse(ei[Ii]),T.f=Math.min(T.f,ot.floors.length-1),ot.floors.length>i&&!T.room&&(T.f=ot.floors.length-1),T.sel=null,T.face=null,e!==ot.ground&&bf(),Be(),na(),T.room&&!Q)return Tf();xi(),ae(),ze(),t&&t===Gp()&&De(`${n<0?"復原":"重做"}的是別處的改動`)}function ec(n){he.cur=n,ot=he.list[n].s,T.f=ge(T.f,0,ot.floors.length-1),T.sel=T.tool=T.room=T.face=null,ei=[JSON.stringify(ot)],Ii=0,bf(),Be(),na(),xi(),ae(),Cs(!1)}function wf(n,t){let e=mi();he.list[e]={s:n,at:Date.now(),...t?{tpl:1}:{}},T.f=0,ec(e)}var Wp=0,mn=null,Ts=null,Gn=null,nb=matchMedia("(min-width:900px),(min-width:640px) and (max-height:480px)"),a0=()=>nb.matches,ta=()=>!!(T.tab||T.sel);function fc(){let n=innerWidth,t=innerHeight,e=Ot("#top").getBoundingClientRect().bottom;if(a0())return{l:Ot("#dock").getBoundingClientRect().right+12,r:Math.min(n,Ot("#time").getBoundingClientRect().left||n)-10,t:e+10,b:t-(t>480?22:10)};let i=Ot("#dock").offsetHeight-Ot("#tray").offsetHeight,s=e+6;return{l:8,r:n-8,t:s,b:Math.max(s+100,t-i-(ta()?t<480?140:170:0)-8)}}function Sf(){T.walk?Lt.clearViewOffset():Lt.setViewOffset(innerWidth,innerHeight,Ts[0],Ts[1],innerWidth,innerHeight),Lt.updateProjectionMatrix(),rs()}var of="";function sa(){let n=innerWidth,t=innerHeight,e=n+"x"+t,i=fc();e!==of&&(Wn.setSize(n,t,!1),Lt.aspect=n/t),Wp=T.walk?0:Ot("#dock").offsetHeight;let s=document.documentElement.style;s.setProperty("--dock",Wp+"px"),s.setProperty("--bar",t-i.b+"px");let r=[n/2-(i.l+i.r)/2,t/2-(i.t+i.b)/2],o=Gn?.b||Ts;!Ts||T.walk||cc||e!==of?(Ts=r,Gn=null):Math.hypot(r[0]-o[0],r[1]-o[1])>1&&(Gn={t:performance.now(),a:Ts.slice(),b:r}),of=e,Sf()}var Xp=Math.tan(bl.degToRad(16));function $l(n,t,e,i){let s=fc(),r=Xp*(s.b-s.t)/innerHeight,o=Xp*Math.max(100,s.r-s.l)/innerHeight,a=new D(Math.sin(e)*Math.cos(i),Math.sin(i),Math.cos(e)*Math.cos(i)),l=new D(Math.cos(e),0,-Math.sin(e)),c=new D().crossVectors(a,l),h=n.map(w=>{let b=new D(...w);return[b.dot(l),b.dot(c),b.dot(a)]}),u=(w,b,x)=>{let U=-1e9,E=1e9;for(let C of h){let P=x*(w-C[2]);if(P<=0)return[1,0];U=Math.max(U,C[b]-P),E=Math.min(E,C[b]+P)}return[U,E]},f=-40,p=160;for(let w=0;w<28;w++){let b=(f+p)/2,x=u(b,0,o),U=u(b,1,r);x[0]<=x[1]&&U[0]<=U[1]?p=b:f=b}let g=u(p,0,o),_=u(p,1,r),m=new D().addScaledVector(l,(g[0]+g[1])/2).addScaledVector(c,(_[0]+_[1])/2).addScaledVector(a,p),d=m.clone().addScaledVector(a,-(m.y-t)/a.y);return{pos:m,at:d,d:m.distanceTo(d)}}function ib(n,t,e){let i=ot.floors[n.f],s=n.f*Ce,r=[];for(let o of n.cells){let[a,l]=o.split(",").map(Number);r.push([a,s,l],[a+1,s,l],[a,s,l+1],[a+1,s,l+1]);for(let[c,h]of[[Ft("h",a,l),e>0],[Ft("h",a,l+1),e<0],[Ft("v",a,l),t>0],[Ft("v",a+1,l),t<0]]){let u=i.w[c];if(!u)continue;let f=ce(c),p=s+(u.k!=="wall"?1:h?Ce:.34);r.push([f.x,p,f.z],f.o==="h"?[f.x+1,p,f.z]:[f.x,p,f.z+1])}}return r}var sb=()=>Math.atan2(Lt.position.x-te.target.x,Lt.position.z-te.target.z);function qp(){let n=ln.filter(t=>t.cells);return n.length?[Math.min(...n.map(t=>t.x0)),Math.min(...n.map(t=>t.z0)),Math.max(...n.map(t=>t.x1)),Math.max(...n.map(t=>t.z1))]:[6,6,14,14]}function Cs(n=!0,t=0){let e=T.view==="in",i=Math.PI/2,s=e?T.f*Ce:0,r=n||Q?sb():.5,o=null,a=Q?.cells?[Q]:e?ln.filter(l=>l.f===T.f&&l.cells):[];if(a.length){let l=Math.floor(r/i+1e-6)+t,c=Math.sin(l*i+.7),h=Math.cos(l*i+.7),u=a.flatMap(p=>ib(p,c,h)),f=0;for(let p of[17,24,31,38,45]){let g=p*Math.PI/180,_=$l(u,s,l*i+g,.94),m=(.93+.07*Math.sin(2*g))/_.d;m>f&&(f=m,o=_)}}else if(Q){let l=T.room.p,[c,h,u,f]=qp(),p=l;if(!l||t){let d=((Math.round((r-.4)/i)+t)%4+4)%4;r=d*i+.4,p=[[(c+u)/2,(f+Ht)/2],[(u+Ht)/2,(h+f)/2],[(c+u)/2,h/2],[c/2,(h+f)/2]][d]}let g=3.3,_=ge(p[0],g-1,Ht-g+1),m=ge(p[1],g-1,Ht-g+1);o=$l([-g,g].flatMap(d=>[-g,g].flatMap(w=>[[_+d,0,m+w],[_+d*.6,1.6,m+w*.6]])),0,r,.7)}else if(e)o=$l([[5,s,5],[15,s,5],[5,s,15],[15,s,15]],s,r,.94);else{let[l,c,h,u]=qp(),f=2.2,p=ot.floors.length*Ce+1.6;o=$l([[l-f,0,c-f],[h+f,0,c-f],[l-f,0,u+f],[h+f,0,u+f],[l,p,c],[h,p,c],[l,p,u],[h,p,u]],ot.floors.length*Ce*.3,r,.5)}te.minDistance=3,te.maxDistance=Q?o.d*1.5:80,sa(),!n||cc?(mn=null,Gn&&(Ts=Gn.b,Gn=null,Sf()),te.target.copy(o.at),Lt.position.copy(o.pos),te.update(),We()):mn={t:performance.now(),a:Lt.position.clone(),b:o.pos,c:te.target.clone(),d:o.at}}Object.assign(te,{enableDamping:!0,dampingFactor:.12,minDistance:3,maxDistance:80,maxPolarAngle:1.45,screenSpacePanning:!1});te.addEventListener("change",()=>{if(rs(),mn)return;let n=te.target,[t,e,i,s]=Oe()?[Q.x0-1,Q.z0-1,Q.x1+1,Q.z1+1]:[0,0,Ht,Ht];n.x=ge(n.x,t,i),n.z=ge(n.z,e,s)});function ss(n){te.touches={ONE:n?-1:di.ROTATE,TWO:n?di.DOLLY_ROTATE:di.DOLLY_PAN},te.mouseButtons={LEFT:n?-1:Jn.ROTATE,MIDDLE:Jn.PAN,RIGHT:n?Jn.ROTATE:Jn.PAN}}var Ef=new gl,Yp=new Nt,Zp=new Sn(new D(0,1,0),0);function l0(n){Yp.set(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),Lt.updateMatrixWorld(),Ef.setFromCamera(Yp,Lt)}function ro(n,t){return l0(n),Zp.constant=-t,Ef.ray.intersectPlane(Zp,new D)}function As(n,t){l0(n);let e=[];Li.traverseVisible(s=>{s.isMesh&&e.push(s)});for(let s of Ef.intersectObjects(e,!1)){let r=s.object,o=!1,a=!1;for(;r&&r!==Li;r=r.parent){if(r.userData.item){if(t==="item"||r.userData.item.id===t||Oe()&&r.userData.f!==Q.f)break;return{kind:"item",f:r.userData.f,it:r.userData.item,p:s.point}}if(r.userData.roof)return{kind:"roof",p:s.point};if(r.userData.wall&&(o=!0),r.userData.slab&&(a=!0),r.userData.f!=null&&!r.userData.item){let l=r.userData.f;if(a)return{kind:"floor",f:l,p:s.point};if(o){let c=nc(ot.floors[l],s.point.x,s.point.z,.6,!0);if(!c)break;let h=ce(c),u=s.face.normal,f=h.o==="h"?u.z:u.x,p=h.o==="h"?Lt.position.z-h.z:Lt.position.x-h.x,g=Oe()&&Q.edges.get(c);return{kind:"wall",f:l,k:c,side:g?.length===1?g:(Math.abs(f)>.5?f:p)>0?"b":"a",p:s.point}}}}}if(Oe())return null;let i=ro(n,0);return i?{kind:"ground",f:0,p:i}:null}function c0(n,t){let e=As(n,t);if(e?.kind==="item"||n.pointerType==="mouse")return e;for(let i of[9,18])for(let s=0;s<8;s++){let r=s*Math.PI/4,o=As({clientX:n.clientX+Math.cos(r)*i,clientY:n.clientY+Math.sin(r)*i},t);if(o?.kind==="item"&&Math.max(Mt[o.it.t].w,Mt[o.it.t].d)<.8)return o}return e}function rb(n){let t=T.sel?.id&&Xn.get(T.sel.id);if(!t)return!1;let e=new D(t.position.x,t.position.y+.15,t.position.z).project(Lt);return Math.hypot((e.x+1)/2*innerWidth-n.clientX,(1-e.y)/2*innerHeight-n.clientY)<28}function nc(n,t,e,i=.45,s=!1){let r=null,o=i,a=Math.floor(t),l=Math.floor(e);for(let c=a-1;c<=a+1;c++)for(let h=l-1;h<=l+1;h++)for(let u of["h","v"]){if(!qo(u,c,h)||s&&(!n.w[Ft(u,c,h)]||Oe()&&!Q.edges.has(Ft(u,c,h))))continue;let f=u==="h"?Math.hypot(Math.max(c-t,0,t-c-1),e-h):Math.hypot(Math.max(h-e,0,e-h-1),t-c);f<o&&(o=f,r=Ft(u,c,h))}return r}var dc=new Set(["room","balcony","edge","demo","floor","unfloor"]);function ws(n){T.tool=n,T.sel&&(T.sel=null),ss(n&&dc.has(n.k)),We(),ae(),ze(),n&&ob(n)}var ic={};function ob(n){let t={room:"在地上拖曳，拉出房間大小",balcony:"沿著外牆拖曳，拉出陽台",edge:"沿格線拖曳；點一下放一格",demo:Q?"點圍籬或擺設拆除，拖曳可拆一整排":"點牆、門窗或家具拆除；拖曳可拆一整排",open:"點牆面裝上",paint:T.whole?"點牆面，整間一起換":"點牆面，只換一格",floor:Q?"點一格，或拖曳鋪範圍":"點房間鋪滿，拖曳鋪範圍",unfloor:"拖曳移除地板"}[n.k];t&&!ic[n.k]&&(ic[n.k]=1,De(t+(dc.has(n.k)?matchMedia("(pointer:coarse)").matches?"（雙指轉視角）":"（右鍵轉視角）":"")))}var h0=()=>["rail","iron","glass"].includes(T.lastRail)?T.lastRail:"rail",u0=()=>T.floor+"|"+(T.floorC||Pe[T.floor].c),f0=(n,t,e)=>{n.t[t]=Dl(n.t[t])&&Pe[e.split("|")[0]+"2"]?e.replace("|","2|"):e},ab=()=>T.wall+"|"+T.wallC,qt=null,gf=new Map;_i.addEventListener("pointerdown",n=>{if(n.pointerType!=="mouse"&&gf.set(n.pointerId,1),mn=null,T.walk){qt={m:"look",x:n.clientX,y:n.clientY,sx:n.clientX,sy:n.clientY,t:n.timeStamp},_i.setPointerCapture(n.pointerId);return}if(gf.size>1){lb();return}if(n.button!==0)return;qt={m:"tap",id:n.pointerId,sx:n.clientX,sy:n.clientY,t:n.timeStamp};let t=T.tool;if(t&&dc.has(t.k)){let e=ro(n,T.f*Ce+.08);e&&(qt.m="draw",qt.a=e,qt.b=e);return}if(ss(!1),!t&&(T.sel?.id||Q)){let e=rb(n),i=e?{kind:"item",f:T.sel.f,it:pc()}:(Q?c0:As)(n);if(i?.kind==="item"&&(i.it.id===T.sel?.id||Q&&!Mt[i.it.t].flat&&!Mt[i.it.t].stair&&(Oe()||m0(i)))){let s=i.it,r=Mt[s.t].wall!=null?null:Xn.get(s.id).position.y,o=r!=null&&ro(n,r);qt.m="move",qt.it=s,qt.f=i.f,qt.y=r,qt.off=o?{x:s.x-o.x,z:s.z-o.z}:{x:0,z:0},qt.ride=$r(ot.floors[i.f],s).map(a=>({o:a,x:a.x-s.x,z:a.z-s.z})),te.touches.ONE=-1,te.mouseButtons.LEFT=-1}}},!0);_i.addEventListener("pointermove",n=>{if(!qt)return;if(Math.hypot(n.clientX-qt.sx,n.clientY-qt.sy)>7&&(qt.far=!0),qt.m==="look"){an.yaw+=(n.clientX-qt.x)*.0042,an.pitch=ge(an.pitch+(n.clientY-qt.y)*.0042,-1.1,1.1),qt.x=n.clientX,qt.y=n.clientY,rs();return}if(n.pointerId===qt.id){if(qt.m==="draw"&&qt.far){let e=ro(n,T.f*Ce+.08);e&&(qt.b=e,cb(n))}qt.m==="move"&&qt.far&&(T.sel?.id!==qt.it.id&&ni({f:qt.f,id:qt.it.id}),yb(n))}});var d0=n=>{gf.delete(n.pointerId);let t=qt;if(!t||t.id!=null&&t.id!==n.pointerId)return;if(qt=null,p0(),n.type==="pointercancel"){t.m==="move"&&(ot=JSON.parse(ei[Ii]),Be());return}let e=!t.far&&n.timeStamp-t.t<600;if(t.m==="look"){e&&Ob(n);return}if(t.m==="draw"){t.far?hb(t):ub(n,t);return}if(t.m==="move"){ss(!1),t.far?(uc(),Mf(),en()):e&&T.sel?.id!==t.it.id&&ni({f:t.f,id:t.it.id});return}e&&fb(n)};_i.addEventListener("pointerup",d0);_i.addEventListener("pointercancel",d0);_i.addEventListener("contextmenu",n=>n.preventDefault());_i.addEventListener("touchend",n=>{n.cancelable&&n.preventDefault()},{passive:!1});function lb(){qt?.m==="move"&&qt.far&&(ot=JSON.parse(ei[Ii]),Be()),qt=null,p0()}function p0(){Ql.clear(),Ot("#size").style.display="none",rs()}var oo=n=>({x:ge(Math.round(n.x),0,Ht),z:ge(Math.round(n.z),0,Ht)}),$p=n=>({x:ge(Math.floor(n.x),0,Ht-1),z:ge(Math.floor(n.z),0,Ht-1)}),sc=(n,t)=>{let e=Zo($p(n),$p(t));return e.x1++,e.z1++,e};function _f(n){return Wu(oo(n.a),oo(n.b))}function cb(n){Ql.clear();let t=T.tool,e=T.f*Ce+.09,i=t.k==="demo"||t.k==="unfloor"?Jv:$v,s=(l,c,h,u,f)=>{let p=new Ne(e0,i);p.scale.set(h,f,u),p.position.set(l,e+f/2,c),p.renderOrder=8,Ql.add(p)},r=(l,c)=>{let h=ce(l);h.o==="h"?s(h.x+.5,h.z,1,.14,c):s(h.x,h.z+.5,.14,1,c)},o="";if(t.k==="room"){let l=Zo(oo(qt.a),oo(qt.b));kl(l).forEach(([c])=>r(c,.9)),o=`${l.x1-l.x0} × ${l.z1-l.z0}`}else if(t.k==="edge"||t.k==="demo"){let l=_f(qt);l.forEach(c=>r(c,.9)),o=l.length+" 格"}else{let l=sc(qt.a,qt.b);s((l.x0+l.x1)/2,(l.z0+l.z1)/2,l.x1-l.x0,l.z1-l.z0,.05),o=`${l.x1-l.x0} × ${l.z1-l.z0}`}let a=Ot("#size");a.textContent=o,a.style.cssText=`display:block;left:${ge(n.clientX,50,innerWidth-50)}px;top:${Math.max(n.clientY,80)}px`,rs()}var Ko=(n,t)=>!!Q&&n.w[t]?.k==="wall";function hb(n){let t=T.tool,e=ot.floors[T.f],i=Q&&Ke(e);if(t){if(t.k==="room"){let s=Zo(oo(n.a),oo(n.b));if(s.x1===s.x0||s.z1===s.z0)return De("房間至少要 1 × 1 格");vn(r=>Qn(r,s))}if(t.k==="balcony"&&vn(s=>tr(s,sc(n.a,n.b),h0())),t.k==="edge"){let s=_f(n).filter(r=>!Ko(e,r));s.length&&vn(r=>ts(r,s,t.kind))}if(t.k==="demo"){let s=_f(n).filter(r=>e.w[r]&&!Ko(e,r));s.length&&vn(r=>s.forEach(o=>Qi(r,o)))}if(t.k==="floor"||t.k==="unfloor"){let s=sc(n.a,n.b),r=u0();vn(o=>{for(let a=s.x0;a<s.x1;a++)for(let l=s.z0;l<s.z1;l++)i?.has(a+","+l)||(t.k==="floor"?f0(o,a+","+l,r):delete o.t[a+","+l])})}}}function ub(n,t){let e=T.tool,i=ot.floors[T.f],s=t.a;if(e.k==="room")return De("拖曳拉出房間大小");if(!Ks(Math.floor(s.x),Math.floor(s.z))&&e.k!=="demo")return;if(e.k==="balcony")return vn(h=>tr(h,sc(s,s),h0()));if(e.k==="edge"){let h=nc(i,s.x,s.z,.5);h&&!Ko(i,h)&&vn(u=>ts(u,[h],e.kind));return}if(e.k==="demo"){let h=As(n);if(!h)return;if(h.kind==="item")return vn(()=>{let f=ot.floors[h.f];f.i=f.i.filter(p=>p!==h.it)});if(h.kind==="wall"&&Ko(ot.floors[h.f],h.k))return De("拆房子的牆要回整棟");if(h.kind==="wall")return vn(()=>{let f=ot.floors[h.f],p=ji(f,h.k);f.w[p]?.o?vs(f,p):Qi(f,h.k)});let u=nc(i,s.x,s.z,.3,!0);u&&!Ko(i,u)&&vn(f=>Qi(f,u));return}let r=Math.floor(s.x)+","+Math.floor(s.z),o=Ke(i);if(Q&&o.has(r))return De("這裡是屋內");if(e.k==="unfloor")return vn(h=>{delete h.t[r]});let[a,l]=r.split(",").map(Number),c=o.has(r)?Qs(i,a,l).cells:Gu(i,r);vn(h=>{for(let u of c)f0(h,u,u0())})}var m0=n=>n.f===0&&!ln.some(t=>t.f===0&&t.k==="room"&&t.cells.has(Fn(n.it)));function fb(n){let t=T.tool,e=!t&&xb(n);if(e)return ao(e);let i=t?As(n,"item"):Q?c0(n):As(n);if(!i){T.sel&&ni(null);return}if(!(!t&&!T.sel&&!Q&&db(i))){if(t?.k==="open"){if(i.kind!=="wall")return De("請點在牆面上");let s=$e[t.id],r=ot.floors[i.f];if(r.w[i.k]?.k!=="wall")return De("門窗要裝在牆上");let o=Yo(r,i.k,t.id,s.len,T.openC||s.c);if(!o)return De("這裡需要連續兩格空牆");Be(),en(),Oe()&&ni({f:i.f,k:o});return}if(t?.k==="paint"){if(i.kind!=="wall")return De("請點在牆面上");Ri(ot.floors[i.f],i.k,i.side,ab(),T.whole),Be(),en();return}if(i.kind==="item")return ni({f:i.f,id:i.it.id});if(i.kind==="wall"){let s=ot.floors[i.f],r=ji(s,i.k);if(s.w[r]?.o&&!(Q&&!Oe()))return ni({f:i.f,k:r})}if(T.sel)return ni(null);if(Q&&!Oe()){(i.kind==="ground"||i.kind==="floor")&&pb(i.p);return}if(Oe()){if(i.kind==="wall"&&ot.floors[i.f].w[i.k].k!=="wall"){T.tab!=="rail"&&jo("rail");return}if(i.kind==="wall"){if(T.tab!=="wall")return jo("wall");T.face={k:i.k,s:i.side},We(),ae(),ze()}i.kind==="floor"&&T.tab!=="floor"&&jo("floor")}}}function db(n){let t=()=>(ao(ln.find(s=>s.k==="yard"),[n.p.x,n.p.z]),!0);if(T.view==="out")return T.tab&&T.tab!=="garden"?!1:n.kind==="ground"||n.kind==="item"&&m0(n)?t():T.tab?!1:(T.f=n.kind==="roof"?ot.floors.length-1:n.f,oc("in"),!0);let e=(s,r)=>ln.find(o=>o.f===s&&o.cells?.has(r)),i;if(n.kind==="item")i=e(n.f,Fn(n.it));else if(n.kind==="wall"){let s=ce(n.k),r=s.o==="h"?s.x+","+(s.z-1):s.x-1+","+s.z,o=s.x+","+s.z;i=n.side==="b"?e(n.f,o)||e(n.f,r):e(n.f,r)||e(n.f,o)}else i=e(n.f,Math.floor(n.p.x)+","+Math.floor(n.p.z));return i||(i=ln.find(s=>s.f===T.f&&s.cells&&n.p.x>s.x0-.7&&n.p.x<s.x1+.7&&n.p.z>s.z0-.7&&n.p.z<s.z1+.7)),i?(ao(i),!0):ln.length>1&&!T.tab&&n.kind!=="wall"&&n.f===0?t():!1}function pb(n){let t=new D(ge(n.x,1.5,Ht-1.5)-te.target.x,0,ge(n.z,1.5,Ht-1.5)-te.target.z);mn={t:performance.now(),a:Lt.position.clone(),b:Lt.position.clone().add(t),c:te.target.clone(),d:te.target.clone().add(t)},rs()}var mb={living:"living",dining:"kitchen",kitchen:"kitchen",bed:"bed",kids:"kids",study:"study",bath:"bath",stair:"deco",room:"living"};function ao(n,t){let e=T.tab;T.room=n.k==="yard"?{k:"yard",p:t}:{k:n.k,f:n.f,c:n.c},T.sel=T.tool=T.face=null,ss(!1),n.k==="yard"?(T.view="out",T.f=0):(T.view="in",T.f=n.f,T.grp.indoor=mb[n.kind]||"living"),T.tab=xf[n.k].some(i=>i[0]===e)?e:xf[n.k][0][0],T.seen||(T.seen=!0),Ot("#tip").classList.remove("on"),Be(),xi(),ia(),ae(),Cs(),ze()}function Tf(){T.room=T.sel=T.tool=T.face=T.tab=null,ss(!1),Be(),xi(),ae(),Cs(),ze()}function gb(n){let t=ln.indexOf(Q);ao(ln[(t+n+ln.length)%ln.length])}var rr=_t("div");rr.id="tags";document.body.insertBefore(rr,Ot("#top"));var Jp="";function _b(){let n=T.view==="in"&&!Q&&!T.walk&&!T.tool&&!T.sel?ln.filter(e=>e.f===T.f&&e.cells):[],t=n.map(e=>e.c+e.name).join("/");if(t!==Jp){Jp=t,rr.innerHTML="";for(let e of n){let i=_t("button");i.textContent=e.name,i.onclick=()=>ao(i.r),rr.append(i)}}[...rr.children].forEach((e,i)=>{e.r=n[i]}),g0()}function g0(){for(let n of rr.children){let t=n.r,e=[Math.floor((t.x0+t.x1)/2),Math.floor((t.z0+t.z1)/2)],[i,s]=t.cells.has(e.join())?[(t.x0+t.x1)/2,(t.z0+t.z1)/2]:t.c.split(",").map(o=>+o+.5),r=new D(i,t.f*Ce+.1,s).project(Lt);n.style.transform=`translate(${(r.x+1)/2*innerWidth}px,${(1-r.y)/2*innerHeight}px) translate(-50%,-50%)`}}function xb(n){for(let t of rr.children){let e=t.getBoundingClientRect();if(n.clientX>e.left-8&&n.clientX<e.right+8&&n.clientY>e.top-8&&n.clientY<e.bottom+8)return t.r}return null}var pc=()=>T.sel?.id?ot.floors[T.sel.f].i.find(n=>n.id===T.sel.id):null;function ni(n){let t=ta();T.sel=n,n&&(T.tool=null,ss(!1)),We(),ae(),ze(),Q&&t!==ta()&&Cs()}function _0(){let n=T.sel;if(tn.visible=!1,T.walk)return;let t=!n&&T.face&&Oe()&&Yl(ot.floors[Q.f],Q.cells,T.face.k,T.face.s);if(t){let i=t.o==="h",s=(t.a+t.b)/2;tn.rotation.y=0,tn.scale.set(i?t.b-t.a:.16,Ce,i?.16:t.b-t.a),tn.position.set(i?s:t.at,Q.f*Ce+Ce/2,i?t.at:s),tn.visible=!0}if(!n)return;let e=pc();if(e){let i=Mt[e.t],s=Xn.get(e.id);if(!s)return;let r=i.wall!=null;tn.scale.set(i.w+.1,r?.6:.03,r?.1:i.d+.1),tn.position.copy(s.position),tn.position.y+=r?.3:i.hang?0:.03,tn.rotation.y=s.rotation.y,tn.visible=!0}else if(n.k){let i=ot.floors[n.f].w[n.k];if(!i?.o){T.sel=null;return}let s=ce(n.k),r=$e[i.o]?.len||1;tn.rotation.y=0,tn.scale.set(s.o==="h"?r:.3,Ce,s.o==="h"?.3:r),tn.position.set(s.x+(s.o==="h"?r/2:0),n.f*Ce+Ce/2,s.z+(s.o==="h"?0:r/2)),tn.visible=!0}}var sr=n=>Math.round(n*8)/8;function yb(n){let t=qt.it,e=T.sel.f,i=Mt[t.t],s=Xn.get(t.id);if(i.wall!=null){let r=As(n,t.id),o=null,a,l=r?.p;if(r?.kind==="wall"&&r.f===e&&ot.floors[e].w[r.k].k==="wall")o=r.k,a=r.side;else{let h=ro(n,e*Ce+1);if(h&&(o=nc(ot.floors[e],h.x,h.z,1.2,!0),l=h,o&&ot.floors[e].w[o].k!=="wall"&&(o=null),o)){let u=ce(o);a=(u.o==="h"?Lt.position.z-u.z:Lt.position.x-u.x)>0?"b":"a"}}if(!o)return;let c=sr(ce(o).o==="h"?l.x:l.z);if(Oe()){let h=Yl(ot.floors[e],Q.cells,o,a),u=i.w/2+.03;if(!h)return;c=h.b-h.a>2*u?ge(c,h.a+u,h.b-u):(h.a+h.b)/2;let f=ge(Math.floor(c),h.a,h.b-1);o=h.o==="h"?Ft("h",f,h.at):Ft("v",h.at,f)}Pi(t,o,a,c)}else{let r=ro(n,qt.y);if(!r)return;let o=t.x,a=t.z;if(t.x=ge(sr(r.x+qt.off.x),0,Ht),t.z=ge(sr(r.z+qt.off.z),0,Ht),i.stair?Af(t):Oe()&&nf(Q,t),Oe()&&!Q.cells.has(Fn(t))){t.x=o,t.z=a;return}for(let l of qt.ride)l.o.x=t.x+l.x,l.o.z=t.z+l.z,pf(Xn.get(l.o.id),e,l.o)}pf(s,e,t),_0(),uc(),i.stair&&(qt.stair=!0)}function Af(n){let t=n.r%4===2;n.r-=n.r%2,n.x=Math.floor(n.x)+.5,n.z=Math.floor(n.z)+.5}function x0(){let n=pc();if(!n)return;let t=Mt[n.t],e=ot.floors[T.sel.f];if(t.wall!=null){let i=ce(n.e);Pi(n,n.e,n.s==="a"?"b":"a",i.o==="h"?n.x:n.z)}else{let i=$r(e,n),s=t.stair?2:1,r=-s*Math.PI/4,o=n.x,a=n.z;n.r=(n.r+8-s)%8,t.stair?Af(n):Oe()&&nf(Q,n);for(let l of i){let c=l.x-o,h=l.z-a;l.x=n.x+c*Math.cos(r)+h*Math.sin(r),l.z=n.z-c*Math.sin(r)+h*Math.cos(r),l.r=(l.r+8-s)%8}}Be(),en()}function y0(){let n=T.sel;if(!n)return;let t=ot.floors[n.f];n.id?t.i=t.i.filter(e=>e.id!==n.id):vs(t,n.k),T.sel=null,Be(),en(),ae(),ze()}function Cf(n,t){if(Oe()){let a=Vp(ot,Q,n,{x:Lt.position.x-te.target.x,z:Lt.position.z-te.target.z});if(!a)return De("這裡沒有牆可以掛");t&&(a.it.c=t),ot.floors[Q.f].i.push(a.it),Be(),en(),Kp(a.it,Q.f),a.ok||De("空位不夠，先放在中間");return}let e=Mt[n],i=T.view==="out"&&Xr.garden.some(a=>a[0]===e.g)?0:T.f,s=ot.floors[i],r=te.target,o={id:mi(),t:n,x:0,z:0,r:0,c:e.c};if(e.wall!=null){let a=null,l=99,c=T.view==="in",h=so[i];for(let u in s.w){if(s.w[u].k!=="wall")continue;let f=ce(u),p=f.x+(f.o==="h"?.5:0),g=f.z+(f.o==="v"?.5:0),_=(f.o==="h"?Lt.position.z-f.z:Lt.position.x-f.x)>0,m=c&&T.cut&&h.inside(..._?f.o==="h"?[f.x,f.z-1]:[f.x-1,f.z]:[f.x,f.z]),d=s.w[ji(s,u)].o||s.i.some(b=>b.e===u),w=Math.hypot(p-r.x,g-r.z)+(m?40:0)+(d&&n!=="curtain"?8:0);w<l&&(l=w,a=[u,_?"b":"a",f.o==="h"?p:g])}if(!a)return De("先蓋一面牆，才能掛上去");Pi(o,...a)}else{let a=(g,_)=>s.i.some(m=>{let d=Mt[m.t];return!d.flat&&!d.hang&&d.wall==null&&Math.abs(m.x-g)<(Math.max(d.w,d.d)+e.w)/2&&Math.abs(m.z-_)<(Math.max(d.w,d.d)+e.d)/2}),l=Ke(s),c=Xr.garden.some(g=>g[0]===e.g),h=ge(r.x,1,Ht-1),u=ge(r.z,1,Ht-1),f=!1,p=(g,_)=>g>.5&&_>.5&&g<Ht-.5&&_<Ht-.5&&(!l.size||(c&&i===0?![[-1,-1],[1,-1],[-1,1],[1,1]].some(([m,d])=>l.has(Math.floor(g+m*e.w/2)+","+Math.floor(_+d*e.d/2))):[[-1,-1],[1,-1],[-1,1],[1,1]].every(([m,d])=>l.has(Math.floor(g+m*e.w*.45)+","+Math.floor(_+d*e.d*.45)))));for(let g=0;g<700&&!f;g++){let _=.24*Math.sqrt(g),m=g*2.4,d=sr(h+Math.cos(m)*_),w=sr(u+Math.sin(m)*_);p(d,w)&&(e.flat||e.hang||!a(d,w))&&(o.x=d,o.z=w,f=!0)}f||(o.x=sr(h),o.z=sr(u)),e.stair&&Af(o)}s.i.push(o),Be(),en(),Kp(o,i)}function Kp(n,t){ni({f:t,id:n.id});let e=new D(n.x,t*Ce,n.z).project(Lt),i=fc(),s=(e.x+1)/2*innerWidth,r=(1-e.y)/2*innerHeight;if(s<i.l||s>i.r||r<i.t||r>i.b){let o=mn?.b||Lt.position,a=mn?.d||te.target,l=new D(n.x-a.x,0,n.z-a.z);mn={t:performance.now(),a:Lt.position.clone(),b:o.clone().add(l),c:te.target.clone(),d:a.clone().add(l)}}cc||(Xn.get(n.id).userData.pop=performance.now(),n0=performance.now()+260),ic.move||(ic.move=1,De("拖曳物件可以移動"))}var Jo,eo,Jl,af={};function mc(n,t){if(af[n])return af[n];if(!Jo){Jo=new Ro({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),Jo.setSize(168,154,!1),eo=new Po,eo.add(new zo("#fff","#e5ded2",2.2));let r=new ko("#fff4e2",1.8);r.position.set(2,4,3),eo.add(r),Jl=new nn(24,168/154,.1,60)}let e=t();eo.add(e);let i=new hi().setFromObject(e).getBoundingSphere(new Si),s=i.radius/Math.sin(.2);return Jl.position.copy(i.center).add(new D(.5,.42,1).normalize().multiplyScalar(s)),Jl.lookAt(i.center),Jo.render(eo,Jl),eo.remove(e),af[n]=Jo.domElement.toDataURL()}var gc=n=>`<img src="${n}" alt="" draggable="false">`,v0=n=>gc(mc(n,()=>i0(n,Mt[n].c))),vb=n=>gc(mc("o"+n,()=>{let t=new Cn($e[n].c);return $e[n].b(t,1),pi(t,new He)})),lf=n=>gc(mc("r"+n,()=>{let t=new Cn;if(n==="wall")t.box(1.6,1.5,.14,.5,0,0,"#f7f3ec",.01);else for(let e of[0,1])t.base=new ne().makeTranslation(e,0,0),Ku(t,n,{hedge:"#8fa983",iron:"#55534f",glass:"#cdb59a"}[n]||"#dcc9b0");return pi(t,new He)})),bb=n=>gc(mc("f"+n,()=>{let t=Rn("");Qn(t.floors[0],{x0:7,z0:8,x1:13,z1:12}),t.roof={s:n,p:"shingle",c:"#c98f8a"};let e=new He,i=new Cn;return i.box(6,2.6,4,10,0,10,"#f7f3ec",0),pi(i,e),e.add(ju(t,0)),e})),ns={wall:["wall","牆面","paint-roller"],floor:["floor","地板","grid-3x3"],open:["open","門窗","door-open"]},xf={house:[["build","格局","brick-wall"],ns.open,ns.wall,ns.floor,["indoor","家具","sofa"],["garden","庭院","trees"],["roof","屋頂","house"]],room:[["indoor","家具","sofa"],ns.wall,ns.floor,ns.open],deck:[["deck","擺設","armchair"],["rail","欄杆","fence"],ns.floor,ns.wall,ns.open],yard:[["garden","庭院","trees"],["floor","鋪面","grid-3x3"],["build","圍籬","fence"]]},jp;function De(n){let t=Ot("#tip");t.textContent=n,t.classList.add("on"),clearTimeout(jp),jp=setTimeout(()=>t.classList.remove("on"),2600)}var yn=(n="")=>_t("div","row "+n);function Pn(n,t,e,i,s){let r=_t("button","chip",(s?we(s):"")+t);r.setAttribute("aria-pressed",!!e),r.onclick=i,n.append(r)}function pn(n,t,e,i,s){let r=_t("button","tile"),o=_t("div","pic");typeof e=="string"?o.innerHTML=e:o.append(e),r.append(o,t),r.setAttribute("aria-pressed",!!i),r.onclick=s,n.append(r)}function Ss(n,t){let e=yn("cols");e.dataset.keep="col";for(let r of zu){let o=_t("button","sw");o.style.background=r,o.setAttribute("aria-label","顏色 "+r),o.setAttribute("aria-pressed",r===n),o.onclick=()=>t(r),e.append(o)}let i=_t("label","sw any");n&&!zu.includes(n)&&(i.style.background=n,i.setAttribute("aria-pressed",!0));let s=_t("input");return s.type="color",s.value=n||"#ffffff",s.setAttribute("aria-label","自訂顏色"),s.onchange=()=>t(s.value),i.append(s),e.append(i),e}var cf="",Es=_t("div");Es.id="scope";Es.hidden=!0;Ot("#dock").prepend(Es);function Mb(){let n=Lt.position.clone().sub(te.target),t=i=>(i.o==="h"?n.z:n.x)>0==(i.s==="b"),e=ql(ot.floors[Q.f],Q.cells).sort((i,s)=>t(s)-t(i)||s.b-s.a-(i.b-i.a))[0];e&&(T.face={k:Zl(e)[0],s:e.s},We(),ae(),ze())}var rc=n=>{let t={},e=null;for(let i of n)i&&(t[i]=(t[i]||0)+1,(!e||t[i]>t[e])&&(e=i));return e};function ae(){let n=Ot("#tray"),t=T.sel?"sel"+(T.sel.id||T.sel.k):T.tab+JSON.stringify(T.grp),e=t===cf?[...n.querySelectorAll(".row")].map(s=>s.scrollLeft):[],i=t===cf?n.scrollTop:0;cf=t,n.innerHTML="",T.sel?wb(n):T.tab&&Tb[T.tab](n),Es.hidden=!(Oe()&&T.tab==="wall"&&!T.sel),Es.hidden||(Es.innerHTML="",Pn(Es,"整間",!T.face,()=>{T.face=null,We(),ae(),ze()}),Pn(Es,"單面",T.face,()=>{T.face||Mb()})),n.querySelectorAll(".row").forEach((s,r)=>{if(e[r]!=null)s.scrollLeft=e[r];else{let o=s.querySelector("[aria-pressed=true]");o&&(s.scrollLeft=o.offsetLeft-(s.clientWidth-o.offsetWidth)/2)}}),n.scrollTop=i,document.querySelectorAll("#tabs button").forEach(s=>s.setAttribute("aria-selected",s.dataset.t===T.tab)),sa()}function wb(n){let t=pc(),e=ot.floors[T.sel.f],i=!t&&e.w[T.sel.k];if(!t&&!i?.o){T.sel=null;return}let s=_t("div","sel");s.append(_t("b","",t?Mt[t.t].n:$e[i.o].n));let r=_t("div","acts"),o=(a,l,c,h="")=>{let u=_t("button","ic "+h,we(a));u.setAttribute("aria-label",l),u.title=l,u.onclick=c,r.append(u)};if(t){let a=Mt[t.t];if(a.wall!=null||a.hang)for(let[l,c,h]of[["arrow-up","往上",.1],["arrow-down","往下",-.1]])o(l,c,()=>{let u=a.wall??a.hang;t.y=ge((t.y||0)+h,.05-u,2.5-u),Be(),en()});a.hang||o("rotate-cw",a.wall!=null?"換到牆的另一面":"旋轉",x0),o("copy","複製",()=>{if(Oe()&&!a.stair)return Cf(t.t,t.c);let l={...t,id:mi()};if(t.e){let c=ce(t.e);Pi(l,t.e,t.s,(c.o==="h"?t.x:t.z)+a.w*.6)}else{let c=a.stair?1:.1+a.w;l.x=ge(t.x+c,.5,Ht-.5)}e.i.push(l),Be(),en(),ni({f:T.sel.f,id:l.id})})}o("trash-2","刪除",y0),o("check","完成",()=>ni(null),"ok"),s.append(r),n.append(s),n.append(Ss(t?t.c:i.oc,a=>{t?t.c=a:i.oc=a,Be(),en(),ae()}))}function Sb(n){let t=ot.floors[Q.f],e=T.face&&Yl(t,Q.cells,T.face.k,T.face.s),i=e?Zl(e).map(l=>[l,e.s]):qu(t,Q.cells);if(!i.length)return n.append(_t("p","none","這裡沒有牆"));let[s,r]=(rc(i.map(([l,c])=>t.w[l][c]))||Ci).split("|"),o=l=>{vn(()=>i.forEach(([c,h])=>{t.w[c][h]=l})),ae()},a=yn();for(let l in Zs)pn(a,Zs[l].n,Vo("w",l,r),s===l,()=>o(l+"|"+r));n.append(a,Ss(r,l=>o(s+"|"+l)))}function Eb(n){let t=ot.floors[Q.f],e=[...Q.cells],[i,s]=(rc(e.map(c=>t.t[c]))||Bl("plank")).split("|"),r=Q.k==="deck",o=r&&Pe[i+"2"]?i+"2":i,a=c=>{vn(()=>e.forEach(h=>{t.t[h]=c})),ae()},l=yn();for(let c in Pe)(r?Pe[c].deck:!Pe[c].out)&&pn(l,Pe[c].n,Vo("f",c,o===c?s:Pe[c].c),o===c,()=>a(Bl(c)));n.append(l,Ss(s,c=>a(o+"|"+c)))}var Tb={rail(n){let t=ot.floors[Q.f],e=[],i=yn();for(let a of Q.cells){let[l,c]=a.split(",").map(Number);for(let[h,u]of[[Ft("h",l,c),[l,c-1]],[Ft("h",l,c+1),[l,c+1]],[Ft("v",l,c),[l-1,c]],[Ft("v",l+1,c),[l+1,c]]])!Q.cells.has(u.join())&&t.w[h]?.k!=="wall"&&e.push(h)}let s=e.filter(a=>t.w[a]),r=rc(s.map(a=>t.w[a].k)),o=a=>{vn(()=>a(s.length?s:e)),ae()};for(let a in js)a!=="wall"&&pn(i,js[a].n,lf(a),r===a,()=>o(l=>ts(t,l,a)));r&&pn(i,"不加",we("x"),!1,()=>o(()=>s.forEach(a=>Qi(t,a)))),n.append(i),r&&n.append(Ss(rc(s.map(a=>t.w[a].b)).split("|")[1],a=>o(()=>s.forEach(l=>{t.w[l].a=t.w[l].b=t.w[l].b.split("|")[0]+"|"+a}))))},deck(n){hf(n,"deck")},build(n){let t=yn(),e=T.tool,i=(r,o)=>e?.k===r&&e.kind===o,s=(r,o)=>()=>ws(i(r,o)?null:{k:r,kind:o});Q||(pn(t,"房間",we("square-dashed"),i("room"),s("room")),pn(t,"陽台",lf("rail"),i("balcony"),s("balcony"))),pn(t,"拆除",we("eraser"),i("demo"),s("demo"));for(let r in js)(!Q||r!=="wall")&&pn(t,js[r].n,lf(r),i("edge",r),()=>{T.lastRail=r,s("edge",r)()});if(!Q)for(let r of["stair","pillar"])pn(t,Mt[r].n,v0(r),!1,()=>Cf(r));n.append(t)},open(n){let t=yn(),e=T.grp;Pn(t,"門",e.open==="door",()=>{e.open="door",ae()}),Pn(t,"窗",e.open==="win",()=>{e.open="win",ae()}),n.append(t);let i=yn();for(let s in $e)$e[s].g===e.open&&pn(i,$e[s].n,vb(s),T.tool?.id===s,()=>{T.openC=null,ws(T.tool?.id===s?null:{k:"open",id:s})});n.append(i),T.tool?.k==="open"&&!Q&&n.append(Ss(T.openC||$e[T.tool.id].c,s=>{T.openC=s,ae()}))},wall(n){if(Oe())return Sb(n);let t=yn();Pn(t,"整間換",T.whole,()=>{T.whole=!0,ae()}),Pn(t,"只換一格",!T.whole,()=>{T.whole=!1,ae()}),n.append(t);let e=yn();for(let i in Zs)pn(e,Zs[i].n,Vo("w",i,T.wallC),T.tool?.k==="paint"&&T.wall===i,()=>{T.wall=i,ws({k:"paint"})});n.append(e),n.append(Ss(T.wallC,i=>{T.wallC=i,ws({k:"paint"})}))},floor(n){if(Oe())return Eb(n);let t=T.grp,e=yn();Q?t.floor="out":Pn(e,"室內",t.floor==="in",()=>{t.floor="in",ae()}),Q||(Pn(e,"戶外",t.floor==="out",()=>{t.floor="out",ae()}),n.append(e));let i=yn();for(let s in Pe)if(t.floor==="out"?Pe[s].out&&(s==="deck"||!Pe[s].deck):!Pe[s].out){let r=T.tool?.k==="floor"&&T.floor===s;pn(i,Pe[s].n,Vo("f",s,r&&T.floorC?T.floorC:Pe[s].c),r,()=>{T.floor=s,T.floorC=null,ws(r?null:{k:"floor"})})}pn(i,"移除",we("eraser"),T.tool?.k==="unfloor",()=>ws(T.tool?.k==="unfloor"?null:{k:"unfloor"})),n.append(i),T.tool?.k==="floor"&&n.append(Ss(T.floorC||Pe[T.floor].c,s=>{T.floorC=s,ae()}))},indoor(n){hf(n,"indoor")},garden(n){hf(n,"garden")},roof(n){let t=ot.roof,e=()=>{r0(),We(),en(),ae()},i=yn();for(let[r,o]of[["hip","四坡"],["gx","山形橫向"],["gz","山形直向"],["steep","尖頂"],["flat","平頂"],["none","不加"]])pn(i,o,r==="none"?we("x"):bb(r),t.s===r,()=>{t.s=r,e()});if(n.append(i),t.s==="none")return;let s=yn();Pn(s,"煙囪",t.ch,()=>{t.ch=t.ch?0:1,e()},t.ch?"check":"plus");for(let r in Ll)Pn(s,Ll[r].n,t.p===r,()=>{t.p=r,e()});n.append(s),n.append(Ss(t.c,r=>{t.c=r,e()}))}};function hf(n,t){let e=yn(),i=T.grp;for(let[r,o]of t==="deck"?[...Xr.garden,...Xr.indoor]:Xr[t])Pn(e,o,i[t]===r,()=>{i[t]=r,ae()});t==="garden"&&Pn(e,"地面",i.garden==="ground",()=>{i.garden="ground",ae()}),n.append(e);let s=yn();if(i[t]==="ground")for(let r in Gr)pn(s,Gr[r].n,(()=>{let o=_t("div");return o.style.cssText=`width:100%;height:100%;background:${Gr[r].c}`,o})(),ot.ground===r,()=>{ot.ground=r,bf(),rs(),en(),ae()});else for(let r in Mt)Mt[r].g===i[t]&&pn(s,Mt[r].n,v0(r),!1,()=>Cf(r));n.append(s)}function jo(n){if(Q){let t=ta();T.tab=T.tab===n&&!T.sel?null:n,T.sel=T.tool=T.face=null,ss(!1),We(),ae(),ze(),t!==ta()&&Cs();return}T.tab=T.tab===n&&!T.sel?null:n,T.sel=null,T.tool=null,ss(!1),["build","floor","indoor"].includes(T.tab)&&oc("in"),["roof","garden"].includes(T.tab)&&oc("out"),We(),ae(),ze()}function oc(n){T.view!==n&&(T.view=n,n==="out"&&ot.floors[T.f]&&T.tab==="garden"&&(T.f=0),xi(),ia(),We(),requestAnimationFrame(()=>Cs()))}function Ab(n){T.f=n,T.sel&&(T.sel=null);let t=n*Ce;if(T.view==="in"){let e=t-te.target.y;te.target.y=t,Lt.position.y+=e}xi(),ia(),We(),ae(),ze()}var no=(n,t,e,i)=>{let s=Ot(n);s.innerHTML=we(t)+e,s.setAttribute("aria-label",i||e)},Qp="";function xi(){let n=Q?Q.k:"house";if(document.body.classList.toggle("room",!!Q),n!==Qp){Qp=n,Ot("#tabs").innerHTML="";for(let[i,s,r]of xf[n]){let o=_t("button","",we(r)+s);o.dataset.t=i,o.setAttribute("role","tab"),o.onclick=()=>jo(i),Ot("#tabs").append(o)}}Ot("#house").hidden=_c.hidden=!!Q,ra.hidden=!Q,Q&&(lc.textContent=Q.name,lc.setAttribute("aria-label",Q.name+"，選擇其他房間")),Ot("#house").innerHTML=we("house");let t=_t("span");t.textContent=ot.name,Ot("#house").append(t),Ot("#undo").disabled=Ii<=0,Ot("#redo").disabled=Ii>=ei.length-1,no("#view",T.view==="in"?"sofa":"house",T.view==="in"?"室內":"外觀",T.view==="in"?"目前室內，切換到外觀":"目前外觀，切換到室內"),no("#cut",T.cut?"brick-wall":"eye",T.cut?"透視":"全牆",T.cut?"前牆已降低，切換成完整牆面":"完整牆面，切換成降低前牆"),Ot("#cut").hidden=T.view!=="in",no("#time",mf[T.time].i,mf[T.time].n),no("#walk","footprints","參觀"),no("#shot","camera","拍照"),no("#turn","rotate-3d","轉向");let e=Ot("#floors");if(e.innerHTML="",ot.floors.forEach((i,s)=>{let r=_t("button","",s+1+"F");r.setAttribute("aria-pressed",s===T.f),r.setAttribute("aria-label",s+1+" 樓"),r.onclick=()=>Ab(s),e.append(r)}),ot.floors.length<zl){let i=_t("button","",we("plus"));i.setAttribute("aria-label","加蓋樓層"),i.onclick=Rb,e.append(i)}}var lo=!1,b0;function or(n,t){let e=Ot("#modal");e.innerHTML="";let i=_t("div","sheet");i.setAttribute("role","dialog"),i.setAttribute("aria-modal","true"),i.setAttribute("aria-label",n);let s=_t("div","hd");s.append(_t("h2","",n));let r=_t("button","ic",we("x"));r.setAttribute("aria-label","關閉"),r.onclick=In,s.append(r),i.append(s),t(i),e.append(i),lo||(b0=document.activeElement),e.hidden=!1,lo=!0,i.tabIndex=-1,i.focus({preventScroll:!0}),ze()}function In(){Ot("#modal").hidden=!0,lo=!1,b0?.focus?.({preventScroll:!0}),ze()}Ot("#modal").addEventListener("click",n=>{n.target.id==="modal"&&In()});function Cb(n,t,e){or(n,i=>{let s=_t("div","two"),r=_t("button","wide","取消"),o=_t("button","wide bad",t);r.onclick=In,o.onclick=()=>{In(),e()},s.append(r,o),i.append(s)})}function Rb(){or(`加蓋 ${ot.floors.length+1} 樓`,n=>{let t=_t("div","two"),e=_t("button","wide main","沿用樓下格局"),i=_t("button","wide","空白樓層"),s=r=>{let o=Ki(),a=ot.floors[ot.floors.length-1];if(r){let l=Ke(a);l.forEach(c=>{o.t[c]="plank|#cda780"});for(let c in a.w){let h=a.w[c],u=ce(c);if(h.k!=="wall")continue;let f=l.has(u.x+","+u.z),p=l.has(u.o==="h"?u.x+","+(u.z-1):u.x-1+","+u.z);f!==p&&(o.w[c]={k:"wall",a:p?Ci:h.a,b:f?Ci:h.b})}}ot.floors.push(o),T.f=ot.floors.length-1,T.view="in",In(),Be(),en(),Cs(),r||De("用「房間」在格線上拉出範圍")};e.onclick=()=>s(!0),i.onclick=()=>s(!1),t.append(i,e),n.append(t)})}function M0(n,t,e){let i=T.walk?{l:0,r:innerWidth,t:0,b:innerHeight}:fc();a0()||(i.l=0,i.r=innerWidth);let s=i.r-i.l,r=i.b-i.t,o=1440/Math.min(s,r);t||(t=Math.round(s*o)),e||(e=Math.round(r*o));let a=Math.max(t/s,e/r),l=Wn.getPixelRatio(),c=Math.min(4,Math.max(a,l)),h=g=>{Wn.setPixelRatio(g),Wn.setSize(innerWidth,innerHeight,!1)};tn.visible=is.visible=!1,c!==l&&h(c),Wn.render(ii,Lt);let u=document.createElement("canvas"),f=t/a*c,p=e/a*c;return u.width=t,u.height=e,u.getContext("2d").drawImage(_i,(i.l+i.r)/2*c-f/2,(i.t+i.b)/2*c-p/2,f,p,0,0,t,e),c!==l&&h(l),We(),u.toDataURL("image/jpeg",n)}function w0(n,t){let e=_t("a");e.href=n,e.download=t,document.body.append(e),e.click(),e.remove()}function Pb(n){let t=Fl(n).filter(e=>e.cells);return n.floors.forEach((e,i)=>{e.i=e.i.filter(s=>Mt[s.t].g==="struct"||!t.some(r=>r.f===i&&r.cells.has(Fn(s))))}),n}function ea(){or("房型",n=>{let t=_t("div","pickrow");Pn(t,"附家具",!T.bare,()=>{T.bare=!1,ea()}),Pn(t,"空屋",T.bare,()=>{T.bare=!0,ea()}),n.append(t);let e=_t("div","plans");for(let i of tf){let s=_t("button","",i.im==="empty"?`<i>${we("square-dashed")}</i>`:`<img src="img/${i.im}${T.bare?"-0":""}.webp" alt="" draggable="false">`);s.append(i.n,_t("small","",i.d)),s.onclick=()=>{In(),he.list[he.cur]?.tpl&&delete he.list[he.cur],T.view="in",T.tab=null,wf(T.bare?Pb(i.f()):i.f(),!0),ze(),i.im==="empty"?(jo("build"),ws({k:"room"})):S0()},e.append(s)}n.append(e)})}var S0=()=>{T.seen||De("點房間，放大裝潢")};function Ib(){or("房間",n=>{let t=ot.floors.length>1,e=o=>{let a=_t("div","opts");for(let l of o){let c=_t("button");c.textContent=l.name,l===Q&&c.setAttribute("aria-current","true"),c.onclick=()=>{In(),l!==Q&&ao(l)},a.append(c)}n.append(a)};if(ot.floors.forEach((o,a)=>{let l=ln.filter(c=>c.f===a&&c.cells);t&&l.length&&n.append(_t("h3","",a+1+"F")),e(a||t?l:ln)}),t&&(n.append(_t("h3","","戶外")),e(ln.filter(o=>o.k==="yard"))),!Q.cells)return;let i=_t("div","two"),s=_t("button","wide",we("pencil")+"改名"),r=_t("button","wide",we("eraser")+"清空");i.style.marginTop="20px",s.onclick=Lb,r.onclick=()=>{In(),Db()},i.append(s,r),n.append(i)})}function Lb(){or("房間名稱",n=>{let t=_t("input");t.type="text",t.maxLength=8,t.value=Q.own||Q.name,t.setAttribute("aria-label","房間名稱");let e=_t("button","wide","儲存"),i=()=>{Yu(ot.floors[Q.f],Q,t.value.trim()),In(),Be(),en()};e.onclick=i,t.onkeydown=s=>{s.key==="Enter"&&!s.isComposing&&i()},n.append(t,e)})}function Db(){let n=ot.floors[Q.f],t=n.i.length;if(n.i=n.i.filter(e=>Mt[e.t].stair||!Q.cells.has(Fn(e))),t===n.i.length)return De("已經是空的");T.sel=null,Be(),en(),ae(),ze(),De("已清空，可按復原還原")}function E0(){try{he.list[he.cur].im=M0(.7,252,186)}catch{}or("我的房子",n=>{Object.entries(he.list).sort((r,o)=>o[1].at-r[1].at).forEach(([r,o])=>{let a=r===he.cur,l=_t("div","house"+(a?" cur":"")),c=_t("button","go");if(o.im){let f=_t("img");f.src=o.im,f.alt="",c.append(f)}else c.append(_t("div","no"));let h=_t("span");h.textContent=o.s.name,c.append(h),c.onclick=()=>{In(),a||ec(r)},l.append(c);let u=(f,p,g)=>{let _=_t("button","ic",we(f));_.setAttribute("aria-label",p),_.onclick=g,l.append(_)};u("pencil","改名",()=>Ub(r)),a||u("trash-2","刪除",()=>Cb(`刪除「${o.s.name.replace(/[<>&]/g,"")}」？無法復原`,"刪除",()=>{delete he.list[r],na(),E0()})),n.append(l)});let t=_t("button","wide main",we("layout-panel-left")+"挑房型，蓋新的");t.style.marginTop="12px",t.onclick=ea,n.append(t),n.append(_t("h3","","備份"));let e=_t("div","two"),i=_t("button","wide",we("download")+"匯出這間"),s=_t("button","wide",we("upload")+"匯入");if(i.onclick=()=>{let r=URL.createObjectURL(new Blob([JSON.stringify(ot)],{type:"application/json"}));w0(r,ot.name+".json"),setTimeout(()=>URL.revokeObjectURL(r),5e3)},s.onclick=()=>Ot("#file").click(),e.append(i,s),n.append(e),ot.floors.length>1){let r=_t("button","wide",we("trash-2")+`拆掉 ${ot.floors.length} 樓`);r.style.marginTop="8px",r.onclick=()=>{In(),ot.floors.pop(),T.f=Math.min(T.f,ot.floors.length-1),T.sel=null,Be(),en(),ae(),De("已拆除，可按復原還原")},n.append(r)}})}function Ub(n){let t=he.list[n];or("房子名稱",e=>{let i=_t("input");i.type="text",i.maxLength=20,i.value=t.s.name,i.setAttribute("aria-label","房子名稱");let s=_t("button","wide","儲存"),r=()=>{let o=i.value.trim();if(!o)return i.focus();n===he.cur?(ot.name=o,en()):(t.s.name=o,na()),In()};s.onclick=r,i.onkeydown=o=>{o.key==="Enter"&&!o.isComposing&&r()},e.append(i,s)})}Ot("#file").onchange=async n=>{let t=n.target.files[0];if(n.target.value="",!t)return;let e=null;try{e=Hl(JSON.parse(await t.text()))}catch{}if(!e)return De("這不是小屋日和的備份檔");In(),wf(e),De("已匯入")};var an={yaw:0,pitch:0,to:null},Rf=1.5,yf=null,Vn=new Set;function Nb(){yf={p:Lt.position.clone(),t:te.target.clone()},T.walk=!0,T.sel=T.tool=T.face=mn=Gn=null,Q&&Be(),te.enabled=!1,document.body.classList.add("walking"),Ot("#walkbar").hidden=!1,Lt.fov=innerWidth<innerHeight?78:62,Lt.near=.05;let n=ot.floors[T.f],t=Ke(n),e=null,i=-1;(Q?.cells||t).forEach(a=>{let[l,c]=a.split(",").map(Number),h=!n.i.some(f=>!Mt[f.t].flat&&!Mt[f.t].hang&&Mt[f.t].wall==null&&Zr(f,.25)(l+.5,c+.5)),u=Qs(n,l,c).cells.size+(h?50:0)+c*.3;u>i&&(i=u,e=[l+.5,c+.5])});let[s,r]=e||[Ht/2,Ht-2];Lt.position.set(s,T.f*Ce+.08+Rf,r);let o=new D(Ht/2,0,Ht/2);if(e){o.set(0,0,0);let a=[...Qs(n,Math.floor(s),Math.floor(r)).cells];a.forEach(l=>{let[c,h]=l.split(",").map(Number);o.x+=(c+.5)/a.length,o.z+=(h+.5)/a.length})}an.yaw=Math.atan2(s-o.x,r-o.z),Math.hypot(s-o.x,r-o.z)<.8&&(an.yaw=0),an.pitch=-.1,an.to=null,sa(),We(),ze(),T0(),De("拖曳轉頭，點地板走過去")}function Pf(){T.walk=!1,Vn.clear(),te.enabled=!0,document.body.classList.remove("walking"),Ot("#walkbar").hidden=!0,Lt.fov=32,Lt.near=.5,Lt.position.copy(yf.p),te.target.copy(yf.t),Q&&(T.f=Q.f||0,Be(),xi()),sa(),te.update(),We(),ze()}function T0(){Ot("#wup").hidden=T.f>=ot.floors.length-1,Ot("#wdown").hidden=T.f<=0}function A0(n){T.f+=n;let t=ot.floors[T.f],e=[...Ke(t)],i=er(ot,T.f),s=Math.floor(Lt.position.x)+","+Math.floor(Lt.position.z);if(T.f&&(!t.t[s]||i.has(s))){let r=e.filter(l=>t.t[l]&&!i.has(l));r.length&&(s=r[r.length>>1]);let[o,a]=s.split(",").map(Number);Lt.position.x=o+.5,Lt.position.z=a+.5}Lt.position.y=T.f*Ce+.08+Rf,an.to=null,T0(),We(),xi()}function Ob(n){let t=As(n,"item");if(!t)return;let e=Lt.position,i=t.p.x,s=t.p.z;if(t.kind==="wall"){let r=ot.floors[t.f],o=ji(r,t.k),a=r.w[o],l=ce(o),c=a.o&&$e[a.o].g==="door"?.9:-.6;if(c>0){let h=$e[a.o].len/2;l.o==="h"?(i=l.x+h,s=l.z+Math.sign(l.z-e.z)*c):(s=l.z+h,i=l.x+Math.sign(l.x-e.x)*c)}else l.o==="h"?s=l.z+Math.sign(l.z-e.z)*c:i=l.x+Math.sign(l.x-e.x)*c}t.kind!=="roof"&&(i=ge(i,.2,Ht-.2),s=ge(s,.2,Ht-.2),an.to={a:e.clone(),b:new D(i,T.f*Ce+(T.f?.08:.05)+Rf,s),t:performance.now(),d:cc?1:ge(Math.hypot(i-e.x,s-e.z)*260,250,1600)},rs())}var jl=!!history.state?.guard,ac=!1,If=()=>lo?In:T.walk?Pf:T.sel?()=>ni(null):T.tool?()=>ws(null):T.face?()=>{T.face=null,We(),ae(),ze()}:T.room?Tf:T.tab?()=>{T.tab=null,ae(),ze()}:null;function ze(){if(ac)return;let n=!!If();n&&!jl?(history.pushState({guard:1},""),jl=!0):!n&&jl&&(ac=!0,history.back())}addEventListener("popstate",()=>{if(jl=!!history.state?.guard,ac){ac=!1,ze();return}let n=If();n&&(n(),ze())});var _c=_t("button","pill",we("layout-panel-left")+"房型");_c.id="plans";_c.onclick=ea;Ot("#house").after(_c);var ra=_t("div"),lc=_t("button","nm");ra.id="roombar";ra.hidden=!0;Ot("#top").prepend(ra);{let n=_t("button","pill",we("house")+"整棟"),t=_t("div","grp"),e=(i,s,r)=>{let o=_t("button","ic",we(i));return o.setAttribute("aria-label",s),o.onclick=()=>gb(r),o};n.onclick=Tf,lc.onclick=Ib,t.append(e("chevron-left","上一間",-1),lc,e("chevron-right","下一間",1)),ra.append(n,t)}{let n=_t("button","ic lab");n.id="turn",n.onclick=()=>Cs(!0,1),Ot("#side").prepend(n)}Ot("#undo").innerHTML=we("undo-2");Ot("#redo").innerHTML=we("redo-2");Ot("#undo").onclick=()=>tc(-1);Ot("#redo").onclick=()=>tc(1);Ot("#house").onclick=E0;Ot("#view").onclick=()=>{T.sel&&ni(null),oc(T.view==="in"?"out":"in")};Ot("#cut").onclick=()=>{T.cut=!T.cut,xi(),ia(),We()};Ot("#time").onclick=()=>{T.time={day:"dusk",dusk:"night",night:"day"}[T.time],xi(),ia(),We()};Ot("#walk").onclick=Nb;Ot("#wexit").onclick=Pf;Ot("#wup").innerHTML=we("chevron-up");Ot("#wdown").innerHTML=we("chevron-down");Ot("#wup").onclick=()=>A0(1);Ot("#wdown").onclick=()=>A0(-1);Ot("#shot").onclick=()=>{w0(M0(.92),ot.name+(Q?"-"+Q.name:"")+".jpg"),De("照片已儲存")};addEventListener("keydown",n=>{if(n.target.matches?.("input"))return;let t=n.key.toLowerCase();if(T.walk){t==="escape"?Pf():(Vn.add(t),rs());return}if((n.ctrlKey||n.metaKey)&&t==="z")n.preventDefault(),tc(n.shiftKey?1:-1);else if((n.ctrlKey||n.metaKey)&&t==="y")n.preventDefault(),tc(1);else if(t==="escape")If()?.();else{if(lo)return;t==="r"?x0():(t==="delete"||t==="backspace")&&y0()}});addEventListener("keyup",n=>Vn.delete(n.key.toLowerCase()));addEventListener("blur",()=>Vn.clear());addEventListener("resize",sa);var uf=n=>1-(1-n)**3,t0=0;function C0(n){requestAnimationFrame(C0);let t=Math.min(.05,(n-t0)/1e3);if(t0=n,T.walk){if(Vn.size){let i=0,s=0;(Vn.has("w")||Vn.has("arrowup"))&&(i=1),(Vn.has("s")||Vn.has("arrowdown"))&&(i=-1),Vn.has("a")&&(s=-1),Vn.has("d")&&(s=1),Vn.has("arrowleft")&&(an.yaw+=t*1.6),Vn.has("arrowright")&&(an.yaw-=t*1.6);let r=an.yaw,o=t*2.6;Lt.position.x=ge(Lt.position.x+(-Math.sin(r)*i+Math.cos(r)*s)*o,.2,Ht-.2),Lt.position.z=ge(Lt.position.z+(-Math.cos(r)*i-Math.sin(r)*s)*o,.2,Ht-.2),an.to=null,ir=!0}let e=an.to;if(e){let i=Math.min(1,(n-e.t)/e.d);Lt.position.lerpVectors(e.a,e.b,i*i*(3-2*i)),i===1&&(an.to=null,Mf()),ir=!0}Lt.rotation.set(an.pitch,an.yaw,0,"YXZ")}else{if(mn){let i=ge((n-mn.t)/520,0,1),s=uf(i);Lt.position.lerpVectors(mn.a,mn.b,s),te.target.lerpVectors(mn.c,mn.d,s),i===1&&(mn=null),ir=!0}if(Gn){let i=ge((n-Gn.t)/420,0,1),s=uf(i);Ts=[0,1].map(r=>Gn.a[r]+(Gn.b[r]-Gn.a[r])*s),i===1&&(Gn=null),Sf()}te.update(),(Lt.position.x-te.target.x>0?1:0)+","+(Lt.position.z-te.target.z>0?1:0)!==o0&&We()}if(n<n0+60){for(let e of Xn.values())if(e.userData.pop){let i=ge((n-e.userData.pop)/240,0,1);e.scale.setScalar(.7+.3*uf(i)),i===1&&(e.userData.pop=0)}uc()}ir&&(ir=!1,Wn.render(ii,Lt),g0())}ss(!1);for(let n in he.list){let t=Hl(he.list[n].s);t?he.list[n].s=t:delete he.list[n]}he.list[he.cur]?ec(he.cur):Object.keys(he.list).length?ec(Object.keys(he.list)[0]):(wf(tf[2].f(),!0),ea());!lo&&T.view==="in"&&S0();ze();requestAnimationFrame(C0);"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("sw.js");})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
