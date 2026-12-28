var Uc=0,el=1,Nc=2;var $s=1,Fc=2,gn=3,In=0,Ut=1,St=2,Dn=0,mi=1,tl=2,nl=3,il=4,Oc=5,$n=100,Bc=101,zc=102,kc=103,Vc=104,Hc=200,Gc=201,Wc=202,Xc=203,Nr=204,Fr=205,qc=206,Yc=207,Zc=208,Jc=209,$c=210,Kc=211,Qc=212,jc=213,eh=214,oa=0,la=1,ca=2,gi=3,ha=4,ua=5,da=6,fa=7,sl=0,th=1,nh=2,Un=0,ih=1,sh=2,rh=3,ah=4,oh=5,lh=6,ch=7,Xo="attached",hh="detached",rl=300,Si=301,bi=302,pa=303,ma=304,Ks=306,Zi=1e3,Jn=1001,Or=1002,Ot=1003,uh=1004;var Qs=1005;var an=1006,ga=1007;var ei=1008;var hn=1009,al=1010,ol=1011,ls=1012,_a=1013,ti=1014,jt=1015,cs=1016,xa=1017,ya=1018,hs=1020,ll=35902,cl=35899,hl=1021,ul=1022,Yt=1023,Ji=1026,us=1027,va=1028,Ma=1029,dl=1030,Sa=1031;var ba=1033,js=33776,er=33777,tr=33778,nr=33779,Ta=35840,Ea=35841,wa=35842,Aa=35843,Ca=36196,Ra=37492,Ia=37496,Pa=37808,La=37809,Da=37810,Ua=37811,Na=37812,Fa=37813,Oa=37814,Ba=37815,za=37816,ka=37817,Va=37818,Ha=37819,Ga=37820,Wa=37821,Xa=36492,qa=36494,Ya=36495,Za=36283,Ja=36284,$a=36285,Ka=36286;var Rs=2300,Br=2301,Ur=2302,qo=2400,Yo=2401,Zo=2402;var dh=3200,fh=3201;var fl=0,ph=1,Nn="",Lt="srgb",_i="srgb-linear",Is="linear",tt="srgb";var pi=7680;var Jo=519,mh=512,gh=513,_h=514,pl=515,xh=516,yh=517,vh=518,Mh=519,$o=35044;var ml="300 es",rn=2e3,Ps=2001;var Pn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Et=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xo=Math.PI/180,zr=180/Math.PI;function ds(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Et[i&255]+Et[i>>8&255]+Et[i>>16&255]+Et[i>>24&255]+"-"+Et[e&255]+Et[e>>8&255]+"-"+Et[e>>16&15|64]+Et[e>>24&255]+"-"+Et[t&63|128]+Et[t>>8&255]+"-"+Et[t>>16&255]+Et[t>>24&255]+Et[n&255]+Et[n>>8&255]+Et[n>>16&255]+Et[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function Uu(i,e){return(i%e+e)%e}function yo(i,e,t){return(1-t)*i+t*e}function Ms(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ft(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Je=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(u!==v||c!==f||l!==p||h!==g){let m=1-o,d=c*f+l*p+h*g+u*v,T=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){let w=Math.sqrt(S),A=Math.atan2(w,d*T);m=Math.sin(m*A)/w,o=Math.sin(o*A)/w}let y=o*T;if(c=c*m+f*y,l=l*m+p*y,h=h*m+g*y,u=u*m+v*y,m===1-o){let w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*p-l*f,e[t+1]=c*g+h*f+l*u-o*p,e[t+2]=l*g+h*p+o*f-c*u,e[t+3]=h*g-o*u-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"YZX":this._x=f*h*u+l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u-f*p*g;break;case"XZY":this._x=f*h*u-l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ic.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ic.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vo.copy(this).projectOnVector(e),this.sub(vo)}reflect(e){return this.sub(vo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vo=new U,ic=new Mt,ze=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],v=s[0],m=s[3],d=s[6],T=s[1],S=s[4],y=s[7],w=s[2],A=s[5],C=s[8];return r[0]=a*v+o*T+c*w,r[3]=a*m+o*S+c*A,r[6]=a*d+o*y+c*C,r[1]=l*v+h*T+u*w,r[4]=l*m+h*S+u*A,r[7]=l*d+h*y+u*C,r[2]=f*v+p*T+g*w,r[5]=f*m+p*S+g*A,r[8]=f*d+p*y+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*r,p=l*r-a*c,g=t*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*l-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=f*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Mo.makeScale(e,t)),this}rotate(e){return this.premultiply(Mo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Mo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Mo=new ze;function gl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ls(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sh(){let i=Ls("canvas");return i.style.display="block",i}var sc={};function $i(i){i in sc||(sc[i]=!0,console.warn(i))}function bh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var rc=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ac=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nu(){let i={enabled:!0,workingColorSpace:_i,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===tt&&(s.r=Rn(s.r),s.g=Rn(s.g),s.b=Rn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===tt&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Nn?Is:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return $i("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return $i("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_i]:{primaries:e,whitePoint:n,transfer:Is,toXYZ:rc,fromXYZ:ac,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:tt,toXYZ:rc,fromXYZ:ac,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),i}var Ke=Nu();function Rn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ui,kr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ui===void 0&&(Ui=Ls("canvas")),Ui.width=e.width,Ui.height=e.height;let s=Ui.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ui}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ls("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Rn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Rn(t[n]/255)*255):t[n]=Rn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Fu=0,Ki=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=ds(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(So(s[a].image)):r.push(So(s[a]))}else r=So(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function So(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?kr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ou=0,bo=new U,Dt=class i extends Pn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Jn,s=Jn,r=an,a=ei,o=Yt,c=hn,l=i.DEFAULT_ANISOTROPY,h=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=ds(),this.name="",this.source=new Ki(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(bo).x}get height(){return this.source.getSize(bo).y}get depth(){return this.source.getSize(bo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zi:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case Or:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zi:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case Or:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=rl;Dt.DEFAULT_ANISOTROPY=1;var at=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],g=c[9],v=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,y=(p+1)/2,w=(d+1)/2,A=(h+f)/4,C=(u+v)/4,I=(g+m)/4;return S>y&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=A/n,r=C/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=A/s,r=I/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=C/r,s=I/r),this.set(n,s,r,t),this}let T=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(u-v)/T,this.z=(f-h)/T,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vr=class extends Pn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Dt(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ki(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qt=class extends Vr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ds=class extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hr=class extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var on=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,tn):tn.fromBufferAttribute(r,a),tn.applyMatrix4(e.matrixWorld),this.expandByPoint(tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dr.copy(n.boundingBox)),dr.applyMatrix4(e.matrixWorld),this.union(dr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,tn),tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ss),fr.subVectors(this.max,Ss),Ni.subVectors(e.a,Ss),Fi.subVectors(e.b,Ss),Oi.subVectors(e.c,Ss),Hn.subVectors(Fi,Ni),Gn.subVectors(Oi,Fi),hi.subVectors(Ni,Oi);let t=[0,-Hn.z,Hn.y,0,-Gn.z,Gn.y,0,-hi.z,hi.y,Hn.z,0,-Hn.x,Gn.z,0,-Gn.x,hi.z,0,-hi.x,-Hn.y,Hn.x,0,-Gn.y,Gn.x,0,-hi.y,hi.x,0];return!To(t,Ni,Fi,Oi,fr)||(t=[1,0,0,0,1,0,0,0,1],!To(t,Ni,Fi,Oi,fr))?!1:(pr.crossVectors(Hn,Gn),t=[pr.x,pr.y,pr.z],To(t,Ni,Fi,Oi,fr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bn=[new U,new U,new U,new U,new U,new U,new U,new U],tn=new U,dr=new on,Ni=new U,Fi=new U,Oi=new U,Hn=new U,Gn=new U,hi=new U,Ss=new U,fr=new U,pr=new U,ui=new U;function To(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ui.fromArray(i,r);let o=s.x*Math.abs(ui.x)+s.y*Math.abs(ui.y)+s.z*Math.abs(ui.z),c=e.dot(ui),l=t.dot(ui),h=n.dot(ui);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Bu=new on,bs=new U,Eo=new U,ln=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Bu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bs.subVectors(e,this.center);let t=bs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(bs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Eo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bs.copy(e.center).add(Eo)),this.expandByPoint(bs.copy(e.center).sub(Eo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Tn=new U,wo=new U,mr=new U,Wn=new U,Ao=new U,gr=new U,Co=new U,Qi=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Tn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Tn.copy(this.origin).addScaledVector(this.direction,t),Tn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){wo.copy(e).add(t).multiplyScalar(.5),mr.copy(t).sub(e).normalize(),Wn.copy(this.origin).sub(wo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(mr),o=Wn.dot(this.direction),c=-Wn.dot(mr),l=Wn.lengthSq(),h=Math.abs(1-a*a),u,f,p,g;if(h>0)if(u=a*c-o,f=a*o-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,p=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(wo).addScaledVector(mr,f),p}intersectSphere(e,t){Tn.subVectors(e.center,this.origin);let n=Tn.dot(this.direction),s=Tn.dot(Tn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Tn)!==null}intersectTriangle(e,t,n,s,r){Ao.subVectors(t,e),gr.subVectors(n,e),Co.crossVectors(Ao,gr);let a=this.direction.dot(Co),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Wn.subVectors(this.origin,e);let c=o*this.direction.dot(gr.crossVectors(Wn,gr));if(c<0)return null;let l=o*this.direction.dot(Ao.cross(Wn));if(l<0||c+l>a)return null;let h=-o*Wn.dot(Co);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class i{constructor(e,t,n,s,r,a,o,c,l,h,u,f,p,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,f,p,g,v,m)}set(e,t,n,s,r,a,o,c,l,h,u,f,p,g,v,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Bi.setFromMatrixColumn(e,0).length(),r=1/Bi.setFromMatrixColumn(e,1).length(),a=1/Bi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,p=a*u,g=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+g*l,t[5]=f-v*l,t[9]=-o*c,t[2]=v-f*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,p=c*u,g=l*h,v=l*u;t[0]=f+v*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=v+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,p=c*u,g=l*h,v=l*u;t[0]=f-v*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,p=a*u,g=o*h,v=o*u;t[0]=c*h,t[4]=g*l-p,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,p=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=v-f*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+g,t[10]=f-v*u}else if(e.order==="XZY"){let f=a*c,p=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+v,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zu,e,ku)}lookAt(e,t,n){let s=this.elements;return Vt.subVectors(e,t),Vt.lengthSq()===0&&(Vt.z=1),Vt.normalize(),Xn.crossVectors(n,Vt),Xn.lengthSq()===0&&(Math.abs(n.z)===1?Vt.x+=1e-4:Vt.z+=1e-4,Vt.normalize(),Xn.crossVectors(n,Vt)),Xn.normalize(),_r.crossVectors(Vt,Xn),s[0]=Xn.x,s[4]=_r.x,s[8]=Vt.x,s[1]=Xn.y,s[5]=_r.y,s[9]=Vt.y,s[2]=Xn.z,s[6]=_r.z,s[10]=Vt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],v=n[6],m=n[10],d=n[14],T=n[3],S=n[7],y=n[11],w=n[15],A=s[0],C=s[4],I=s[8],M=s[12],_=s[1],R=s[5],D=s[9],k=s[13],H=s[2],q=s[6],z=s[10],Q=s[14],B=s[3],ee=s[7],oe=s[11],J=s[15];return r[0]=a*A+o*_+c*H+l*B,r[4]=a*C+o*R+c*q+l*ee,r[8]=a*I+o*D+c*z+l*oe,r[12]=a*M+o*k+c*Q+l*J,r[1]=h*A+u*_+f*H+p*B,r[5]=h*C+u*R+f*q+p*ee,r[9]=h*I+u*D+f*z+p*oe,r[13]=h*M+u*k+f*Q+p*J,r[2]=g*A+v*_+m*H+d*B,r[6]=g*C+v*R+m*q+d*ee,r[10]=g*I+v*D+m*z+d*oe,r[14]=g*M+v*k+m*Q+d*J,r[3]=T*A+S*_+y*H+w*B,r[7]=T*C+S*R+y*q+w*ee,r[11]=T*I+S*D+y*z+w*oe,r[15]=T*M+S*k+y*Q+w*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],v=e[7],m=e[11],d=e[15];return g*(+r*c*u-s*l*u-r*o*f+n*l*f+s*o*p-n*c*p)+v*(+t*c*p-t*l*f+r*a*f-s*a*p+s*l*h-r*c*h)+m*(+t*l*u-t*o*p-r*a*u+n*a*p+r*o*h-n*l*h)+d*(-s*o*h-t*c*u+t*o*f+s*a*u-n*a*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],v=e[13],m=e[14],d=e[15],T=u*m*l-v*f*l+v*c*p-o*m*p-u*c*d+o*f*d,S=g*f*l-h*m*l-g*c*p+a*m*p+h*c*d-a*f*d,y=h*v*l-g*u*l+g*o*p-a*v*p-h*o*d+a*u*d,w=g*u*c-h*v*c-g*o*f+a*v*f+h*o*m-a*u*m,A=t*T+n*S+s*y+r*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return e[0]=T*C,e[1]=(v*f*r-u*m*r-v*s*p+n*m*p+u*s*d-n*f*d)*C,e[2]=(o*m*r-v*c*r+v*s*l-n*m*l-o*s*d+n*c*d)*C,e[3]=(u*c*r-o*f*r-u*s*l+n*f*l+o*s*p-n*c*p)*C,e[4]=S*C,e[5]=(h*m*r-g*f*r+g*s*p-t*m*p-h*s*d+t*f*d)*C,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*d-t*c*d)*C,e[7]=(a*f*r-h*c*r+h*s*l-t*f*l-a*s*p+t*c*p)*C,e[8]=y*C,e[9]=(g*u*r-h*v*r-g*n*p+t*v*p+h*n*d-t*u*d)*C,e[10]=(a*v*r-g*o*r+g*n*l-t*v*l-a*n*d+t*o*d)*C,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*p-t*o*p)*C,e[12]=w*C,e[13]=(h*v*s-g*u*s+g*n*f-t*v*f-h*n*m+t*u*m)*C,e[14]=(g*o*s-a*v*s-g*n*c+t*v*c+a*n*m-t*o*m)*C,e[15]=(a*u*s-h*o*s+h*n*c-t*u*c-a*n*f+t*o*f)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,f=r*l,p=r*h,g=r*u,v=a*h,m=a*u,d=o*u,T=c*l,S=c*h,y=c*u,w=n.x,A=n.y,C=n.z;return s[0]=(1-(v+d))*w,s[1]=(p+y)*w,s[2]=(g-S)*w,s[3]=0,s[4]=(p-y)*A,s[5]=(1-(f+d))*A,s[6]=(m+T)*A,s[7]=0,s[8]=(g+S)*C,s[9]=(m-T)*C,s[10]=(1-(f+v))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Bi.set(s[0],s[1],s[2]).length(),a=Bi.set(s[4],s[5],s[6]).length(),o=Bi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],nn.copy(this);let l=1/r,h=1/a,u=1/o;return nn.elements[0]*=l,nn.elements[1]*=l,nn.elements[2]*=l,nn.elements[4]*=h,nn.elements[5]*=h,nn.elements[6]*=h,nn.elements[8]*=u,nn.elements[9]*=u,nn.elements[10]*=u,t.setFromRotationMatrix(nn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=rn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),g,v;if(c)g=r/(a-r),v=a*r/(a-r);else if(o===rn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ps)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=rn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),g,v;if(c)g=1/(a-r),v=a/(a-r);else if(o===rn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ps)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Bi=new U,nn=new Xe,zu=new U(0,0,0),ku=new U(1,1,1),Xn=new U,_r=new U,Vt=new U,oc=new Xe,lc=new Mt,Gt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin($e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return oc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lc.setFromEuler(this),this.setFromQuaternion(lc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gt.DEFAULT_ORDER="XYZ";var Us=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Vu=0,cc=new U,zi=new Mt,En=new Xe,xr=new U,Ts=new U,Hu=new U,Gu=new Mt,hc=new U(1,0,0),uc=new U(0,1,0),dc=new U(0,0,1),fc={type:"added"},Wu={type:"removed"},ki={type:"childadded",child:null},Ro={type:"childremoved",child:null},_t=class i extends Pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Gt,n=new Mt,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new ze}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Us,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zi.setFromAxisAngle(e,t),this.quaternion.multiply(zi),this}rotateOnWorldAxis(e,t){return zi.setFromAxisAngle(e,t),this.quaternion.premultiply(zi),this}rotateX(e){return this.rotateOnAxis(hc,e)}rotateY(e){return this.rotateOnAxis(uc,e)}rotateZ(e){return this.rotateOnAxis(dc,e)}translateOnAxis(e,t){return cc.copy(e).applyQuaternion(this.quaternion),this.position.add(cc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hc,e)}translateY(e){return this.translateOnAxis(uc,e)}translateZ(e){return this.translateOnAxis(dc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xr.copy(e):xr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(Ts,xr,this.up):En.lookAt(xr,Ts,this.up),this.quaternion.setFromRotationMatrix(En),s&&(En.extractRotation(s.matrixWorld),zi.setFromRotationMatrix(En),this.quaternion.premultiply(zi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fc),ki.child=e,this.dispatchEvent(ki),ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wu),Ro.child=e,this.dispatchEvent(Ro),Ro.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),En.multiply(e.parent.matrixWorld)),e.applyMatrix4(En),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fc),ki.child=e,this.dispatchEvent(ki),ki.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,e,Hu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,Gu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};_t.DEFAULT_UP=new U(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var sn=new U,wn=new U,Io=new U,An=new U,Vi=new U,Hi=new U,pc=new U,Po=new U,Lo=new U,Do=new U,Uo=new at,No=new at,Fo=new at,Zn=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),sn.subVectors(e,t),s.cross(sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){sn.subVectors(s,t),wn.subVectors(n,t),Io.subVectors(e,t);let a=sn.dot(sn),o=sn.dot(wn),c=sn.dot(Io),l=wn.dot(wn),h=wn.dot(Io),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,An)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,An.x),c.addScaledVector(a,An.y),c.addScaledVector(o,An.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Uo.setScalar(0),No.setScalar(0),Fo.setScalar(0),Uo.fromBufferAttribute(e,t),No.fromBufferAttribute(e,n),Fo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Uo,r.x),a.addScaledVector(No,r.y),a.addScaledVector(Fo,r.z),a}static isFrontFacing(e,t,n,s){return sn.subVectors(n,t),wn.subVectors(e,t),sn.cross(wn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return sn.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),sn.cross(wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Vi.subVectors(s,n),Hi.subVectors(r,n),Po.subVectors(e,n);let c=Vi.dot(Po),l=Hi.dot(Po);if(c<=0&&l<=0)return t.copy(n);Lo.subVectors(e,s);let h=Vi.dot(Lo),u=Hi.dot(Lo);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Vi,a);Do.subVectors(e,r);let p=Vi.dot(Do),g=Hi.dot(Do);if(g>=0&&p<=g)return t.copy(r);let v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Hi,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return pc.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(pc,o);let d=1/(m+v+f);return a=v*d,o=f*d,t.copy(n).addScaledVector(Vi,a).addScaledVector(Hi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},yr={h:0,s:0,l:0};function Oo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ke.workingColorSpace){if(e=Uu(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Oo(a,r,e+1/3),this.g=Oo(a,r,e),this.b=Oo(a,r,e-1/3)}return Ke.colorSpaceToWorking(this,s),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let n=Th[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rn(e.r),this.g=Rn(e.g),this.b=Rn(e.b),this}copyLinearToSRGB(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return Ke.workingToColorSpace(wt.copy(this),e),Math.round($e(wt.r*255,0,255))*65536+Math.round($e(wt.g*255,0,255))*256+Math.round($e(wt.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(wt.copy(this),t);let n=wt.r,s=wt.g,r=wt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(wt.copy(this),t),e.r=wt.r,e.g=wt.g,e.b=wt.b,e}getStyle(e=Lt){Ke.workingToColorSpace(wt.copy(this),e);let t=wt.r,n=wt.g,s=wt.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(qn),this.setHSL(qn.h+e,qn.s+t,qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qn),e.getHSL(yr);let n=yo(qn.h,yr.h,t),s=yo(qn.s,yr.s,t),r=yo(qn.l,yr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wt=new Ve;Ve.NAMES=Th;var Xu=0,Ln=class extends Pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=mi,this.side=In,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nr,this.blendDst=Fr,this.blendEquation=$n,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pi,this.stencilZFail=pi,this.stencilZPass=pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==mi&&(n.blending=this.blending),this.side!==In&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nr&&(n.blendSrc=this.blendSrc),this.blendDst!==Fr&&(n.blendDst=this.blendDst),this.blendEquation!==$n&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},cn=class extends Ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gt,this.combine=sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var gt=new U,vr=new Je,qu=0,Ct=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$o,this.updateRanges=[],this.gpuType=jt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vr.fromBufferAttribute(this,t),vr.applyMatrix3(e),this.setXY(t,vr.x,vr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix3(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix4(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyNormalMatrix(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.transformDirection(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ms(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ms(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ms(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ms(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ms(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),s=Ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),s=Ft(s,this.array),r=Ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$o&&(e.usage=this.usage),e}};var xi=class extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ns=class extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var je=class extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},Yu=0,Kt=new Xe,Bo=new _t,Gi=new U,Ht=new on,Es=new on,vt=new U,mt=class i extends Pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gl(e)?Ns:xi)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kt.makeRotationFromQuaternion(e),this.applyMatrix4(Kt),this}rotateX(e){return Kt.makeRotationX(e),this.applyMatrix4(Kt),this}rotateY(e){return Kt.makeRotationY(e),this.applyMatrix4(Kt),this}rotateZ(e){return Kt.makeRotationZ(e),this.applyMatrix4(Kt),this}translate(e,t,n){return Kt.makeTranslation(e,t,n),this.applyMatrix4(Kt),this}scale(e,t,n){return Kt.makeScale(e,t,n),this.applyMatrix4(Kt),this}lookAt(e){return Bo.lookAt(e),Bo.updateMatrix(),this.applyMatrix4(Bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ht.setFromBufferAttribute(r),this.morphTargetsRelative?(vt.addVectors(this.boundingBox.min,Ht.min),this.boundingBox.expandByPoint(vt),vt.addVectors(this.boundingBox.max,Ht.max),this.boundingBox.expandByPoint(vt)):(this.boundingBox.expandByPoint(Ht.min),this.boundingBox.expandByPoint(Ht.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Ht.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Es.setFromBufferAttribute(o),this.morphTargetsRelative?(vt.addVectors(Ht.min,Es.min),Ht.expandByPoint(vt),vt.addVectors(Ht.max,Es.max),Ht.expandByPoint(vt)):(Ht.expandByPoint(Es.min),Ht.expandByPoint(Es.max))}Ht.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)vt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)vt.fromBufferAttribute(o,l),c&&(Gi.fromBufferAttribute(e,l),vt.add(Gi)),s=Math.max(s,n.distanceToSquared(vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let I=0;I<n.count;I++)o[I]=new U,c[I]=new U;let l=new U,h=new U,u=new U,f=new Je,p=new Je,g=new Je,v=new U,m=new U;function d(I,M,_){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,_),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,_),h.sub(l),u.sub(l),p.sub(f),g.sub(f);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(R),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),o[I].add(v),o[M].add(v),o[_].add(v),c[I].add(m),c[M].add(m),c[_].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let I=0,M=T.length;I<M;++I){let _=T[I],R=_.start,D=_.count;for(let k=R,H=R+D;k<H;k+=3)d(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let S=new U,y=new U,w=new U,A=new U;function C(I){w.fromBufferAttribute(s,I),A.copy(w);let M=o[I];S.copy(M),S.sub(w.multiplyScalar(w.dot(M))).normalize(),y.crossVectors(A,M);let R=y.dot(c[I])<0?-1:1;a.setXYZW(I,S.x,S.y,S.z,R)}for(let I=0,M=T.length;I<M;++I){let _=T[I],R=_.start,D=_.count;for(let k=R,H=R+D;k<H;k+=3)C(e.getX(k+0)),C(e.getX(k+1)),C(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,h=new U,u=new U;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vt.fromBufferAttribute(e,t),vt.normalize(),e.setXYZ(t,vt.x,vt.y,vt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),p=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?p=c[v]*o.data.stride+o.offset:p=c[v]*h;for(let d=0;d<h;d++)f[g++]=l[p++]}return new Ct(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=e(f,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mc=new Xe,di=new Qi,Mr=new ln,gc=new U,Sr=new U,br=new U,Tr=new U,zo=new U,Er=new U,_c=new U,wr=new U,ht=class extends _t{constructor(e=new mt,t=new cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Er.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(zo.fromBufferAttribute(u,e),a?Er.addScaledVector(zo,h):Er.addScaledVector(zo.sub(t),h))}t.add(Er)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere),Mr.applyMatrix4(r),di.copy(e.ray).recast(e.near),!(Mr.containsPoint(di.origin)===!1&&(di.intersectSphere(Mr,gc)===null||di.origin.distanceToSquared(gc)>(e.far-e.near)**2))&&(mc.copy(r).invert(),di.copy(e.ray).applyMatrix4(mc),!(n.boundingBox!==null&&di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,di)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],d=a[m.materialIndex],T=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=T,w=S;y<w;y+=3){let A=o.getX(y),C=o.getX(y+1),I=o.getX(y+2);s=Ar(this,d,e,n,l,h,u,A,C,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let T=o.getX(m),S=o.getX(m+1),y=o.getX(m+2);s=Ar(this,a,e,n,l,h,u,T,S,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],d=a[m.materialIndex],T=Math.max(m.start,p.start),S=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let y=T,w=S;y<w;y+=3){let A=y,C=y+1,I=y+2;s=Ar(this,d,e,n,l,h,u,A,C,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let T=m,S=m+1,y=m+2;s=Ar(this,a,e,n,l,h,u,T,S,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Zu(i,e,t,n,s,r,a,o){let c;if(e.side===Ut?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===In,o),c===null)return null;wr.copy(o),wr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(wr);return l<t.near||l>t.far?null:{distance:l,point:wr.clone(),object:i}}function Ar(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Sr),i.getVertexPosition(c,br),i.getVertexPosition(l,Tr);let h=Zu(i,e,t,n,Sr,br,Tr,_c);if(h){let u=new U;Zn.getBarycoord(_c,Sr,br,Tr,u),s&&(h.uv=Zn.getInterpolatedAttribute(s,o,c,l,u,new Je)),r&&(h.uv1=Zn.getInterpolatedAttribute(r,o,c,l,u,new Je)),a&&(h.normal=Zn.getInterpolatedAttribute(a,o,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new U,materialIndex:0};Zn.getNormal(Sr,br,Tr,f.normal),h.face=f,h.barycoord=u}return h}var Kn=class i extends mt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(u,2));function g(v,m,d,T,S,y,w,A,C,I,M){let _=y/C,R=w/I,D=y/2,k=w/2,H=A/2,q=C+1,z=I+1,Q=0,B=0,ee=new U;for(let oe=0;oe<z;oe++){let J=oe*R-k;for(let pe=0;pe<q;pe++){let Ce=pe*_-D;ee[v]=Ce*T,ee[m]=J*S,ee[d]=H,l.push(ee.x,ee.y,ee.z),ee[v]=0,ee[m]=0,ee[d]=A>0?1:-1,h.push(ee.x,ee.y,ee.z),u.push(pe/C),u.push(1-oe/I),Q+=1}}for(let oe=0;oe<I;oe++)for(let J=0;J<C;J++){let pe=f+J+q*oe,Ce=f+J+q*(oe+1),ye=f+(J+1)+q*(oe+1),Ie=f+(J+1)+q*oe;c.push(pe,Ce,Ie),c.push(Ce,ye,Ie),B+=6}o.addGroup(p,B,M),p+=B,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ti(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Rt(i){let e={};for(let t=0;t<i.length;t++){let n=Ti(i[t]);for(let s in n)e[s]=n[s]}return e}function Ju(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function _l(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var Eh={clone:Ti,merge:Rt},$u=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ku=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wt=class extends Ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$u,this.fragmentShader=Ku,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ti(e.uniforms),this.uniformsGroups=Ju(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Fs=class extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yn=new U,xc=new Je,yc=new Je,At=class extends Fs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zr*2*Math.atan(Math.tan(xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yn.x,Yn.y).multiplyScalar(-e/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-e/Yn.z)}getViewSize(e,t){return this.getViewBounds(e,xc,yc),t.subVectors(yc,xc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Wi=-90,Xi=1,Gr=class extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new At(Wi,Xi,e,t);s.layers=this.layers,this.add(s);let r=new At(Wi,Xi,e,t);r.layers=this.layers,this.add(r);let a=new At(Wi,Xi,e,t);a.layers=this.layers,this.add(a);let o=new At(Wi,Xi,e,t);o.layers=this.layers,this.add(o);let c=new At(Wi,Xi,e,t);c.layers=this.layers,this.add(c);let l=new At(Wi,Xi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===rn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ps)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Os=class extends Dt{constructor(e=[],t=Si,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wr=class extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Os(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kn(5,5,5),r=new Wt({name:"CubemapFromEquirect",uniforms:Ti(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ut,blending:Dn});r.uniforms.tEquirect.value=t;let a=new ht(s,r),o=t.minFilter;return t.minFilter===ei&&(t.minFilter=an),new Gr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Cn=class extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qu={type:"move"},ji=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),d=this._getHandJoint(l,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qu)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Bs=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ve(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var es=class extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gt,this.environmentIntensity=1,this.environmentRotation=new Gt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var vc=new U,Mc=new at,Sc=new at,ju=new U,bc=new Xe,Cr=new U,ko=new ln,Tc=new Xe,Vo=new Qi,zs=class extends ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xo,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new on),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Cr),this.boundingBox.expandByPoint(Cr)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ln),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Cr),this.boundingSphere.expandByPoint(Cr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ko.copy(this.boundingSphere),ko.applyMatrix4(s),e.ray.intersectsSphere(ko)!==!1&&(Tc.copy(s).invert(),Vo.copy(e.ray).applyMatrix4(Tc),!(this.boundingBox!==null&&Vo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Vo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Xo?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hh?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Mc.fromBufferAttribute(s.attributes.skinIndex,e),Sc.fromBufferAttribute(s.attributes.skinWeight,e),vc.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=Sc.getComponent(r);if(a!==0){let o=Mc.getComponent(r);bc.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(ju.copy(vc).applyMatrix4(bc),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},ts=class extends _t{constructor(){super(),this.isBone=!0,this.type="Bone"}},ks=class extends Dt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Ot,h=Ot,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ec=new Xe,ed=new Xe,Vs=class i{constructor(e=[],t=[]){this.uuid=ds(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:ed;Ec.multiplyMatrices(o,t[r]),Ec.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ks(t,e,e,Yt,jt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new ts),this.bones.push(a),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},ns=class extends Ct{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qi=new Xe,wc=new Xe,Rr=[],Ac=new on,td=new Xe,ws=new ht,As=new ln,Hs=class extends ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ns(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,td)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new on),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qi),Ac.copy(e.boundingBox).applyMatrix4(qi),this.boundingBox.union(Ac)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ln),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qi),As.copy(e.boundingSphere).applyMatrix4(qi),this.boundingSphere.union(As)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ws.geometry=this.geometry,ws.material=this.material,ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),As.copy(this.boundingSphere),As.applyMatrix4(n),e.ray.intersectsSphere(As)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qi),wc.multiplyMatrices(n,qi),ws.matrixWorld=wc,ws.raycast(e,Rr);for(let a=0,o=Rr.length;a<o;a++){let c=Rr[a];c.instanceId=r,c.object=this,t.push(c)}Rr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ns(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ks(new Float32Array(s*this.count),s,this.count,va,jt));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ho=new U,nd=new U,id=new ze,pn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ho.subVectors(n,t).cross(nd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ho),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||id.getNormalMatrix(e),s=this.coplanarPoint(Ho).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},fi=new ln,sd=new Je(.5,.5),Ir=new U,is=class{constructor(e=new pn,t=new pn,n=new pn,s=new pn,r=new pn,a=new pn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=rn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],p=r[7],g=r[8],v=r[9],m=r[10],d=r[11],T=r[12],S=r[13],y=r[14],w=r[15];if(s[0].setComponents(l-a,p-h,d-g,w-T).normalize(),s[1].setComponents(l+a,p+h,d+g,w+T).normalize(),s[2].setComponents(l+o,p+u,d+v,w+S).normalize(),s[3].setComponents(l-o,p-u,d-v,w-S).normalize(),n)s[4].setComponents(c,f,m,y).normalize(),s[5].setComponents(l-c,p-f,d-m,w-y).normalize();else if(s[4].setComponents(l-c,p-f,d-m,w-y).normalize(),t===rn)s[5].setComponents(l+c,p+f,d+m,w+y).normalize();else if(t===Ps)s[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(e){fi.center.set(0,0,0);let t=sd.distanceTo(e.center);return fi.radius=.7071067811865476+t,fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ir.x=s.normal.x>0?e.max.x:e.min.x,Ir.y=s.normal.y>0?e.max.y:e.min.y,Ir.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ir)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ss=class extends Ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Xr=new U,qr=new U,Cc=new Xe,Cs=new Qi,Pr=new ln,Go=new U,Rc=new U,Yr=class extends _t{constructor(e=new mt,t=new ss){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Xr.fromBufferAttribute(t,s-1),qr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Xr.distanceTo(qr);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(s),Pr.radius+=r,e.ray.intersectsSphere(Pr)===!1)return;Cc.copy(s).invert(),Cs.copy(e.ray).applyMatrix4(Cc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=l){let d=h.getX(v),T=h.getX(v+1),S=Lr(this,e,Cs,c,d,T,v);S&&t.push(S)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(p),d=Lr(this,e,Cs,c,v,m,g-1);d&&t.push(d)}}else{let p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=l){let d=Lr(this,e,Cs,c,v,v+1,v);d&&t.push(d)}if(this.isLineLoop){let v=Lr(this,e,Cs,c,g-1,p,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lr(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Xr.fromBufferAttribute(o,s),qr.fromBufferAttribute(o,r),t.distanceSqToSegment(Xr,qr,Go,Rc)>n)return;Go.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Go);if(!(l<e.near||l>e.far))return{distance:l,point:Rc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Ic=new U,Pc=new U,Gs=class extends Yr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ic.fromBufferAttribute(t,s),Pc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ic.distanceTo(Pc);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ws=class extends Dt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},yi=class extends Dt{constructor(e,t,n=ti,s,r,a,o=Ot,c=Ot,l,h=Ji,u=1){if(h!==Ji&&h!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ki(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Xs=class extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var qs=class i extends mt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,v=[],m=n/2,d=0;T(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(f,3)),this.setAttribute("uv",new je(p,2));function T(){let y=new U,w=new U,A=0,C=(t-e)/n;for(let I=0;I<=r;I++){let M=[],_=I/r,R=_*(t-e)+e;for(let D=0;D<=s;D++){let k=D/s,H=k*c+o,q=Math.sin(H),z=Math.cos(H);w.x=R*q,w.y=-_*n+m,w.z=R*z,u.push(w.x,w.y,w.z),y.set(q,C,z).normalize(),f.push(y.x,y.y,y.z),p.push(k,1-_),M.push(g++)}v.push(M)}for(let I=0;I<s;I++)for(let M=0;M<r;M++){let _=v[M][I],R=v[M+1][I],D=v[M+1][I+1],k=v[M][I+1];(e>0||M!==0)&&(h.push(_,R,k),A+=3),(t>0||M!==r-1)&&(h.push(R,D,k),A+=3)}l.addGroup(d,A,0),d+=A}function S(y){let w=g,A=new Je,C=new U,I=0,M=y===!0?e:t,_=y===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*_,0),f.push(0,_,0),p.push(.5,.5),g++;let R=g;for(let D=0;D<=s;D++){let H=D/s*c+o,q=Math.cos(H),z=Math.sin(H);C.x=M*z,C.y=m*_,C.z=M*q,u.push(C.x,C.y,C.z),f.push(0,_,0),A.x=q*.5+.5,A.y=z*.5*_+.5,p.push(A.x,A.y),g++}for(let D=0;D<s;D++){let k=w+D,H=R+D;y===!0?h.push(H,H+1,k):h.push(H+1,H,k),I+=3}l.addGroup(d,I,y===!0?1:2),d+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Zr=class i extends mt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(r.slice(),3)),this.setAttribute("uv",new je(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(T){let S=new U,y=new U,w=new U;for(let A=0;A<t.length;A+=3)p(t[A+0],S),p(t[A+1],y),p(t[A+2],w),c(S,y,w,T)}function c(T,S,y,w){let A=w+1,C=[];for(let I=0;I<=A;I++){C[I]=[];let M=T.clone().lerp(y,I/A),_=S.clone().lerp(y,I/A),R=A-I;for(let D=0;D<=R;D++)D===0&&I===A?C[I][D]=M:C[I][D]=M.clone().lerp(_,D/R)}for(let I=0;I<A;I++)for(let M=0;M<2*(A-I)-1;M++){let _=Math.floor(M/2);M%2===0?(f(C[I][_+1]),f(C[I+1][_]),f(C[I][_])):(f(C[I][_+1]),f(C[I+1][_+1]),f(C[I+1][_]))}}function l(T){let S=new U;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(T),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){let T=new U;for(let S=0;S<r.length;S+=3){T.x=r[S+0],T.y=r[S+1],T.z=r[S+2];let y=m(T)/2/Math.PI+.5,w=d(T)/Math.PI+.5;a.push(y,1-w)}g(),u()}function u(){for(let T=0;T<a.length;T+=6){let S=a[T+0],y=a[T+2],w=a[T+4],A=Math.max(S,y,w),C=Math.min(S,y,w);A>.9&&C<.1&&(S<.2&&(a[T+0]+=1),y<.2&&(a[T+2]+=1),w<.2&&(a[T+4]+=1))}}function f(T){r.push(T.x,T.y,T.z)}function p(T,S){let y=T*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function g(){let T=new U,S=new U,y=new U,w=new U,A=new Je,C=new Je,I=new Je;for(let M=0,_=0;M<r.length;M+=9,_+=6){T.set(r[M+0],r[M+1],r[M+2]),S.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),A.set(a[_+0],a[_+1]),C.set(a[_+2],a[_+3]),I.set(a[_+4],a[_+5]),w.copy(T).add(S).add(y).divideScalar(3);let R=m(w);v(A,_+0,T,R),v(C,_+2,S,R),v(I,_+4,y,R)}}function v(T,S,y,w){w<0&&T.x===1&&(a[S]=T.x-1),y.x===0&&y.z===0&&(a[S]=w/2/Math.PI+.5)}function m(T){return Math.atan2(T.z,-T.x)}function d(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var rs=class i extends Zr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Xt=class i extends mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,f=t/c,p=[],g=[],v=[],m=[];for(let d=0;d<h;d++){let T=d*f-a;for(let S=0;S<l;S++){let y=S*u-r;g.push(y,-T,0),v.push(0,0,1),m.push(S/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let T=0;T<o;T++){let S=T+l*d,y=T+l*(d+1),w=T+1+l*(d+1),A=T+1+l*d;p.push(S,y,A),p.push(y,w,A)}this.setIndex(p),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(v,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var as=class i extends mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new U,f=new U,p=[],g=[],v=[],m=[];for(let d=0;d<=n;d++){let T=[],S=d/n,y=0;d===0&&a===0?y=.5/t:d===n&&c===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let A=w/t;u.x=-e*Math.cos(s+A*r)*Math.sin(a+S*o),u.y=e*Math.cos(a+S*o),u.z=e*Math.sin(s+A*r)*Math.sin(a+S*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(A+y,1-S),T.push(l++)}h.push(T)}for(let d=0;d<n;d++)for(let T=0;T<t;T++){let S=h[d][T+1],y=h[d][T],w=h[d+1][T],A=h[d+1][T+1];(d!==0||a>0)&&p.push(S,y,A),(d!==n-1||c<Math.PI)&&p.push(y,w,A)}this.setIndex(p),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(v,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var mn=class extends Ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Jr=class extends Ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$r=class extends Ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Dr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function rd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var vi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Kr=class extends vi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qo,endingEnd:qo}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yo:r=e,o=2*t-n;break;case Zo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Yo:a=e,c=2*n-t;break;case Zo:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,d=-f*m+2*f*v-f*g,T=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,S=(-1-p)*m+(1.5+p)*v+.5*g,y=p*m-p*v;for(let w=0;w!==o;++w)r[w]=d*a[h+w]+T*a[l+w]+S*a[c+w]+y*a[u+w];return r}},Qr=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},jr=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},qt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Dr(t,this.TimeBufferType),this.values=Dr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Dr(e.times,Array),values:Dr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new jr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kr(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Rs:t=this.InterpolantFactoryMethodDiscrete;break;case Br:t=this.InterpolantFactoryMethodLinear;break;case Ur:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rs;case this.InterpolantFactoryMethodLinear:return Br;case this.InterpolantFactoryMethodSmooth:return Ur}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&rd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ur,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[f+g]||v!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};qt.prototype.ValueTypeName="";qt.prototype.TimeBufferType=Float32Array;qt.prototype.ValueBufferType=Float32Array;qt.prototype.DefaultInterpolation=Br;var Qn=class extends qt{constructor(e,t,n){super(e,t,n)}};Qn.prototype.ValueTypeName="bool";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=Rs;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var ea=class extends qt{constructor(e,t,n,s){super(e,t,n,s)}};ea.prototype.ValueTypeName="color";var ta=class extends qt{constructor(e,t,n,s){super(e,t,n,s)}};ta.prototype.ValueTypeName="number";var na=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Mt.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ys=class extends qt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new na(this.times,this.values,this.getValueSize(),e)}};Ys.prototype.ValueTypeName="quaternion";Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var jn=class extends qt{constructor(e,t,n){super(e,t,n)}};jn.prototype.ValueTypeName="string";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=Rs;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var ia=class extends qt{constructor(e,t,n,s){super(e,t,n,s)}};ia.prototype.ValueTypeName="vector";var sa=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},wh=new sa,ra=class{constructor(e){this.manager=e!==void 0?e:wh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ra.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zs=class extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Js=class extends Zs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Wo=new Xe,Lc=new U,Dc=new U,Ko=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Lc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lc),Dc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Dc),t.updateMatrixWorld(),Wo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wo,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Mi=class extends Fs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Qo=class extends Ko{constructor(){super(new Mi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},os=class extends Zs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new Qo}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var aa=class extends At{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var xl="\\[\\]\\.:\\/",ad=new RegExp("["+xl+"]","g"),yl="[^"+xl+"]",od="[^"+xl.replace("\\.","")+"]",ld=/((?:WC+[\/:])*)/.source.replace("WC",yl),cd=/(WCOD+)?/.source.replace("WCOD",od),hd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yl),ud=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yl),dd=new RegExp("^"+ld+cd+hd+ud+"$"),fd=["material","materials","bones","map"],jo=class{constructor(e,t,n){let s=n||ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ad,"")}static parseTrackName(e){let t=dd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=jo;ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray];ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var y2=new Float32Array(1);function vl(i,e,t,n){let s=pd(n);switch(t){case hl:return i*e;case va:return i*e/s.components*s.byteLength;case Ma:return i*e/s.components*s.byteLength;case dl:return i*e*2/s.components*s.byteLength;case Sa:return i*e*2/s.components*s.byteLength;case ul:return i*e*3/s.components*s.byteLength;case Yt:return i*e*4/s.components*s.byteLength;case ba:return i*e*4/s.components*s.byteLength;case js:case er:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case tr:case nr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ea:case Aa:return Math.max(i,16)*Math.max(e,8)/4;case Ta:case wa:return Math.max(i,8)*Math.max(e,8)/2;case Ca:case Ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case La:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Da:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ua:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Na:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case za:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ka:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Va:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ga:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xa:case qa:case Ya:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Za:case Ja:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $a:case Ka:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pd(i){switch(i){case hn:case al:return{byteLength:1,components:1};case ls:case ol:case cs:return{byteLength:2,components:1};case xa:case ya:return{byteLength:2,components:4};case ti:case _a:case jt:return{byteLength:4,components:1};case ll:case cl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function $h(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Md(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let v=u[p];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Sd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bd=`#ifdef USE_ALPHAHASH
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
#endif`,Td=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ed=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ad=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cd=`#ifdef USE_AOMAP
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
#endif`,Rd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Id=`#ifdef USE_BATCHING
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
#endif`,Pd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ld=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ud=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nd=`#ifdef USE_IRIDESCENCE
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
#endif`,Fd=`#ifdef USE_BUMPMAP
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
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xd=`#define PI 3.141592653589793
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
} // validated`,qd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yd=`vec3 transformedNormal = objectNormal;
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
#endif`,Zd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$d=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qd="gl_FragColor = linearToOutputTexel( gl_FragColor );",jd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ef=`#ifdef USE_ENVMAP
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
#endif`,tf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nf=`#ifdef USE_ENVMAP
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
#endif`,sf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rf=`#ifdef USE_ENVMAP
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
#endif`,af=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,of=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hf=`#ifdef USE_GRADIENTMAP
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
}`,uf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,df=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pf=`uniform bool receiveShadow;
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
#endif`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vf=`PhysicalMaterial material;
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
#endif`,Mf=`struct PhysicalMaterial {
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
}`,Sf=`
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
#endif`,bf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ef=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Af=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,If=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lf=`#if defined( USE_POINTS_UV )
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
#endif`,Df=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ff=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Of=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bf=`#ifdef USE_MORPHTARGETS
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
#endif`,zf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xf=`#ifdef USE_NORMALMAP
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
#endif`,qf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$f=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ep=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,np=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ip=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,op=`float getShadowMask() {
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
}`,lp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cp=`#ifdef USE_SKINNING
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
#endif`,hp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,up=`#ifdef USE_SKINNING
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
#endif`,dp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gp=`#ifdef USE_TRANSMISSION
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
#endif`,_p=`#ifdef USE_TRANSMISSION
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
#endif`,xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bp=`uniform sampler2D t2D;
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
}`,Tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ep=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ap=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cp=`#include <common>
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
}`,Rp=`#if DEPTH_PACKING == 3200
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
}`,Ip=`#define DISTANCE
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
}`,Pp=`#define DISTANCE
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
}`,Lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Up=`uniform float scale;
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
}`,Np=`uniform vec3 diffuse;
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
}`,Fp=`#include <common>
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
}`,Op=`uniform vec3 diffuse;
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
}`,Bp=`#define LAMBERT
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
}`,zp=`#define LAMBERT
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
}`,kp=`#define MATCAP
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
}`,Vp=`#define MATCAP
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
}`,Hp=`#define NORMAL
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
}`,Gp=`#define NORMAL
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
}`,Wp=`#define PHONG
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
}`,Xp=`#define PHONG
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
}`,qp=`#define STANDARD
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
}`,Yp=`#define STANDARD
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
}`,Zp=`#define TOON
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
}`,Jp=`#define TOON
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
}`,$p=`uniform float size;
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
}`,Kp=`uniform vec3 diffuse;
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
}`,Qp=`#include <common>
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
}`,jp=`uniform vec3 color;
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
}`,e1=`uniform float rotation;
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
}`,t1=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:Sd,alphahash_pars_fragment:bd,alphamap_fragment:Td,alphamap_pars_fragment:Ed,alphatest_fragment:wd,alphatest_pars_fragment:Ad,aomap_fragment:Cd,aomap_pars_fragment:Rd,batching_pars_vertex:Id,batching_vertex:Pd,begin_vertex:Ld,beginnormal_vertex:Dd,bsdfs:Ud,iridescence_fragment:Nd,bumpmap_pars_fragment:Fd,clipping_planes_fragment:Od,clipping_planes_pars_fragment:Bd,clipping_planes_pars_vertex:zd,clipping_planes_vertex:kd,color_fragment:Vd,color_pars_fragment:Hd,color_pars_vertex:Gd,color_vertex:Wd,common:Xd,cube_uv_reflection_fragment:qd,defaultnormal_vertex:Yd,displacementmap_pars_vertex:Zd,displacementmap_vertex:Jd,emissivemap_fragment:$d,emissivemap_pars_fragment:Kd,colorspace_fragment:Qd,colorspace_pars_fragment:jd,envmap_fragment:ef,envmap_common_pars_fragment:tf,envmap_pars_fragment:nf,envmap_pars_vertex:sf,envmap_physical_pars_fragment:mf,envmap_vertex:rf,fog_vertex:af,fog_pars_vertex:of,fog_fragment:lf,fog_pars_fragment:cf,gradientmap_pars_fragment:hf,lightmap_pars_fragment:uf,lights_lambert_fragment:df,lights_lambert_pars_fragment:ff,lights_pars_begin:pf,lights_toon_fragment:gf,lights_toon_pars_fragment:_f,lights_phong_fragment:xf,lights_phong_pars_fragment:yf,lights_physical_fragment:vf,lights_physical_pars_fragment:Mf,lights_fragment_begin:Sf,lights_fragment_maps:bf,lights_fragment_end:Tf,logdepthbuf_fragment:Ef,logdepthbuf_pars_fragment:wf,logdepthbuf_pars_vertex:Af,logdepthbuf_vertex:Cf,map_fragment:Rf,map_pars_fragment:If,map_particle_fragment:Pf,map_particle_pars_fragment:Lf,metalnessmap_fragment:Df,metalnessmap_pars_fragment:Uf,morphinstance_vertex:Nf,morphcolor_vertex:Ff,morphnormal_vertex:Of,morphtarget_pars_vertex:Bf,morphtarget_vertex:zf,normal_fragment_begin:kf,normal_fragment_maps:Vf,normal_pars_fragment:Hf,normal_pars_vertex:Gf,normal_vertex:Wf,normalmap_pars_fragment:Xf,clearcoat_normal_fragment_begin:qf,clearcoat_normal_fragment_maps:Yf,clearcoat_pars_fragment:Zf,iridescence_pars_fragment:Jf,opaque_fragment:$f,packing:Kf,premultiplied_alpha_fragment:Qf,project_vertex:jf,dithering_fragment:ep,dithering_pars_fragment:tp,roughnessmap_fragment:np,roughnessmap_pars_fragment:ip,shadowmap_pars_fragment:sp,shadowmap_pars_vertex:rp,shadowmap_vertex:ap,shadowmask_pars_fragment:op,skinbase_vertex:lp,skinning_pars_vertex:cp,skinning_vertex:hp,skinnormal_vertex:up,specularmap_fragment:dp,specularmap_pars_fragment:fp,tonemapping_fragment:pp,tonemapping_pars_fragment:mp,transmission_fragment:gp,transmission_pars_fragment:_p,uv_pars_fragment:xp,uv_pars_vertex:yp,uv_vertex:vp,worldpos_vertex:Mp,background_vert:Sp,background_frag:bp,backgroundCube_vert:Tp,backgroundCube_frag:Ep,cube_vert:wp,cube_frag:Ap,depth_vert:Cp,depth_frag:Rp,distanceRGBA_vert:Ip,distanceRGBA_frag:Pp,equirect_vert:Lp,equirect_frag:Dp,linedashed_vert:Up,linedashed_frag:Np,meshbasic_vert:Fp,meshbasic_frag:Op,meshlambert_vert:Bp,meshlambert_frag:zp,meshmatcap_vert:kp,meshmatcap_frag:Vp,meshnormal_vert:Hp,meshnormal_frag:Gp,meshphong_vert:Wp,meshphong_frag:Xp,meshphysical_vert:qp,meshphysical_frag:Yp,meshtoon_vert:Zp,meshtoon_frag:Jp,points_vert:$p,points_frag:Kp,shadow_vert:Qp,shadow_frag:jp,sprite_vert:e1,sprite_frag:t1},fe={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},_n={basic:{uniforms:Rt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Rt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Rt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Rt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Rt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Rt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Rt([fe.points,fe.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Rt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Rt([fe.common,fe.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Rt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Rt([fe.sprite,fe.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:Rt([fe.common,fe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:Rt([fe.lights,fe.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};_n.physical={uniforms:Rt([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var Qa={r:0,b:0,g:0},Ei=new Gt,n1=new Xe;function i1(i,e,t,n,s,r,a){let o=new Ve(0),c=r===!0?0:1,l,h,u=null,f=0,p=null;function g(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?t:e).get(y)),y}function v(S){let y=!1,w=g(S);w===null?d(o,c):w&&w.isColor&&(d(w,1),y=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,y){let w=g(y);w&&(w.isCubeTexture||w.mapping===Ks)?(h===void 0&&(h=new ht(new Kn(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:Ti(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ei.copy(y.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(n1.makeRotationFromEuler(Ei)),h.material.toneMapped=Ke.getTransfer(w.colorSpace)!==tt,(u!==w||f!==w.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,p=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new ht(new Xt(2,2),new Wt({name:"BackgroundMaterial",uniforms:Ti(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(w.colorSpace)!==tt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=w,f=w.version,p=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function d(S,y){S.getRGB(Qa,_l(i)),n.buffers.color.setClear(Qa.r,Qa.g,Qa.b,y,a)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,y=1){o.set(S),c=y,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,d(o,c)},render:v,addToRenderList:m,dispose:T}}function s1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(_,R,D,k,H){let q=!1,z=u(k,D,R);r!==z&&(r=z,l(r.object)),q=p(_,k,D,H),q&&g(_,k,D,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,y(_,R,D,k),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,R,D){let k=D.wireframe===!0,H=n[_.id];H===void 0&&(H={},n[_.id]=H);let q=H[R.id];q===void 0&&(q={},H[R.id]=q);let z=q[k];return z===void 0&&(z=f(c()),q[k]=z),z}function f(_){let R=[],D=[],k=[];for(let H=0;H<t;H++)R[H]=0,D[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:k,object:_,attributes:{},index:null}}function p(_,R,D,k){let H=r.attributes,q=R.attributes,z=0,Q=D.getAttributes();for(let B in Q)if(Q[B].location>=0){let oe=H[B],J=q[B];if(J===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(J=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(J=_.instanceColor)),oe===void 0||oe.attribute!==J||J&&oe.data!==J.data)return!0;z++}return r.attributesNum!==z||r.index!==k}function g(_,R,D,k){let H={},q=R.attributes,z=0,Q=D.getAttributes();for(let B in Q)if(Q[B].location>=0){let oe=q[B];oe===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(oe=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(oe=_.instanceColor));let J={};J.attribute=oe,oe&&oe.data&&(J.data=oe.data),H[B]=J,z++}r.attributes=H,r.attributesNum=z,r.index=k}function v(){let _=r.newAttributes;for(let R=0,D=_.length;R<D;R++)_[R]=0}function m(_){d(_,0)}function d(_,R){let D=r.newAttributes,k=r.enabledAttributes,H=r.attributeDivisors;D[_]=1,k[_]===0&&(i.enableVertexAttribArray(_),k[_]=1),H[_]!==R&&(i.vertexAttribDivisor(_,R),H[_]=R)}function T(){let _=r.newAttributes,R=r.enabledAttributes;for(let D=0,k=R.length;D<k;D++)R[D]!==_[D]&&(i.disableVertexAttribArray(D),R[D]=0)}function S(_,R,D,k,H,q,z){z===!0?i.vertexAttribIPointer(_,R,D,H,q):i.vertexAttribPointer(_,R,D,k,H,q)}function y(_,R,D,k){v();let H=k.attributes,q=D.getAttributes(),z=R.defaultAttributeValues;for(let Q in q){let B=q[Q];if(B.location>=0){let ee=H[Q];if(ee===void 0&&(Q==="instanceMatrix"&&_.instanceMatrix&&(ee=_.instanceMatrix),Q==="instanceColor"&&_.instanceColor&&(ee=_.instanceColor)),ee!==void 0){let oe=ee.normalized,J=ee.itemSize,pe=e.get(ee);if(pe===void 0)continue;let Ce=pe.buffer,ye=pe.type,Ie=pe.bytesPerElement,X=ye===i.INT||ye===i.UNSIGNED_INT||ee.gpuType===_a;if(ee.isInterleavedBufferAttribute){let Z=ee.data,he=Z.stride,me=ee.offset;if(Z.isInstancedInterleavedBuffer){for(let ae=0;ae<B.locationSize;ae++)d(B.location+ae,Z.meshPerAttribute);_.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ae=0;ae<B.locationSize;ae++)m(B.location+ae);i.bindBuffer(i.ARRAY_BUFFER,Ce);for(let ae=0;ae<B.locationSize;ae++)S(B.location+ae,J/B.locationSize,ye,oe,he*Ie,(me+J/B.locationSize*ae)*Ie,X)}else{if(ee.isInstancedBufferAttribute){for(let Z=0;Z<B.locationSize;Z++)d(B.location+Z,ee.meshPerAttribute);_.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Z=0;Z<B.locationSize;Z++)m(B.location+Z);i.bindBuffer(i.ARRAY_BUFFER,Ce);for(let Z=0;Z<B.locationSize;Z++)S(B.location+Z,J/B.locationSize,ye,oe,J*Ie,J/B.locationSize*Z*Ie,X)}}else if(z!==void 0){let oe=z[Q];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(B.location,oe);break;case 3:i.vertexAttrib3fv(B.location,oe);break;case 4:i.vertexAttrib4fv(B.location,oe);break;default:i.vertexAttrib1fv(B.location,oe)}}}}T()}function w(){I();for(let _ in n){let R=n[_];for(let D in R){let k=R[D];for(let H in k)h(k[H].object),delete k[H];delete R[D]}delete n[_]}}function A(_){if(n[_.id]===void 0)return;let R=n[_.id];for(let D in R){let k=R[D];for(let H in k)h(k[H].object),delete k[H];delete R[D]}delete n[_.id]}function C(_){for(let R in n){let D=n[R];if(D[_.id]===void 0)continue;let k=D[_.id];for(let H in k)h(k[H].object),delete k[H];delete D[_.id]}}function I(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:T}}function r1(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function c(l,h,u,f){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function a1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==Yt&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let I=C===cs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==hn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==jt&&!I)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:T,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:w,maxSamples:A}}function o1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new pn,o=new ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let T=r?0:n,S=T*4,y=d.clippingState||null;c.value=y,y=h(g,f,S,p);for(let w=0;w!==S;++w)y[w]=t[w];d.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let d=p+v*4,T=f.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<d)&&(m=new Float32Array(d));for(let S=0,y=p;S!==v;++S,y+=4)a.copy(u[S]).applyMatrix4(T,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function l1(i){let e=new WeakMap;function t(a,o){return o===pa?a.mapping=Si:o===ma&&(a.mapping=bi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===pa||o===ma)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Wr(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ps=4,Ah=[.125,.215,.35,.446,.526,.582],Ci=20,Ml=new Mi,Ch=new Ve,Sl=null,bl=0,Tl=0,El=!1,Ai=(1+Math.sqrt(5))/2,fs=1/Ai,Rh=[new U(-Ai,fs,0),new U(Ai,fs,0),new U(-fs,0,Ai),new U(fs,0,Ai),new U(0,Ai,-fs),new U(0,Ai,fs),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],c1=new U,to=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=c1}=r;Sl=this._renderer.getRenderTarget(),bl=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),El=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sl,bl,Tl),this._renderer.xr.enabled=El,e.scissorTest=!1,ja(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Si||e.mapping===bi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sl=this._renderer.getRenderTarget(),bl=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),El=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:cs,format:Yt,colorSpace:_i,depthBuffer:!1},s=Ih(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ih(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=h1(r)),this._blurMaterial=u1(r,e,t)}return s}_compileMaterial(e){let t=new ht(this._lodPlanes[0],e);this._renderer.compile(t,Ml)}_sceneToCubeUV(e,t,n,s,r){let c=new At(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Ch),u.toneMapping=Un,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let v=new cn({name:"PMREM.Background",side:Ut,depthWrite:!1,depthTest:!1}),m=new ht(new Kn,v),d=!1,T=e.background;T?T.isColor&&(v.color.copy(T),e.background=null,d=!0):(v.color.copy(Ch),d=!0);for(let S=0;S<6;S++){let y=S%3;y===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[S],r.y,r.z)):y===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[S]));let w=this._cubeSize;ja(s,y*w,S>2?w:0,w,w),u.setRenderTarget(s),d&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=f,e.background=T}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Si||e.mapping===bi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ph());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ht(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;ja(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Ml)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Rh[(s-r-1)%Rh.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ht(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ci-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Ci;m>Ci&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ci}`);let d=[],T=0;for(let C=0;C<Ci;++C){let I=C/v,M=Math.exp(-I*I/2);d.push(M),C===0?T+=M:C<m&&(T+=2*M)}for(let C=0;C<d.length;C++)d[C]=d[C]/T;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;let y=this._sizeLods[s],w=3*y*(s>S-ps?s-S+ps:0),A=4*(this._cubeSize-y);ja(t,w,A,3*y,2*y),c.setRenderTarget(t),c.render(u,Ml)}};function h1(i){let e=[],t=[],n=[],s=i,r=i-ps+1+Ah.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-ps?c=Ah[a-i+ps-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,d=1,T=new Float32Array(v*g*p),S=new Float32Array(m*g*p),y=new Float32Array(d*g*p);for(let A=0;A<p;A++){let C=A%3*2/3-1,I=A>2?0:-1,M=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];T.set(M,v*g*A),S.set(f,m*g*A);let _=[A,A,A,A,A,A];y.set(_,d*g*A)}let w=new mt;w.setAttribute("position",new Ct(T,v)),w.setAttribute("uv",new Ct(S,m)),w.setAttribute("faceIndex",new Ct(y,d)),e.push(w),s>ps&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ih(i,e,t){let n=new Qt(i,e,t);return n.texture.mapping=Ks,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ja(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function u1(i,e,t){let n=new Float32Array(Ci),s=new U(0,1,0);return new Wt({name:"SphericalGaussianBlur",defines:{n:Ci,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nl(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Ph(){return new Wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nl(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Lh(){return new Wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Nl(){return`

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
	`}function d1(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===pa||c===ma,h=c===Si||c===bi;if(l||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new to(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new to(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function f1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&$i("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function p1(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function l(u){let f=[],p=u.index,g=u.attributes.position,v=0;if(p!==null){let T=p.array;v=p.version;for(let S=0,y=T.length;S<y;S+=3){let w=T[S+0],A=T[S+1],C=T[S+2];f.push(w,A,A,C,C,w)}}else if(g!==void 0){let T=g.array;v=g.version;for(let S=0,y=T.length/3-1;S<y;S+=3){let w=S+0,A=S+1,C=S+2;f.push(w,A,A,C,C,w)}}else return;let m=new(gl(f)?Ns:xi)(f,1);m.version=v;let d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function m1(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*a),t.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*a,g),t.update(p,n,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function u(f,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/a,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,v,0,g);let d=0;for(let T=0;T<g;T++)d+=p[T]*v[T];t.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function g1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function _1(i,e,t){let n=new WeakMap,s=new at;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let M=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let y=o.attributes.position.count*S,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*w*4*u),C=new Ds(A,y,w,u);C.type=jt,C.needsUpdate=!0;let I=S*4;for(let _=0;_<u;_++){let R=m[_],D=d[_],k=T[_],H=y*w*4*_;for(let q=0;q<R.count;q++){let z=q*I;p===!0&&(s.fromBufferAttribute(R,q),A[H+z+0]=s.x,A[H+z+1]=s.y,A[H+z+2]=s.z,A[H+z+3]=0),g===!0&&(s.fromBufferAttribute(D,q),A[H+z+4]=s.x,A[H+z+5]=s.y,A[H+z+6]=s.z,A[H+z+7]=0),v===!0&&(s.fromBufferAttribute(k,q),A[H+z+8]=s.x,A[H+z+9]=s.y,A[H+z+10]=s.z,A[H+z+11]=k.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new Je(y,w)},n.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function x1(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Kh=new Dt,Dh=new yi(1,1),Qh=new Ds,jh=new Hr,eu=new Os,Uh=[],Nh=[],Fh=new Float32Array(16),Oh=new Float32Array(9),Bh=new Float32Array(4);function gs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Uh[s];if(r===void 0&&(r=new Float32Array(s),Uh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function io(i,e){let t=Nh[e];t===void 0&&(t=new Int32Array(e),Nh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function y1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function v1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2fv(this.addr,e),yt(t,e)}}function M1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xt(t,e))return;i.uniform3fv(this.addr,e),yt(t,e)}}function S1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4fv(this.addr,e),yt(t,e)}}function b1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),yt(t,e)}else{if(xt(t,n))return;Bh.set(n),i.uniformMatrix2fv(this.addr,!1,Bh),yt(t,n)}}function T1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),yt(t,e)}else{if(xt(t,n))return;Oh.set(n),i.uniformMatrix3fv(this.addr,!1,Oh),yt(t,n)}}function E1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),yt(t,e)}else{if(xt(t,n))return;Fh.set(n),i.uniformMatrix4fv(this.addr,!1,Fh),yt(t,n)}}function w1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function A1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2iv(this.addr,e),yt(t,e)}}function C1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;i.uniform3iv(this.addr,e),yt(t,e)}}function R1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4iv(this.addr,e),yt(t,e)}}function I1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function P1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2uiv(this.addr,e),yt(t,e)}}function L1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;i.uniform3uiv(this.addr,e),yt(t,e)}}function D1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4uiv(this.addr,e),yt(t,e)}}function U1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Dh.compareFunction=pl,r=Dh):r=Kh,t.setTexture2D(e||r,s)}function N1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||jh,s)}function F1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||eu,s)}function O1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Qh,s)}function B1(i){switch(i){case 5126:return y1;case 35664:return v1;case 35665:return M1;case 35666:return S1;case 35674:return b1;case 35675:return T1;case 35676:return E1;case 5124:case 35670:return w1;case 35667:case 35671:return A1;case 35668:case 35672:return C1;case 35669:case 35673:return R1;case 5125:return I1;case 36294:return P1;case 36295:return L1;case 36296:return D1;case 35678:case 36198:case 36298:case 36306:case 35682:return U1;case 35679:case 36299:case 36307:return N1;case 35680:case 36300:case 36308:case 36293:return F1;case 36289:case 36303:case 36311:case 36292:return O1}}function z1(i,e){i.uniform1fv(this.addr,e)}function k1(i,e){let t=gs(e,this.size,2);i.uniform2fv(this.addr,t)}function V1(i,e){let t=gs(e,this.size,3);i.uniform3fv(this.addr,t)}function H1(i,e){let t=gs(e,this.size,4);i.uniform4fv(this.addr,t)}function G1(i,e){let t=gs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function W1(i,e){let t=gs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function X1(i,e){let t=gs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function q1(i,e){i.uniform1iv(this.addr,e)}function Y1(i,e){i.uniform2iv(this.addr,e)}function Z1(i,e){i.uniform3iv(this.addr,e)}function J1(i,e){i.uniform4iv(this.addr,e)}function $1(i,e){i.uniform1uiv(this.addr,e)}function K1(i,e){i.uniform2uiv(this.addr,e)}function Q1(i,e){i.uniform3uiv(this.addr,e)}function j1(i,e){i.uniform4uiv(this.addr,e)}function e0(i,e,t){let n=this.cache,s=e.length,r=io(t,s);xt(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Kh,r[a])}function t0(i,e,t){let n=this.cache,s=e.length,r=io(t,s);xt(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||jh,r[a])}function n0(i,e,t){let n=this.cache,s=e.length,r=io(t,s);xt(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||eu,r[a])}function i0(i,e,t){let n=this.cache,s=e.length,r=io(t,s);xt(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Qh,r[a])}function s0(i){switch(i){case 5126:return z1;case 35664:return k1;case 35665:return V1;case 35666:return H1;case 35674:return G1;case 35675:return W1;case 35676:return X1;case 5124:case 35670:return q1;case 35667:case 35671:return Y1;case 35668:case 35672:return Z1;case 35669:case 35673:return J1;case 5125:return $1;case 36294:return K1;case 36295:return Q1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return e0;case 35679:case 36299:case 36307:return t0;case 35680:case 36300:case 36308:case 36293:return n0;case 36289:case 36303:case 36311:case 36292:return i0}}var Al=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=B1(t.type)}},Cl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=s0(t.type)}},Rl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},wl=/(\w+)(\])?(\[|\.)?/g;function zh(i,e){i.seq.push(e),i.map[e.id]=e}function r0(i,e,t){let n=i.name,s=n.length;for(wl.lastIndex=0;;){let r=wl.exec(n),a=wl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){zh(t,l===void 0?new Al(o,i,e):new Cl(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Rl(o),zh(t,u)),t=u}}}var ms=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);r0(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function kh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var a0=37297,o0=0;function l0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Vh=new ze;function c0(i){Ke._getMatrix(Vh,Ke.workingColorSpace,i);let e=`mat3( ${Vh.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(i)){case Is:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+l0(i.getShaderSource(e),o)}else return r}function h0(i,e){let t=c0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function u0(i,e){let t;switch(e){case ih:t="Linear";break;case sh:t="Reinhard";break;case rh:t="Cineon";break;case ah:t="ACESFilmic";break;case lh:t="AgX";break;case ch:t="Neutral";break;case oh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var eo=new U;function d0(){Ke.getLuminanceCoefficients(eo);let i=eo.x.toFixed(4),e=eo.y.toFixed(4),t=eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ir).join(`
`)}function p0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function m0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ir(i){return i!==""}function Gh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var g0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Il(i){return i.replace(g0,x0)}var _0=new Map;function x0(i,e){let t=Ge[e];if(t===void 0){let n=_0.get(e);if(n!==void 0)t=Ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Il(t)}var y0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xh(i){return i.replace(y0,v0)}function v0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function M0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$s?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Fc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gn&&(e="SHADOWMAP_TYPE_VSM"),e}function S0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Si:case bi:e="ENVMAP_TYPE_CUBE";break;case Ks:e="ENVMAP_TYPE_CUBE_UV";break}return e}function b0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case bi:e="ENVMAP_MODE_REFRACTION";break}return e}function T0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case sl:e="ENVMAP_BLENDING_MULTIPLY";break;case th:e="ENVMAP_BLENDING_MIX";break;case nh:e="ENVMAP_BLENDING_ADD";break}return e}function E0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function w0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=M0(t),l=S0(t),h=b0(t),u=T0(t),f=E0(t),p=f0(t),g=p0(r),v=s.createProgram(),m,d,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ir).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ir).join(`
`),d.length>0&&(d+=`
`)):(m=[qh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ir).join(`
`),d=[qh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Un?"#define TONE_MAPPING":"",t.toneMapping!==Un?Ge.tonemapping_pars_fragment:"",t.toneMapping!==Un?u0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,h0("linearToOutputTexel",t.outputColorSpace),d0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ir).join(`
`)),a=Il(a),a=Gh(a,t),a=Wh(a,t),o=Il(o),o=Gh(o,t),o=Wh(o,t),a=Xh(a),o=Xh(o),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===ml?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ml?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let S=T+m+a,y=T+d+o,w=kh(s,s.VERTEX_SHADER,S),A=kh(s,s.FRAGMENT_SHADER,y);s.attachShader(v,w),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(v)||"",k=s.getShaderInfoLog(w)||"",H=s.getShaderInfoLog(A)||"",q=D.trim(),z=k.trim(),Q=H.trim(),B=!0,ee=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,w,A);else{let oe=Hh(s,w,"vertex"),J=Hh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+q+`
`+oe+`
`+J)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(z===""||Q==="")&&(ee=!1);ee&&(R.diagnostics={runnable:B,programLog:q,vertexShader:{log:z,prefix:m},fragmentShader:{log:Q,prefix:d}})}s.deleteShader(w),s.deleteShader(A),I=new ms(s,v),M=m0(s,v)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,a0)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=o0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=A,this}var A0=0,Pl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ll(e),t.set(e,n)),n}},Ll=class{constructor(e){this.id=A0++,this.code=e,this.usedTimes=0}};function C0(i,e,t,n,s,r,a){let o=new Us,c=new Pl,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,_,R,D,k){let H=D.fog,q=k.geometry,z=M.isMeshStandardMaterial?D.environment:null,Q=(M.isMeshStandardMaterial?t:e).get(M.envMap||z),B=Q&&Q.mapping===Ks?Q.image.height:null,ee=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let oe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,J=oe!==void 0?oe.length:0,pe=0;q.morphAttributes.position!==void 0&&(pe=1),q.morphAttributes.normal!==void 0&&(pe=2),q.morphAttributes.color!==void 0&&(pe=3);let Ce,ye,Ie,X;if(ee){let et=_n[ee];Ce=et.vertexShader,ye=et.fragmentShader}else Ce=M.vertexShader,ye=M.fragmentShader,c.update(M),Ie=c.getVertexShaderID(M),X=c.getFragmentShaderID(M);let Z=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),me=k.isInstancedMesh===!0,ae=k.isBatchedMesh===!0,De=!!M.map,st=!!M.matcap,P=!!Q,We=!!M.aoMap,Te=!!M.lightMap,Re=!!M.bumpMap,de=!!M.normalMap,qe=!!M.displacementMap,ge=!!M.emissiveMap,Be=!!M.metalnessMap,He=!!M.roughnessMap,Ye=M.anisotropy>0,E=M.clearcoat>0,x=M.dispersion>0,O=M.iridescence>0,Y=M.sheen>0,K=M.transmission>0,W=Ye&&!!M.anisotropyMap,Ee=E&&!!M.clearcoatMap,re=E&&!!M.clearcoatNormalMap,we=E&&!!M.clearcoatRoughnessMap,ve=O&&!!M.iridescenceMap,j=O&&!!M.iridescenceThicknessMap,le=Y&&!!M.sheenColorMap,Pe=Y&&!!M.sheenRoughnessMap,Se=!!M.specularMap,ue=!!M.specularColorMap,Ne=!!M.specularIntensityMap,L=K&&!!M.transmissionMap,ne=K&&!!M.thicknessMap,ce=!!M.gradientMap,Me=!!M.alphaMap,te=M.alphaTest>0,$=!!M.alphaHash,Ae=!!M.extensions,ke=Un;M.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ke=i.toneMapping);let rt={shaderID:ee,shaderType:M.type,shaderName:M.name,vertexShader:Ce,fragmentShader:ye,defines:M.defines,customVertexShaderID:Ie,customFragmentShaderID:X,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:ae,batchingColor:ae&&k._colorsTexture!==null,instancing:me,instancingColor:me&&k.instanceColor!==null,instancingMorph:me&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:_i,alphaToCoverage:!!M.alphaToCoverage,map:De,matcap:st,envMap:P,envMapMode:P&&Q.mapping,envMapCubeUVHeight:B,aoMap:We,lightMap:Te,bumpMap:Re,normalMap:de,displacementMap:f&&qe,emissiveMap:ge,normalMapObjectSpace:de&&M.normalMapType===ph,normalMapTangentSpace:de&&M.normalMapType===fl,metalnessMap:Be,roughnessMap:He,anisotropy:Ye,anisotropyMap:W,clearcoat:E,clearcoatMap:Ee,clearcoatNormalMap:re,clearcoatRoughnessMap:we,dispersion:x,iridescence:O,iridescenceMap:ve,iridescenceThicknessMap:j,sheen:Y,sheenColorMap:le,sheenRoughnessMap:Pe,specularMap:Se,specularColorMap:ue,specularIntensityMap:Ne,transmission:K,transmissionMap:L,thicknessMap:ne,gradientMap:ce,opaque:M.transparent===!1&&M.blending===mi&&M.alphaToCoverage===!1,alphaMap:Me,alphaTest:te,alphaHash:$,combine:M.combine,mapUv:De&&v(M.map.channel),aoMapUv:We&&v(M.aoMap.channel),lightMapUv:Te&&v(M.lightMap.channel),bumpMapUv:Re&&v(M.bumpMap.channel),normalMapUv:de&&v(M.normalMap.channel),displacementMapUv:qe&&v(M.displacementMap.channel),emissiveMapUv:ge&&v(M.emissiveMap.channel),metalnessMapUv:Be&&v(M.metalnessMap.channel),roughnessMapUv:He&&v(M.roughnessMap.channel),anisotropyMapUv:W&&v(M.anisotropyMap.channel),clearcoatMapUv:Ee&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:re&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:j&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:le&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&v(M.sheenRoughnessMap.channel),specularMapUv:Se&&v(M.specularMap.channel),specularColorMapUv:ue&&v(M.specularColorMap.channel),specularIntensityMapUv:Ne&&v(M.specularIntensityMap.channel),transmissionMapUv:L&&v(M.transmissionMap.channel),thicknessMapUv:ne&&v(M.thicknessMap.channel),alphaMapUv:Me&&v(M.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(de||Ye),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!q.attributes.uv&&(De||Me),fog:!!H,useFog:M.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:he,skinning:k.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:pe,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ke,decodeVideoTexture:De&&M.map.isVideoTexture===!0&&Ke.getTransfer(M.map.colorSpace)===tt,decodeVideoTextureEmissive:ge&&M.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(M.emissiveMap.colorSpace)===tt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===St,flipSided:M.side===Ut,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ae&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&M.extensions.multiDraw===!0||ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return rt.vertexUv1s=l.has(1),rt.vertexUv2s=l.has(2),rt.vertexUv3s=l.has(3),l.clear(),rt}function d(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)_.push(R),_.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(T(_,M),S(_,M),_.push(i.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function T(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function S(M,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),M.push(o.mask)}function y(M){let _=g[M.type],R;if(_){let D=_n[_];R=Eh.clone(D.uniforms)}else R=M.uniforms;return R}function w(M,_){let R;for(let D=0,k=h.length;D<k;D++){let H=h[D];if(H.cacheKey===_){R=H,++R.usedTimes;break}}return R===void 0&&(R=new w0(i,_,M,r),h.push(R)),R}function A(M){if(--M.usedTimes===0){let _=h.indexOf(M);h[_]=h[h.length-1],h.pop(),M.destroy()}}function C(M){c.remove(M)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:y,acquireProgram:w,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:I}}function R0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function I0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Yh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Zh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,p,g,v,m){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=v,d.group=m),e++,d}function o(u,f,p,g,v,m){let d=a(u,f,p,g,v,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function c(u,f,p,g,v,m){let d=a(u,f,p,g,v,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function l(u,f){t.length>1&&t.sort(u||I0),n.length>1&&n.sort(f||Yh),s.length>1&&s.sort(f||Yh)}function h(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function P0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Zh,i.set(n,[a])):s>=r.length?(a=new Zh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function L0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Ve};break;case"SpotLight":t={position:new U,direction:new U,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function D0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var U0=0;function N0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function F0(i){let e=new L0,t=D0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let s=new U,r=new Xe,a=new Xe;function o(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,v=0,m=0,d=0,T=0,S=0,y=0,w=0,A=0,C=0;l.sort(N0);for(let M=0,_=l.length;M<_;M++){let R=l[M],D=R.color,k=R.intensity,H=R.distance,q=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=D.r*k,u+=D.g*k,f+=D.b*k;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],k);C++}else if(R.isDirectionalLight){let z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Q=R.shadow,B=t.get(R);B.shadowIntensity=Q.intensity,B.shadowBias=Q.bias,B.shadowNormalBias=Q.normalBias,B.shadowRadius=Q.radius,B.shadowMapSize=Q.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=R.shadow.matrix,T++}n.directional[p]=z,p++}else if(R.isSpotLight){let z=e.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(D).multiplyScalar(k),z.distance=H,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[v]=z;let Q=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,Q.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[v]=Q.matrix,R.castShadow){let B=t.get(R);B.shadowIntensity=Q.intensity,B.shadowBias=Q.bias,B.shadowNormalBias=Q.normalBias,B.shadowRadius=Q.radius,B.shadowMapSize=Q.mapSize,n.spotShadow[v]=B,n.spotShadowMap[v]=q,y++}v++}else if(R.isRectAreaLight){let z=e.get(R);z.color.copy(D).multiplyScalar(k),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=z,m++}else if(R.isPointLight){let z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){let Q=R.shadow,B=t.get(R);B.shadowIntensity=Q.intensity,B.shadowBias=Q.bias,B.shadowNormalBias=Q.normalBias,B.shadowRadius=Q.radius,B.shadowMapSize=Q.mapSize,B.shadowCameraNear=Q.camera.near,B.shadowCameraFar=Q.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=R.shadow.matrix,S++}n.point[g]=z,g++}else if(R.isHemisphereLight){let z=e.get(R);z.skyColor.copy(R.color).multiplyScalar(k),z.groundColor.copy(R.groundColor).multiplyScalar(k),n.hemi[d]=z,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==d||I.numDirectionalShadows!==T||I.numPointShadows!==S||I.numSpotShadows!==y||I.numSpotMaps!==w||I.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=y+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,I.directionalLength=p,I.pointLength=g,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=d,I.numDirectionalShadows=T,I.numPointShadows=S,I.numSpotShadows=y,I.numSpotMaps=w,I.numLightProbes=C,n.version=U0++)}function c(l,h){let u=0,f=0,p=0,g=0,v=0,m=h.matrixWorldInverse;for(let d=0,T=l.length;d<T;d++){let S=l[d];if(S.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(S.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:n}}function Jh(i){let e=new F0(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function O0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Jh(i),e.set(s,[o])):r>=a.length?(o=new Jh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var B0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z0=`uniform sampler2D shadow_pass;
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
}`;function k0(i,e,t){let n=new is,s=new Je,r=new Je,a=new at,o=new Jr({depthPacking:fh}),c=new $r,l={},h=t.maxTextureSize,u={[In]:Ut,[Ut]:In,[St]:St},f=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:B0,fragmentShader:z0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new mt;g.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ht(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$s;let d=this.type;this.render=function(A,C,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=i.getRenderTarget(),_=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Dn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let k=d!==gn&&this.type===gn,H=d===gn&&this.type!==gn;for(let q=0,z=A.length;q<z;q++){let Q=A[q],B=Q.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let ee=B.getFrameExtents();if(s.multiply(ee),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,B.mapSize.y=r.y)),B.map===null||k===!0||H===!0){let J=this.type!==gn?{minFilter:Ot,magFilter:Ot}:{};B.map!==null&&B.map.dispose(),B.map=new Qt(s.x,s.y,J),B.map.texture.name=Q.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let oe=B.getViewportCount();for(let J=0;J<oe;J++){let pe=B.getViewport(J);a.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),D.viewport(a),B.updateMatrices(Q,J),n=B.getFrustum(),y(C,I,B.camera,Q,this.type)}B.isPointLightShadow!==!0&&this.type===gn&&T(B,I),B.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(M,_,R)};function T(A,C){let I=e.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Qt(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,I,f,v,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,I,p,v,null)}function S(A,C,I,M){let _=null,R=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)_=R;else if(_=I.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let D=_.uuid,k=C.uuid,H=l[D];H===void 0&&(H={},l[D]=H);let q=H[k];q===void 0&&(q=_.clone(),H[k]=q,C.addEventListener("dispose",w)),_=q}if(_.visible=C.visible,_.wireframe=C.wireframe,M===gn?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:u[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,I.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let D=i.properties.get(_);D.light=I}return _}function y(A,C,I,M,_){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===gn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);let k=e.update(A),H=A.material;if(Array.isArray(H)){let q=k.groups;for(let z=0,Q=q.length;z<Q;z++){let B=q[z],ee=H[B.materialIndex];if(ee&&ee.visible){let oe=S(A,ee,M,_);A.onBeforeShadow(i,A,C,I,k,oe,B),i.renderBufferDirect(I,null,k,oe,A,B),A.onAfterShadow(i,A,C,I,k,oe,B)}}}else if(H.visible){let q=S(A,H,M,_);A.onBeforeShadow(i,A,C,I,k,q,null),i.renderBufferDirect(I,null,k,q,A,null),A.onAfterShadow(i,A,C,I,k,q,null)}}let D=A.children;for(let k=0,H=D.length;k<H;k++)y(D[k],C,I,M,_)}function w(A){A.target.removeEventListener("dispose",w);for(let I in l){let M=l[I],_=A.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}var V0={[oa]:la,[ca]:da,[ha]:fa,[gi]:ua,[la]:oa,[da]:ca,[fa]:ha,[ua]:gi};function H0(i,e){function t(){let L=!1,ne=new at,ce=null,Me=new at(0,0,0,0);return{setMask:function(te){ce!==te&&!L&&(i.colorMask(te,te,te,te),ce=te)},setLocked:function(te){L=te},setClear:function(te,$,Ae,ke,rt){rt===!0&&(te*=ke,$*=ke,Ae*=ke),ne.set(te,$,Ae,ke),Me.equals(ne)===!1&&(i.clearColor(te,$,Ae,ke),Me.copy(ne))},reset:function(){L=!1,ce=null,Me.set(-1,0,0,0)}}}function n(){let L=!1,ne=!1,ce=null,Me=null,te=null;return{setReversed:function($){if(ne!==$){let Ae=e.get("EXT_clip_control");$?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),ne=$;let ke=te;te=null,this.setClear(ke)}},getReversed:function(){return ne},setTest:function($){$?Z(i.DEPTH_TEST):he(i.DEPTH_TEST)},setMask:function($){ce!==$&&!L&&(i.depthMask($),ce=$)},setFunc:function($){if(ne&&($=V0[$]),Me!==$){switch($){case oa:i.depthFunc(i.NEVER);break;case la:i.depthFunc(i.ALWAYS);break;case ca:i.depthFunc(i.LESS);break;case gi:i.depthFunc(i.LEQUAL);break;case ha:i.depthFunc(i.EQUAL);break;case ua:i.depthFunc(i.GEQUAL);break;case da:i.depthFunc(i.GREATER);break;case fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=$}},setLocked:function($){L=$},setClear:function($){te!==$&&(ne&&($=1-$),i.clearDepth($),te=$)},reset:function(){L=!1,ce=null,Me=null,te=null,ne=!1}}}function s(){let L=!1,ne=null,ce=null,Me=null,te=null,$=null,Ae=null,ke=null,rt=null;return{setTest:function(et){L||(et?Z(i.STENCIL_TEST):he(i.STENCIL_TEST))},setMask:function(et){ne!==et&&!L&&(i.stencilMask(et),ne=et)},setFunc:function(et,Sn,fn){(ce!==et||Me!==Sn||te!==fn)&&(i.stencilFunc(et,Sn,fn),ce=et,Me=Sn,te=fn)},setOp:function(et,Sn,fn){($!==et||Ae!==Sn||ke!==fn)&&(i.stencilOp(et,Sn,fn),$=et,Ae=Sn,ke=fn)},setLocked:function(et){L=et},setClear:function(et){rt!==et&&(i.clearStencil(et),rt=et)},reset:function(){L=!1,ne=null,ce=null,Me=null,te=null,$=null,Ae=null,ke=null,rt=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,T=null,S=null,y=null,w=null,A=null,C=new Ve(0,0,0),I=0,M=!1,_=null,R=null,D=null,k=null,H=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Q=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(B)[1]),z=Q>=1):B.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),z=Q>=2);let ee=null,oe={},J=i.getParameter(i.SCISSOR_BOX),pe=i.getParameter(i.VIEWPORT),Ce=new at().fromArray(J),ye=new at().fromArray(pe);function Ie(L,ne,ce,Me){let te=new Uint8Array(4),$=i.createTexture();i.bindTexture(L,$),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ae=0;Ae<ce;Ae++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,te):i.texImage2D(ne+Ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,te);return $}let X={};X[i.TEXTURE_2D]=Ie(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=Ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=Ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=Ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(i.DEPTH_TEST),a.setFunc(gi),Re(!1),de(el),Z(i.CULL_FACE),We(Dn);function Z(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function he(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function me(L,ne){return u[L]!==ne?(i.bindFramebuffer(L,ne),u[L]=ne,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ne),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function ae(L,ne){let ce=p,Me=!1;if(L){ce=f.get(ne),ce===void 0&&(ce=[],f.set(ne,ce));let te=L.textures;if(ce.length!==te.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let $=0,Ae=te.length;$<Ae;$++)ce[$]=i.COLOR_ATTACHMENT0+$;ce.length=te.length,Me=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,Me=!0);Me&&i.drawBuffers(ce)}function De(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let st={[$n]:i.FUNC_ADD,[Bc]:i.FUNC_SUBTRACT,[zc]:i.FUNC_REVERSE_SUBTRACT};st[kc]=i.MIN,st[Vc]=i.MAX;let P={[Hc]:i.ZERO,[Gc]:i.ONE,[Wc]:i.SRC_COLOR,[Nr]:i.SRC_ALPHA,[$c]:i.SRC_ALPHA_SATURATE,[Zc]:i.DST_COLOR,[qc]:i.DST_ALPHA,[Xc]:i.ONE_MINUS_SRC_COLOR,[Fr]:i.ONE_MINUS_SRC_ALPHA,[Jc]:i.ONE_MINUS_DST_COLOR,[Yc]:i.ONE_MINUS_DST_ALPHA,[Kc]:i.CONSTANT_COLOR,[Qc]:i.ONE_MINUS_CONSTANT_COLOR,[jc]:i.CONSTANT_ALPHA,[eh]:i.ONE_MINUS_CONSTANT_ALPHA};function We(L,ne,ce,Me,te,$,Ae,ke,rt,et){if(L===Dn){v===!0&&(he(i.BLEND),v=!1);return}if(v===!1&&(Z(i.BLEND),v=!0),L!==Oc){if(L!==m||et!==M){if((d!==$n||y!==$n)&&(i.blendEquation(i.FUNC_ADD),d=$n,y=$n),et)switch(L){case mi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tl:i.blendFunc(i.ONE,i.ONE);break;case nl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case il:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case il:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}T=null,S=null,w=null,A=null,C.set(0,0,0),I=0,m=L,M=et}return}te=te||ne,$=$||ce,Ae=Ae||Me,(ne!==d||te!==y)&&(i.blendEquationSeparate(st[ne],st[te]),d=ne,y=te),(ce!==T||Me!==S||$!==w||Ae!==A)&&(i.blendFuncSeparate(P[ce],P[Me],P[$],P[Ae]),T=ce,S=Me,w=$,A=Ae),(ke.equals(C)===!1||rt!==I)&&(i.blendColor(ke.r,ke.g,ke.b,rt),C.copy(ke),I=rt),m=L,M=!1}function Te(L,ne){L.side===St?he(i.CULL_FACE):Z(i.CULL_FACE);let ce=L.side===Ut;ne&&(ce=!ce),Re(ce),L.blending===mi&&L.transparent===!1?We(Dn):We(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let Me=L.stencilWrite;o.setTest(Me),Me&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ge(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):he(i.SAMPLE_ALPHA_TO_COVERAGE)}function Re(L){_!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),_=L)}function de(L){L!==Uc?(Z(i.CULL_FACE),L!==R&&(L===el?i.cullFace(i.BACK):L===Nc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):he(i.CULL_FACE),R=L}function qe(L){L!==D&&(z&&i.lineWidth(L),D=L)}function ge(L,ne,ce){L?(Z(i.POLYGON_OFFSET_FILL),(k!==ne||H!==ce)&&(i.polygonOffset(ne,ce),k=ne,H=ce)):he(i.POLYGON_OFFSET_FILL)}function Be(L){L?Z(i.SCISSOR_TEST):he(i.SCISSOR_TEST)}function He(L){L===void 0&&(L=i.TEXTURE0+q-1),ee!==L&&(i.activeTexture(L),ee=L)}function Ye(L,ne,ce){ce===void 0&&(ee===null?ce=i.TEXTURE0+q-1:ce=ee);let Me=oe[ce];Me===void 0&&(Me={type:void 0,texture:void 0},oe[ce]=Me),(Me.type!==L||Me.texture!==ne)&&(ee!==ce&&(i.activeTexture(ce),ee=ce),i.bindTexture(L,ne||X[L]),Me.type=L,Me.texture=ne)}function E(){let L=oe[ee];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Y(){try{i.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{i.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function re(){try{i.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function we(){try{i.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ve(){try{i.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{i.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function le(L){Ce.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Ce.copy(L))}function Pe(L){ye.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ye.copy(L))}function Se(L,ne){let ce=l.get(ne);ce===void 0&&(ce=new WeakMap,l.set(ne,ce));let Me=ce.get(L);Me===void 0&&(Me=i.getUniformBlockIndex(ne,L.name),ce.set(L,Me))}function ue(L,ne){let Me=l.get(ne).get(L);c.get(ne)!==Me&&(i.uniformBlockBinding(ne,Me,L.__bindingPointIndex),c.set(ne,Me))}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ee=null,oe={},u={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,T=null,S=null,y=null,w=null,A=null,C=new Ve(0,0,0),I=0,M=!1,_=null,R=null,D=null,k=null,H=null,Ce.set(0,0,i.canvas.width,i.canvas.height),ye.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:he,bindFramebuffer:me,drawBuffers:ae,useProgram:De,setBlending:We,setMaterial:Te,setFlipSided:Re,setCullFace:de,setLineWidth:qe,setPolygonOffset:ge,setScissorTest:Be,activeTexture:He,bindTexture:Ye,unbindTexture:E,compressedTexImage2D:x,compressedTexImage3D:O,texImage2D:ve,texImage3D:j,updateUBOMapping:Se,uniformBlockBinding:ue,texStorage2D:re,texStorage3D:we,texSubImage2D:Y,texSubImage3D:K,compressedTexSubImage2D:W,compressedTexSubImage3D:Ee,scissor:le,viewport:Pe,reset:Ne}}function G0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Je,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,x){return p?new OffscreenCanvas(E,x):Ls("canvas")}function v(E,x,O){let Y=1,K=Ye(E);if((K.width>O||K.height>O)&&(Y=O/Math.max(K.width,K.height)),Y<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let W=Math.floor(Y*K.width),Ee=Math.floor(Y*K.height);u===void 0&&(u=g(W,Ee));let re=x?g(W,Ee):u;return re.width=W,re.height=Ee,re.getContext("2d").drawImage(E,0,0,W,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+W+"x"+Ee+")."),re}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),E;return E}function m(E){return E.generateMipmaps}function d(E){i.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(E,x,O,Y,K=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let W=x;if(x===i.RED&&(O===i.FLOAT&&(W=i.R32F),O===i.HALF_FLOAT&&(W=i.R16F),O===i.UNSIGNED_BYTE&&(W=i.R8)),x===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.R8UI),O===i.UNSIGNED_SHORT&&(W=i.R16UI),O===i.UNSIGNED_INT&&(W=i.R32UI),O===i.BYTE&&(W=i.R8I),O===i.SHORT&&(W=i.R16I),O===i.INT&&(W=i.R32I)),x===i.RG&&(O===i.FLOAT&&(W=i.RG32F),O===i.HALF_FLOAT&&(W=i.RG16F),O===i.UNSIGNED_BYTE&&(W=i.RG8)),x===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.RG8UI),O===i.UNSIGNED_SHORT&&(W=i.RG16UI),O===i.UNSIGNED_INT&&(W=i.RG32UI),O===i.BYTE&&(W=i.RG8I),O===i.SHORT&&(W=i.RG16I),O===i.INT&&(W=i.RG32I)),x===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.RGB8UI),O===i.UNSIGNED_SHORT&&(W=i.RGB16UI),O===i.UNSIGNED_INT&&(W=i.RGB32UI),O===i.BYTE&&(W=i.RGB8I),O===i.SHORT&&(W=i.RGB16I),O===i.INT&&(W=i.RGB32I)),x===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),O===i.UNSIGNED_INT&&(W=i.RGBA32UI),O===i.BYTE&&(W=i.RGBA8I),O===i.SHORT&&(W=i.RGBA16I),O===i.INT&&(W=i.RGBA32I)),x===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),x===i.RGBA){let Ee=K?Is:Ke.getTransfer(Y);O===i.FLOAT&&(W=i.RGBA32F),O===i.HALF_FLOAT&&(W=i.RGBA16F),O===i.UNSIGNED_BYTE&&(W=Ee===tt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function y(E,x){let O;return E?x===null||x===ti||x===hs?O=i.DEPTH24_STENCIL8:x===jt?O=i.DEPTH32F_STENCIL8:x===ls&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ti||x===hs?O=i.DEPTH_COMPONENT24:x===jt?O=i.DEPTH_COMPONENT32F:x===ls&&(O=i.DEPTH_COMPONENT16),O}function w(E,x){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ot&&E.minFilter!==an?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function A(E){let x=E.target;x.removeEventListener("dispose",A),I(x),x.isVideoTexture&&h.delete(x)}function C(E){let x=E.target;x.removeEventListener("dispose",C),_(x)}function I(E){let x=n.get(E);if(x.__webglInit===void 0)return;let O=E.source,Y=f.get(O);if(Y){let K=Y[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&M(E),Object.keys(Y).length===0&&f.delete(O)}n.remove(E)}function M(E){let x=n.get(E);i.deleteTexture(x.__webglTexture);let O=E.source,Y=f.get(O);delete Y[x.__cacheKey],a.memory.textures--}function _(E){let x=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let K=0;K<x.__webglFramebuffer[Y].length;K++)i.deleteFramebuffer(x.__webglFramebuffer[Y][K]);else i.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)i.deleteFramebuffer(x.__webglFramebuffer[Y]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let O=E.textures;for(let Y=0,K=O.length;Y<K;Y++){let W=n.get(O[Y]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),a.memory.textures--),n.remove(O[Y])}n.remove(E)}let R=0;function D(){R=0}function k(){let E=R;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),R+=1,E}function H(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function q(E,x){let O=n.get(E);if(E.isVideoTexture&&Be(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&O.__version!==E.version){let Y=E.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(O,E,x);return}}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+x)}function z(E,x){let O=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){X(O,E,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+x)}function Q(E,x){let O=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){X(O,E,x);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+x)}function B(E,x){let O=n.get(E);if(E.version>0&&O.__version!==E.version){Z(O,E,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+x)}let ee={[Zi]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[Or]:i.MIRRORED_REPEAT},oe={[Ot]:i.NEAREST,[uh]:i.NEAREST_MIPMAP_NEAREST,[Qs]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[ga]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},J={[mh]:i.NEVER,[Mh]:i.ALWAYS,[gh]:i.LESS,[pl]:i.LEQUAL,[_h]:i.EQUAL,[vh]:i.GEQUAL,[xh]:i.GREATER,[yh]:i.NOTEQUAL};function pe(E,x){if(x.type===jt&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===an||x.magFilter===ga||x.magFilter===Qs||x.magFilter===ei||x.minFilter===an||x.minFilter===ga||x.minFilter===Qs||x.minFilter===ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,ee[x.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ee[x.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,ee[x.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,oe[x.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,oe[x.minFilter]),x.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,J[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ot||x.minFilter!==Qs&&x.minFilter!==ei||x.type===jt&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Ce(E,x){let O=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",A));let Y=x.source,K=f.get(Y);K===void 0&&(K={},f.set(Y,K));let W=H(x);if(W!==E.__cacheKey){K[W]===void 0&&(K[W]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),K[W].usedTimes++;let Ee=K[E.__cacheKey];Ee!==void 0&&(K[E.__cacheKey].usedTimes--,Ee.usedTimes===0&&M(x)),E.__cacheKey=W,E.__webglTexture=K[W].texture}return O}function ye(E,x,O){return Math.floor(Math.floor(E/O)/x)}function Ie(E,x,O,Y){let W=E.updateRanges;if(W.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,O,Y,x.data);else{W.sort((j,le)=>j.start-le.start);let Ee=0;for(let j=1;j<W.length;j++){let le=W[Ee],Pe=W[j],Se=le.start+le.count,ue=ye(Pe.start,x.width,4),Ne=ye(le.start,x.width,4);Pe.start<=Se+1&&ue===Ne&&ye(Pe.start+Pe.count-1,x.width,4)===ue?le.count=Math.max(le.count,Pe.start+Pe.count-le.start):(++Ee,W[Ee]=Pe)}W.length=Ee+1;let re=i.getParameter(i.UNPACK_ROW_LENGTH),we=i.getParameter(i.UNPACK_SKIP_PIXELS),ve=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let j=0,le=W.length;j<le;j++){let Pe=W[j],Se=Math.floor(Pe.start/4),ue=Math.ceil(Pe.count/4),Ne=Se%x.width,L=Math.floor(Se/x.width),ne=ue,ce=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),t.texSubImage2D(i.TEXTURE_2D,0,Ne,L,ne,ce,O,Y,x.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,re),i.pixelStorei(i.UNPACK_SKIP_PIXELS,we),i.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function X(E,x,O){let Y=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=i.TEXTURE_3D);let K=Ce(E,x),W=x.source;t.bindTexture(Y,E.__webglTexture,i.TEXTURE0+O);let Ee=n.get(W);if(W.version!==Ee.__version||K===!0){t.activeTexture(i.TEXTURE0+O);let re=Ke.getPrimaries(Ke.workingColorSpace),we=x.colorSpace===Nn?null:Ke.getPrimaries(x.colorSpace),ve=x.colorSpace===Nn||re===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let j=v(x.image,!1,s.maxTextureSize);j=He(x,j);let le=r.convert(x.format,x.colorSpace),Pe=r.convert(x.type),Se=S(x.internalFormat,le,Pe,x.colorSpace,x.isVideoTexture);pe(Y,x);let ue,Ne=x.mipmaps,L=x.isVideoTexture!==!0,ne=Ee.__version===void 0||K===!0,ce=W.dataReady,Me=w(x,j);if(x.isDepthTexture)Se=y(x.format===us,x.type),ne&&(L?t.texStorage2D(i.TEXTURE_2D,1,Se,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,Se,j.width,j.height,0,le,Pe,null));else if(x.isDataTexture)if(Ne.length>0){L&&ne&&t.texStorage2D(i.TEXTURE_2D,Me,Se,Ne[0].width,Ne[0].height);for(let te=0,$=Ne.length;te<$;te++)ue=Ne[te],L?ce&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ue.width,ue.height,le,Pe,ue.data):t.texImage2D(i.TEXTURE_2D,te,Se,ue.width,ue.height,0,le,Pe,ue.data);x.generateMipmaps=!1}else L?(ne&&t.texStorage2D(i.TEXTURE_2D,Me,Se,j.width,j.height),ce&&Ie(x,j,le,Pe)):t.texImage2D(i.TEXTURE_2D,0,Se,j.width,j.height,0,le,Pe,j.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){L&&ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Se,Ne[0].width,Ne[0].height,j.depth);for(let te=0,$=Ne.length;te<$;te++)if(ue=Ne[te],x.format!==Yt)if(le!==null)if(L){if(ce)if(x.layerUpdates.size>0){let Ae=vl(ue.width,ue.height,x.format,x.type);for(let ke of x.layerUpdates){let rt=ue.data.subarray(ke*Ae/ue.data.BYTES_PER_ELEMENT,(ke+1)*Ae/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,ke,ue.width,ue.height,1,le,rt)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,ue.width,ue.height,j.depth,le,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,Se,ue.width,ue.height,j.depth,0,ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,ue.width,ue.height,j.depth,le,Pe,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,Se,ue.width,ue.height,j.depth,0,le,Pe,ue.data)}else{L&&ne&&t.texStorage2D(i.TEXTURE_2D,Me,Se,Ne[0].width,Ne[0].height);for(let te=0,$=Ne.length;te<$;te++)ue=Ne[te],x.format!==Yt?le!==null?L?ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,ue.width,ue.height,le,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,te,Se,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ce&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ue.width,ue.height,le,Pe,ue.data):t.texImage2D(i.TEXTURE_2D,te,Se,ue.width,ue.height,0,le,Pe,ue.data)}else if(x.isDataArrayTexture)if(L){if(ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Se,j.width,j.height,j.depth),ce)if(x.layerUpdates.size>0){let te=vl(j.width,j.height,x.format,x.type);for(let $ of x.layerUpdates){let Ae=j.data.subarray($*te/j.data.BYTES_PER_ELEMENT,($+1)*te/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,j.width,j.height,1,le,Pe,Ae)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,le,Pe,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Se,j.width,j.height,j.depth,0,le,Pe,j.data);else if(x.isData3DTexture)L?(ne&&t.texStorage3D(i.TEXTURE_3D,Me,Se,j.width,j.height,j.depth),ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,le,Pe,j.data)):t.texImage3D(i.TEXTURE_3D,0,Se,j.width,j.height,j.depth,0,le,Pe,j.data);else if(x.isFramebufferTexture){if(ne)if(L)t.texStorage2D(i.TEXTURE_2D,Me,Se,j.width,j.height);else{let te=j.width,$=j.height;for(let Ae=0;Ae<Me;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,Se,te,$,0,le,Pe,null),te>>=1,$>>=1}}else if(Ne.length>0){if(L&&ne){let te=Ye(Ne[0]);t.texStorage2D(i.TEXTURE_2D,Me,Se,te.width,te.height)}for(let te=0,$=Ne.length;te<$;te++)ue=Ne[te],L?ce&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,le,Pe,ue):t.texImage2D(i.TEXTURE_2D,te,Se,le,Pe,ue);x.generateMipmaps=!1}else if(L){if(ne){let te=Ye(j);t.texStorage2D(i.TEXTURE_2D,Me,Se,te.width,te.height)}ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le,Pe,j)}else t.texImage2D(i.TEXTURE_2D,0,Se,le,Pe,j);m(x)&&d(Y),Ee.__version=W.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function Z(E,x,O){if(x.image.length!==6)return;let Y=Ce(E,x),K=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+O);let W=n.get(K);if(K.version!==W.__version||Y===!0){t.activeTexture(i.TEXTURE0+O);let Ee=Ke.getPrimaries(Ke.workingColorSpace),re=x.colorSpace===Nn?null:Ke.getPrimaries(x.colorSpace),we=x.colorSpace===Nn||Ee===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let ve=x.isCompressedTexture||x.image[0].isCompressedTexture,j=x.image[0]&&x.image[0].isDataTexture,le=[];for(let $=0;$<6;$++)!ve&&!j?le[$]=v(x.image[$],!0,s.maxCubemapSize):le[$]=j?x.image[$].image:x.image[$],le[$]=He(x,le[$]);let Pe=le[0],Se=r.convert(x.format,x.colorSpace),ue=r.convert(x.type),Ne=S(x.internalFormat,Se,ue,x.colorSpace),L=x.isVideoTexture!==!0,ne=W.__version===void 0||Y===!0,ce=K.dataReady,Me=w(x,Pe);pe(i.TEXTURE_CUBE_MAP,x);let te;if(ve){L&&ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,Ne,Pe.width,Pe.height);for(let $=0;$<6;$++){te=le[$].mipmaps;for(let Ae=0;Ae<te.length;Ae++){let ke=te[Ae];x.format!==Yt?Se!==null?L?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae,0,0,ke.width,ke.height,Se,ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae,Ne,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae,0,0,ke.width,ke.height,Se,ue,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae,Ne,ke.width,ke.height,0,Se,ue,ke.data)}}}else{if(te=x.mipmaps,L&&ne){te.length>0&&Me++;let $=Ye(le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,Ne,$.width,$.height)}for(let $=0;$<6;$++)if(j){L?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,le[$].width,le[$].height,Se,ue,le[$].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ne,le[$].width,le[$].height,0,Se,ue,le[$].data);for(let Ae=0;Ae<te.length;Ae++){let rt=te[Ae].image[$].image;L?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae+1,0,0,rt.width,rt.height,Se,ue,rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae+1,Ne,rt.width,rt.height,0,Se,ue,rt.data)}}else{L?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Se,ue,le[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ne,Se,ue,le[$]);for(let Ae=0;Ae<te.length;Ae++){let ke=te[Ae];L?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae+1,0,0,Se,ue,ke.image[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae+1,Ne,Se,ue,ke.image[$])}}}m(x)&&d(i.TEXTURE_CUBE_MAP),W.__version=K.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function he(E,x,O,Y,K,W){let Ee=r.convert(O.format,O.colorSpace),re=r.convert(O.type),we=S(O.internalFormat,Ee,re,O.colorSpace),ve=n.get(x),j=n.get(O);if(j.__renderTarget=x,!ve.__hasExternalTextures){let le=Math.max(1,x.width>>W),Pe=Math.max(1,x.height>>W);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,W,we,le,Pe,x.depth,0,Ee,re,null):t.texImage2D(K,W,we,le,Pe,0,Ee,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),ge(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,K,j.__webglTexture,0,qe(x)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,K,j.__webglTexture,W),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(E,x,O){if(i.bindRenderbuffer(i.RENDERBUFFER,E),x.depthBuffer){let Y=x.depthTexture,K=Y&&Y.isDepthTexture?Y.type:null,W=y(x.stencilBuffer,K),Ee=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=qe(x);ge(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,W,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,W,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,W,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,E)}else{let Y=x.textures;for(let K=0;K<Y.length;K++){let W=Y[K],Ee=r.convert(W.format,W.colorSpace),re=r.convert(W.type),we=S(W.internalFormat,Ee,re,W.colorSpace),ve=qe(x);O&&ge(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,we,x.width,x.height):ge(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,we,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,we,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ae(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(x.depthTexture);Y.__renderTarget=x,(!Y.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),q(x.depthTexture,0);let K=Y.__webglTexture,W=qe(x);if(x.depthTexture.format===Ji)ge(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(x.depthTexture.format===us)ge(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function De(E){let x=n.get(E),O=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let Y=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Y){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Y.removeEventListener("dispose",K)};Y.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=Y}if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let Y=E.texture.mipmaps;Y&&Y.length>0?ae(x.__webglFramebuffer[0],E):ae(x.__webglFramebuffer,E)}else if(O){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]===void 0)x.__webglDepthbuffer[Y]=i.createRenderbuffer(),me(x.__webglDepthbuffer[Y],E,!1);else{let K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=x.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,W)}}else{let Y=E.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),me(x.__webglDepthbuffer,E,!1);else{let K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,W)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function st(E,x,O){let Y=n.get(E);x!==void 0&&he(Y.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&De(E)}function P(E){let x=E.texture,O=n.get(E),Y=n.get(x);E.addEventListener("dispose",C);let K=E.textures,W=E.isWebGLCubeRenderTarget===!0,Ee=K.length>1;if(Ee||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=x.version,a.memory.textures++),W){O.__webglFramebuffer=[];for(let re=0;re<6;re++)if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer[re]=[];for(let we=0;we<x.mipmaps.length;we++)O.__webglFramebuffer[re][we]=i.createFramebuffer()}else O.__webglFramebuffer[re]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer=[];for(let re=0;re<x.mipmaps.length;re++)O.__webglFramebuffer[re]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let re=0,we=K.length;re<we;re++){let ve=n.get(K[re]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&ge(E)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let re=0;re<K.length;re++){let we=K[re];O.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[re]);let ve=r.convert(we.format,we.colorSpace),j=r.convert(we.type),le=S(we.internalFormat,ve,j,we.colorSpace,E.isXRRenderTarget===!0),Pe=qe(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,le,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,O.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),me(O.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),pe(i.TEXTURE_CUBE_MAP,x);for(let re=0;re<6;re++)if(x.mipmaps&&x.mipmaps.length>0)for(let we=0;we<x.mipmaps.length;we++)he(O.__webglFramebuffer[re][we],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,we);else he(O.__webglFramebuffer[re],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);m(x)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let re=0,we=K.length;re<we;re++){let ve=K[re],j=n.get(ve),le=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(le=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,j.__webglTexture),pe(le,ve),he(O.__webglFramebuffer,E,ve,i.COLOR_ATTACHMENT0+re,le,0),m(ve)&&d(le)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(re=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,Y.__webglTexture),pe(re,x),x.mipmaps&&x.mipmaps.length>0)for(let we=0;we<x.mipmaps.length;we++)he(O.__webglFramebuffer[we],E,x,i.COLOR_ATTACHMENT0,re,we);else he(O.__webglFramebuffer,E,x,i.COLOR_ATTACHMENT0,re,0);m(x)&&d(re),t.unbindTexture()}E.depthBuffer&&De(E)}function We(E){let x=E.textures;for(let O=0,Y=x.length;O<Y;O++){let K=x[O];if(m(K)){let W=T(E),Ee=n.get(K).__webglTexture;t.bindTexture(W,Ee),d(W),t.unbindTexture()}}}let Te=[],Re=[];function de(E){if(E.samples>0){if(ge(E)===!1){let x=E.textures,O=E.width,Y=E.height,K=i.COLOR_BUFFER_BIT,W=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(E),re=x.length>1;if(re)for(let ve=0;ve<x.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let we=E.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let ve=0;ve<x.length;ve++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[ve]);let j=n.get(x[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,j,0)}i.blitFramebuffer(0,0,O,Y,0,0,O,Y,K,i.NEAREST),c===!0&&(Te.length=0,Re.length=0,Te.push(i.COLOR_ATTACHMENT0+ve),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Te.push(W),Re.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Re)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let ve=0;ve<x.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[ve]);let j=n.get(x[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,j,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let x=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function qe(E){return Math.min(s.maxSamples,E.samples)}function ge(E){let x=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Be(E){let x=a.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function He(E,x){let O=E.colorSpace,Y=E.format,K=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||O!==_i&&O!==Nn&&(Ke.getTransfer(O)===tt?(Y!==Yt||K!==hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),x}function Ye(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=D,this.setTexture2D=q,this.setTexture2DArray=z,this.setTexture3D=Q,this.setTextureCube=B,this.rebindTextures=st,this.setupRenderTarget=P,this.updateRenderTargetMipmap=We,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=he,this.useMultisampledRTT=ge}function W0(i,e){function t(n,s=Nn){let r,a=Ke.getTransfer(s);if(n===hn)return i.UNSIGNED_BYTE;if(n===xa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ya)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ll)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===al)return i.BYTE;if(n===ol)return i.SHORT;if(n===ls)return i.UNSIGNED_SHORT;if(n===_a)return i.INT;if(n===ti)return i.UNSIGNED_INT;if(n===jt)return i.FLOAT;if(n===cs)return i.HALF_FLOAT;if(n===hl)return i.ALPHA;if(n===ul)return i.RGB;if(n===Yt)return i.RGBA;if(n===Ji)return i.DEPTH_COMPONENT;if(n===us)return i.DEPTH_STENCIL;if(n===va)return i.RED;if(n===Ma)return i.RED_INTEGER;if(n===dl)return i.RG;if(n===Sa)return i.RG_INTEGER;if(n===ba)return i.RGBA_INTEGER;if(n===js||n===er||n===tr||n===nr)if(a===tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===js)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===js)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ta||n===Ea||n===wa||n===Aa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ta)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ea)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Aa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ca||n===Ra||n===Ia)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ca||n===Ra)return a===tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ia)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Pa||n===La||n===Da||n===Ua||n===Na||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Va||n===Ha||n===Ga||n===Wa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pa)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===La)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Da)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ua)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Na)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fa)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oa)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ba)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===za)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ka)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Va)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ha)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ga)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wa)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xa||n===qa||n===Ya)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Xa)return a===tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ya)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Za||n===Ja||n===$a||n===Ka)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Za)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ja)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ka)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var X0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q0=`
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

}`,Dl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Xs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Wt({vertexShader:X0,fragmentShader:q0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new Xt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ul=class extends Pn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,g=null,v=typeof XRWebGLBinding<"u",m=new Dl,d={},T=t.getContextAttributes(),S=null,y=null,w=[],A=[],C=new Je,I=null,M=new At;M.viewport=new at;let _=new At;_.viewport=new at;let R=[M,_],D=new aa,k=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Z=w[X];return Z===void 0&&(Z=new ji,w[X]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(X){let Z=w[X];return Z===void 0&&(Z=new ji,w[X]=Z),Z.getGripSpace()},this.getHand=function(X){let Z=w[X];return Z===void 0&&(Z=new ji,w[X]=Z),Z.getHandSpace()};function q(X){let Z=A.indexOf(X.inputSource);if(Z===-1)return;let he=w[Z];he!==void 0&&(he.update(X.inputSource,X.frame,l||a),he.dispatchEvent({type:X.type,data:X.inputSource}))}function z(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Q);for(let X=0;X<w.length;X++){let Z=A[X];Z!==null&&(A[X]=null,w[X].disconnect(Z))}k=null,H=null,m.reset();for(let X in d)delete d[X];e.setRenderTarget(S),p=null,f=null,u=null,s=null,y=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Q),T.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,me=null,ae=null;T.depth&&(ae=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=T.stencil?us:Ji,me=T.stencil?hs:ti);let De={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(De),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Qt(f.textureWidth,f.textureHeight,{format:Yt,type:hn,depthTexture:new yi(f.textureWidth,f.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let he={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Qt(p.framebufferWidth,p.framebufferHeight,{format:Yt,type:hn,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ie.setContext(s),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(X){for(let Z=0;Z<X.removed.length;Z++){let he=X.removed[Z],me=A.indexOf(he);me>=0&&(A[me]=null,w[me].disconnect(he))}for(let Z=0;Z<X.added.length;Z++){let he=X.added[Z],me=A.indexOf(he);if(me===-1){for(let De=0;De<w.length;De++)if(De>=A.length){A.push(he),me=De;break}else if(A[De]===null){A[De]=he,me=De;break}if(me===-1)break}let ae=w[me];ae&&ae.connect(he)}}let B=new U,ee=new U;function oe(X,Z,he){B.setFromMatrixPosition(Z.matrixWorld),ee.setFromMatrixPosition(he.matrixWorld);let me=B.distanceTo(ee),ae=Z.projectionMatrix.elements,De=he.projectionMatrix.elements,st=ae[14]/(ae[10]-1),P=ae[14]/(ae[10]+1),We=(ae[9]+1)/ae[5],Te=(ae[9]-1)/ae[5],Re=(ae[8]-1)/ae[0],de=(De[8]+1)/De[0],qe=st*Re,ge=st*de,Be=me/(-Re+de),He=Be*-Re;if(Z.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(He),X.translateZ(Be),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ae[10]===-1)X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let Ye=st+Be,E=P+Be,x=qe-He,O=ge+(me-He),Y=We*P/E*Ye,K=Te*P/E*Ye;X.projectionMatrix.makePerspective(x,O,Y,K,Ye,E),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function J(X,Z){Z===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Z.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Z=X.near,he=X.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(he=m.depthFar)),D.near=_.near=M.near=Z,D.far=_.far=M.far=he,(k!==D.near||H!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,H=D.far),D.layers.mask=X.layers.mask|6,M.layers.mask=D.layers.mask&3,_.layers.mask=D.layers.mask&5;let me=X.parent,ae=D.cameras;J(D,me);for(let De=0;De<ae.length;De++)J(ae[De],me);ae.length===2?oe(D,M,_):D.projectionMatrix.copy(M.projectionMatrix),pe(X,D,me)};function pe(X,Z,he){he===null?X.matrix.copy(Z.matrixWorld):(X.matrix.copy(he.matrixWorld),X.matrix.invert(),X.matrix.multiply(Z.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=zr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(X){return d[X]};let Ce=null;function ye(X,Z){if(h=Z.getViewerPose(l||a),g=Z,h!==null){let he=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let me=!1;he.length!==D.cameras.length&&(D.cameras.length=0,me=!0);for(let P=0;P<he.length;P++){let We=he[P],Te=null;if(p!==null)Te=p.getViewport(We);else{let de=u.getViewSubImage(f,We);Te=de.viewport,P===0&&(e.setRenderTargetTextures(y,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(y))}let Re=R[P];Re===void 0&&(Re=new At,Re.layers.enable(P),Re.viewport=new at,R[P]=Re),Re.matrix.fromArray(We.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(We.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(Te.x,Te.y,Te.width,Te.height),P===0&&(D.matrix.copy(Re.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),me===!0&&D.cameras.push(Re)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let P=u.getDepthInformation(he[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(ae&&ae.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let P=0;P<he.length;P++){let We=he[P].camera;if(We){let Te=d[We];Te||(Te=new Xs,d[We]=Te);let Re=u.getCameraImage(We);Te.sourceTexture=Re}}}}for(let he=0;he<w.length;he++){let me=A[he],ae=w[he];me!==null&&ae!==void 0&&ae.update(me,Z,l||a)}Ce&&Ce(X,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}let Ie=new $h;Ie.setAnimationLoop(ye),this.setAnimationLoop=function(X){Ce=X},this.dispose=function(){}}},wi=new Gt,Y0=new Xe;function Z0(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,_l(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,T,S,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,y)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,T,S):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ut&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ut&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let T=e.get(d),S=T.envMap,y=T.envMapRotation;S&&(m.envMap.value=S,wi.copy(y),wi.x*=-1,wi.y*=-1,wi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),m.envMapRotation.value.setFromMatrix4(Y0.makeRotationFromEuler(wi)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,T,S){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*T,m.scale.value=S*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,T){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ut&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let T=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function J0(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,S){let y=S.program;n.uniformBlockBinding(T,y)}function l(T,S){let y=s[T.id];y===void 0&&(g(T),y=h(T),s[T.id]=y,T.addEventListener("dispose",m));let w=S.program;n.updateUBOMapping(T,w);let A=e.render.frame;r[T.id]!==A&&(f(T),r[T.id]=A)}function h(T){let S=u();T.__bindingPointIndex=S;let y=i.createBuffer(),w=T.__size,A=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,y),y}function u(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){let S=s[T.id],y=T.uniforms,w=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let A=0,C=y.length;A<C;A++){let I=Array.isArray(y[A])?y[A]:[y[A]];for(let M=0,_=I.length;M<_;M++){let R=I[M];if(p(R,A,M,w)===!0){let D=R.__offset,k=Array.isArray(R.value)?R.value:[R.value],H=0;for(let q=0;q<k.length;q++){let z=k[q],Q=v(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,D+H,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,H),H+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(T,S,y,w){let A=T.value,C=S+"_"+y;if(w[C]===void 0)return typeof A=="number"||typeof A=="boolean"?w[C]=A:w[C]=A.clone(),!0;{let I=w[C];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return w[C]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function g(T){let S=T.uniforms,y=0,w=16;for(let C=0,I=S.length;C<I;C++){let M=Array.isArray(S[C])?S[C]:[S[C]];for(let _=0,R=M.length;_<R;_++){let D=M[_],k=Array.isArray(D.value)?D.value:[D.value];for(let H=0,q=k.length;H<q;H++){let z=k[H],Q=v(z),B=y%w,ee=B%Q.boundary,oe=B+ee;y+=ee,oe!==0&&w-oe<Q.storage&&(y+=w-oe),D.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=Q.storage}}}let A=y%w;return A>0&&(y+=w-A),T.__size=y,T.__cache={},this}function v(T){let S={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(S.boundary=4,S.storage=4):T.isVector2?(S.boundary=8,S.storage=8):T.isVector3||T.isColor?(S.boundary=16,S.storage=12):T.isVector4?(S.boundary=16,S.storage=16):T.isMatrix3?(S.boundary=48,S.storage=48):T.isMatrix4?(S.boundary=64,S.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),S}function m(T){let S=T.target;S.removeEventListener("dispose",m);let y=a.indexOf(S.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let T in s)i.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:c,update:l,dispose:d}}var no=class{constructor(e={}){let{canvas:t=Sh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,T=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1;this._outputColorSpace=Lt;let A=0,C=0,I=null,M=-1,_=null,R=new at,D=new at,k=null,H=new Ve(0),q=0,z=t.width,Q=t.height,B=1,ee=null,oe=null,J=new at(0,0,z,Q),pe=new at(0,0,z,Q),Ce=!1,ye=new is,Ie=!1,X=!1,Z=new Xe,he=new U,me=new at,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function st(){return I===null?B:1}let P=n;function We(b,N){return t.getContext(b,N)}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",te,!1),P===null){let N="webgl2";if(P=We(N,b),P===null)throw We(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Te,Re,de,qe,ge,Be,He,Ye,E,x,O,Y,K,W,Ee,re,we,ve,j,le,Pe,Se,ue,Ne;function L(){Te=new f1(P),Te.init(),Se=new W0(P,Te),Re=new a1(P,Te,e,Se),de=new H0(P,Te),Re.reversedDepthBuffer&&f&&de.buffers.depth.setReversed(!0),qe=new g1(P),ge=new R0,Be=new G0(P,Te,de,ge,Re,Se,qe),He=new l1(y),Ye=new d1(y),E=new Md(P),ue=new s1(P,E),x=new p1(P,E,qe,ue),O=new x1(P,x,E,qe),j=new _1(P,Re,Be),re=new o1(ge),Y=new C0(y,He,Ye,Te,Re,ue,re),K=new Z0(y,ge),W=new P0,Ee=new O0(Te),ve=new i1(y,He,Ye,de,O,p,c),we=new k0(y,O,Re),Ne=new J0(P,qe,Re,de),le=new r1(P,Te,qe),Pe=new m1(P,Te,qe),qe.programs=Y.programs,y.capabilities=Re,y.extensions=Te,y.properties=ge,y.renderLists=W,y.shadowMap=we,y.state=de,y.info=qe}L();let ne=new Ul(y,P);this.xr=ne,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let b=Te.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Te.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(b){b!==void 0&&(B=b,this.setSize(z,Q,!1))},this.getSize=function(b){return b.set(z,Q)},this.setSize=function(b,N,V=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=b,Q=N,t.width=Math.floor(b*B),t.height=Math.floor(N*B),V===!0&&(t.style.width=b+"px",t.style.height=N+"px"),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(z*B,Q*B).floor()},this.setDrawingBufferSize=function(b,N,V){z=b,Q=N,B=V,t.width=Math.floor(b*V),t.height=Math.floor(N*V),this.setViewport(0,0,b,N)},this.getCurrentViewport=function(b){return b.copy(R)},this.getViewport=function(b){return b.copy(J)},this.setViewport=function(b,N,V,G){b.isVector4?J.set(b.x,b.y,b.z,b.w):J.set(b,N,V,G),de.viewport(R.copy(J).multiplyScalar(B).round())},this.getScissor=function(b){return b.copy(pe)},this.setScissor=function(b,N,V,G){b.isVector4?pe.set(b.x,b.y,b.z,b.w):pe.set(b,N,V,G),de.scissor(D.copy(pe).multiplyScalar(B).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(b){de.setScissorTest(Ce=b)},this.setOpaqueSort=function(b){ee=b},this.setTransparentSort=function(b){oe=b},this.getClearColor=function(b){return b.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,V=!0){let G=0;if(b){let F=!1;if(I!==null){let ie=I.texture.format;F=ie===ba||ie===Sa||ie===Ma}if(F){let ie=I.texture.type,_e=ie===hn||ie===ti||ie===ls||ie===hs||ie===xa||ie===ya,be=ve.getClearColor(),xe=ve.getClearAlpha(),Fe=be.r,Oe=be.g,Le=be.b;_e?(g[0]=Fe,g[1]=Oe,g[2]=Le,g[3]=xe,P.clearBufferuiv(P.COLOR,0,g)):(v[0]=Fe,v[1]=Oe,v[2]=Le,v[3]=xe,P.clearBufferiv(P.COLOR,0,v))}else G|=P.COLOR_BUFFER_BIT}N&&(G|=P.DEPTH_BUFFER_BIT),V&&(G|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",te,!1),ve.dispose(),W.dispose(),Ee.dispose(),ge.dispose(),He.dispose(),Ye.dispose(),O.dispose(),ue.dispose(),Ne.dispose(),Y.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",fn),ne.removeEventListener("sessionend",Kl),li.stop()};function ce(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let b=qe.autoReset,N=we.enabled,V=we.autoUpdate,G=we.needsUpdate,F=we.type;L(),qe.autoReset=b,we.enabled=N,we.autoUpdate=V,we.needsUpdate=G,we.type=F}function te(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function $(b){let N=b.target;N.removeEventListener("dispose",$),Ae(N)}function Ae(b){ke(b),ge.remove(b)}function ke(b){let N=ge.get(b).programs;N!==void 0&&(N.forEach(function(V){Y.releaseProgram(V)}),b.isShaderMaterial&&Y.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,V,G,F,ie){N===null&&(N=ae);let _e=F.isMesh&&F.matrixWorld.determinant()<0,be=Cu(b,N,V,G,F);de.setMaterial(G,_e);let xe=V.index,Fe=1;if(G.wireframe===!0){if(xe=x.getWireframeAttribute(V),xe===void 0)return;Fe=2}let Oe=V.drawRange,Le=V.attributes.position,Ze=Oe.start*Fe,nt=(Oe.start+Oe.count)*Fe;ie!==null&&(Ze=Math.max(Ze,ie.start*Fe),nt=Math.min(nt,(ie.start+ie.count)*Fe)),xe!==null?(Ze=Math.max(Ze,0),nt=Math.min(nt,xe.count)):Le!=null&&(Ze=Math.max(Ze,0),nt=Math.min(nt,Le.count));let pt=nt-Ze;if(pt<0||pt===1/0)return;ue.setup(F,G,be,V,xe);let lt,it=le;if(xe!==null&&(lt=E.get(xe),it=Pe,it.setIndex(lt)),F.isMesh)G.wireframe===!0?(de.setLineWidth(G.wireframeLinewidth*st()),it.setMode(P.LINES)):it.setMode(P.TRIANGLES);else if(F.isLine){let Ue=G.linewidth;Ue===void 0&&(Ue=1),de.setLineWidth(Ue*st()),F.isLineSegments?it.setMode(P.LINES):F.isLineLoop?it.setMode(P.LINE_LOOP):it.setMode(P.LINE_STRIP)}else F.isPoints?it.setMode(P.POINTS):F.isSprite&&it.setMode(P.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)$i("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),it.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Te.get("WEBGL_multi_draw"))it.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ue=F._multiDrawStarts,ut=F._multiDrawCounts,Qe=F._multiDrawCount,zt=xe?E.get(xe).bytesPerElement:1,Di=ge.get(G).currentProgram.getUniforms();for(let kt=0;kt<Qe;kt++)Di.setValue(P,"_gl_DrawID",kt),it.render(Ue[kt]/zt,ut[kt])}else if(F.isInstancedMesh)it.renderInstances(Ze,pt,F.count);else if(V.isInstancedBufferGeometry){let Ue=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,ut=Math.min(V.instanceCount,Ue);it.renderInstances(Ze,pt,ut)}else it.render(Ze,pt)};function rt(b,N,V){b.transparent===!0&&b.side===St&&b.forceSinglePass===!1?(b.side=Ut,b.needsUpdate=!0,ur(b,N,V),b.side=In,b.needsUpdate=!0,ur(b,N,V),b.side=St):ur(b,N,V)}this.compile=function(b,N,V=null){V===null&&(V=b),d=Ee.get(V),d.init(N),S.push(d),V.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),b!==V&&b.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),d.setupLights();let G=new Set;return b.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ie=F.material;if(ie)if(Array.isArray(ie))for(let _e=0;_e<ie.length;_e++){let be=ie[_e];rt(be,V,F),G.add(be)}else rt(ie,V,F),G.add(ie)}),d=S.pop(),G},this.compileAsync=function(b,N,V=null){let G=this.compile(b,N,V);return new Promise(F=>{function ie(){if(G.forEach(function(_e){ge.get(_e).currentProgram.isReady()&&G.delete(_e)}),G.size===0){F(b);return}setTimeout(ie,10)}Te.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let et=null;function Sn(b){et&&et(b)}function fn(){li.stop()}function Kl(){li.start()}let li=new $h;li.setAnimationLoop(Sn),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(b){et=b,ne.setAnimationLoop(b),b===null?li.stop():li.start()},ne.addEventListener("sessionstart",fn),ne.addEventListener("sessionend",Kl),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(N),N=ne.getCamera()),b.isScene===!0&&b.onBeforeRender(y,b,N,I),d=Ee.get(b,S.length),d.init(N),S.push(d),Z.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),ye.setFromProjectionMatrix(Z,rn,N.reversedDepth),X=this.localClippingEnabled,Ie=re.init(this.clippingPlanes,X),m=W.get(b,T.length),m.init(),T.push(m),ne.enabled===!0&&ne.isPresenting===!0){let ie=y.xr.getDepthSensingMesh();ie!==null&&go(ie,N,-1/0,y.sortObjects)}go(b,N,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ee,oe),De=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,De&&ve.addToRenderList(m,b),this.info.render.frame++,Ie===!0&&re.beginShadows();let V=d.state.shadowsArray;we.render(V,b,N),Ie===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,F=m.transmissive;if(d.setupLights(),N.isArrayCamera){let ie=N.cameras;if(F.length>0)for(let _e=0,be=ie.length;_e<be;_e++){let xe=ie[_e];jl(G,F,b,xe)}De&&ve.render(b);for(let _e=0,be=ie.length;_e<be;_e++){let xe=ie[_e];Ql(m,b,xe,xe.viewport)}}else F.length>0&&jl(G,F,b,N),De&&ve.render(b),Ql(m,b,N);I!==null&&C===0&&(Be.updateMultisampleRenderTarget(I),Be.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(y,b,N),ue.resetDefaultState(),M=-1,_=null,S.pop(),S.length>0?(d=S[S.length-1],Ie===!0&&re.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function go(b,N,V,G){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)V=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)d.pushLight(b),b.castShadow&&d.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ye.intersectsSprite(b)){G&&me.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Z);let _e=O.update(b),be=b.material;be.visible&&m.push(b,_e,be,V,me.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ye.intersectsObject(b))){let _e=O.update(b),be=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),me.copy(b.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),me.copy(_e.boundingSphere.center)),me.applyMatrix4(b.matrixWorld).applyMatrix4(Z)),Array.isArray(be)){let xe=_e.groups;for(let Fe=0,Oe=xe.length;Fe<Oe;Fe++){let Le=xe[Fe],Ze=be[Le.materialIndex];Ze&&Ze.visible&&m.push(b,_e,Ze,V,me.z,Le)}}else be.visible&&m.push(b,_e,be,V,me.z,null)}}let ie=b.children;for(let _e=0,be=ie.length;_e<be;_e++)go(ie[_e],N,V,G)}function Ql(b,N,V,G){let F=b.opaque,ie=b.transmissive,_e=b.transparent;d.setupLightsView(V),Ie===!0&&re.setGlobalState(y.clippingPlanes,V),G&&de.viewport(R.copy(G)),F.length>0&&hr(F,N,V),ie.length>0&&hr(ie,N,V),_e.length>0&&hr(_e,N,V),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function jl(b,N,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[G.id]===void 0&&(d.state.transmissionRenderTarget[G.id]=new Qt(1,1,{generateMipmaps:!0,type:Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float")?cs:hn,minFilter:ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));let ie=d.state.transmissionRenderTarget[G.id],_e=G.viewport||R;ie.setSize(_e.z*y.transmissionResolutionScale,_e.w*y.transmissionResolutionScale);let be=y.getRenderTarget(),xe=y.getActiveCubeFace(),Fe=y.getActiveMipmapLevel();y.setRenderTarget(ie),y.getClearColor(H),q=y.getClearAlpha(),q<1&&y.setClearColor(16777215,.5),y.clear(),De&&ve.render(V);let Oe=y.toneMapping;y.toneMapping=Un;let Le=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),d.setupLightsView(G),Ie===!0&&re.setGlobalState(y.clippingPlanes,G),hr(b,V,G),Be.updateMultisampleRenderTarget(ie),Be.updateRenderTargetMipmap(ie),Te.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let nt=0,pt=N.length;nt<pt;nt++){let lt=N[nt],it=lt.object,Ue=lt.geometry,ut=lt.material,Qe=lt.group;if(ut.side===St&&it.layers.test(G.layers)){let zt=ut.side;ut.side=Ut,ut.needsUpdate=!0,ec(it,V,G,Ue,ut,Qe),ut.side=zt,ut.needsUpdate=!0,Ze=!0}}Ze===!0&&(Be.updateMultisampleRenderTarget(ie),Be.updateRenderTargetMipmap(ie))}y.setRenderTarget(be,xe,Fe),y.setClearColor(H,q),Le!==void 0&&(G.viewport=Le),y.toneMapping=Oe}function hr(b,N,V){let G=N.isScene===!0?N.overrideMaterial:null;for(let F=0,ie=b.length;F<ie;F++){let _e=b[F],be=_e.object,xe=_e.geometry,Fe=_e.group,Oe=_e.material;Oe.allowOverride===!0&&G!==null&&(Oe=G),be.layers.test(V.layers)&&ec(be,N,V,xe,Oe,Fe)}}function ec(b,N,V,G,F,ie){b.onBeforeRender(y,N,V,G,F,ie),b.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),F.onBeforeRender(y,N,V,G,b,ie),F.transparent===!0&&F.side===St&&F.forceSinglePass===!1?(F.side=Ut,F.needsUpdate=!0,y.renderBufferDirect(V,N,G,F,b,ie),F.side=In,F.needsUpdate=!0,y.renderBufferDirect(V,N,G,F,b,ie),F.side=St):y.renderBufferDirect(V,N,G,F,b,ie),b.onAfterRender(y,N,V,G,F,ie)}function ur(b,N,V){N.isScene!==!0&&(N=ae);let G=ge.get(b),F=d.state.lights,ie=d.state.shadowsArray,_e=F.state.version,be=Y.getParameters(b,F.state,ie,N,V),xe=Y.getProgramCacheKey(be),Fe=G.programs;G.environment=b.isMeshStandardMaterial?N.environment:null,G.fog=N.fog,G.envMap=(b.isMeshStandardMaterial?Ye:He).get(b.envMap||G.environment),G.envMapRotation=G.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Fe===void 0&&(b.addEventListener("dispose",$),Fe=new Map,G.programs=Fe);let Oe=Fe.get(xe);if(Oe!==void 0){if(G.currentProgram===Oe&&G.lightsStateVersion===_e)return nc(b,be),Oe}else be.uniforms=Y.getUniforms(b),b.onBeforeCompile(be,y),Oe=Y.acquireProgram(be,xe),Fe.set(xe,Oe),G.uniforms=be.uniforms;let Le=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Le.clippingPlanes=re.uniform),nc(b,be),G.needsLights=Iu(b),G.lightsStateVersion=_e,G.needsLights&&(Le.ambientLightColor.value=F.state.ambient,Le.lightProbe.value=F.state.probe,Le.directionalLights.value=F.state.directional,Le.directionalLightShadows.value=F.state.directionalShadow,Le.spotLights.value=F.state.spot,Le.spotLightShadows.value=F.state.spotShadow,Le.rectAreaLights.value=F.state.rectArea,Le.ltc_1.value=F.state.rectAreaLTC1,Le.ltc_2.value=F.state.rectAreaLTC2,Le.pointLights.value=F.state.point,Le.pointLightShadows.value=F.state.pointShadow,Le.hemisphereLights.value=F.state.hemi,Le.directionalShadowMap.value=F.state.directionalShadowMap,Le.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Le.spotShadowMap.value=F.state.spotShadowMap,Le.spotLightMatrix.value=F.state.spotLightMatrix,Le.spotLightMap.value=F.state.spotLightMap,Le.pointShadowMap.value=F.state.pointShadowMap,Le.pointShadowMatrix.value=F.state.pointShadowMatrix),G.currentProgram=Oe,G.uniformsList=null,Oe}function tc(b){if(b.uniformsList===null){let N=b.currentProgram.getUniforms();b.uniformsList=ms.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function nc(b,N){let V=ge.get(b);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function Cu(b,N,V,G,F){N.isScene!==!0&&(N=ae),Be.resetTextureUnits();let ie=N.fog,_e=G.isMeshStandardMaterial?N.environment:null,be=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:_i,xe=(G.isMeshStandardMaterial?Ye:He).get(G.envMap||_e),Fe=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Oe=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Le=!!V.morphAttributes.position,Ze=!!V.morphAttributes.normal,nt=!!V.morphAttributes.color,pt=Un;G.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(pt=y.toneMapping);let lt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,it=lt!==void 0?lt.length:0,Ue=ge.get(G),ut=d.state.lights;if(Ie===!0&&(X===!0||b!==_)){let Pt=b===_&&G.id===M;re.setState(G,b,Pt)}let Qe=!1;G.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==ut.state.version||Ue.outputColorSpace!==be||F.isBatchedMesh&&Ue.batching===!1||!F.isBatchedMesh&&Ue.batching===!0||F.isBatchedMesh&&Ue.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ue.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ue.instancing===!1||!F.isInstancedMesh&&Ue.instancing===!0||F.isSkinnedMesh&&Ue.skinning===!1||!F.isSkinnedMesh&&Ue.skinning===!0||F.isInstancedMesh&&Ue.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ue.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ue.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ue.instancingMorph===!1&&F.morphTexture!==null||Ue.envMap!==xe||G.fog===!0&&Ue.fog!==ie||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==re.numPlanes||Ue.numIntersection!==re.numIntersection)||Ue.vertexAlphas!==Fe||Ue.vertexTangents!==Oe||Ue.morphTargets!==Le||Ue.morphNormals!==Ze||Ue.morphColors!==nt||Ue.toneMapping!==pt||Ue.morphTargetsCount!==it)&&(Qe=!0):(Qe=!0,Ue.__version=G.version);let zt=Ue.currentProgram;Qe===!0&&(zt=ur(G,N,F));let Di=!1,kt=!1,vs=!1,dt=zt.getUniforms(),Jt=Ue.uniforms;if(de.useProgram(zt.program)&&(Di=!0,kt=!0,vs=!0),G.id!==M&&(M=G.id,kt=!0),Di||_!==b){de.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),dt.setValue(P,"projectionMatrix",b.projectionMatrix),dt.setValue(P,"viewMatrix",b.matrixWorldInverse);let Nt=dt.map.cameraPosition;Nt!==void 0&&Nt.setValue(P,he.setFromMatrixPosition(b.matrixWorld)),Re.logarithmicDepthBuffer&&dt.setValue(P,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&dt.setValue(P,"isOrthographic",b.isOrthographicCamera===!0),_!==b&&(_=b,kt=!0,vs=!0)}if(F.isSkinnedMesh){dt.setOptional(P,F,"bindMatrix"),dt.setOptional(P,F,"bindMatrixInverse");let Pt=F.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),dt.setValue(P,"boneTexture",Pt.boneTexture,Be))}F.isBatchedMesh&&(dt.setOptional(P,F,"batchingTexture"),dt.setValue(P,"batchingTexture",F._matricesTexture,Be),dt.setOptional(P,F,"batchingIdTexture"),dt.setValue(P,"batchingIdTexture",F._indirectTexture,Be),dt.setOptional(P,F,"batchingColorTexture"),F._colorsTexture!==null&&dt.setValue(P,"batchingColorTexture",F._colorsTexture,Be));let $t=V.morphAttributes;if(($t.position!==void 0||$t.normal!==void 0||$t.color!==void 0)&&j.update(F,V,zt),(kt||Ue.receiveShadow!==F.receiveShadow)&&(Ue.receiveShadow=F.receiveShadow,dt.setValue(P,"receiveShadow",F.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Jt.envMap.value=xe,Jt.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&N.environment!==null&&(Jt.envMapIntensity.value=N.environmentIntensity),kt&&(dt.setValue(P,"toneMappingExposure",y.toneMappingExposure),Ue.needsLights&&Ru(Jt,vs),ie&&G.fog===!0&&K.refreshFogUniforms(Jt,ie),K.refreshMaterialUniforms(Jt,G,B,Q,d.state.transmissionRenderTarget[b.id]),ms.upload(P,tc(Ue),Jt,Be)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ms.upload(P,tc(Ue),Jt,Be),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&dt.setValue(P,"center",F.center),dt.setValue(P,"modelViewMatrix",F.modelViewMatrix),dt.setValue(P,"normalMatrix",F.normalMatrix),dt.setValue(P,"modelMatrix",F.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Pt=G.uniformsGroups;for(let Nt=0,_o=Pt.length;Nt<_o;Nt++){let ci=Pt[Nt];Ne.update(ci,zt),Ne.bind(ci,zt)}}return zt}function Ru(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function Iu(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,N,V){let G=ge.get(b);G.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),ge.get(b.texture).__webglTexture=N,ge.get(b.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){let V=ge.get(b);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0};let Pu=P.createFramebuffer();this.setRenderTarget=function(b,N=0,V=0){I=b,A=N,C=V;let G=!0,F=null,ie=!1,_e=!1;if(b){let xe=ge.get(b);if(xe.__useDefaultFramebuffer!==void 0)de.bindFramebuffer(P.FRAMEBUFFER,null),G=!1;else if(xe.__webglFramebuffer===void 0)Be.setupRenderTarget(b);else if(xe.__hasExternalTextures)Be.rebindTextures(b,ge.get(b.texture).__webglTexture,ge.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Le=b.depthTexture;if(xe.__boundDepthTexture!==Le){if(Le!==null&&ge.has(Le)&&(b.width!==Le.image.width||b.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(b)}}let Fe=b.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(_e=!0);let Oe=ge.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Oe[N])?F=Oe[N][V]:F=Oe[N],ie=!0):b.samples>0&&Be.useMultisampledRTT(b)===!1?F=ge.get(b).__webglMultisampledFramebuffer:Array.isArray(Oe)?F=Oe[V]:F=Oe,R.copy(b.viewport),D.copy(b.scissor),k=b.scissorTest}else R.copy(J).multiplyScalar(B).floor(),D.copy(pe).multiplyScalar(B).floor(),k=Ce;if(V!==0&&(F=Pu),de.bindFramebuffer(P.FRAMEBUFFER,F)&&G&&de.drawBuffers(b,F),de.viewport(R),de.scissor(D),de.setScissorTest(k),ie){let xe=ge.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,xe.__webglTexture,V)}else if(_e){let xe=N;for(let Fe=0;Fe<b.textures.length;Fe++){let Oe=ge.get(b.textures[Fe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Fe,Oe.__webglTexture,V,xe)}}else if(b!==null&&V!==0){let xe=ge.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,xe.__webglTexture,V)}M=-1},this.readRenderTargetPixels=function(b,N,V,G,F,ie,_e,be=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=ge.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&_e!==void 0&&(xe=xe[_e]),xe){de.bindFramebuffer(P.FRAMEBUFFER,xe);try{let Fe=b.textures[be],Oe=Fe.format,Le=Fe.type;if(!Re.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-G&&V>=0&&V<=b.height-F&&(b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+be),P.readPixels(N,V,G,F,Se.convert(Oe),Se.convert(Le),ie))}finally{let Fe=I!==null?ge.get(I).__webglFramebuffer:null;de.bindFramebuffer(P.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(b,N,V,G,F,ie,_e,be=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=ge.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&_e!==void 0&&(xe=xe[_e]),xe)if(N>=0&&N<=b.width-G&&V>=0&&V<=b.height-F){de.bindFramebuffer(P.FRAMEBUFFER,xe);let Fe=b.textures[be],Oe=Fe.format,Le=Fe.type;if(!Re.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ze),P.bufferData(P.PIXEL_PACK_BUFFER,ie.byteLength,P.STREAM_READ),b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+be),P.readPixels(N,V,G,F,Se.convert(Oe),Se.convert(Le),0);let nt=I!==null?ge.get(I).__webglFramebuffer:null;de.bindFramebuffer(P.FRAMEBUFFER,nt);let pt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await bh(P,pt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ze),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ie),P.deleteBuffer(Ze),P.deleteSync(pt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,V=0){let G=Math.pow(2,-V),F=Math.floor(b.image.width*G),ie=Math.floor(b.image.height*G),_e=N!==null?N.x:0,be=N!==null?N.y:0;Be.setTexture2D(b,0),P.copyTexSubImage2D(P.TEXTURE_2D,V,0,0,_e,be,F,ie),de.unbindTexture()};let Lu=P.createFramebuffer(),Du=P.createFramebuffer();this.copyTextureToTexture=function(b,N,V=null,G=null,F=0,ie=null){ie===null&&(F!==0?($i("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=F,F=0):ie=0);let _e,be,xe,Fe,Oe,Le,Ze,nt,pt,lt=b.isCompressedTexture?b.mipmaps[ie]:b.image;if(V!==null)_e=V.max.x-V.min.x,be=V.max.y-V.min.y,xe=V.isBox3?V.max.z-V.min.z:1,Fe=V.min.x,Oe=V.min.y,Le=V.isBox3?V.min.z:0;else{let $t=Math.pow(2,-F);_e=Math.floor(lt.width*$t),be=Math.floor(lt.height*$t),b.isDataArrayTexture?xe=lt.depth:b.isData3DTexture?xe=Math.floor(lt.depth*$t):xe=1,Fe=0,Oe=0,Le=0}G!==null?(Ze=G.x,nt=G.y,pt=G.z):(Ze=0,nt=0,pt=0);let it=Se.convert(N.format),Ue=Se.convert(N.type),ut;N.isData3DTexture?(Be.setTexture3D(N,0),ut=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Be.setTexture2DArray(N,0),ut=P.TEXTURE_2D_ARRAY):(Be.setTexture2D(N,0),ut=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);let Qe=P.getParameter(P.UNPACK_ROW_LENGTH),zt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Di=P.getParameter(P.UNPACK_SKIP_PIXELS),kt=P.getParameter(P.UNPACK_SKIP_ROWS),vs=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,lt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,lt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Fe),P.pixelStorei(P.UNPACK_SKIP_ROWS,Oe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Le);let dt=b.isDataArrayTexture||b.isData3DTexture,Jt=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){let $t=ge.get(b),Pt=ge.get(N),Nt=ge.get($t.__renderTarget),_o=ge.get(Pt.__renderTarget);de.bindFramebuffer(P.READ_FRAMEBUFFER,Nt.__webglFramebuffer),de.bindFramebuffer(P.DRAW_FRAMEBUFFER,_o.__webglFramebuffer);for(let ci=0;ci<xe;ci++)dt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ge.get(b).__webglTexture,F,Le+ci),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ge.get(N).__webglTexture,ie,pt+ci)),P.blitFramebuffer(Fe,Oe,_e,be,Ze,nt,_e,be,P.DEPTH_BUFFER_BIT,P.NEAREST);de.bindFramebuffer(P.READ_FRAMEBUFFER,null),de.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(F!==0||b.isRenderTargetTexture||ge.has(b)){let $t=ge.get(b),Pt=ge.get(N);de.bindFramebuffer(P.READ_FRAMEBUFFER,Lu),de.bindFramebuffer(P.DRAW_FRAMEBUFFER,Du);for(let Nt=0;Nt<xe;Nt++)dt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,$t.__webglTexture,F,Le+Nt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,$t.__webglTexture,F),Jt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Pt.__webglTexture,ie,pt+Nt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Pt.__webglTexture,ie),F!==0?P.blitFramebuffer(Fe,Oe,_e,be,Ze,nt,_e,be,P.COLOR_BUFFER_BIT,P.NEAREST):Jt?P.copyTexSubImage3D(ut,ie,Ze,nt,pt+Nt,Fe,Oe,_e,be):P.copyTexSubImage2D(ut,ie,Ze,nt,Fe,Oe,_e,be);de.bindFramebuffer(P.READ_FRAMEBUFFER,null),de.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Jt?b.isDataTexture||b.isData3DTexture?P.texSubImage3D(ut,ie,Ze,nt,pt,_e,be,xe,it,Ue,lt.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(ut,ie,Ze,nt,pt,_e,be,xe,it,lt.data):P.texSubImage3D(ut,ie,Ze,nt,pt,_e,be,xe,it,Ue,lt):b.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ie,Ze,nt,_e,be,it,Ue,lt.data):b.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ie,Ze,nt,lt.width,lt.height,it,lt.data):P.texSubImage2D(P.TEXTURE_2D,ie,Ze,nt,_e,be,it,Ue,lt);P.pixelStorei(P.UNPACK_ROW_LENGTH,Qe),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,zt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Di),P.pixelStorei(P.UNPACK_SKIP_ROWS,kt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,vs),ie===0&&N.generateMipmaps&&P.generateMipmap(ut),de.unbindTexture()},this.initRenderTarget=function(b){ge.get(b).__webglFramebuffer===void 0&&Be.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Be.setTextureCube(b,0):b.isData3DTexture?Be.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Be.setTexture2DArray(b,0):Be.setTexture2D(b,0),de.unbindTexture()},this.resetState=function(){A=0,C=0,I=null,de.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};function nu(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new mt,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=tu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let v=0;v<a[h].length;++v)p.push(a[h][v][f]);let g=tu(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function tu(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Ct(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,p=h.count;f<p;f++)for(let g=0;g<t;g++){let v=h.getComponent(f,g);o.setComponent(f+u,g,v)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var iu=19074,ot=()=>(iu=Math.imul(iu,1664525)+1013904223>>>0)/4294967296,ni=(i,e)=>Object.assign(document.createElement("canvas"),{width:i,height:e});function ii(i,e=!1){let t=new Ws(i);return t.colorSpace=Lt,t.anisotropy=8,e&&(t.wrapS=t.wrapT=Zi),t}function $0(){let i=ni(4096,2760),e=i.getContext("2d"),t=e.createImageData(i.width,i.height),n=t.data,s=i.width/113,r=i.height/76,a=0;for(let l=0;l<i.height;l++){let h=l/r-4,u=(ot()-.5)*2;for(let f=0;f<i.width;f++){let p=f/s-4,m=(Math.cos((p-52.5)*Math.PI/5.833)>0?6:-6)+u+Math.sin(p*8+h*.05)*1.1+Math.sin(p*.43+h*1.13)*1.9+Math.cos(p*.92-h*.5)*1.4+(ot()+ot()+ot()-1.5)*24+(l%7===0?-2:0),d=Math.min(1,Math.max(0,Math.min(p,105-p,68-h,h)*.042+.994)),T=Math.max(0,1-Math.hypot(Math.min(p,105-p)*.25,(h-34)*.18))*(.5+ot());n[a++]=(70+m+T*29)*d,n[a++]=(137+m*1.21-T*9)*d,n[a++]=(62+m*.8-T*12)*d,n[a++]=255}}e.putImageData(t,0,0),e.scale(s,r),e.translate(4,4),e.lineCap="round",e.strokeStyle="rgba(6,40,8,.105)",e.lineWidth=.055;for(let l=0;l<13e3;l++){let h=ot()*105,u=ot()*68;e.beginPath(),e.moveTo(h,u),e.lineTo(h+.09,u+ot()*.17),e.stroke()}e.strokeStyle="rgba(246,250,226,.94)",e.lineWidth=.13,e.lineCap="butt",e.fillStyle=e.strokeStyle,e.strokeRect(0,0,105,68);function o(l,h,u,f){e.beginPath(),e.moveTo(l,h),e.lineTo(u,f),e.stroke()}function c(l,h,u,f=0,p=Math.PI*2){e.beginPath(),e.arc(l,h,u,f,p),e.stroke()}o(52.5,0,52.5,68),c(52.5,34,9.15),c(52.5,34,.11),e.fill();for(let l=0;l<2;l++)e.save(),l&&(e.translate(105,68),e.rotate(Math.PI)),e.strokeRect(0,13.84,16.5,40.32),e.strokeRect(0,24.84,5.5,18.32),c(11,34,.115),e.fill(),c(11,34,9.15,-.926,.926),c(0,0,1,0,Math.PI/2),c(0,68,1,-Math.PI/2,0),e.restore();return ii(i)}function K0(){let i=ni(4096,92),e=i.getContext("2d");return["\u25C8  VANTA","NORTH / 11","\u2215\u2215\u2215   AERO","PRISM   \u25C0","\u2733   HALO","NORTH / 11","\u25C7  APEX","\u2215\u2215\u2215   AERO"].forEach((n,s)=>{let r=s*512;e.fillStyle=["#153669","#08172a","#00b4a5","#c72a39","#f3eddb","#131c31","#195b93","#152d51"][s],e.fillRect(r,0,512,92),e.fillStyle=s===4?"#0d2a44":"#fff",e.textAlign="center",e.font="italic 900 57px Arial",e.fillText(n,r+256,68,464)}),ii(i,!0)}function su(i){let e=ni(4096,192),t=e.getContext("2d");function n(a,o,c,l,h){t.fillStyle=h,t.beginPath(),t.ellipse(a,o,c,l,0,0,7),t.fill()}function s(a,o,c,l,h,u){t.strokeStyle=u,t.lineCap="round",t.lineWidth=h,t.beginPath(),t.moveTo(a,o),t.lineTo(c,l),t.stroke()}for(let a=0;a<64;a++){t.save(),t.translate(a*64+32+ot()*9-5,87+ot()*34);let o=["#915643","#bc8060","#efb487","#fac79f"][Math.floor(ot()*4)],c=["#42291e","#37201b","#201e27","#b28766"][Math.floor(ot()*4)],l=i?ot()<.42?"#be1d32":"#e53741":ot()<.48?"#eaeff2":"#2681d3",h=ot()<.62?l:["#121820","#fff4ea","#776765","#929fb0","#1a2331"][Math.floor(ot()*5)],u=ot()<.39,f=(ot()-.5)*.26;t.rotate(f),s(-12,52,-15,121,21,"#1b2032"),s(12,52,16,121,20,"#131d2c"),s(0,0,0,49,43,h);for(let p of[-1,1]){let g=u||ot()<.18,v=g?-56-ot()*17:40;s(20*p,1,30*p,v*.48,14,h),s(30*p,v*.48,25*p,v,9,o),n(p*25,v,5,6,o)}s(0,-10,0,-19,15,o),n(0,-28,12.5,16,o),n(-1,-37,13,9,c),n(-9,-31,4,8,c),ot()<.24&&s(-11,-37,12,-37,7,l),u&&ot()<.4&&(s(-31,-63,31,-63,10,l),s(-11,-66,11,-66,3,"#ffe9d4")),ot()<.32&&s(-16,3,16,3,4,"#ece6d2"),t.restore()}let r=t.createLinearGradient(0,0,0,192);return r.addColorStop(0,"rgba(4,8,18,.06)"),r.addColorStop(.5,"rgba(9,12,24,.21)"),r.addColorStop(1,"rgba(1,7,16,.91)"),t.globalCompositeOperation="source-atop",t.fillStyle=r,t.fillRect(0,0,4096,192),ii(e,!0)}function ru(i){let e=new ht(new Xt(113,76),new mn({map:$0(),roughness:.95}));e.rotation.x=-Math.PI/2,e.position.set(52.5,0,34),e.receiveShadow=!0,i.add(e);let t=[],n=[],s=new Map,r=[];function a(S,y,w,A){S.index&&(S=S.toNonIndexed()),S.deleteAttribute("uv"),S.applyQuaternion(A||new Mt),S.translate(...w);let C=new Ve(y),I=[];for(let M=0;M<S.attributes.position.count;M++)I.push(C.r,C.g,C.b);S.setAttribute("color",new je(I,3)),t.push(S)}function o(S,y,w,A=0){a(new Kn(...y),w,S,new Mt().setFromAxisAngle(new U(0,1,0),A))}function c(S,y,w,A){let C=new U(...y).sub(new U(...S));a(new qs(w,w,C.length(),12),A,S.map((I,M)=>(I+y[M])/2),new Mt().setFromUnitVectors(new U(0,1,0),C.normalize()))}function l(S,y,w,A,C,I=1,M=1,_=0){s.has(S)||s.set(S,{pt:[],uv:[]});let R=s.get(S);R.pt.push(...y,...w,...A,...y,...A,...C),R.uv.push(_,0,_+I,0,_+I,M,_,0,_+I,M,_,M)}o([52.5,-.32,34],[205,.56,160],4023119);let h=K0(),u=su(!0),f=su(!1),p=ni(2048,124),g=p.getContext("2d");g.fillStyle="#931b2c",g.fillRect(0,0,2048,124),g.fillStyle="#ffecdb",g.font="900 76px Arial",g.textAlign="center",g.fillText("\u2605   HARBOUR  CITY   \u2022   EST.  1984   \u2605",1024,92);let v=ii(p,!0),m=[[-2,-9],[107,-9],[115,-1],[115,69],[107,77],[-2,77],[-10,69],[-10,-1]];for(let S=0;S<8;S++){let D=function(z,Q,B,ee,oe,J,pe=1){let Ce=Q*.415,ye=(Q+ee)*.415;l(oe,R(-Ce,z,Q),R(I+Ce,z,Q),R(I+ye,z+B,Q+ee),R(-ye,z+B,Q+ee),J,pe,ot())},[y,w]=m[S],[A,C]=m[(S+1)%8],I=Math.hypot(A-y,C-w),M=(A-y)/I,_=(C-w)/I,R=(z,Q,B=0)=>[y+z*M+_*B,Q,w+z*_-M*B],k=S===2||S===3||S===6?f:u;D(.1,-4.7,.99,0,h,I/49);let H=-Math.atan2(_,M);o(R(I/2,.41,0),[I,.87,.28],2107449,H);for(let[z,Q,B,ee,oe]of[[.69,.27,21,.443,.81],[11.55,17.1,22,.5,.81]])for(let J=0;J<B;J++){let pe=Q+J*oe,Ce=z+J*ee,ye=pe*.414;o(R(I/2,Ce-.33,pe+.31),[I+2*ye,.65,.84],J%3===2?3422532:2106674,H),D(Ce-.06,pe,1.84,.09,k,(I+2*ye)/39)}D(10.1,17,1.38,0,S===0||S===4?v:h,(I+10)/34),D(.08,-.24,.95,0,S%2===0?v:h,I/23);let q=Math.ceil(I/13);for(let z=0;z<=q;z++){let Q=z/q,B=Q*I;for(let[ee,oe]of[[0,1.42],[17,11.34]]){let J=ee?18:17,pe=(Q-.5)*.83;for(let Ce=0;Ce<18;Ce++){let ye=Ce/18;o(R(B+pe*(ee+ye*J),oe+ye*(ee?11:8.7),ee+ye*J),[1,.18,1.25],8815484,-Math.atan2(_,M))}}if(c(R(B,23,34),R(B,21,5),.16,3359827),c(R(B,25,33),R(B,21,5),.09,6647931),c(R(B,11.4,17),R(B,25,35),.22,2438212),z<q){o(R(B+I/q/2,21.6,18),[I/q+.22,.26,30],2174269,-Math.atan2(_,M)),o(R(B+I/q/2,20.89,5),[I/q,.75,1.5],1517879,-Math.atan2(_,M));for(let Ie=0;Ie<8;Ie++)o(R(B+I/q*(Ie+.5)/8,20.68,4.2),[I/q/9,.25,.22],16318463,-Math.atan2(_,M));let ee=B+2+ot()*4,oe=3+ot()*5,J=2+oe*.51;c(R(ee,J,oe),R(ee,J+2.55,oe),.022,4473941);let pe=R(ee,J+2.5,oe),Ce=R(ee+2,J+2.5,oe),ye=new ht(new Xt(2,1.22,9,2),new cn({color:k===f?4826846:z%2?15741494:16772581,side:St}));ye.position.set((pe[0]+Ce[0])/2,J+1.92,(pe[2]+Ce[2])/2),ye.rotation.y=-Math.atan2(_,M),i.add(ye),r.push(ye)}}for(let z=0;z<2;z++)c(R(0,1.12+z*.12,-4.7),R(I,1.12+z*.12,-4.7),.045,1187113)}for(let[S,y]of s){let w=new mt;w.setAttribute("position",new je(y.pt,3)),w.setAttribute("uv",new je(y.uv,2));let A=new ht(w,new cn({map:S,alphaTest:.48,side:St,color:S===h?16777215:12831189}));i.add(A)}for(let S of[0,105])for(let y of[0,68])c([S,0,y],[S,1.52,y],.023,16774331),o([S+.18,1.4,y],[.37,.26,.014],16737073);let d=[];for(let S of[0,105]){let C=function(_,R,D){for(let k=0;k<=R;k++)for(let H=0;H<=_;H++){let q=D(H/_,k/R);H<_&&A.push(...q,...D((H+1)/_,k/R)),k<R&&A.push(...q,...D(H/_,(k+1)/R))}},y=S?1:-1,w=(_,R,D)=>[S+y*_,R,34+D];for(let _ of[-3.66,3.66])c(w(0,0,_),w(0,2.44,_),.064,16777215),c(w(0,.03,_),w(2.3,.03,_),.037,14542055),c(w(2.55,0,_),w(2.55,2.75,_),.028,4212055);c(w(0,2.44,-3.66),w(0,2.44,3.66),.066,16777215);let A=[];C(66,22,(_,R)=>w(2.3-.62*R,2.44*R,7.32*_-3.66));for(let _ of[-3.66,3.66])C(19,22,(R,D)=>w((2.3-.62*D)*R,2.44*D,_));C(66,15,(_,R)=>w(R*1.68,2.44,7.32*_-3.66));let I=new mt;I.setAttribute("position",new je(A,3));let M=new Gs(I,new ss({color:16383231,transparent:!0,opacity:.32,depthWrite:!1}));i.add(M),d.push({x:S,sign:y,geo:I,coords:A})}let T=new ht(nu(t),new mn({vertexColors:!0,side:St}));return i.add(T),T.receiveShadow=!0,function(y,w,A){for(let _=0;_<r.length;_++){let R=r[_].geometry.attributes.position;for(let D=0;D<R.count;D++)R.setZ(D,.19*(R.getX(D)+1)*Math.sin(R.getX(D)*4+y*4+_+R.getY(D)*.7));R.needsUpdate=!0}let{coords:C,geo:I}=d[1],M=I.attributes.position;for(let _=0;_<C.length;_+=3){let R=Math.hypot(C[_+1]-A[1],C[_+2]-A[2]),D=w-.03*R;M.array[_]=C[_]+(D>0?.86*Math.sin(D*15)*Math.exp(-4*D-1.6*R*R)*Math.min(1,(C[_]-105)/1.65):0)}M.needsUpdate=!0}}var{sin:xn,cos:so,PI:yn,max:sr,min:Q0,abs:U5,sqrt:j0}=Math,On=(...i)=>new U(...i),N5=On(0,1,0),rr=(i,e=0,t=1)=>sr(e,Q0(i,t)),bt=(i,e,t)=>i+(e-i)*t,Fn=i=>(i=rr(i),i*i*(3-2*i)),Ol=i=>Math.exp(-i*i);function e2(){let i=ni(2048,2048),e=i.getContext("2d");e.fillStyle="white",e.fillRect(0,0,128,128);let t=["","LIN","ZHOU","QIN","XU","LUO","SHEN","GU","CHEN","HAN","LU","JIANG","","","","","","","MAX","LEO","KARL","NOAH","IVAN","PAULO","LEON","MILO","ERIK","ALLEN","OSCAR","LUCA"];for(let n=1;n<=32;n++)e.save(),e.translate(n%6*340,Math.floor(n/6)*340),e.fillStyle=n<17?"#112b46":"#fff7df",e.textAlign="center",e.font="900 39px Arial",e.fillText(t[n]||"FC",170,49,300),e.font="900 280px Arial",e.fillText(String(n>16?n-16:n),170,298,288),e.restore();return e.save(),e.translate(1700,1700),e.fillStyle="white",e.font="italic 900 80px Arial",e.textAlign="center",e.fillText("VANTA",170,198,314),e.restore(),ii(i)}var au,t2=new as(1,12,9),n2=new as(1,8,6),ou=new Xt(1,1);function lu(i,e){au??=e2();let t=i>100,n=i%100,s=n===1,r=i===110,a=s?t?16757018:2149257:t?14031152:15988205,o=s?1187895:t?16771268:1202607,c=s?1189171:t?16774888:1196953,l=s?a:t?13637932:15790844,h=[16757270,1054242,16052175,13428006,1515056,16730150][(i+1)%6],u=[2168342,1709592,4205597,1250068,8014889,2365719][i*5%6],f=r?12154705:[13468502,10772799,9327158,15182718,13668966,7224105,14459515][i*3%7],p=r?1.018:s?1.062:.96+i*7%10*.009,g=new Cn,v=[];function m(J,pe=0,Ce=0,ye=0){let Ie=new ts;return Ie.position.set(pe,Ce,ye),J.add(Ie),v.push(Ie),Ie}let d=m(g),T=m(d),S=m(T,0,.61,.018),y={position:[],normal:[],uv:[],skinIndex:[],skinWeight:[],color:[]},w=[];function A(J,pe,Ce,ye=0,Ie=0,X=0,Z=1,he=1,me=1,ae=0,De=0,st=0,P=0){let We=new Xe().compose(On(ye,Ie,X),new Mt().setFromEuler(new Gt(ae,De,st)),On(Z,he,me)),Te=new ze().getNormalMatrix(We),Re=v.indexOf(J),de=new Ve(Ce),{position:qe,normal:ge,uv:Be}=pe.attributes,He=y.position.length/3,Ye=On();for(let E=0;E<qe.count;E++)Ye.fromBufferAttribute(qe,E).applyMatrix4(We),y.position.push(Ye.x,Ye.y,Ye.z),Ye.fromBufferAttribute(ge,E).applyMatrix3(Te).normalize(),y.normal.push(Ye.x,Ye.y,Ye.z),P?y.uv.push((P%6*340+Be.getX(E)*336)/2048,1-(Math.floor(P/6)*340+(1-Be.getY(E))*336)/2048):y.uv.push(.024,.976),y.skinIndex.push(Re,0,0,0),y.skinWeight.push(1,0,0,0),y.color.push(de.r,de.g,de.b);if(pe.index)for(let E of pe.index.array)w.push(He+E);else for(let E=0;E<qe.count;E++)w.push(He+E)}function C(J,pe,Ce,ye,Ie,X,Z,he,me=0,ae=0,De=0,st=!1){A(J,st?t2:n2,pe,Ce,ye,Ie,X,Z,he,me,ae,De)}function I(J,pe,Ce,ye=12){let Ie=[],X=[];Ce.forEach(([he,me,ae,De=0,st=0],P)=>{for(let We=0;We<ye;We++){let Te=We*2*yn/ye;if(Ie.push(st+me*xn(Te),he,De+ae*so(Te)),P){let Re=P*ye+We,de=P*ye+(We+1)%ye;X.push(Re-ye,de-ye,Re,de-ye,de,Re)}}});for(let he of[0,Ce.length-1])for(let me=1;me<ye-1;me++){let ae=he*ye;X.push(...he?[ae,ae+me+1,ae+me]:[ae,ae+me,ae+me+1])}let Z=new mt;Z.setAttribute("position",new je(Ie,3)),Z.setIndex(X),Z.computeVertexNormals(),A(J,Z,pe)}C(d,c,0,.006,-.008,.177,.116,.127),I(T,a,[[.028,.179,.127],[.056,.186,.132],[.092,.173,.124],[.119,.18,.13],[.154,.167,.12],[.225,.158,.117],[.31,.182,.13],[.415,.211,.147,.008],[.485,.215,.13],[.521,.189,.112],[.556,.102,.089]],18),I(T,f,[[.515,.08,.079],[.643,.071,.07,.018]]),I(T,o,[[.523,.122,.1],[.545,.109,.093],[.563,.086,.08]]),I(T,o,[[.041,.183,.132],[.054,.188,.136]]),A(T,ou,16777215,0,.33,-.144,.286,.341,1,-.065,yn,0,t?n+16:n),A(T,ou,t?16777215:1061991,0,.348,.155,.285,.258,1,.13,0,0,35),C(T,o,.098,.451,.142,.031,.038,.007),C(T,c,.098,.459,.149,.018,.014,.004),C(T,o,-.105,.448,.142,.03,.009,.005,0,0,.24);let M=r?1:.96+i%4*.02;I(S,f,[[-.005,.043,.045,.047],[.024,.075,.08,.026],[.079,.091,.107,.009],[.118,.094,.106,.004],[.178,.09,.102,-.003],[.213,.057,.066,-.014],[.225,.02,.02,-.018]],16),C(S,f,0,.088,.114,.015,.03,.019,-.31,0,0,!0);for(let J of[-1,1])C(S,f,J*.091,.082,0,.016,.034,.02),C(S,4796712,J*.036,.123,.104,.024,.005,.006,-.04,J*.23,J*.16),C(S,15261392,J*.036,.109,.105,.017,.005,.004,0,J*.22),C(S,2235417,J*.035,.109,.108,.007,.006,.004),C(S,u,J*.084,.13,-.028,.015,.051,.061);if(C(S,7026988,0,.048,.11,.028,.005,.005),C(S,u,0,.179,-.014,.101*M,.068,.117,.03,.05,-.04,!0),C(S,u,0,.135,-.067,.09,.087,.057),r||n%3===2)for(let J=0;J<20;J++){let pe=J*2.4,Ce=.036+.05*(J%5)/4;C(S,u,Ce*so(pe),.217+.025*xn(J*1.77),Ce*xn(pe),.033,.04,.046,-.42,.2*J)}else n%3===0&&(C(S,u,0,.213,.015,.097,.064,.112,-.38,0,.22,!0),C(S,u,.015,.218,-.11,.046,.049,.048));(r||n%5===0)&&C(S,3745310,0,.016,.07,.052,.018,.026);let _=[],R=[];for(let J of[-1,1]){let pe=m(d,.092*J,0,0),Ce=m(pe,0,-.439),ye=m(Ce,0,-.434);I(pe,f,[[-.47,.058,.061],[-.373,.071,.078],[-.226,.087,.092],[-.1,.089,.098]]),I(pe,c,[[-.284,.101,.105],[-.23,.099,.102],[-.07,.102,.12],[.037,.084,.11]]),I(pe,s||t?a:15068413,[[-.281,.104,.106],[-.262,.101,.106]]),C(Ce,f,0,.001,.006,.063,.079,.064),I(Ce,l,[[-.46,.037,.041],[-.352,.041,.046],[-.22,.058,.06,-.01],[-.148,.064,.07,-.014],[-.043,.058,.061]]),I(Ce,o,[[-.092,.061,.066,-.003],[-.075,.061,.065,-.003]]),C(ye,h,0,-.029,.055,.06,.059,.136,.11,0,0,!0),C(ye,1382691,0,-.069,.054,.061,.018,.136);for(let he=0;he<3;he++)C(ye,16774364,.051*J,-.025,he*.021+.044,.007,.025,.006,-.35);let Ie=m(T,J*.206,.461),X=m(Ie,0,-.316),Z=m(X,0,-.254);C(Ie,a,0,-.054,0,.086,.124,.093),I(Ie,a,[[-.183,.071,.078],[-.075,.081,.088],[.02,.07,.065]]),I(Ie,o,[[-.185,.073,.079],[-.162,.074,.081]]),I(Ie,f,[[-.342,.043,.043],[-.25,.061,.062],[-.17,.058,.064]]),C(X,f,0,0,0,.045,.046,.048),I(X,f,[[-.266,.031,.031],[-.18,.041,.038],[-.07,.053,.053],[.014,.044,.044]]),(s||J===1)&&I(X,15724511,[[-.27,.04,.04],[-.227,.039,.04]]),C(Z,s?16117725:f,0,-.066,.008,s?.05:.031,s?.11:.084,s?.078:.049),C(Z,s?1979713:f,-J*.018,-.05,.048,.021,.044,.02,-.58),_.push({side:J,thigh:pe,shin:Ce,foot:ye}),R.push({side:J,upper:Ie,fore:X,hand:Z})}let D=new mt;for(let[J,pe]of Object.entries(y))D.setAttribute(J,new(J==="skinIndex"?xi:je)(pe,J==="uv"?2:J.startsWith("skin")?4:3));D.setIndex(w);let k=new zs(D,new mn({map:au,alphaTest:.48,vertexColors:!0,roughness:.83,side:St}));k.frustumCulled=!1,k.castShadow=!0,k.receiveShadow=!0,g.add(k),e.add(g),k.bind(new Vs(v,v.map(()=>new Xe)),new Xe),g.scale.setScalar(p);let H=new Mt,q=On(0,-1,0),z=On(),Q=On(),B=On(),ee=On();function oe(J,pe){let{x:Ce,z:ye,yaw:Ie,speed:X,phase:Z,cheer:he=0,dive:me=0}=J,ae=rr(X/6.8),De=rr(X/.95),st=xn(Z*yn*2),P=so(Z*yn*2),We=J.hit,Te=We?pe-We.time:100,Re=We?.power||0,de=Ol((Te+.17)/.115)*Re,qe=Ol((Te-.117)/.141)*Re,ge=s&&J.ready||0,Be=.913-.038*ae-.031*De*so(Z*yn*4)+.005*xn(pe*4+i)-.13*ge-.043*de;g.position.set(Ce,0,ye),g.rotation.y=Ie,d.position.set(-.024*st*De,bt(Be,.19,me)+.21*xn(yn*me),0),d.rotation.set(.025+ae*.09,-.125*P*De+.15*(qe-de),-me*1.52-.028*De*st),T.rotation.set(.036+.16*ae+.21*ge+de*.16-.27*qe-.2*he,.29*P*De+.48*(de-qe),-.03*st*De-.105*qe),S.rotation.set(.02+.04*xn(Z*yn*2)-he*.14+.14*ge+.145*qe,J.look*.68-T.rotation.y*.7,-.5*T.rotation.z);for(let{side:He,thigh:Ye,shin:E,foot:x}of _){let O=(Z+(He>0?.5:0))%1,Y=.58-.35*ae,K=bt(1.38,3.93,ae),W=rr((O-Y)/(1-Y)),Ee=K*Y*.5,re=O<Y?Ee-K*O:-Ee+2*Ee*Fn(W)-.14*ae*xn(W*2*yn),we=Math.sin(W*yn)*(.1+.35*ae*(1-W)*1.6),ve=He*(.112+.135*ge)-d.position.x,j=.094+De*we,le=De*re+.028*He*(1-De),Pe=De*(.15*ae+.82*ae*Ol((W-.27)/.23))*xn(W*yn);if(He===-1&&We){let Ne=Fn((Te+.35)/.19)*(1-Fn((Te-.16)/.25)),L=Te<0?bt(-.57*Re,.47,Fn((Te+.16)/.16)):bt(.47,.63*Re,Fn(Te/.14)),ne=Te<0?.4*de*(1-Fn((Te+.14)/.14)):.62*Re*Fn(Te/.16);le=bt(le,L,Ne),j=bt(j,.115+ne,Ne),Pe=bt(Pe,.25*de-.37*qe,Ne),ve=bt(ve,-.12,Ne)}else if(He===1&&We){let Ne=Fn((Te+.24)/.17)*(1-Fn((Te-.1)/.25));le=bt(le,.032,Ne),j=bt(j,.096,Ne),Pe*=1-Ne}ge&&(le+=He*.113*ge,j=bt(j,.095,ge*.7)),me&&(le=bt(le,He*.23,me),j=bt(j,.19+.23*sr(0,He),me),ve=bt(ve,He*.14,me)),z.set(ve-He*.092,j-Be,le),H.setFromEuler(d.rotation).invert(),me||z.applyQuaternion(H);let Se=rr(z.length(),.13,.872);Q.copy(z).normalize();let ue=(.439*.439-.434*.434+Se*Se)/(2*Se);ee.set(0,0,1).addScaledVector(Q,-Q.z).normalize(),B.copy(Q).multiplyScalar(ue).addScaledVector(ee,j0(sr(0,.439*.439-ue*ue))),Ye.quaternion.setFromUnitVectors(q,B.normalize()),z.copy(Q).multiplyScalar(Se).addScaledVector(B,-.439).normalize(),E.quaternion.setFromUnitVectors(q,z).premultiply(H.copy(Ye.quaternion).invert()),H.copy(Ye.quaternion).multiply(E.quaternion),me||H.premultiply(d.quaternion),x.rotation.set(Pe,He*.09,0),x.quaternion.premultiply(H.invert())}for(let{side:He,upper:Ye,fore:E,hand:x}of R){let O=he*(.88+.09*Math.sin(pe*5+He*1.7)),Y=He*.78*De*P+.22*ae+.12-.34*ge-He*.28*de,K=.15+ae*.15+.43*ge+.55*(qe+de);K=bt(K,2.44+.25*He+.16*xn(pe*7),O),K=bt(K,He>0?2.98:2.65,me),Ye.rotation.set(bt(Y,-.17,sr(O,me)),0,He*K,"ZXY"),E.rotation.x=bt(-.35-.89*ae-.39*ge,-.15,sr(O,me)),x.rotation.x=-.09+.23*me}}return{id:i,root:g,pose:oe,foot:_[0].foot,chest:T,head:S}}var ro={seed:13,scored:120,squad:{"1":"\u6797\u5DDD","2":"\u5468\u542F","3":"\u79E6\u8FDC","4":"\u8BB8\u9A81","5":"\u7F57\u91CE","6":"\u6C88\u9A70","7":"\u987E\u822A","8":"\u9648\u6717","9":"\u97E9\u9510","10":"\u9646\u950B","11":"\u6C5F\u8D8A","101":"\u9A6C\u514B\u65AF","102":"\u91CC\u5965","103":"\u5361\u5C14","104":"\u8BFA\u4E9A","105":"\u4F0A\u4E07","106":"\u4FDD\u7F57","107":"\u83B1\u6602","109":"\u57C3\u91CC\u514B","110":"\u963F\u4F26","111":"\u5965\u65AF\u5361","112":"\u5362\u5361"},list:[{index:115,type:"pass",actor:104,side:1,start:[92.5,39.231],target:[62.5,39.231],round:33,duration:1.351,score:[0,0],carrier:104,previous:{"1":[2.5,34],"2":[92.5,2.615],"3":[37.5,31.677],"4":[32.5,44.462],"5":[37.5,23.538],"6":[77.5,34],"7":[62.5,44.462],"8":[87.5,39.231],"9":[82.5,34],"10":[97.5,34],"11":[102.5,65.385],"101":[103.19,32.466],"102":[102.5,54.923],"103":[82.5,39.231],"104":[93.89,36.796],"105":[102.5,13.077],"106":[72.5,39.231],"107":[47.5,18.308],"109":[57.5,54.923],"110":[42.5,23.538],"111":[77.5,44.462],"112":[52.5,34]},release:.13875385433280174,impact:1.1617771186807488,path:{keys:["from","to","bend","apex","ratio","speed","kind","control","table","length","duration"],type:"clearance"},time:33,stamina:{"1":99,"2":87,"3":88,"4":90,"5":90,"6":89,"7":85,"8":87,"9":79,"10":85,"11":90,"101":98,"102":86,"103":90,"104":88,"105":89,"106":90,"107":86,"109":87,"110":87,"111":86,"112":88},samples:[{players:{"1":[2.5,34],"2":[92.5,2.615],"3":[37.5,31.677],"4":[32.5,44.462],"5":[37.5,23.538],"6":[77.5,34],"7":[62.5,44.462],"8":[87.5,39.231],"9":[82.5,34],"10":[97.5,34],"11":[102.5,65.385],"101":[103.19,32.466],"102":[102.5,54.923],"103":[82.5,39.231],"104":[93.89,36.796],"105":[102.5,13.077],"106":[72.5,39.231],"107":[47.5,18.308],"109":[57.5,54.923],"110":[42.5,23.538],"111":[77.5,44.462],"112":[52.5,34]},ball:[93.076,36.796,0]},{players:{"1":[2.5,34],"2":[92.5,2.615],"3":[37.5,31.677],"4":[32.5,44.462],"5":[37.5,23.538],"6":[77.5,34],"7":[62.5,44.462],"8":[86.678,39.231],"9":[82.5,34],"10":[97.5,34],"11":[102.5,65.385],"101":[102.944,33.014],"102":[102.5,54.923],"103":[82.5,39.231],"104":[93.89,36.796],"105":[102.5,13.077],"106":[71.895,39.231],"107":[47.5,18.308],"109":[57.5,54.923],"110":[42.5,23.538],"111":[77.5,44.462],"112":[52.5,34]},ball:[93.076,36.796,0]},{players:{"1":[2.5,34],"2":[92.5,2.615],"3":[37.5,31.677],"4":[32.5,44.462],"5":[37.5,23.538],"6":[77.5,34],"7":[62.5,44.462],"8":[85.856,39.231],"9":[82.5,34],"10":[97.5,34],"11":[102.5,65.385],"101":[102.697,33.562],"102":[102.5,54.923],"103":[82.5,39.231],"104":[93.89,36.796],"105":[102.5,13.077],"106":[71.29,39.231],"107":[47.5,18.308],"109":[57.5,54.923],"110":[42.5,23.538],"111":[77.5,44.462],"112":[52.5,34]},ball:[93.076,36.796,0]},{players:{"1":[2.5,34],"2":[92.5,2.615],"3":[37.424,31.633],"4":[32.599,44.462],"5":[37.5,23.538],"6":[77.4,34],"7":[62.5,44.462],"8":[85.034,39.231],"9":[82.139,34],"10":[97.267,34],"11":[102.5,65.282],"101":[102.5,34],"102":[102.5,54.923],"103":[82.565,39.163],"104":[93.89,36.796],"105":[102.5,13.077],"106":[70.685,39.231],"107":[47.5,18.308],"109":[57.583,54.836],"110":[42.5,23.538],"111":[77.5,44.462],"112":[52.621,34]},ball:[92.182,36.885,.425]},{players:{"1":[2.5,34],"2":[92.329,2.794],"3":[36.587,31.146],"4":[33.693,44.462],"5":[37.5,23.538],"6":[76.3,34],"7":[62.09,44.032],"8":[84.212,39.231],"9":[81.747,34],"10":[96.856,34],"11":[102.5,64.153],"101":[102.5,34],"102":[102.5,54.923],"103":[82.84,38.876],"104":[93.89,36.796],"105":[102.41,12.983],"106":[70.08,39.231],"107":[47.5,19.149],"109":[58.499,53.878],"110":[42.486,23.553],"111":[77.691,44.261],"112":[53.955,34]},ball:[90.5,37.052,1.152]},{players:{"1":[2.5,34],"2":[92.069,3.066],"3":[35.749,30.659],"4":[34.787,44.462],"5":[37.732,23.781],"6":[75.199,34],"7":[61.633,43.555],"8":[83.39,39.231],"9":[81.356,34],"10":[96.444,34],"11":[102.5,63.024],"101":[102.5,34],"102":[102.5,54.923],"103":[83.115,38.588],"104":[93.89,36.796],"105":[102.135,12.695],"106":[69.475,39.231],"107":[47.5,20.169],"109":[59.416,52.919],"110":[42.216,23.835],"111":[77.962,43.978],"112":[55.29,34]},ball:[88.806,37.221,1.788]},{players:{"1":[2.5,34],"2":[91.81,3.338],"3":[34.912,30.172],"4":[35.881,44.462],"5":[37.991,24.053],"6":[74.099,34],"7":[61.177,43.077],"8":[82.568,39.231],"9":[80.964,34],"10":[96.033,34],"11":[102.5,61.895],"101":[102.5,34],"102":[102.5,54.923],"103":[83.39,38.3],"104":[93.89,36.796],"105":[101.859,12.406],"106":[68.87,39.231],"107":[47.5,21.19],"109":[60.332,51.961],"110":[41.946,24.118],"111":[78.232,43.695],"112":[56.624,34]},ball:[87.104,37.39,2.331]},{players:{"1":[2.5,34],"2":[91.55,3.609],"3":[34.074,29.685],"4":[36.975,44.462],"5":[38.251,24.324],"6":[72.998,34],"7":[60.72,42.6],"8":[81.746,39.231],"9":[80.573,34],"10":[95.621,34],"11":[102.484,60.766],"101":[102.5,34],"102":[102.5,54.923],"103":[83.665,38.012],"104":[93.89,36.796],"105":[101.583,12.118],"106":[68.265,39.231],"107":[47.5,22.21],"109":[61.248,51.002],"110":[41.676,24.401],"111":[78.503,43.413],"112":[57.5,34]},ball:[85.397,37.56,2.779]},{players:{"1":[2.5,34],"2":[91.29,3.881],"3":[33.237,29.197],"4":[38.07,44.462],"5":[38.511,24.596],"6":[71.898,34],"7":[60.264,42.122],"8":[80.924,39.231],"9":[80.181,34],"10":[95.209,34],"11":[102.062,59.721],"101":[102.5,34],"102":[102.5,54.923],"103":[83.94,37.725],"104":[93.89,36.796],"105":[101.308,11.829],"106":[67.66,39.231],"107":[47.5,23.231],"109":[62.165,50.043],"110":[41.405,24.684],"111":[78.773,43.13],"112":[57.5,34]},ball:[83.689,37.73,3.13]},{players:{"1":[2.5,34],"2":[91.03,4.153],"3":[32.448,28.645],"4":[39.164,44.462],"5":[38.77,24.867],"6":[70.797,34],"7":[59.807,41.645],"8":[80.102,39.231],"9":[79.79,34],"10":[94.798,34],"11":[101.272,58.869],"101":[102.5,34],"102":[102.5,54.923],"103":[84.215,37.437],"104":[93.89,36.796],"105":[101.032,11.541],"106":[67.056,39.231],"107":[47.5,23.538],"109":[63.081,49.085],"110":[41.135,24.966],"111":[79.043,42.847],"112":[57.5,34]},ball:[81.984,37.9,3.383]},{players:{"1":[2.5,34],"2":[90.771,4.425],"3":[31.755,27.99],"4":[40.258,44.462],"5":[39.03,25.139],"6":[69.697,34],"7":[59.351,41.167],"8":[79.28,39.231],"9":[79.398,34],"10":[94.386,34],"11":[100.467,58.027],"101":[102.5,34],"102":[102.5,54.923],"103":[84.49,37.149],"104":[93.89,36.796],"105":[100.756,11.253],"106":[66.451,39.231],"107":[47.5,23.538],"109":[63.997,48.126],"110":[40.865,25.249],"111":[79.314,42.564],"112":[57.5,34]},ball:[80.287,38.069,3.539]},{players:{"1":[2.5,34],"2":[90.511,4.696],"3":[31.098,27.302],"4":[41.352,44.462],"5":[39.29,25.411],"6":[68.596,34],"7":[58.895,40.69],"8":[78.458,39.231],"9":[79.007,34],"10":[93.975,34],"11":[99.662,57.185],"101":[102.5,34],"102":[102.5,54.923],"103":[84.765,36.861],"104":[93.89,36.796],"105":[100.48,10.964],"106":[65.846,39.231],"107":[47.5,23.538],"109":[64.913,47.167],"110":[40.594,25.532],"111":[79.584,42.281],"112":[57.5,34]},ball:[78.602,38.237,3.599]},{players:{"1":[2.5,34],"2":[90.251,4.968],"3":[30.44,26.614],"4":[42.422,44.627],"5":[39.549,25.682],"6":[67.5,34],"7":[58.438,40.212],"8":[77.636,39.231],"9":[78.615,34],"10":[93.563,34],"11":[98.858,56.343],"101":[102.5,34],"102":[102.5,54.923],"103":[85.04,36.573],"104":[93.89,36.796],"105":[100.205,10.676],"106":[65.241,39.231],"107":[47.5,23.538],"109":[65.83,46.209],"110":[40.324,25.815],"111":[79.855,41.998],"112":[57.5,34]},ball:[76.934,38.403,3.565]},{players:{"1":[2.5,34],"2":[89.991,5.24],"3":[29.783,25.927],"4":[43.266,45.263],"5":[39.809,25.954],"6":[67.5,34],"7":[57.982,39.735],"8":[77.5,39.231],"9":[78.224,34],"10":[93.152,34],"11":[98.053,55.502],"101":[102.5,34],"102":[102.5,54.923],"103":[85.315,36.286],"104":[93.89,36.796],"105":[99.929,10.387],"106":[64.636,39.231],"107":[47.5,23.538],"109":[66.746,45.25],"110":[40.054,26.098],"111":[80.125,41.715],"112":[57.5,34]},ball:[75.286,38.567,3.44]},{players:{"1":[2.5,34],"2":[89.732,5.512],"3":[29.126,25.239],"4":[43.996,46.026],"5":[40.069,26.226],"6":[67.5,34],"7":[57.525,39.257],"8":[77.5,39.231],"9":[77.832,34],"10":[92.74,34],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[85.59,35.998],"104":[93.89,36.796],"105":[99.653,10.099],"106":[64.031,39.231],"107":[47.5,23.538],"109":[67.5,44.462],"110":[39.783,26.38],"111":[80.396,41.432],"112":[57.5,34]},ball:[73.663,38.729,3.229]},{players:{"1":[2.5,34],"2":[89.472,5.783],"3":[28.468,24.551],"4":[44.725,46.789],"5":[40.328,26.497],"6":[67.5,34],"7":[57.5,39.231],"8":[77.5,39.231],"9":[77.5,34],"10":[92.5,34],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[85.865,35.71],"104":[93.89,36.796],"105":[99.378,9.81],"106":[63.426,39.231],"107":[47.5,23.538],"109":[67.5,44.462],"110":[39.513,26.663],"111":[80.666,41.15],"112":[57.5,34]},ball:[72.067,38.888,2.936]},{players:{"1":[2.5,34],"2":[89.212,6.055],"3":[27.811,23.864],"4":[45.454,47.552],"5":[40.588,26.769],"6":[67.5,34],"7":[57.5,39.231],"8":[77.5,39.231],"9":[77.5,34],"10":[92.5,34],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[86.14,35.422],"104":[93.89,36.796],"105":[99.102,9.522],"106":[62.821,39.231],"107":[47.5,23.538],"109":[67.5,44.462],"110":[39.243,26.946],"111":[80.936,40.867],"112":[57.5,34]},ball:[70.501,39.044,2.565]},{players:{"1":[2.5,34],"2":[88.952,6.327],"3":[27.5,23.538],"4":[46.183,48.315],"5":[40.848,27.04],"6":[67.5,34],"7":[57.5,39.231],"8":[77.5,39.231],"9":[77.5,34],"10":[92.5,34],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[86.415,35.135],"104":[93.89,36.796],"105":[98.826,9.234],"106":[62.5,39.231],"107":[47.5,23.538],"109":[67.5,44.462],"110":[38.973,27.229],"111":[81.207,40.584],"112":[57.5,34]},ball:[68.968,39.196,2.123]},{players:{"1":[2.5,34],"2":[88.693,6.598],"3":[27.5,23.538],"4":[46.912,49.078],"5":[41.107,27.312],"6":[67.5,34],"7":[57.5,39.231],"8":[77.5,39.231],"9":[77.5,34],"10":[92.5,34],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[86.69,34.847],"104":[93.89,36.796],"105":[98.55,8.945],"106":[62.5,39.231],"107":[47.5,23.538],"109":[67.5,44.462],"110":[38.702,27.511],"111":[81.477,40.301],"112":[57.5,34]},ball:[67.47,39.345,1.616]},{players:{"1":[2.5,34],"2":[88.433,6.87],"3":[27.5,23.538],"4":[47.5,49.692],"5":[41.367,27.584],"6":[67.5,34],"7":[57.5,39.231],"8":[77.5,39.231],"9":[77.5,34],"10":[92.5,34],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[86.965,34.559],"104":[93.89,36.796],"105":[98.275,8.657],"106":[62.5,39.231],"107":[47.5,23.538],"109":[67.5,44.462],"110":[38.432,27.794],"111":[81.748,40.018],"112":[57.5,34]},ball:[66.007,39.491,1.048]},{players:{"1":[2.5,34],"2":[88.173,7.142],"3":[27.5,23.538],"4":[47.5,49.692],"5":[41.626,27.855],"6":[67.5,34],"7":[57.5,39.231],"8":[77.5,39.231],"9":[77.5,34],"10":[92.5,34],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[87.24,34.271],"104":[93.89,36.796],"105":[97.999,8.368],"106":[62.5,39.231],"107":[47.5,23.538],"109":[67.5,44.462],"110":[38.162,28.077],"111":[82.018,39.735],"112":[57.5,34]},ball:[64.581,39.633,.426]},{players:{"1":[2.5,34],"2":[87.913,7.414],"3":[27.5,23.538],"4":[47.5,49.692],"5":[41.886,28.127],"6":[67.5,34],"7":[57.5,39.231],"8":[77.5,39.231],"9":[77.5,34],"10":[92.5,34],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[87.5,34],"104":[93.89,36.796],"105":[97.723,8.08],"106":[62.566,39.248],"107":[47.5,23.538],"109":[67.5,44.462],"110":[37.891,28.36],"111":[82.288,39.452],"112":[57.5,34]},ball:[63.684,39.722,0]},{players:{"1":[2.5,34],"2":[87.654,7.685],"3":[27.5,23.538],"4":[47.5,49.692],"5":[42.146,28.399],"6":[67.5,34],"7":[57.5,39.231],"8":[77.5,39.231],"9":[77.5,34],"10":[92.5,34],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[87.5,34],"104":[93.89,36.796],"105":[97.5,7.846],"106":[63.233,39.424],"107":[47.5,23.538],"109":[67.5,44.462],"110":[37.621,28.643],"111":[82.5,39.231],"112":[57.5,34]},ball:[63.684,39.722,0]},{players:{"1":[2.5,34],"2":[87.5,7.846],"3":[27.5,23.538],"4":[47.5,49.692],"5":[42.405,28.67],"6":[67.5,34],"7":[57.5,39.231],"8":[77.5,39.231],"9":[77.5,34],"10":[92.5,34],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[87.5,34],"104":[93.89,36.796],"105":[97.5,7.846],"106":[64.06,39.643],"107":[47.5,23.538],"109":[67.5,44.462],"110":[37.5,28.769],"111":[82.5,39.231],"112":[57.5,34]},ball:[63.684,39.722,0]}],curve:[[93.076,36.796,0],[92.57,36.846,.244],[92.063,36.897,.479],[91.554,36.947,.707],[91.044,36.998,.927],[90.533,37.049,1.138],[90.021,37.1,1.341],[89.508,37.151,1.536],[88.994,37.202,1.722],[88.48,37.253,1.9],[87.964,37.305,2.069],[87.448,37.356,2.229],[86.932,37.407,2.381],[86.415,37.459,2.524],[85.898,37.51,2.658],[85.38,37.562,2.783],[84.863,37.614,2.899],[84.345,37.665,3.007],[83.828,37.717,3.105],[83.311,37.768,3.195],[82.794,37.819,3.275],[82.278,37.871,3.347],[81.763,37.922,3.409],[81.248,37.973,3.463],[80.734,38.025,3.508],[80.221,38.076,3.544],[79.709,38.127,3.571],[79.199,38.178,3.589],[78.69,38.228,3.598],[78.182,38.279,3.599],[77.676,38.329,3.592],[77.172,38.379,3.576],[76.669,38.429,3.551],[76.169,38.479,3.518],[75.67,38.529,3.478],[75.174,38.578,3.429],[74.68,38.628,3.372],[74.188,38.676,3.307],[73.699,38.725,3.235],[73.212,38.774,3.155],[72.728,38.822,3.068],[72.247,38.87,2.973],[71.768,38.917,2.871],[71.292,38.965,2.763],[70.82,39.012,2.647],[70.35,39.059,2.525],[69.883,39.105,2.396],[69.419,39.151,2.261],[68.958,39.197,2.12],[68.501,39.243,1.973],[68.046,39.288,1.82],[67.595,39.333,1.661],[67.147,39.378,1.497],[66.703,39.422,1.327],[66.261,39.466,1.152],[65.823,39.509,.972],[65.389,39.553,.787],[64.958,39.596,.597],[64.53,39.638,.402],[64.105,39.681,.203],[63.684,39.722,0]],ball:[63.548,39.722],height:0,end:{"1":[2.5,34],"2":[87.5,7.846],"3":[27.5,23.538],"4":[47.5,49.692],"5":[42.5,28.769],"6":[67.5,34],"7":[57.5,39.231],"8":[77.5,39.231],"9":[77.5,34],"10":[92.5,34],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[87.5,34],"104":[93.89,36.796],"105":[97.5,7.846],"106":[64.363,39.722],"107":[47.5,23.538],"109":[67.5,44.462],"110":[37.5,28.769],"111":[82.5,39.231],"112":[57.5,34]},next:106,after:{"1":[2.5,34],"2":[87.5,7.846],"3":[27.5,23.538],"4":[47.5,49.692],"5":[42.5,28.769],"6":[67.5,34],"7":[57.5,39.231],"8":[77.5,39.231],"9":[77.5,34],"10":[92.5,34],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[87.5,34],"104":[93.89,36.796],"105":[97.5,7.846],"106":[64.363,39.722],"107":[47.5,23.538],"109":[67.5,44.462],"110":[37.5,28.769],"111":[82.5,39.231],"112":[57.5,34]}},{index:116,type:"carry",actor:106,side:1,start:[62.5,39.231],target:[62.5,39.231],round:34,duration:.2,score:[0,0],carrier:106,previous:{"1":[2.5,34],"2":[87.5,7.846],"3":[27.5,23.538],"4":[47.5,49.692],"5":[42.5,28.769],"6":[67.5,34],"7":[57.5,39.231],"8":[77.5,39.231],"9":[77.5,34],"10":[92.5,34],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[87.5,34],"104":[93.89,36.796],"105":[97.5,7.846],"106":[64.363,39.722],"107":[47.5,23.538],"109":[67.5,44.462],"110":[37.5,28.769],"111":[82.5,39.231],"112":[57.5,34]},impact:.12,path:null,time:34,stamina:{"1":99,"2":86,"3":88,"4":90,"5":90,"6":89,"7":85,"8":86,"9":79,"10":85,"11":90,"101":98,"102":86,"103":90,"104":88,"105":89,"106":90,"107":86,"109":86,"110":87,"111":86,"112":88},samples:[{players:{"1":[2.5,34],"2":[87.5,7.846],"3":[27.5,23.538],"4":[47.5,49.692],"5":[42.5,28.769],"6":[67.5,34],"7":[57.5,39.231],"8":[77.5,39.231],"9":[77.5,34],"10":[92.5,34],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[87.5,34],"104":[93.89,36.796],"105":[97.5,7.846],"106":[64.363,39.722],"107":[47.5,23.538],"109":[67.5,44.462],"110":[37.5,28.769],"111":[82.5,39.231],"112":[57.5,34]},ball:[63.548,39.722,0]},{players:{"1":[2.5,34],"2":[87.5,7.846],"3":[27.5,23.538],"4":[47.5,49.692],"5":[42.5,28.769],"6":[67.5,34],"7":[57.5,39.231],"8":[77.5,39.231],"9":[77.5,34],"10":[92.5,34],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[87.5,34],"104":[93.89,36.796],"105":[97.5,7.846],"106":[64.337,39.716],"107":[47.5,23.538],"109":[67.5,44.462],"110":[37.5,28.769],"111":[82.5,39.231],"112":[57.5,34]},ball:[63.319,39.635,.015]},{players:{"1":[2.5,34],"2":[87.5,7.846],"3":[27.5,23.538],"4":[47.5,49.692],"5":[42.5,28.769],"6":[67.5,34],"7":[57.5,39.231],"8":[77.5,39.231],"9":[77.5,34],"10":[92.5,34],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[87.5,34],"104":[93.89,36.796],"105":[97.5,7.846],"106":[64.265,39.697],"107":[47.5,23.538],"109":[67.5,44.462],"110":[37.5,28.769],"111":[82.5,39.231],"112":[57.5,34]},ball:[63.103,39.553,.029]},{players:{"1":[2.5,34],"2":[87.5,7.846],"3":[27.5,23.538],"4":[47.5,49.692],"5":[42.5,28.769],"6":[67.5,34],"7":[57.5,39.231],"8":[77.5,39.231],"9":[77.5,34],"10":[92.5,34],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[87.5,34],"104":[93.89,36.796],"105":[97.5,7.846],"106":[64.154,39.667],"107":[47.5,23.538],"109":[67.5,44.462],"110":[37.5,28.769],"111":[82.5,39.231],"112":[57.5,34]},ball:[62.9,39.475,.042]},{players:{"1":[2.5,34],"2":[87.5,7.846],"3":[27.5,23.538],"4":[47.5,49.692],"5":[42.5,28.769],"6":[67.5,34],"7":[57.5,39.231],"8":[77.5,39.231],"9":[77.5,34],"10":[92.5,34],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[87.5,34],"104":[93.89,36.796],"105":[97.5,7.846],"106":[64.011,39.63],"107":[47.5,23.538],"109":[67.5,44.462],"110":[37.5,28.769],"111":[82.5,39.231],"112":[57.5,34]},ball:[62.712,39.403,.055]},{players:{"1":[2.5,34],"2":[87.5,7.846],"3":[27.5,23.538],"4":[47.5,49.692],"5":[42.5,28.769],"6":[67.5,34],"7":[57.5,39.231],"8":[77.5,39.231],"9":[77.5,34],"10":[92.5,34],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[87.5,34],"104":[93.89,36.796],"105":[97.5,7.846],"106":[63.845,39.586],"107":[47.5,23.538],"109":[67.5,44.462],"110":[37.5,28.769],"111":[82.5,39.231],"112":[57.5,34]},ball:[62.538,39.337,.066]},{players:{"1":[2.5,34],"2":[87.5,7.846],"3":[27.5,23.538],"4":[47.5,49.692],"5":[42.5,28.769],"6":[67.5,34.138],"7":[57.5,39.231],"8":[77.5,39.231],"9":[77.5,34],"10":[92.5,34],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[87.5,34],"104":[93.89,36.796],"105":[97.5,7.846],"106":[63.662,39.538],"107":[47.5,23.538],"109":[67.5,44.462],"110":[37.5,28.769],"111":[82.5,39.231],"112":[57.5,34]},ball:[62.379,39.276,.077]},{players:{"1":[2.5,34],"2":[87.5,7.846],"3":[27.5,23.538],"4":[47.5,49.692],"5":[42.5,28.769],"6":[67.5,34.288],"7":[57.5,39.231],"8":[77.5,39.231],"9":[77.5,34],"10":[92.5,34],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[87.5,34],"104":[93.89,36.796],"105":[97.5,7.846],"106":[63.47,39.487],"107":[47.5,23.538],"109":[67.5,44.462],"110":[37.5,28.769],"111":[82.5,39.231],"112":[57.5,34]},ball:[62.235,39.222,.086]},{players:{"1":[2.5,34],"2":[87.5,7.846],"3":[27.5,23.538],"4":[47.5,49.692],"5":[42.5,28.769],"6":[67.5,34.439],"7":[57.5,39.231],"8":[77.5,39.231],"9":[77.5,34],"10":[92.5,34],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[87.5,34],"104":[93.89,36.796],"105":[97.5,7.846],"106":[63.277,39.436],"107":[47.5,23.538],"109":[67.5,44.462],"110":[37.5,28.769],"111":[82.5,39.231],"112":[57.5,34]},ball:[62.108,39.173,.094]},{players:{"1":[2.5,34],"2":[87.5,7.846],"3":[27.5,23.538],"4":[47.5,49.692],"5":[42.5,28.772],"6":[67.5,34.589],"7":[57.5,39.231],"8":[77.5,39.231],"9":[77.5,34],"10":[92.5,34],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[87.5,34],"104":[93.89,36.796],"105":[97.5,7.846],"106":[63.089,39.386],"107":[47.5,23.538],"109":[67.5,44.462],"110":[37.5,28.769],"111":[82.5,39.231],"112":[57.5,34]},ball:[61.998,39.131,.102]},{players:{"1":[2.5,34],"2":[87.5,7.846],"3":[27.5,23.538],"4":[47.5,49.692],"5":[42.5,28.825],"6":[67.5,34.74],"7":[57.5,39.231],"8":[77.5,39.231],"9":[77.5,34],"10":[92.5,34],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[87.5,34],"104":[93.89,36.796],"105":[97.5,7.846],"106":[62.915,39.34],"107":[47.5,23.538],"109":[67.5,44.462],"110":[37.5,28.769],"111":[82.5,39.231],"112":[57.5,34]},ball:[61.905,39.096,.108]},{players:{"1":[2.5,34],"2":[87.5,7.846],"3":[27.5,23.538],"4":[47.5,49.692],"5":[42.5,28.879],"6":[67.5,34.89],"7":[57.5,39.231],"8":[77.5,39.231],"9":[77.5,34],"10":[92.5,34],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[87.5,34],"104":[93.89,36.796],"105":[97.5,7.846],"106":[62.762,39.3],"107":[47.5,23.538],"109":[67.491,44.471],"110":[37.5,28.769],"111":[82.5,39.231],"112":[57.5,34]},ball:[61.83,39.067,.113]},{players:{"1":[2.5,34],"2":[87.5,7.846],"3":[27.5,23.538],"4":[47.5,49.692],"5":[42.5,28.933],"6":[67.5,35.041],"7":[57.5,39.231],"8":[77.5,39.231],"9":[77.5,34],"10":[92.5,34],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[87.5,34],"104":[93.89,36.796],"105":[97.5,7.846],"106":[62.638,39.267],"107":[47.5,23.538],"109":[67.373,44.595],"110":[37.5,28.769],"111":[82.5,39.231],"112":[57.5,34]},ball:[61.774,39.046,.116]},{players:{"1":[2.5,34],"2":[87.5,7.846],"3":[27.5,23.538],"4":[47.5,49.692],"5":[42.5,28.987],"6":[67.5,35.191],"7":[57.5,39.231],"8":[77.5,39.231],"9":[77.5,34],"10":[92.5,34],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[87.5,34],"104":[93.89,36.796],"105":[97.5,7.846],"106":[62.549,39.244],"107":[47.5,23.538],"109":[67.254,44.718],"110":[37.5,28.769],"111":[82.5,39.231],"112":[57.5,34]},ball:[61.736,39.031,.119]},{players:{"1":[2.5,34],"2":[87.5,7.846],"3":[27.5,23.538],"4":[47.5,49.692],"5":[42.5,29.041],"6":[67.5,35.342],"7":[57.5,39.231],"8":[77.5,39.231],"9":[77.5,34],"10":[92.5,34],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[87.5,34],"104":[93.89,36.796],"105":[97.5,7.846],"106":[62.504,39.232],"107":[47.5,23.538],"109":[67.136,44.842],"110":[37.5,28.769],"111":[82.5,39.231],"112":[57.345,34]},ball:[61.718,39.025,.12]},{players:{"1":[2.5,34],"2":[87.5,7.846],"3":[27.5,23.538],"4":[47.5,49.692],"5":[42.5,29.095],"6":[67.5,35.492],"7":[57.5,39.231],"8":[77.483,39.213],"9":[77.5,34],"10":[92.5,34],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[87.5,34],"104":[93.89,36.796],"105":[97.5,7.846],"106":[62.5,39.231],"107":[47.5,23.538],"109":[67.018,44.966],"110":[37.5,28.769],"111":[82.5,39.231],"112":[57.147,34]},ball:[61.716,39.026,.119]},{players:{"1":[2.5,34],"2":[87.5,7.846],"3":[27.5,23.538],"4":[47.5,49.692],"5":[42.5,29.149],"6":[67.5,35.643],"7":[57.5,39.231],"8":[77.442,39.17],"9":[77.5,34],"10":[92.5,34],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[87.5,34],"104":[93.89,36.796],"105":[97.5,7.846],"106":[62.5,39.231],"107":[47.5,23.538],"109":[66.899,45.09],"110":[37.5,28.769],"111":[82.5,39.231],"112":[56.95,34]},ball:[61.714,39.039,.111]},{players:{"1":[2.5,34],"2":[87.5,7.846],"3":[27.5,23.538],"4":[47.5,49.692],"5":[42.5,29.203],"6":[67.5,35.793],"7":[57.5,39.231],"8":[77.402,39.128],"9":[77.5,33.94],"10":[92.5,34],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[87.5,34],"104":[93.89,36.796],"105":[97.5,7.846],"106":[62.5,39.231],"107":[47.5,23.538],"109":[66.781,45.214],"110":[37.496,28.773],"111":[82.5,39.231],"112":[56.752,34]},ball:[61.711,39.061,.098]},{players:{"1":[2.5,34],"2":[87.5,7.846],"3":[27.5,23.538],"4":[47.5,49.692],"5":[42.5,29.257],"6":[67.5,35.944],"7":[57.5,39.231],"8":[77.361,39.085],"9":[77.5,33.785],"10":[92.51,33.99],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[87.5,34],"104":[93.89,36.796],"105":[97.5,7.846],"106":[62.5,39.231],"107":[47.5,23.538],"109":[66.663,45.338],"110":[37.455,28.817],"111":[82.5,39.231],"112":[56.554,34]},ball:[61.707,39.089,.082]},{players:{"1":[2.5,34],"2":[87.5,7.846],"3":[27.5,23.538],"4":[47.5,49.692],"5":[42.5,29.311],"6":[67.5,36.094],"7":[57.5,39.231],"8":[77.32,39.043],"9":[77.5,33.63],"10":[92.552,33.946],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[87.525,33.974],"104":[93.89,36.796],"105":[97.5,7.846],"106":[62.5,39.231],"107":[47.5,23.538],"109":[66.544,45.462],"110":[37.413,28.86],"111":[82.522,39.231],"112":[56.357,34]},ball:[61.702,39.121,.064]},{players:{"1":[2.5,34],"2":[87.5,7.846],"3":[27.5,23.538],"4":[47.5,49.692],"5":[42.5,29.365],"6":[67.5,36.245],"7":[57.5,39.231],"8":[77.28,39],"9":[77.5,33.475],"10":[92.594,33.902],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[87.567,33.93],"104":[93.89,36.796],"105":[97.5,7.846],"106":[62.5,39.231],"107":[47.5,23.538],"109":[66.426,45.585],"110":[37.372,28.903],"111":[82.582,39.231],"112":[56.159,34]},ball:[61.697,39.153,.045]},{players:{"1":[2.5,34],"2":[87.5,7.846],"3":[27.5,23.538],"4":[47.5,49.692],"5":[42.5,29.419],"6":[67.5,36.395],"7":[57.5,39.231],"8":[77.239,38.958],"9":[77.5,33.32],"10":[92.635,33.858],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[87.61,33.885],"104":[93.89,36.796],"105":[97.5,7.846],"106":[62.5,39.231],"107":[47.5,23.538],"109":[66.307,45.709],"110":[37.331,28.947],"111":[82.642,39.231],"112":[55.962,34]},ball:[61.693,39.183,.028]},{players:{"1":[2.5,34],"2":[87.5,7.846],"3":[27.5,23.538],"4":[47.5,49.692],"5":[42.5,29.473],"6":[67.5,36.546],"7":[57.5,39.231],"8":[77.198,38.915],"9":[77.5,33.165],"10":[92.677,33.814],"11":[97.5,54.923],"101":[102.5,34],"102":[102.5,54.923],"103":[87.652,33.841],"104":[93.841,36.774],"105":[97.5,7.846],"106":[62.5,39.231],"107":[47.5,23.538],"109":[66.189,45.833],"110":[37.289,28.99],"111":[82.702,39.231],"112":[55.764,34]},ball:[61.689,39.208,.013]},{players:{"1":[2.5,34],"2":[87.465,7.883],"3":[27.576,23.538],"4":[47.5,49.692],"5":[42.5,29.527],"6":[67.5,36.696],"7":[57.5,39.231],"8":[77.158,38.873],"9":[77.5,33.011],"10":[92.719,33.77],"11":[97.495,54.918],"101":[102.5,34],"102":[102.5,54.923],"103":[87.694,33.797],"104":[93.786,36.75],"105":[97.5,7.846],"106":[62.5,39.231],"107":[47.5,23.593],"109":[66.071,45.957],"110":[37.248,29.033],"111":[82.762,39.231],"112":[55.567,34]},ball:[61.687,39.225,.004]}],curve:null,ball:[61.686,39.231],height:0,end:{"1":[2.5,34],"2":[87.422,7.928],"3":[27.703,23.538],"4":[47.5,49.692],"5":[42.5,29.581],"6":[67.5,36.847],"7":[57.5,39.231],"8":[77.117,38.83],"9":[77.5,32.856],"10":[92.761,33.727],"11":[97.451,54.872],"101":[102.5,34],"102":[102.5,54.923],"103":[87.737,33.753],"104":[93.73,36.726],"105":[97.5,7.846],"106":[62.5,39.231],"107":[47.5,23.651],"109":[65.952,46.081],"110":[37.206,29.077],"111":[82.822,39.231],"112":[55.369,34]},next:106,after:{"1":[2.5,34],"2":[87.422,7.928],"3":[27.703,23.538],"4":[47.5,49.692],"5":[42.5,29.581],"6":[67.5,36.847],"7":[57.5,39.231],"8":[77.117,38.83],"9":[77.5,32.856],"10":[92.761,33.727],"11":[97.451,54.872],"101":[102.5,34],"102":[102.5,54.923],"103":[87.737,33.753],"104":[93.73,36.726],"105":[97.5,7.846],"106":[62.5,39.231],"107":[47.5,23.651],"109":[65.952,46.081],"110":[37.206,29.077],"111":[82.822,39.231],"112":[55.369,34]}},{index:117,type:"pass",actor:106,side:1,start:[62.5,39.231],target:[42.5,23.538],round:34,duration:1.242,score:[0,0],carrier:106,previous:{"1":[2.5,34],"2":[87.422,7.928],"3":[27.703,23.538],"4":[47.5,49.692],"5":[42.5,29.581],"6":[67.5,36.847],"7":[57.5,39.231],"8":[77.117,38.83],"9":[77.5,32.856],"10":[92.761,33.727],"11":[97.451,54.872],"101":[102.5,34],"102":[102.5,54.923],"103":[87.737,33.753],"104":[93.73,36.726],"105":[97.5,7.846],"106":[62.5,39.231],"107":[47.5,23.651],"109":[65.952,46.081],"110":[37.206,29.077],"111":[82.822,39.231],"112":[55.369,34]},release:.13487671924600825,impact:.9906774933805704,path:{keys:["from","to","bend","apex","ratio","speed","kind","control","table","length","duration"],type:"curve_right"},time:34,stamina:{"1":99,"2":86,"3":88,"4":90,"5":90,"6":89,"7":85,"8":86,"9":79,"10":85,"11":90,"101":98,"102":86,"103":90,"104":88,"105":89,"106":90,"107":86,"109":86,"110":87,"111":86,"112":88},samples:[{players:{"1":[2.5,34],"2":[87.422,7.928],"3":[27.703,23.538],"4":[47.5,49.692],"5":[42.5,29.581],"6":[67.5,36.847],"7":[57.5,39.231],"8":[77.117,38.83],"9":[77.5,32.856],"10":[92.761,33.727],"11":[97.451,54.872],"101":[102.5,34],"102":[102.5,54.923],"103":[87.737,33.753],"104":[93.73,36.726],"105":[97.5,7.846],"106":[62.5,39.231],"107":[47.5,23.651],"109":[65.952,46.081],"110":[37.206,29.077],"111":[82.822,39.231],"112":[55.369,34]},ball:[61.686,39.231,0]},{players:{"1":[2.5,34],"2":[87.422,7.928],"3":[27.703,23.538],"4":[47.5,49.692],"5":[42.5,29.581],"6":[67.448,36.817],"7":[57.5,38.677],"8":[77.117,38.83],"9":[77.5,32.856],"10":[92.761,33.727],"11":[97.451,54.872],"101":[102.5,34],"102":[102.5,54.923],"103":[87.737,33.753],"104":[93.73,36.726],"105":[97.5,7.846],"106":[62.5,39.231],"107":[47.239,23.645],"109":[65.952,46.081],"110":[37.206,29.077],"111":[82.822,39.231],"112":[55.369,34]},ball:[61.686,39.231,0]},{players:{"1":[2.5,34],"2":[87.422,7.928],"3":[27.703,23.538],"4":[47.5,49.692],"5":[42.5,29.581],"6":[67.143,36.643],"7":[57.5,38.123],"8":[77.117,38.83],"9":[77.5,32.856],"10":[92.761,33.727],"11":[97.451,54.872],"101":[102.5,34],"102":[102.5,54.923],"103":[87.737,33.753],"104":[93.73,36.726],"105":[97.5,7.846],"106":[62.5,39.231],"107":[46.978,23.639],"109":[65.952,46.081],"110":[37.206,29.077],"111":[82.822,39.231],"112":[55.369,34]},ball:[61.686,39.231,0]},{players:{"1":[2.5,34],"2":[87.422,7.928],"3":[28.019,23.538],"4":[47.846,49.692],"5":[42.5,29.581],"6":[66.837,36.469],"7":[57.5,37.569],"8":[76.938,38.643],"9":[77.354,32.737],"10":[92.761,33.727],"11":[97.451,54.872],"101":[102.5,34],"102":[102.5,54.923],"103":[87.737,33.753],"104":[93.73,36.726],"105":[97.5,7.846],"106":[62.5,39.231],"107":[46.716,23.633],"109":[65.952,46.081],"110":[37.206,29.077],"111":[82.822,39.231],"112":[55.231,34]},ball:[61.536,38.602,0]},{players:{"1":[2.5,34],"2":[87.305,8.05],"3":[28.378,23.538],"4":[48.204,49.692],"5":[42.5,29.581],"6":[66.532,36.295],"7":[57.5,37.015],"8":[76.698,38.392],"9":[77.083,32.515],"10":[92.752,33.547],"11":[97.451,54.872],"101":[102.5,34],"102":[102.5,54.923],"103":[87.878,33.76],"104":[93.73,36.726],"105":[97.5,7.846],"106":[62.5,39.231],"107":[46.455,23.627],"109":[65.719,46.325],"110":[37.25,28.261],"111":[82.741,39.151],"112":[54.858,34]},ball:[61.091,37.034,0]},{players:{"1":[2.5,34],"2":[87.066,8.3],"3":[28.736,23.538],"4":[48.562,49.692],"5":[42.5,29.581],"6":[66.226,36.121],"7":[57.5,36.461],"8":[76.458,38.141],"9":[76.812,32.294],"10":[92.733,33.193],"11":[97.249,54.66],"101":[102.5,34],"102":[102.5,54.83],"103":[88.257,33.78],"104":[93.815,36.899],"105":[97.5,7.846],"106":[62.5,39.231],"107":[46.194,23.621],"109":[65.465,46.591],"110":[37.297,27.365],"111":[82.484,38.899],"112":[54.486,34]},ball:[60.547,35.516,0]},{players:{"1":[2.5,34],"2":[86.828,8.55],"3":[29.095,23.538],"4":[48.92,49.692],"5":[42.5,29.581],"6":[65.92,35.947],"7":[57.5,35.907],"8":[76.218,37.89],"9":[76.541,32.072],"10":[92.715,32.84],"11":[96.997,54.396],"101":[102.5,34],"102":[102.5,54.474],"103":[88.636,33.799],"104":[93.973,37.223],"105":[97.455,7.799],"106":[62.5,39.231],"107":[45.933,23.615],"109":[65.211,46.856],"110":[37.345,26.469],"111":[82.227,38.646],"112":[54.113,34]},ball:[59.902,34.057,0]},{players:{"1":[2.5,34],"2":[86.589,8.799],"3":[29.453,23.538],"4":[49.278,49.692],"5":[42.5,29.581],"6":[65.615,35.773],"7":[57.5,35.353],"8":[75.979,37.639],"9":[76.27,31.851],"10":[92.696,32.486],"11":[96.744,54.133],"101":[102.5,34],"102":[102.5,54.119],"103":[89.015,33.819],"104":[94.13,37.547],"105":[97.201,7.533],"106":[62.5,39.231],"107":[45.672,23.61],"109":[64.957,47.122],"110":[37.392,25.574],"111":[81.97,38.393],"112":[53.741,34]},ball:[59.152,32.667,0]},{players:{"1":[2.5,34],"2":[86.35,9.049],"3":[29.812,23.538],"4":[49.636,49.692],"5":[42.5,29.581],"6":[65.309,35.599],"7":[57.5,34.799],"8":[75.739,37.388],"9":[75.999,31.629],"10":[92.677,32.133],"11":[96.492,53.869],"101":[102.5,34],"102":[102.5,53.764],"103":[89.393,33.839],"104":[94.288,37.871],"105":[96.948,7.268],"106":[62.5,39.231],"107":[45.411,23.604],"109":[64.703,47.387],"110":[37.44,24.678],"111":[81.713,38.14],"112":[53.368,34]},ball:[58.299,31.356,0]},{players:{"1":[2.5,34],"2":[86.111,9.299],"3":[30.17,23.538],"4":[49.994,49.692],"5":[42.5,29.581],"6":[65.004,35.425],"7":[57.5,34.245],"8":[75.499,37.137],"9":[75.728,31.407],"10":[92.659,31.779],"11":[96.24,53.605],"101":[102.5,34],"102":[102.5,53.409],"103":[89.772,33.858],"104":[94.446,38.194],"105":[96.694,7.003],"106":[62.5,39.231],"107":[45.149,23.598],"109":[64.449,47.653],"110":[37.487,23.782],"111":[81.456,37.888],"112":[52.995,34]},ball:[57.344,30.133,0]},{players:{"1":[2.5,34],"2":[85.872,9.549],"3":[30.529,23.538],"4":[50.352,49.692],"5":[42.5,29.581],"6":[64.698,35.251],"7":[57.5,33.691],"8":[75.259,36.886],"9":[75.457,31.186],"10":[92.64,31.426],"11":[95.988,53.342],"101":[102.5,34],"102":[102.5,53.054],"103":[90.151,33.878],"104":[94.604,38.518],"105":[96.441,6.738],"106":[62.5,39.231],"107":[44.888,23.592],"109":[64.195,47.919],"110":[37.5,23.538],"111":[81.198,37.635],"112":[52.623,34]},ball:[56.297,29.009,0]},{players:{"1":[2.5,34],"2":[85.633,9.799],"3":[30.887,23.538],"4":[50.71,49.692],"5":[42.5,29.581],"6":[64.392,35.077],"7":[57.5,33.137],"8":[75.019,36.636],"9":[75.186,30.964],"10":[92.621,31.072],"11":[95.736,53.078],"101":[102.5,34],"102":[102.5,52.699],"103":[90.53,33.898],"104":[94.762,38.842],"105":[96.187,6.473],"106":[62.5,39.231],"107":[44.627,23.586],"109":[63.942,48.184],"110":[37.5,23.538],"111":[80.941,37.382],"112":[52.5,34]},ball:[55.166,27.988,0]},{players:{"1":[2.5,34],"2":[85.395,10.049],"3":[31.246,23.538],"4":[51.068,49.692],"5":[42.5,29.581],"6":[64.087,34.903],"7":[57.5,32.583],"8":[74.779,36.385],"9":[74.915,30.743],"10":[92.603,30.719],"11":[95.484,52.814],"101":[102.5,34],"102":[102.5,52.344],"103":[90.909,33.917],"104":[94.919,39.166],"105":[95.934,6.207],"106":[62.5,39.231],"107":[44.366,23.58],"109":[63.688,48.45],"110":[37.5,23.538],"111":[80.684,37.129],"112":[52.5,34]},ball:[53.964,27.074,0]},{players:{"1":[2.5,34],"2":[85.156,10.299],"3":[31.604,23.538],"4":[51.426,49.692],"5":[42.5,29.581],"6":[63.781,34.73],"7":[57.5,32.029],"8":[74.54,36.134],"9":[74.644,30.521],"10":[92.584,30.366],"11":[95.232,52.55],"101":[102.5,34],"102":[102.5,51.989],"103":[91.288,33.937],"104":[95.077,39.49],"105":[95.68,5.942],"106":[62.5,39.231],"107":[44.105,23.574],"109":[63.434,48.715],"110":[37.5,23.538],"111":[80.427,36.877],"112":[52.5,34]},ball:[52.705,26.268,0]},{players:{"1":[2.5,34],"2":[84.917,10.548],"3":[31.963,23.538],"4":[51.784,49.692],"5":[42.5,29.581],"6":[63.476,34.556],"7":[57.5,31.475],"8":[74.3,35.883],"9":[74.373,30.3],"10":[92.566,30.012],"11":[94.98,52.287],"101":[102.5,34],"102":[102.5,51.634],"103":[91.667,33.957],"104":[95.235,39.814],"105":[95.427,5.677],"106":[62.5,39.231],"107":[43.844,23.569],"109":[63.18,48.981],"110":[37.5,23.538],"111":[80.17,36.624],"112":[52.5,34]},ball:[51.404,25.566,0]},{players:{"1":[2.5,34],"2":[84.678,10.798],"3":[32.321,23.538],"4":[52.142,49.692],"5":[42.5,29.581],"6":[63.17,34.382],"7":[57.5,30.921],"8":[74.06,35.632],"9":[74.102,30.078],"10":[92.547,29.659],"11":[94.728,52.023],"101":[102.5,34],"102":[102.5,51.279],"103":[92.046,33.976],"104":[95.393,40.137],"105":[95.173,5.412],"106":[62.5,39.231],"107":[43.582,23.563],"109":[62.926,49.247],"110":[37.5,23.538],"111":[79.913,36.371],"112":[52.5,34]},ball:[50.073,24.963,0]},{players:{"1":[2.5,34],"2":[84.439,11.048],"3":[32.5,23.538],"4":[52.5,49.692],"5":[42.5,29.581],"6":[62.865,34.208],"7":[57.5,30.367],"8":[73.82,35.381],"9":[73.831,29.857],"10":[92.528,29.305],"11":[94.476,51.759],"101":[102.5,34],"102":[102.5,50.924],"103":[92.424,33.996],"104":[95.551,40.461],"105":[94.92,5.147],"106":[62.5,39.231],"107":[43.321,23.557],"109":[62.672,49.512],"110":[37.5,23.538],"111":[79.655,36.118],"112":[52.5,34]},ball:[48.724,24.452,0]},{players:{"1":[2.5,34],"2":[84.2,11.298],"3":[32.5,23.538],"4":[52.5,49.692],"5":[42.5,29.581],"6":[62.559,34.034],"7":[57.5,29.813],"8":[73.58,35.13],"9":[73.559,29.635],"10":[92.51,28.952],"11":[94.224,51.495],"101":[102.5,34],"102":[102.5,50.569],"103":[92.5,34],"104":[95.708,40.785],"105":[94.666,4.881],"106":[62.5,39.231],"107":[43.06,23.551],"109":[62.5,49.692],"110":[37.5,23.538],"111":[79.398,35.866],"112":[52.5,34]},ball:[47.366,24.024,0]},{players:{"1":[2.5,34],"2":[83.962,11.548],"3":[32.5,23.538],"4":[52.5,49.692],"5":[42.5,29.581],"6":[62.5,34],"7":[57.5,29.259],"8":[73.341,34.879],"9":[73.288,29.414],"10":[92.5,28.769],"11":[93.972,51.232],"101":[102.5,34],"102":[102.5,50.214],"103":[92.5,34],"104":[95.866,41.109],"105":[94.413,4.616],"106":[62.5,39.231],"107":[42.799,23.545],"109":[62.5,49.692],"110":[37.5,23.538],"111":[79.141,35.613],"112":[52.5,34]},ball:[46.008,23.672,0]},{players:{"1":[2.5,34],"2":[83.723,11.798],"3":[32.5,23.538],"4":[52.5,49.692],"5":[42.5,29.581],"6":[62.5,34],"7":[57.5,28.769],"8":[73.101,34.628],"9":[73.017,29.192],"10":[92.5,28.769],"11":[93.719,50.968],"101":[102.5,34],"102":[102.5,49.859],"103":[92.5,34],"104":[96.024,41.433],"105":[94.159,4.351],"106":[62.5,39.231],"107":[42.538,23.539],"109":[62.5,49.692],"110":[37.5,23.538],"111":[78.884,35.36],"112":[52.5,34]},ball:[44.655,23.388,0]},{players:{"1":[2.5,34],"2":[83.484,12.048],"3":[32.5,23.538],"4":[52.5,49.692],"5":[42.5,29.581],"6":[62.5,34],"7":[57.5,28.769],"8":[72.861,34.377],"9":[72.746,28.97],"10":[92.5,28.769],"11":[93.467,50.704],"101":[102.5,34],"102":[102.5,49.692],"103":[92.5,34],"104":[96.182,41.756],"105":[93.906,4.086],"106":[62.5,39.231],"107":[42.75,23.519],"109":[62.5,49.692],"110":[37.5,23.538],"111":[78.627,35.108],"112":[52.5,34]},ball:[44.461,23.352,0]},{players:{"1":[2.5,34],"2":[83.245,12.297],"3":[32.5,23.538],"4":[52.5,49.692],"5":[42.5,29.581],"6":[62.5,34],"7":[57.5,28.769],"8":[72.621,34.127],"9":[72.5,28.769],"10":[92.5,28.769],"11":[93.215,50.441],"101":[102.5,34],"102":[102.5,49.692],"103":[92.5,34],"104":[96.34,42.08],"105":[93.652,3.821],"106":[62.5,39.231],"107":[43.462,23.464],"109":[62.5,49.692],"110":[37.5,23.538],"111":[78.37,34.855],"112":[52.5,34]},ball:[44.461,23.352,0]},{players:{"1":[2.5,34],"2":[83.006,12.547],"3":[32.5,23.538],"4":[52.5,49.692],"5":[42.5,29.581],"6":[62.5,34],"7":[57.5,28.769],"8":[72.5,34],"9":[72.5,28.769],"10":[92.5,28.769],"11":[92.963,50.177],"101":[102.5,34],"102":[102.5,49.692],"103":[92.5,34],"104":[96.497,42.404],"105":[93.399,3.556],"106":[62.5,39.231],"107":[44.278,23.4],"109":[62.5,49.692],"110":[37.5,23.538],"111":[78.113,34.602],"112":[52.5,34]},ball:[44.461,23.352,0]},{players:{"1":[2.5,34],"2":[82.767,12.797],"3":[32.5,23.538],"4":[52.5,49.692],"5":[42.5,29.581],"6":[62.5,34],"7":[57.5,28.769],"8":[72.5,34],"9":[72.5,28.769],"10":[92.5,28.769],"11":[92.711,49.913],"101":[102.5,34],"102":[102.5,49.692],"103":[92.5,34],"104":[96.655,42.728],"105":[93.145,3.29],"106":[62.5,39.231],"107":[44.828,23.357],"109":[62.5,49.692],"110":[37.5,23.538],"111":[77.855,34.349],"112":[52.5,34]},ball:[44.461,23.352,0]}],curve:[[61.686,39.231,0],[61.582,38.787,0],[61.471,38.347,0],[61.353,37.91,0],[61.228,37.477,0],[61.095,37.047,0],[60.955,36.621,0],[60.807,36.199,0],[60.651,35.781,0],[60.488,35.368,0],[60.316,34.959,0],[60.137,34.555,0],[59.95,34.156,0],[59.755,33.762,0],[59.552,33.374,0],[59.34,32.991,0],[59.121,32.615,0],[58.894,32.244,0],[58.659,31.879,0],[58.416,31.522,0],[58.165,31.17,0],[57.906,30.826,0],[57.64,30.489,0],[57.367,30.159,0],[57.086,29.837,0],[56.798,29.522,0],[56.504,29.216,0],[56.203,28.917,0],[55.895,28.626,0],[55.582,28.343,0],[55.262,28.068,0],[54.938,27.802,0],[54.608,27.544,0],[54.273,27.294,0],[53.933,27.053,0],[53.589,26.82,0],[53.241,26.595,0],[52.889,26.378,0],[52.534,26.169,0],[52.176,25.968,0],[51.815,25.775,0],[51.451,25.59,0],[51.085,25.412,0],[50.717,25.242,0],[50.347,25.079,0],[49.976,24.923,0],[49.603,24.775,0],[49.229,24.633,0],[48.855,24.498,0],[48.479,24.369,0],[48.103,24.246,0],[47.727,24.13,0],[47.351,24.02,0],[46.974,23.915,0],[46.598,23.817,0],[46.222,23.723,0],[45.846,23.635,0],[45.471,23.552,0],[45.096,23.474,0],[44.722,23.401,0],[44.349,23.332,0]],ball:[44.077,23.352],height:0,end:{"1":[2.5,34],"2":[82.529,13.047],"3":[32.5,23.538],"4":[52.5,49.692],"5":[42.5,29.581],"6":[62.5,34],"7":[57.5,28.769],"8":[72.5,34],"9":[72.5,28.769],"10":[92.5,28.769],"11":[92.5,49.692],"101":[102.5,34],"102":[102.5,49.692],"103":[92.5,34],"104":[96.813,43.052],"105":[92.892,3.025],"106":[62.5,39.231],"107":[44.891,23.352],"109":[62.5,49.692],"110":[37.5,23.538],"111":[77.598,34.097],"112":[52.5,34]},next:107,after:{"1":[2.5,34],"2":[82.529,13.047],"3":[32.5,23.538],"4":[52.5,49.692],"5":[42.5,29.581],"6":[62.5,34],"7":[57.5,28.769],"8":[72.5,34],"9":[72.5,28.769],"10":[92.5,28.769],"11":[92.5,49.692],"101":[102.5,34],"102":[102.5,49.692],"103":[92.5,34],"104":[96.813,43.052],"105":[92.892,3.025],"106":[62.5,39.231],"107":[44.891,23.352],"109":[62.5,49.692],"110":[37.5,23.538],"111":[77.598,34.097],"112":[52.5,34]}},{index:118,type:"pass",actor:107,side:1,start:[42.5,23.538],target:[22.5,23.538],round:34,duration:1.502,score:[0,0],carrier:107,previous:{"1":[2.5,34],"2":[82.529,13.047],"3":[32.5,23.538],"4":[52.5,49.692],"5":[42.5,29.581],"6":[62.5,34],"7":[57.5,28.769],"8":[72.5,34],"9":[72.5,28.769],"10":[92.5,28.769],"11":[92.5,49.692],"101":[102.5,34],"102":[102.5,49.692],"103":[92.5,34],"104":[96.813,43.052],"105":[92.892,3.025],"106":[62.5,39.231],"107":[44.891,23.352],"109":[62.5,49.692],"110":[37.5,23.538],"111":[77.598,34.097],"112":[52.5,34]},release:.12295959595959594,impact:.9473898927443326,path:{keys:["from","to","bend","apex","ratio","speed","kind","control","table","length","duration"],type:"loft"},time:34,stamina:{"1":99,"2":86,"3":88,"4":90,"5":90,"6":88,"7":85,"8":86,"9":79,"10":85,"11":90,"101":98,"102":86,"103":90,"104":88,"105":89,"106":90,"107":86,"109":86,"110":87,"111":86,"112":88},samples:[{players:{"1":[2.5,34],"2":[82.529,13.047],"3":[32.5,23.538],"4":[52.5,49.692],"5":[42.5,29.581],"6":[62.5,34],"7":[57.5,28.769],"8":[72.5,34],"9":[72.5,28.769],"10":[92.5,28.769],"11":[92.5,49.692],"101":[102.5,34],"102":[102.5,49.692],"103":[92.5,34],"104":[96.813,43.052],"105":[92.892,3.025],"106":[62.5,39.231],"107":[44.891,23.352],"109":[62.5,49.692],"110":[37.5,23.538],"111":[77.598,34.097],"112":[52.5,34]},ball:[44.077,23.352,0]},{players:{"1":[2.5,34],"2":[82.529,13.047],"3":[32.5,23.538],"4":[52.5,49.692],"5":[42.5,29.581],"6":[62.5,34],"7":[57.5,28.769],"8":[72.5,34],"9":[72.5,28.769],"10":[92.5,28.769],"11":[92.5,49.692],"101":[102.5,34],"102":[102.5,49.692],"103":[92.5,34],"104":[96.813,43.052],"105":[92.892,3.025],"106":[62.5,39.231],"107":[44.891,23.352],"109":[62.5,49.692],"110":[36.765,23.538],"111":[77.598,34.097],"112":[52.5,34]},ball:[44.077,23.352,0]},{players:{"1":[2.5,34],"2":[82.529,13.047],"3":[32.5,23.538],"4":[52.5,49.692],"5":[42.5,29.581],"6":[62.5,34],"7":[57.5,28.769],"8":[72.5,34],"9":[72.5,28.769],"10":[92.5,28.769],"11":[92.5,49.692],"101":[102.5,34],"102":[102.5,49.692],"103":[92.5,34],"104":[96.813,43.052],"105":[92.892,3.025],"106":[62.5,39.231],"107":[44.891,23.352],"109":[62.5,49.692],"110":[36.03,23.538],"111":[77.598,34.097],"112":[52.5,34]},ball:[44.021,23.352,.047]},{players:{"1":[2.5,34],"2":[82.516,13.047],"3":[32.5,23.538],"4":[51.998,49.692],"5":[42.83,29.181],"6":[62.258,33.747],"7":[57.005,28.769],"8":[72.342,34],"9":[71.999,29.294],"10":[92.5,28.769],"11":[92.5,49.692],"101":[102.5,34],"102":[102.5,49.692],"103":[92.5,34],"104":[96.813,43.052],"105":[92.892,3.025],"106":[62.5,39.231],"107":[44.891,23.352],"109":[62.5,49.692],"110":[35.295,23.538],"111":[77.598,34.097],"112":[51.958,34]},ball:[42.43,23.348,1.273]},{players:{"1":[2.5,34],"2":[82.082,13.05],"3":[32.5,23.538],"4":[51.208,49.692],"5":[43.35,28.554],"6":[61.877,33.348],"7":[56.227,28.769],"8":[71.907,34],"9":[71.211,30.117],"10":[92.483,28.769],"11":[92.5,49.692],"101":[102.5,34],"102":[102.5,49.692],"103":[92.5,34],"104":[96.813,43.052],"105":[92.892,3.025],"106":[62.347,39.231],"107":[44.891,23.352],"109":[62.37,49.829],"110":[34.56,23.538],"111":[77.595,34.288],"112":[50.593,34]},ball:[40.778,23.344,2.337]},{players:{"1":[2.5,34],"2":[81.649,13.052],"3":[32.5,23.538],"4":[50.419,49.692],"5":[43.869,27.926],"6":[61.496,32.95],"7":[55.449,28.769],"8":[71.471,34],"9":[70.424,30.941],"10":[92.025,28.769],"11":[92.266,49.447],"101":[102.5,34],"102":[102.5,49.491],"103":[92.5,33.624],"104":[96.813,43.052],"105":[92.513,2.996],"106":[61.887,39.231],"107":[44.891,23.352],"109":[62.063,50.15],"110":[33.826,23.538],"111":[77.572,35.491],"112":[49.229,34]},ball:[39.068,23.34,3.215]},{players:{"1":[2.5,34],"2":[81.215,13.055],"3":[32.5,23.538],"4":[49.63,49.692],"5":[44.388,27.299],"6":[61.116,32.552],"7":[54.671,28.769],"8":[71.036,34],"9":[69.637,31.765],"10":[91.568,28.769],"11":[91.961,49.128],"101":[102.5,34],"102":[102.5,49.061],"103":[92.5,33.195],"104":[96.813,43.052],"105":[92.054,2.961],"106":[61.427,39.231],"107":[44.891,23.352],"109":[61.755,50.471],"110":[33.091,23.538],"111":[77.549,36.693],"112":[47.864,34]},ball:[37.31,23.336,3.881]},{players:{"1":[2.5,34],"2":[80.782,13.057],"3":[32.5,23.538],"4":[48.84,49.692],"5":[44.907,26.672],"6":[60.735,32.154],"7":[53.893,28.769],"8":[70.601,34],"9":[68.849,32.589],"10":[91.11,28.769],"11":[91.656,48.809],"101":[102.5,34],"102":[102.5,48.632],"103":[92.5,32.766],"104":[96.813,43.052],"105":[91.596,2.927],"106":[60.967,39.231],"107":[44.891,23.352],"109":[61.448,50.793],"110":[32.356,23.538],"111":[77.526,37.896],"112":[47.5,34]},ball:[35.52,23.331,4.312]},{players:{"1":[2.5,34],"2":[80.348,13.06],"3":[32.5,23.538],"4":[48.051,49.692],"5":[45.426,26.044],"6":[60.355,31.755],"7":[53.115,28.769],"8":[70.165,34],"9":[68.062,33.412],"10":[90.652,28.769],"11":[91.351,48.49],"101":[102.5,34],"102":[102.5,48.202],"103":[92.5,32.336],"104":[96.813,43.052],"105":[91.137,2.892],"106":[60.507,39.231],"107":[44.891,23.352],"109":[61.141,51.114],"110":[31.621,23.538],"111":[77.503,39.099],"112":[47.5,34]},ball:[33.722,23.327,4.494]},{players:{"1":[2.5,34],"2":[79.915,13.063],"3":[32.5,23.538],"4":[47.262,49.692],"5":[45.946,25.417],"6":[59.974,31.357],"7":[52.338,28.769],"8":[69.73,34],"9":[67.5,34.317],"10":[90.194,28.769],"11":[91.046,48.171],"101":[102.5,34],"102":[102.5,47.773],"103":[92.5,31.907],"104":[96.813,43.052],"105":[90.678,2.857],"106":[60.047,39.231],"107":[44.891,23.352],"109":[60.834,51.435],"110":[30.886,23.538],"111":[77.5,39.231],"112":[47.5,34]},ball:[31.945,23.323,4.426]},{players:{"1":[2.5,34],"2":[79.481,13.065],"3":[32.5,23.538],"4":[46.473,49.692],"5":[46.465,24.789],"6":[59.593,30.959],"7":[51.56,28.769],"8":[69.295,34],"9":[67.5,35.422],"10":[89.736,28.769],"11":[90.741,47.852],"101":[102.5,34],"102":[102.5,47.343],"103":[92.5,31.478],"104":[96.813,43.052],"105":[90.22,2.822],"106":[59.587,39.231],"107":[44.891,23.352],"109":[60.527,51.757],"110":[30.151,23.538],"111":[77.5,39.231],"112":[47.5,34]},ball:[30.215,23.319,4.124]},{players:{"1":[2.5,34],"2":[79.048,13.068],"3":[32.5,23.538],"4":[45.683,49.692],"5":[46.984,24.162],"6":[59.213,30.561],"7":[50.782,28.769],"8":[68.859,34],"9":[67.5,36.527],"10":[89.279,28.769],"11":[90.436,47.533],"101":[102.5,34],"102":[102.5,46.914],"103":[92.5,31.048],"104":[96.813,43.052],"105":[89.761,2.787],"106":[59.127,39.231],"107":[44.891,23.352],"109":[60.22,52.078],"110":[29.416,23.538],"111":[77.5,39.231],"112":[47.5,34]},ball:[28.552,23.315,3.615]},{players:{"1":[2.5,34],"2":[78.614,13.07],"3":[32.5,23.538],"4":[44.894,49.692],"5":[47.496,23.535],"6":[58.832,30.163],"7":[50.004,28.769],"8":[68.424,34],"9":[67.5,37.632],"10":[88.821,28.769],"11":[90.131,47.214],"101":[102.5,34],"102":[102.5,46.484],"103":[92.5,30.619],"104":[96.813,43.052],"105":[89.302,2.752],"106":[58.667,39.231],"107":[44.891,23.352],"109":[59.912,52.399],"110":[28.681,23.538],"111":[77.5,39.231],"112":[47.5,34]},ball:[26.97,23.311,2.931]},{players:{"1":[2.5,34],"2":[78.181,13.073],"3":[32.5,23.538],"4":[44.105,49.692],"5":[46.931,22.943],"6":[58.451,29.764],"7":[49.226,28.769],"8":[67.989,34],"9":[67.5,38.307],"10":[88.363,28.769],"11":[89.826,46.895],"101":[102.5,34],"102":[102.5,46.055],"103":[92.5,30.19],"104":[96.813,43.052],"105":[88.844,2.717],"106":[58.207,39.231],"107":[44.891,23.352],"109":[59.605,52.721],"110":[27.946,23.538],"111":[77.5,39.231],"112":[47.5,34]},ball:[25.474,23.307,2.105]},{players:{"1":[2.5,34],"2":[77.747,13.075],"3":[32.5,23.538],"4":[43.316,49.692],"5":[46.366,22.352],"6":[58.071,29.366],"7":[48.448,28.769],"8":[67.553,34],"9":[67.5,38.307],"10":[87.905,28.769],"11":[89.521,46.576],"101":[102.5,34],"102":[102.5,45.625],"103":[92.5,29.76],"104":[96.813,43.052],"105":[88.385,2.683],"106":[57.747,39.231],"107":[44.891,23.352],"109":[59.298,53.042],"110":[27.309,23.538],"111":[77.5,39.231],"112":[47.5,34]},ball:[24.064,23.304,1.166]},{players:{"1":[2.5,34],"2":[77.5,13.077],"3":[32.5,23.538],"4":[42.526,49.692],"5":[45.8,21.76],"6":[57.69,28.968],"7":[47.67,28.769],"8":[67.5,34],"9":[67.5,38.307],"10":[87.5,28.769],"11":[89.216,46.257],"101":[102.5,34],"102":[102.5,45.196],"103":[92.5,29.331],"104":[96.813,43.052],"105":[87.926,2.648],"106":[57.5,39.231],"107":[44.891,23.352],"109":[58.991,53.363],"110":[27.309,23.538],"111":[77.5,39.231],"112":[47.5,34]},ball:[22.737,23.301,.142]},{players:{"1":[2.5,34],"2":[77.5,13.077],"3":[32.5,23.538],"4":[41.909,49.692],"5":[45.464,21.409],"6":[57.309,28.57],"7":[47.095,29.193],"8":[67.5,34],"9":[67.5,38.307],"10":[87.5,28.769],"11":[88.911,45.937],"101":[102.5,34],"102":[102.5,44.766],"103":[92.5,28.902],"104":[96.813,43.052],"105":[87.5,2.615],"106":[57.5,39.231],"107":[44.891,23.352],"109":[58.684,53.685],"110":[27.309,23.538],"111":[77.5,39.231],"112":[47.5,34]},ball:[22.566,23.3,0]},{players:{"1":[2.5,34],"2":[77.5,13.077],"3":[32.5,23.538],"4":[41.909,49.692],"5":[45.464,21.409],"6":[56.929,28.172],"7":[46.595,29.716],"8":[67.5,34],"9":[67.5,38.307],"10":[87.5,28.769],"11":[88.606,45.618],"101":[102.5,34],"102":[102.5,44.462],"103":[92.5,28.769],"104":[96.813,43.052],"105":[87.5,2.615],"106":[57.5,39.231],"107":[44.891,23.352],"109":[58.377,54.006],"110":[27.309,23.538],"111":[77.5,39.231],"112":[47.5,34]},ball:[22.566,23.3,0]},{players:{"1":[2.5,34],"2":[77.5,13.077],"3":[32.5,23.538],"4":[41.909,49.692],"5":[45.464,21.409],"6":[56.483,27.705],"7":[46.595,29.716],"8":[67.5,34],"9":[67.5,38.307],"10":[87.5,28.769],"11":[88.148,45.139],"101":[102.5,34],"102":[102.5,44.462],"103":[92.5,28.769],"104":[96.813,43.052],"105":[87.5,2.615],"106":[57.5,39.231],"107":[44.891,23.352],"109":[57.929,54.474],"110":[27.035,23.522],"111":[77.5,39.231],"112":[47.5,34]},ball:[22.566,23.3,0]},{players:{"1":[2.5,34],"2":[77.5,13.077],"3":[32.5,23.538],"4":[41.909,49.692],"5":[45.464,21.409],"6":[56.033,27.235],"7":[46.595,29.716],"8":[67.5,34],"9":[67.5,38.307],"10":[87.5,28.769],"11":[87.681,44.651],"101":[102.5,34],"102":[102.5,44.462],"103":[92.5,28.769],"104":[96.813,43.052],"105":[87.5,2.615],"106":[57.5,39.231],"107":[44.891,23.352],"109":[57.5,54.923],"110":[26.298,23.479],"111":[77.5,39.231],"112":[47.5,34]},ball:[22.566,23.3,0]},{players:{"1":[2.5,34],"2":[77.5,13.077],"3":[32.5,23.538],"4":[41.909,49.692],"5":[45.464,21.409],"6":[55.583,26.764],"7":[46.595,29.716],"8":[67.5,34],"9":[67.5,38.307],"10":[87.5,28.769],"11":[87.5,44.462],"101":[102.5,34],"102":[102.5,44.462],"103":[92.5,28.769],"104":[96.813,43.052],"105":[87.5,2.615],"106":[57.5,39.231],"107":[44.891,23.352],"109":[57.5,54.923],"110":[25.323,23.422],"111":[77.5,39.231],"112":[47.5,34]},ball:[22.566,23.3,0]},{players:{"1":[2.5,34],"2":[77.5,13.077],"3":[32.5,23.538],"4":[41.909,49.692],"5":[45.464,21.409],"6":[55.145,26.305],"7":[46.595,29.716],"8":[67.5,34],"9":[67.5,38.307],"10":[87.5,28.769],"11":[87.5,44.462],"101":[102.5,34],"102":[102.5,44.462],"103":[92.5,28.769],"104":[96.813,43.052],"105":[87.5,2.615],"106":[57.5,39.231],"107":[44.891,23.352],"109":[57.5,54.923],"110":[24.339,23.364],"111":[77.5,39.231],"112":[47.5,34]},ball:[22.566,23.3,0]},{players:{"1":[2.5,34],"2":[77.5,13.077],"3":[32.5,23.538],"4":[41.909,49.692],"5":[45.464,21.409],"6":[55.145,26.305],"7":[46.595,29.716],"8":[67.5,34],"9":[67.5,38.307],"10":[87.5,28.769],"11":[87.5,44.462],"101":[102.5,34],"102":[102.5,44.462],"103":[92.5,28.769],"104":[96.813,43.052],"105":[87.5,2.615],"106":[57.5,39.231],"107":[44.891,23.352],"109":[57.5,54.923],"110":[23.57,23.319],"111":[77.5,39.231],"112":[47.5,34]},ball:[22.566,23.3,0]},{players:{"1":[2.5,34],"2":[77.5,13.077],"3":[32.5,23.538],"4":[41.909,49.692],"5":[45.464,21.409],"6":[55.145,26.305],"7":[46.595,29.716],"8":[67.5,34],"9":[67.5,38.307],"10":[87.5,28.769],"11":[87.5,44.462],"101":[102.5,34],"102":[102.5,44.462],"103":[92.5,28.769],"104":[96.813,43.052],"105":[87.5,2.615],"106":[57.5,39.231],"107":[44.891,23.352],"109":[57.5,54.923],"110":[23.245,23.3],"111":[77.5,39.231],"112":[47.5,34]},ball:[22.566,23.3,0]}],curve:[[44.077,23.352,0],[43.734,23.351,.283],[43.387,23.35,.559],[43.038,23.35,.828],[42.686,23.349,1.089],[42.33,23.348,1.343],[41.972,23.347,1.589],[41.611,23.346,1.827],[41.247,23.345,2.057],[40.88,23.344,2.278],[40.51,23.343,2.49],[40.137,23.343,2.693],[39.762,23.342,2.886],[39.384,23.341,3.07],[39.004,23.34,3.244],[38.621,23.339,3.407],[38.236,23.338,3.56],[37.85,23.337,3.702],[37.461,23.336,3.833],[37.071,23.335,3.953],[36.679,23.334,4.062],[36.286,23.333,4.158],[35.892,23.332,4.243],[35.498,23.331,4.316],[35.103,23.33,4.377],[34.708,23.329,4.425],[34.313,23.329,4.462],[33.919,23.328,4.486],[33.526,23.327,4.498],[33.134,23.326,4.499],[32.743,23.325,4.487],[32.354,23.324,4.464],[31.967,23.323,4.429],[31.582,23.322,4.382],[31.2,23.321,4.325],[30.82,23.32,4.257],[30.444,23.319,4.178],[30.07,23.318,4.089],[29.7,23.317,3.99],[29.334,23.316,3.881],[28.971,23.316,3.764],[28.612,23.315,3.637],[28.257,23.314,3.502],[27.906,23.313,3.359],[27.559,23.312,3.208],[27.216,23.311,3.05],[26.877,23.311,2.884],[26.543,23.31,2.712],[26.212,23.309,2.534],[25.886,23.308,2.349],[25.564,23.307,2.159],[25.246,23.307,1.963],[24.932,23.306,1.762],[24.623,23.305,1.556],[24.317,23.304,1.346],[24.015,23.304,1.131],[23.718,23.303,.912],[23.424,23.302,.689],[23.134,23.301,.463],[22.848,23.301,.233],[22.566,23.3,0]],ball:[22.43,23.3],height:0,end:{"1":[2.5,34],"2":[77.5,13.077],"3":[32.5,23.538],"4":[41.909,49.692],"5":[45.464,21.409],"6":[55.145,26.305],"7":[46.595,29.716],"8":[67.5,34],"9":[67.5,38.307],"10":[87.5,28.769],"11":[87.5,44.462],"101":[102.5,34],"102":[102.5,44.462],"103":[92.5,28.769],"104":[96.813,43.052],"105":[87.5,2.615],"106":[57.5,39.231],"107":[44.891,23.352],"109":[57.5,54.923],"110":[23.245,23.3],"111":[77.5,39.231],"112":[47.5,34]},next:110,after:{"1":[2.5,34],"2":[77.5,13.077],"3":[32.5,23.538],"4":[41.909,49.692],"5":[45.464,21.409],"6":[55.145,26.305],"7":[46.595,29.716],"8":[67.5,34],"9":[67.5,38.307],"10":[87.5,28.769],"11":[87.5,44.462],"101":[102.5,34],"102":[102.5,44.462],"103":[92.5,28.769],"104":[96.813,43.052],"105":[87.5,2.615],"106":[57.5,39.231],"107":[44.891,23.352],"109":[57.5,54.923],"110":[23.245,23.3],"111":[77.5,39.231],"112":[47.5,34]}},{index:119,type:"carry",actor:110,side:1,start:[22.5,23.538],target:[12.5,34],round:35,duration:1.514,score:[0,0],carrier:110,previous:{"1":[2.5,34],"2":[77.5,13.077],"3":[32.5,23.538],"4":[41.909,49.692],"5":[45.464,21.409],"6":[55.145,26.305],"7":[46.595,29.716],"8":[67.5,34],"9":[67.5,38.307],"10":[87.5,28.769],"11":[87.5,44.462],"101":[102.5,34],"102":[102.5,44.462],"103":[92.5,28.769],"104":[96.813,43.052],"105":[87.5,2.615],"106":[57.5,39.231],"107":[44.891,23.352],"109":[57.5,54.923],"110":[23.245,23.3],"111":[77.5,39.231],"112":[47.5,34]},impact:1.4687,path:null,time:35,stamina:{"1":99,"2":86,"3":88,"4":89,"5":89,"6":88,"7":84,"8":86,"9":78,"10":85,"11":89,"101":98,"102":86,"103":90,"104":88,"105":89,"106":90,"107":86,"109":86,"110":86,"111":86,"112":88},samples:[{players:{"1":[2.5,34],"2":[77.5,13.077],"3":[32.5,23.538],"4":[41.909,49.692],"5":[45.464,21.409],"6":[55.145,26.305],"7":[46.595,29.716],"8":[67.5,34],"9":[67.5,38.307],"10":[87.5,28.769],"11":[87.5,44.462],"101":[102.5,34],"102":[102.5,44.462],"103":[92.5,28.769],"104":[96.813,43.052],"105":[87.5,2.615],"106":[57.5,39.231],"107":[44.891,23.352],"109":[57.5,54.923],"110":[23.245,23.3],"111":[77.5,39.231],"112":[47.5,34]},ball:[22.43,23.3,0]},{players:{"1":[3.209,34],"2":[77.5,13.077],"3":[32.5,23.538],"4":[41.909,49.692],"5":[45.464,21.409],"6":[55.145,26.305],"7":[46.595,29.716],"8":[67.5,34],"9":[67.5,38.307],"10":[87.5,28.769],"11":[87.5,44.462],"101":[102.5,34],"102":[102.5,44.462],"103":[92.5,28.769],"104":[96.813,43.052],"105":[87.5,2.615],"106":[57.5,39.231],"107":[44.891,23.352],"109":[57.5,54.923],"110":[23.17,23.371],"111":[77.5,39.231],"112":[47.5,34]},ball:[21.631,24.182,.018]},{players:{"1":[3.917,34],"2":[77.5,13.077],"3":[32.023,23.538],"4":[41.909,49.692],"5":[45.464,21.409],"6":[54.922,26.513],"7":[46.595,29.716],"8":[67.5,34],"9":[67.5,38.307],"10":[87.5,28.769],"11":[87.5,44.462],"101":[102.5,34],"102":[102.5,44.462],"103":[92.5,28.769],"104":[96.813,43.052],"105":[87.5,2.615],"106":[57.5,39.231],"107":[44.891,23.352],"109":[57.5,54.923],"110":[22.959,23.572],"111":[77.5,39.231],"112":[47.5,34]},ball:[20.897,24.991,.034]},{players:{"1":[4.626,34],"2":[77.5,13.077],"3":[31.026,23.538],"4":[41.814,49.692],"5":[45.082,21.009],"6":[54.613,26.801],"7":[46.155,29.614],"8":[67.5,34],"9":[67.5,38.307],"10":[87.5,28.769],"11":[87.5,44.462],"101":[102.5,34],"102":[102.5,44.462],"103":[92.5,28.769],"104":[96.813,43.052],"105":[87.5,2.615],"106":[57.5,39.231],"107":[44.891,23.352],"109":[57.5,54.923],"110":[22.631,23.884],"111":[77.5,39.231],"112":[47.459,33.957]},ball:[20.228,25.729,.048]},{players:{"1":[5.335,34],"2":[77.342,13.077],"3":[30.028,23.538],"4":[40.764,49.692],"5":[44.275,20.165],"6":[54.304,27.089],"7":[45.153,29.383],"8":[67.365,34.141],"9":[67.5,38.663],"10":[87.5,28.769],"11":[87.5,44.462],"101":[102.5,34],"102":[102.5,44.462],"103":[92.5,28.769],"104":[96.813,43.052],"105":[87.5,2.615],"106":[57.344,39.231],"107":[44.325,23.366],"109":[57.5,54.923],"110":[22.206,24.289],"111":[77.5,39.231],"112":[47.156,33.64]},ball:[19.623,26.397,.062]},{players:{"1":[6.044,34],"2":[76.905,13.077],"3":[29.03,23.538],"4":[39.713,49.692],"5":[43.468,19.321],"6":[53.995,27.376],"7":[44.152,29.151],"8":[67.073,34.447],"9":[67.5,39.073],"10":[87.327,28.95],"11":[87.3,44.671],"101":[102.5,34],"102":[102.329,44.283],"103":[92.5,28.769],"104":[96.764,43.126],"105":[87.123,2.615],"106":[56.88,39.231],"107":[43.23,23.394],"109":[56.642,54.923],"110":[21.701,24.769],"111":[77.5,40.1],"112":[46.854,33.324]},ball:[19.081,26.995,.073]},{players:{"1":[6.752,34],"2":[76.468,13.077],"3":[28.032,23.538],"4":[38.663,49.692],"5":[42.588,18.553],"6":[53.686,27.664],"7":[43.146,28.935],"8":[66.781,34.752],"9":[67.5,39.483],"10":[87.02,29.272],"11":[86.993,44.992],"101":[102.5,34],"102":[102.021,43.96],"103":[92.5,28.769],"104":[96.524,43.497],"105":[86.66,2.615],"106":[56.417,39.231],"107":[42.135,23.422],"109":[55.293,54.923],"110":[21.137,25.306],"111":[77.5,41.254],"112":[46.551,33.007]},ball:[18.601,27.524,.084]},{players:{"1":[7.461,34],"2":[76.031,13.077],"3":[27.035,23.538],"4":[37.612,49.692],"5":[41.422,18.308],"6":[53.377,27.952],"7":[42.171,29.171],"8":[66.488,35.058],"9":[67.5,39.894],"10":[86.712,29.593],"11":[86.686,45.313],"101":[102.5,34],"102":[101.713,43.638],"103":[92.5,28.769],"104":[96.283,43.868],"105":[86.196,2.615],"106":[55.953,39.231],"107":[41.04,23.449],"109":[53.944,54.923],"110":[20.533,25.882],"111":[77.5,42.409],"112":[46.248,32.69]},ball:[18.182,27.987,.093]},{players:{"1":[7.5,34],"2":[75.595,13.077],"3":[26.037,23.538],"4":[36.562,49.692],"5":[40.212,18.308],"6":[53.068,28.24],"7":[41.454,29.863],"8":[66.196,35.364],"9":[67.5,40.304],"10":[86.405,29.915],"11":[86.378,45.635],"101":[102.5,34],"102":[101.404,43.315],"103":[92.5,28.769],"104":[96.042,44.238],"105":[85.733,2.615],"106":[55.49,39.231],"107":[39.945,23.477],"109":[52.616,55.074],"110":[19.907,26.478],"111":[77.5,43.564],"112":[45.946,32.374]},ball:[17.823,28.382,.101]},{players:{"1":[7.5,34],"2":[75.158,13.077],"3":[25.039,23.538],"4":[35.511,49.692],"5":[39.002,18.308],"6":[52.759,28.528],"7":[40.767,30.582],"8":[65.904,35.67],"9":[67.5,40.715],"10":[86.098,30.236],"11":[86.071,45.956],"101":[102.5,34],"102":[101.096,42.993],"103":[92.5,28.769],"104":[95.801,44.609],"105":[85.269,2.615],"106":[55.027,39.231],"107":[38.85,23.504],"109":[51.591,55.874],"110":[19.279,27.075],"111":[77.5,44.462],"112":[45.643,32.057]},ball:[17.524,28.712,.108]},{players:{"1":[7.5,34],"2":[74.721,13.077],"3":[24.041,23.538],"4":[34.461,49.692],"5":[37.791,18.308],"6":[52.5,28.769],"7":[40.079,31.302],"8":[65.612,35.976],"9":[67.5,41.125],"10":[85.79,30.558],"11":[85.764,46.278],"101":[102.5,34],"102":[100.788,42.67],"103":[92.5,28.769],"104":[95.561,44.98],"105":[84.805,2.615],"106":[54.563,39.231],"107":[37.755,23.532],"109":[50.692,56.814],"110":[18.669,27.656],"111":[77.5,44.462],"112":[45.34,31.741]},ball:[17.283,28.978,.113]},{players:{"1":[7.5,34],"2":[74.284,13.077],"3":[23.045,23.571],"4":[33.41,49.692],"5":[36.581,18.308],"6":[52.5,28.769],"7":[39.392,32.021],"8":[65.319,36.281],"9":[67.5,41.535],"10":[85.483,30.879],"11":[85.457,46.599],"101":[102.5,34],"102":[100.479,42.347],"103":[92.5,28.769],"104":[95.32,45.35],"105":[84.342,2.615],"106":[54.1,39.231],"107":[36.66,23.538],"109":[49.793,57.755],"110":[18.095,28.203],"111":[77.5,44.462],"112":[45.038,31.424]},ball:[17.099,29.181,.117]},{players:{"1":[7.5,34],"2":[73.848,13.077],"3":[22.146,23.952],"4":[32.36,49.692],"5":[35.37,18.308],"6":[52.5,28.769],"7":[38.704,32.741],"8":[65.027,36.587],"9":[67.5,41.946],"10":[85.176,31.201],"11":[85.149,46.921],"101":[102.5,34],"102":[100.171,42.025],"103":[92.5,28.769],"104":[95.079,45.721],"105":[83.878,2.615],"106":[53.636,39.231],"107":[35.564,23.538],"109":[48.894,58.695],"110":[17.576,28.697],"111":[77.5,44.462],"112":[44.735,31.107]},ball:[16.972,29.32,.12]},{players:{"1":[7.5,34],"2":[73.411,13.077],"3":[21.459,24.628],"4":[31.31,49.692],"5":[34.16,18.308],"6":[52.5,28.769],"7":[38.016,33.46],"8":[64.735,36.893],"9":[67.5,42.356],"10":[84.868,31.523],"11":[84.842,47.242],"101":[102.5,34],"102":[99.862,41.702],"103":[92.5,28.769],"104":[94.838,46.092],"105":[83.415,2.615],"106":[53.173,39.231],"107":[34.469,23.538],"109":[47.995,59.636],"110":[17.096,29.192],"111":[77.5,44.462],"112":[44.432,30.791]},ball:[16.278,30.047,.12]},{players:{"1":[7.5,34],"2":[72.974,13.077],"3":[20.794,25.323],"4":[30.259,49.692],"5":[32.95,18.308],"6":[52.5,28.769],"7":[37.329,34.179],"8":[64.442,37.199],"9":[67.5,42.766],"10":[84.561,31.844],"11":[84.535,47.564],"101":[102.5,34],"102":[99.554,41.38],"103":[92.5,28.769],"104":[94.598,46.463],"105":[82.951,2.615],"106":[52.71,39.231],"107":[33.374,23.538],"109":[47.097,60.576],"110":[16.559,29.754],"111":[77.5,44.462],"112":[44.13,30.474]},ball:[15.526,30.834,.12]},{players:{"1":[7.5,34],"2":[72.537,13.077],"3":[20.129,26.019],"4":[29.209,49.692],"5":[32.5,18.308],"6":[52.5,28.769],"7":[36.641,34.899],"8":[64.15,37.505],"9":[67.5,43.177],"10":[84.253,32.166],"11":[84.228,47.885],"101":[102.5,34],"102":[99.246,41.057],"103":[92.5,28.769],"104":[94.357,46.833],"105":[82.5,2.615],"106":[52.5,39.231],"107":[32.5,23.538],"109":[46.198,61.516],"110":[15.981,30.359],"111":[77.5,44.462],"112":[43.827,30.157]},ball:[14.836,31.556,.12]},{players:{"1":[7.5,34],"2":[72.5,13.077],"3":[19.464,26.715],"4":[28.158,49.692],"5":[32.5,18.308],"6":[52.5,28.769],"7":[35.954,35.618],"8":[63.858,37.81],"9":[67.5,43.587],"10":[83.946,32.487],"11":[83.92,48.206],"101":[102.5,34],"102":[98.937,40.734],"103":[92.5,28.769],"104":[94.116,47.204],"105":[82.5,2.615],"106":[52.5,39.231],"107":[32.5,23.538],"109":[45.299,62.457],"110":[15.384,30.983],"111":[77.5,44.462],"112":[43.524,29.841]},ball:[14.212,32.209,.12]},{players:{"1":[7.5,34],"2":[72.5,13.077],"3":[18.799,27.41],"4":[27.5,49.692],"5":[32.5,18.308],"6":[52.5,28.769],"7":[35.266,36.337],"8":[63.565,38.116],"9":[67.5,43.997],"10":[83.639,32.809],"11":[83.613,48.528],"101":[102.5,34],"102":[98.629,40.412],"103":[92.5,28.769],"104":[93.875,47.575],"105":[82.5,2.615],"106":[52.5,39.231],"107":[32.5,23.538],"109":[44.4,63.397],"110":[14.79,31.604],"111":[77.5,44.462],"112":[43.222,29.524]},ball:[13.657,32.789,.12]},{players:{"1":[7.5,34],"2":[72.5,13.077],"3":[18.134,28.106],"4":[27.5,49.692],"5":[32.5,18.308],"6":[52.5,28.769],"7":[34.578,37.057],"8":[63.273,38.422],"9":[67.5,44.408],"10":[83.331,33.13],"11":[83.306,48.849],"101":[102.5,34],"102":[98.321,40.089],"103":[92.5,28.769],"104":[93.635,47.945],"105":[82.5,2.615],"106":[52.5,39.231],"107":[32.5,23.538],"109":[43.501,64.338],"110":[14.221,32.2],"111":[77.5,44.462],"112":[42.919,29.208]},ball:[13.175,33.294,.12]},{players:{"1":[7.5,34],"2":[72.5,13.077],"3":[17.5,28.769],"4":[27.5,49.692],"5":[32.5,18.308],"6":[52.5,28.769],"7":[33.891,37.776],"8":[62.981,38.728],"9":[67.5,44.462],"10":[83.024,33.452],"11":[82.999,49.171],"101":[102.5,34],"102":[98.012,39.767],"103":[92.5,28.769],"104":[93.394,48.316],"105":[82.5,2.615],"106":[52.5,39.231],"107":[32.5,23.538],"109":[42.602,65.278],"110":[13.698,32.747],"111":[77.5,44.462],"112":[42.616,28.891]},ball:[12.768,33.72,.12]},{players:{"1":[7.5,34],"2":[72.5,13.077],"3":[17.5,28.769],"4":[27.5,49.692],"5":[32.5,18.308],"6":[52.5,28.769],"7":[33.203,38.495],"8":[62.688,39.034],"9":[67.5,44.462],"10":[82.717,33.773],"11":[82.691,49.492],"101":[102.5,34],"102":[97.704,39.444],"103":[92.5,28.769],"104":[93.153,48.687],"105":[82.5,2.615],"106":[52.5,39.231],"107":[32.5,23.538],"109":[42.5,65.385],"110":[13.243,33.222],"111":[77.5,44.462],"112":[42.5,28.769]},ball:[12.44,34.063,.12]},{players:{"1":[7.5,34],"2":[72.5,13.077],"3":[17.5,28.769],"4":[27.5,49.692],"5":[32.5,18.308],"6":[52.5,28.769],"7":[32.515,39.215],"8":[62.5,39.231],"9":[67.5,44.462],"10":[82.5,34],"11":[82.5,49.692],"101":[102.5,34],"102":[97.5,39.231],"103":[92.5,28.769],"104":[92.912,49.057],"105":[82.5,2.615],"106":[52.5,39.231],"107":[32.5,23.538],"109":[42.5,65.385],"110":[12.879,33.604],"111":[77.5,44.462],"112":[42.5,28.769]},ball:[12.194,34.321,.12]},{players:{"1":[7.5,34],"2":[72.5,13.077],"3":[17.5,28.769],"4":[27.5,49.692],"5":[32.5,18.308],"6":[52.5,28.769],"7":[32.5,39.231],"8":[62.5,39.231],"9":[67.5,44.462],"10":[82.5,34],"11":[82.5,49.692],"101":[102.5,34],"102":[97.5,39.231],"103":[92.5,28.769],"104":[92.672,49.428],"105":[82.5,2.615],"106":[52.5,39.231],"107":[32.5,23.538],"109":[42.5,65.385],"110":[12.626,33.868],"111":[77.5,44.462],"112":[42.5,28.769]},ball:[12.033,34.489,.12]},{players:{"1":[7.5,34],"2":[72.5,13.077],"3":[17.5,28.769],"4":[27.5,49.692],"5":[32.5,18.308],"6":[52.5,28.769],"7":[32.5,39.231],"8":[62.5,39.231],"9":[67.5,44.462],"10":[82.5,34],"11":[82.5,49.692],"101":[102.5,34],"102":[97.5,39.231],"103":[92.5,28.769],"104":[92.5,49.692],"105":[82.5,2.615],"106":[52.5,39.231],"107":[32.5,23.538],"109":[42.5,65.385],"110":[12.507,33.993],"111":[77.5,44.462],"112":[42.5,28.769]},ball:[11.961,34.564,.12]}],curve:null,ball:[11.686,34],height:0,end:{"1":[7.5,34],"2":[72.5,13.077],"3":[17.5,28.769],"4":[27.5,49.692],"5":[32.5,18.308],"6":[52.5,28.769],"7":[32.5,39.231],"8":[62.5,39.231],"9":[67.5,44.462],"10":[82.5,34],"11":[82.5,49.692],"101":[102.5,34],"102":[97.5,39.231],"103":[92.5,28.769],"104":[92.5,49.692],"105":[82.5,2.615],"106":[52.5,39.231],"107":[32.5,23.538],"109":[42.5,65.385],"110":[12.5,34],"111":[77.5,44.462],"112":[42.5,28.769]},next:110,after:{"1":[7.5,34],"2":[72.5,13.077],"3":[17.5,28.769],"4":[27.5,49.692],"5":[32.5,18.308],"6":[52.5,28.769],"7":[32.5,39.231],"8":[62.5,39.231],"9":[67.5,44.462],"10":[82.5,34],"11":[82.5,49.692],"101":[102.5,34],"102":[97.5,39.231],"103":[92.5,28.769],"104":[92.5,49.692],"105":[82.5,2.615],"106":[52.5,39.231],"107":[32.5,23.538],"109":[42.5,65.385],"110":[12.5,34],"111":[77.5,44.462],"112":[42.5,28.769]}},{index:120,type:"shoot",actor:110,side:1,start:[12.5,34],target:[0,31.462],round:35,duration:1.052,score:[0,0],carrier:110,previous:{"1":[7.5,34],"2":[72.5,13.077],"3":[17.5,28.769],"4":[27.5,49.692],"5":[32.5,18.308],"6":[52.5,28.769],"7":[32.5,39.231],"8":[62.5,39.231],"9":[67.5,44.462],"10":[82.5,34],"11":[82.5,49.692],"101":[102.5,34],"102":[97.5,39.231],"103":[92.5,28.769],"104":[92.5,49.692],"105":[82.5,2.615],"106":[52.5,39.231],"107":[32.5,23.538],"109":[42.5,65.385],"110":[12.5,34],"111":[77.5,44.462],"112":[42.5,28.769]},release:.10175385433280174,impact:.40175385433280175,path:{keys:["from","to","bend","apex","ratio","speed","kind","control","table","length","duration"],type:"driven"},time:35,stamina:{"1":99,"2":86,"3":87,"4":89,"5":89,"6":88,"7":84,"8":86,"9":78,"10":85,"11":89,"101":98,"102":85,"103":90,"104":88,"105":89,"106":90,"107":86,"109":85,"110":86,"111":86,"112":88},samples:[{players:{"1":[7.5,34],"2":[72.5,13.077],"3":[17.5,28.769],"4":[27.5,49.692],"5":[32.5,18.308],"6":[52.5,28.769],"7":[32.5,39.231],"8":[62.5,39.231],"9":[67.5,44.462],"10":[82.5,34],"11":[82.5,49.692],"101":[102.5,34],"102":[97.5,39.231],"103":[92.5,28.769],"104":[92.5,49.692],"105":[82.5,2.615],"106":[52.5,39.231],"107":[32.5,23.538],"109":[42.5,65.385],"110":[12.5,34],"111":[77.5,44.462],"112":[42.5,28.769]},ball:[11.686,34,0]},{players:{"1":[7.5,34],"2":[72.5,13.077],"3":[17.5,28.769],"4":[27.5,49.692],"5":[32.5,18.308],"6":[52.5,28.769],"7":[32.5,39.231],"8":[62.5,39.231],"9":[67.5,44.462],"10":[82.5,34],"11":[82.5,49.692],"101":[102.5,34],"102":[97.5,39.231],"103":[92.5,28.769],"104":[92.5,49.692],"105":[82.5,2.615],"106":[52.5,39.231],"107":[32.5,23.538],"109":[42.5,65.385],"110":[12.5,34],"111":[77.5,44.462],"112":[42.5,28.769]},ball:[11.686,34,0]},{players:{"1":[7.5,34],"2":[72.5,13.077],"3":[17.5,28.769],"4":[27.5,49.692],"5":[32.5,18.308],"6":[52.5,28.769],"7":[32.5,39.231],"8":[62.5,39.231],"9":[67.5,44.462],"10":[82.5,34],"11":[82.5,49.692],"101":[102.5,34],"102":[97.5,39.231],"103":[92.5,28.769],"104":[92.5,49.692],"105":[82.5,2.615],"106":[52.5,39.231],"107":[32.5,23.538],"109":[42.5,65.385],"110":[12.5,34],"111":[77.5,44.462],"112":[42.5,28.769]},ball:[11.686,34,0]},{players:{"1":[7.5,34],"2":[72.5,13.077],"3":[17.5,28.769],"4":[27.438,49.692],"5":[32.5,18.308],"6":[52.5,28.769],"7":[32.5,39.115],"8":[62.5,39.231],"9":[67.5,44.462],"10":[82.5,34],"11":[82.5,49.692],"101":[102.5,34],"102":[97.5,39.231],"103":[92.5,28.769],"104":[92.5,49.692],"105":[82.5,2.615],"106":[52.5,39.231],"107":[32.5,23.538],"109":[42.5,65.385],"110":[12.5,34],"111":[77.5,44.462],"112":[42.5,28.769]},ball:[10.432,33.737,.069]},{players:{"1":[7.223,34],"2":[72.5,13.077],"3":[17.5,28.769],"4":[27.134,49.692],"5":[32.323,18.492],"6":[52.458,28.813],"7":[32.5,38.831],"8":[62.5,39.231],"9":[67.5,44.462],"10":[82.5,34],"11":[82.5,49.692],"101":[102.5,34],"102":[97.5,39.231],"103":[92.5,28.769],"104":[92.5,49.692],"105":[82.5,2.615],"106":[52.5,39.231],"107":[32.235,23.538],"109":[42.5,65.385],"110":[12.5,34],"111":[77.5,44.462],"112":[42.5,28.769]},ball:[8.605,33.353,.16]},{players:{"1":[6.568,34],"2":[72.5,13.077],"3":[17.198,28.769],"4":[26.831,49.692],"5":[32.082,18.745],"6":[52.21,29.073],"7":[32.5,38.548],"8":[62.5,39.231],"9":[67.5,44.462],"10":[82.5,34],"11":[82.5,49.692],"101":[102.5,34],"102":[97.5,39.231],"103":[92.5,28.769],"104":[92.5,49.692],"105":[82.5,2.615],"106":[52.5,39.231],"107":[31.455,23.538],"109":[42.5,65.385],"110":[12.5,34],"111":[77.5,44.462],"112":[42.231,28.769]},ball:[6.805,32.975,.239]},{players:{"1":[5.914,34],"2":[72.327,13.258],"3":[16.882,28.769],"4":[26.528,49.692],"5":[31.841,18.997],"6":[51.962,29.332],"7":[32.5,38.264],"8":[62.217,39.231],"9":[67.357,44.312],"10":[82.5,33.833],"11":[82.394,49.803],"101":[102.5,34],"102":[97.5,39.231],"103":[92.5,28.769],"104":[92.363,49.836],"105":[82.5,2.615],"106":[52.492,39.231],"107":[30.676,23.538],"109":[42.364,65.385],"110":[12.5,34],"111":[77.395,44.352],"112":[41.915,28.769]},ball:[5.032,32.603,.307]},{players:{"1":[5.259,34],"2":[72.059,13.538],"3":[16.566,28.769],"4":[26.225,49.692],"5":[31.6,19.249],"6":[51.714,29.591],"7":[32.5,37.981],"8":[61.912,39.231],"9":[67.087,44.03],"10":[82.5,33.533],"11":[82.119,50.091],"101":[102.5,34],"102":[97.319,39.231],"103":[92.28,28.769],"104":[92.088,50.123],"105":[81.634,2.615],"106":[52.17,39.231],"107":[29.896,23.538],"109":[42.041,65.385],"110":[12.5,34],"111":[77.123,44.067],"112":[41.599,28.769]},ball:[3.286,32.237,.363]},{players:{"1":[4.605,34],"2":[71.791,13.819],"3":[16.251,28.769],"4":[25.921,49.692],"5":[31.359,19.502],"6":[51.466,29.851],"7":[32.5,37.697],"8":[61.607,39.231],"9":[66.817,43.747],"10":[82.5,33.234],"11":[81.844,50.378],"101":[102.5,34],"102":[96.997,39.231],"103":[91.959,28.769],"104":[91.813,50.411],"105":[80.728,2.615],"106":[51.848,39.231],"107":[29.117,23.538],"109":[41.719,65.385],"110":[12.5,34],"111":[76.851,43.783],"112":[41.284,28.769]},ball:[1.566,31.876,.409]},{players:{"1":[3.95,34],"2":[71.523,14.099],"3":[15.935,28.769],"4":[25.618,49.692],"5":[31.118,19.754],"6":[51.218,30.11],"7":[32.5,37.414],"8":[61.302,39.231],"9":[66.548,43.465],"10":[82.5,32.934],"11":[81.57,50.666],"101":[102.5,34],"102":[96.676,39.231],"103":[91.638,28.769],"104":[91.539,50.698],"105":[79.823,2.615],"106":[51.526,39.231],"107":[28.337,23.538],"109":[41.396,65.385],"110":[12.5,34],"111":[76.579,43.498],"112":[40.968,28.769]},ball:[-.126,31.521,.445]},{players:{"1":[3.295,34],"2":[71.254,14.38],"3":[15.619,28.769],"4":[25.315,49.692],"5":[30.876,20.006],"6":[50.97,30.369],"7":[32.5,37.13],"8":[60.998,39.231],"9":[66.278,43.183],"10":[82.5,32.634],"11":[81.295,50.953],"101":[102.5,34],"102":[96.354,39.231],"103":[91.316,28.769],"104":[91.264,50.985],"105":[78.917,2.615],"106":[51.204,39.231],"107":[27.557,23.538],"109":[41.074,65.385],"110":[12.5,34],"111":[76.307,43.214],"112":[40.653,28.769]},ball:[-.407,31.462,.45]},{players:{"1":[2.641,34],"2":[70.986,14.661],"3":[15.304,28.769],"4":[25.012,49.692],"5":[30.635,20.259],"6":[50.723,30.629],"7":[32.5,36.847],"8":[60.693,39.231],"9":[66.008,42.901],"10":[82.5,32.335],"11":[81.02,51.241],"101":[102.5,34],"102":[96.033,39.231],"103":[90.995,28.769],"104":[90.989,51.273],"105":[78.011,2.615],"106":[50.883,39.231],"107":[26.778,23.538],"109":[40.751,65.385],"110":[12.5,34],"111":[76.035,42.929],"112":[40.337,28.769]},ball:[-.407,31.462,.45]},{players:{"1":[2.413,33.526],"2":[70.718,14.941],"3":[14.988,28.769],"4":[24.709,49.692],"5":[30.394,20.511],"6":[50.475,30.888],"7":[32.5,36.564],"8":[60.388,39.231],"9":[65.738,42.618],"10":[82.5,32.035],"11":[80.745,51.528],"101":[102.5,34],"102":[95.711,39.231],"103":[90.673,28.769],"104":[90.715,51.56],"105":[77.106,2.615],"106":[50.561,39.231],"107":[25.998,23.538],"109":[40.428,65.385],"110":[12.5,34],"111":[75.763,42.645],"112":[40.022,28.769]},ball:[-.407,31.462,.45]},{players:{"1":[2.303,32.923],"2":[70.45,15.222],"3":[14.672,28.769],"4":[24.405,49.692],"5":[30.153,20.763],"6":[50.227,31.147],"7":[32.5,36.28],"8":[60.083,39.231],"9":[65.468,42.336],"10":[82.5,31.735],"11":[80.471,51.815],"101":[102.5,34],"102":[95.39,39.231],"103":[90.352,28.769],"104":[90.44,51.847],"105":[76.2,2.615],"106":[50.239,39.231],"107":[25.219,23.538],"109":[40.106,65.385],"110":[12.5,34],"111":[75.491,42.36],"112":[39.706,28.769]},ball:[-.407,31.462,.45]},{players:{"1":[2.193,32.319],"2":[70.182,15.502],"3":[14.357,28.769],"4":[24.102,49.692],"5":[29.912,21.015],"6":[49.979,31.407],"7":[32.5,35.997],"8":[59.779,39.231],"9":[65.198,42.054],"10":[82.5,31.436],"11":[80.196,52.103],"101":[102.5,34],"102":[95.068,39.231],"103":[90.031,28.769],"104":[90.165,52.135],"105":[75.295,2.615],"106":[49.917,39.231],"107":[24.439,23.538],"109":[39.783,65.385],"110":[12.5,34],"111":[75.219,42.076],"112":[39.391,28.769]},ball:[-.407,31.462,.45]},{players:{"1":[2.134,31.995],"2":[69.914,15.783],"3":[14.041,28.769],"4":[23.799,49.692],"5":[29.671,21.268],"6":[49.731,31.666],"7":[32.5,35.713],"8":[59.474,39.231],"9":[64.929,41.771],"10":[82.5,31.136],"11":[79.921,52.39],"101":[102.5,34],"102":[94.747,39.231],"103":[89.709,28.769],"104":[89.891,52.422],"105":[74.389,2.615],"106":[49.595,39.231],"107":[23.66,23.538],"109":[39.46,65.385],"110":[12.5,34],"111":[74.947,41.791],"112":[39.075,28.769]},ball:[-.407,31.462,.45]},{players:{"1":[2.134,31.995],"2":[69.645,16.063],"3":[13.725,28.769],"4":[23.496,49.692],"5":[29.429,21.52],"6":[49.483,31.925],"7":[32.5,35.43],"8":[59.169,39.231],"9":[64.659,41.489],"10":[82.5,30.836],"11":[79.646,52.678],"101":[102.5,34],"102":[94.425,39.231],"103":[89.388,28.769],"104":[89.616,52.709],"105":[73.484,2.615],"106":[49.273,39.231],"107":[22.88,23.538],"109":[39.138,65.385],"110":[12.5,34],"111":[74.676,41.507],"112":[38.76,28.769]},ball:[-.407,31.462,.45]},{players:{"1":[2.134,31.995],"2":[69.377,16.344],"3":[13.41,28.769],"4":[23.193,49.692],"5":[29.188,21.772],"6":[49.235,32.185],"7":[32.5,35.146],"8":[58.864,39.231],"9":[64.389,41.207],"10":[82.5,30.536],"11":[79.372,52.965],"101":[102.5,34],"102":[94.104,39.231],"103":[89.067,28.769],"104":[89.342,52.997],"105":[72.578,2.615],"106":[48.951,39.231],"107":[22.101,23.538],"109":[38.815,65.385],"110":[12.5,34],"111":[74.404,41.222],"112":[38.444,28.769]},ball:[-.407,31.462,.45]},{players:{"1":[2.134,31.995],"2":[69.109,16.624],"3":[13.094,28.769],"4":[22.889,49.692],"5":[28.947,22.025],"6":[48.987,32.444],"7":[32.5,34.863],"8":[58.56,39.231],"9":[64.119,40.925],"10":[82.5,30.237],"11":[79.097,53.252],"101":[102.5,34],"102":[93.783,39.231],"103":[88.745,28.769],"104":[89.067,53.284],"105":[71.672,2.615],"106":[48.629,39.231],"107":[21.321,23.538],"109":[38.493,65.385],"110":[12.5,34],"111":[74.132,40.938],"112":[38.129,28.769]},ball:[-.407,31.462,.45]},{players:{"1":[2.134,31.995],"2":[68.841,16.905],"3":[12.778,28.769],"4":[22.586,49.692],"5":[28.706,22.277],"6":[48.739,32.703],"7":[32.5,34.579],"8":[58.255,39.231],"9":[63.849,40.642],"10":[82.5,29.937],"11":[78.822,53.54],"101":[102.5,34],"102":[93.461,39.231],"103":[88.424,28.769],"104":[88.792,53.571],"105":[70.767,2.615],"106":[48.307,39.231],"107":[20.542,23.538],"109":[38.17,65.385],"110":[12.5,34],"111":[73.86,40.653],"112":[37.813,28.769]},ball:[-.407,31.462,.45]},{players:{"1":[2.134,31.995],"2":[68.573,17.185],"3":[12.5,28.769],"4":[22.5,49.692],"5":[28.465,22.529],"6":[48.492,32.963],"7":[32.5,34.296],"8":[57.95,39.231],"9":[63.579,40.36],"10":[82.5,29.637],"11":[78.547,53.827],"101":[102.5,34],"102":[93.14,39.231],"103":[88.103,28.769],"104":[88.518,53.858],"105":[69.861,2.615],"106":[47.985,39.231],"107":[19.762,23.538],"109":[37.847,65.385],"110":[12.5,34],"111":[73.588,40.369],"112":[37.5,28.769]},ball:[-.407,31.462,.45]},{players:{"1":[2.134,31.995],"2":[68.305,17.466],"3":[12.5,28.769],"4":[22.5,49.692],"5":[28.224,22.782],"6":[48.244,33.222],"7":[32.5,34.012],"8":[57.645,39.231],"9":[63.31,40.078],"10":[82.5,29.338],"11":[78.273,54.115],"101":[102.5,34],"102":[92.818,39.231],"103":[87.781,28.769],"104":[88.243,54.146],"105":[68.956,2.615],"106":[47.663,39.231],"107":[18.983,23.538],"109":[37.525,65.385],"110":[12.5,34],"111":[73.316,40.084],"112":[37.5,28.769]},ball:[-.407,31.462,.45]},{players:{"1":[2.134,31.995],"2":[68.036,17.747],"3":[12.5,28.769],"4":[22.5,49.692],"5":[27.982,23.034],"6":[47.996,33.481],"7":[32.5,34],"8":[57.5,39.231],"9":[63.04,39.795],"10":[82.5,29.038],"11":[77.998,54.402],"101":[102.5,34],"102":[92.5,39.231],"103":[87.5,28.769],"104":[87.968,54.433],"105":[68.05,2.615],"106":[47.5,39.231],"107":[18.203,23.538],"109":[37.5,65.385],"110":[12.5,34],"111":[73.044,39.8],"112":[37.5,28.769]},ball:[-.407,31.462,.45]},{players:{"1":[2.134,31.995],"2":[67.768,18.027],"3":[12.5,28.769],"4":[22.5,49.692],"5":[27.741,23.286],"6":[47.748,33.741],"7":[32.5,34],"8":[57.5,39.231],"9":[62.77,39.513],"10":[82.5,28.769],"11":[77.723,54.69],"101":[102.5,34],"102":[92.5,39.231],"103":[87.5,28.769],"104":[87.694,54.72],"105":[67.5,2.615],"106":[47.5,39.231],"107":[17.5,23.538],"109":[37.5,65.385],"110":[12.5,34],"111":[72.772,39.515],"112":[37.5,28.769]},ball:[-.407,31.462,.45]}],curve:[[11.686,34,0],[11.474,33.956,.012],[11.262,33.911,.024],[11.051,33.867,.036],[10.84,33.823,.047],[10.63,33.778,.058],[10.42,33.734,.07],[10.21,33.69,.081],[10.001,33.646,.091],[9.792,33.602,.102],[9.583,33.559,.113],[9.375,33.515,.123],[9.167,33.471,.133],[8.959,33.428,.143],[8.752,33.384,.153],[8.545,33.341,.163],[8.338,33.297,.173],[8.132,33.254,.182],[7.926,33.211,.191],[7.72,33.168,.2],[7.515,33.125,.209],[7.31,33.081,.218],[7.106,33.039,.227],[6.901,32.996,.235],[6.698,32.953,.244],[6.494,32.91,.252],[6.291,32.868,.26],[6.088,32.825,.268],[5.886,32.782,.276],[5.684,32.74,.283],[5.482,32.698,.291],[5.281,32.655,.298],[5.079,32.613,.305],[4.879,32.571,.312],[4.678,32.529,.319],[4.478,32.487,.326],[4.279,32.445,.333],[4.08,32.403,.339],[3.881,32.362,.345],[3.682,32.32,.352],[3.484,32.278,.358],[3.286,32.237,.363],[3.088,32.195,.369],[2.891,32.154,.375],[2.694,32.113,.38],[2.498,32.071,.386],[2.302,32.03,.391],[2.106,31.989,.396],[1.911,31.948,.401],[1.715,31.907,.406],[1.521,31.866,.41],[1.326,31.825,.415],[1.132,31.785,.419],[.939,31.744,.424],[.745,31.703,.428],[.552,31.663,.432],[.36,31.623,.436],[.168,31.582,.439],[-.024,31.542,.443],[-.216,31.502,.447],[-.407,31.462,.45]],ball:[-.407,31.462],height:.45,end:{"1":[2.134,31.995],"2":[67.5,18.308],"3":[12.5,28.769],"4":[22.5,49.692],"5":[27.5,23.538],"6":[47.5,34],"7":[32.5,34],"8":[57.5,39.231],"9":[62.5,39.231],"10":[82.5,28.769],"11":[77.5,54.923],"101":[102.5,34],"102":[92.5,39.231],"103":[87.5,28.769],"104":[87.5,54.923],"105":[67.5,2.615],"106":[47.5,39.231],"107":[17.5,23.538],"109":[37.5,65.385],"110":[12.5,34],"111":[72.5,39.231],"112":[37.5,28.769]},next:0,after:{"1":[2.134,31.995],"2":[67.5,18.308],"3":[12.5,28.769],"4":[22.5,49.692],"5":[27.5,23.538],"6":[47.5,34],"7":[32.5,34],"8":[57.5,39.231],"9":[62.5,39.231],"10":[82.5,28.769],"11":[77.5,54.923],"101":[102.5,34],"102":[92.5,39.231],"103":[87.5,28.769],"104":[87.5,54.923],"105":[67.5,2.615],"106":[47.5,39.231],"107":[17.5,23.538],"109":[37.5,65.385],"110":[12.5,34],"111":[72.5,39.231],"112":[37.5,28.769]}},{index:121,type:"preparation",actor:10,side:0,start:[52.5,34],target:[52.5,34],round:36,duration:1.446,score:[0,1],carrier:0,previous:{"1":[2.134,31.995],"2":[67.5,18.308],"3":[12.5,28.769],"4":[22.5,49.692],"5":[27.5,23.538],"6":[47.5,34],"7":[32.5,34],"8":[57.5,39.231],"9":[62.5,39.231],"10":[82.5,28.769],"11":[77.5,54.923],"101":[102.5,34],"102":[92.5,39.231],"103":[87.5,28.769],"104":[87.5,54.923],"105":[67.5,2.615],"106":[47.5,39.231],"107":[17.5,23.538],"109":[37.5,65.385],"110":[12.5,34],"111":[72.5,39.231],"112":[37.5,28.769]},release:1.4455903232889054,impact:1.4455903232889054,path:null,time:36,stamina:{"1":98,"2":86,"3":87,"4":89,"5":89,"6":88,"7":84,"8":86,"9":78,"10":85,"11":89,"101":98,"102":85,"103":89,"104":88,"105":88,"106":89,"107":85,"109":85,"110":85,"111":86,"112":87},samples:[{players:{"1":[2.134,31.995],"2":[67.5,18.308],"3":[12.5,28.769],"4":[22.5,49.692],"5":[27.5,23.538],"6":[47.5,34],"7":[32.5,34],"8":[57.5,39.231],"9":[62.5,39.231],"10":[82.5,28.769],"11":[77.5,54.923],"101":[102.5,34],"102":[92.5,39.231],"103":[87.5,28.769],"104":[87.5,54.923],"105":[67.5,2.615],"106":[47.5,39.231],"107":[17.5,23.538],"109":[37.5,65.385],"110":[12.5,34],"111":[72.5,39.231],"112":[37.5,28.769]},ball:[-.407,31.462,.45]},{players:{"1":[2.285,32.825],"2":[65.39,18.062],"3":[12.5,28.769],"4":[22.5,48.709],"5":[26.948,24.981],"6":[46.382,34],"7":[33.333,33.129],"8":[56.667,40.102],"9":[61.811,37.79],"10":[80.794,29.067],"11":[75.802,54.923],"101":[102.5,34],"102":[91.939,40.297],"103":[87.5,29.605],"104":[87.809,53.63],"105":[68.839,3.082],"106":[48.691,38.815],"107":[19.375,23.321],"109":[39.096,64.717],"110":[14.277,34.697],"111":[71.198,39.231],"112":[38.913,28.276]},ball:[-.139,31.474,.448]},{players:{"1":[2.437,33.655],"2":[63.279,17.817],"3":[12.5,28.769],"4":[22.5,47.726],"5":[26.397,26.424],"6":[45.264,34],"7":[34.166,32.257],"8":[55.834,40.973],"9":[61.123,36.35],"10":[79.089,29.364],"11":[74.105,54.923],"101":[102.5,34],"102":[91.378,41.364],"103":[87.5,30.44],"104":[88.118,52.337],"105":[70.178,3.549],"106":[49.882,38.4],"107":[21.25,23.103],"109":[40.691,64.049],"110":[16.054,35.394],"111":[69.895,39.231],"112":[40.326,27.784]},ball:[.634,31.511,.441]},{players:{"1":[2.5,34],"2":[61.169,17.572],"3":[12.5,28.769],"4":[22.5,46.743],"5":[25.845,27.867],"6":[44.146,34],"7":[34.999,31.386],"8":[55.001,41.845],"9":[60.434,34.909],"10":[77.383,29.661],"11":[72.407,54.923],"101":[102.5,34],"102":[90.817,42.43],"103":[87.5,31.275],"104":[88.427,51.044],"105":[71.517,4.016],"106":[51.073,37.985],"107":[23.125,22.885],"109":[42.287,63.382],"110":[17.831,36.091],"111":[68.593,39.231],"112":[41.739,27.291]},ball:[1.866,31.571,.431]},{players:{"1":[2.5,34],"2":[59.058,17.326],"3":[12.5,28.769],"4":[22.5,45.759],"5":[25.293,29.31],"6":[43.028,34],"7":[35.832,30.514],"8":[54.168,42.716],"9":[59.746,33.468],"10":[75.678,29.959],"11":[70.709,54.923],"101":[102.5,34],"102":[90.256,43.496],"103":[87.5,32.111],"104":[88.736,49.751],"105":[72.856,4.483],"106":[52.263,37.57],"107":[25,22.667],"109":[43.882,62.714],"110":[19.608,36.788],"111":[67.29,39.231],"112":[43.152,26.798]},ball:[3.512,31.65,.417]},{players:{"1":[2.5,34],"2":[56.948,17.081],"3":[12.5,28.769],"4":[22.5,44.776],"5":[24.741,30.753],"6":[42.5,34],"7":[36.665,29.643],"8":[53.335,43.588],"9":[59.057,32.028],"10":[73.972,30.256],"11":[69.012,54.923],"101":[102.5,34],"102":[89.71,44.569],"103":[87.5,32.946],"104":[89.045,48.458],"105":[74.195,4.95],"106":[53.454,37.154],"107":[26.875,22.449],"109":[45.478,62.046],"110":[21.385,37.486],"111":[65.988,39.231],"112":[44.566,26.305]},ball:[5.525,31.746,.4]},{players:{"1":[2.5,34],"2":[54.838,16.836],"3":[12.5,28.769],"4":[22.5,44.462],"5":[24.19,32.196],"6":[42.5,34],"7":[37.498,28.772],"8":[52.502,44.459],"9":[58.369,30.587],"10":[72.267,30.553],"11":[67.314,54.923],"101":[102.5,34],"102":[89.234,45.671],"103":[87.5,33.782],"104":[89.354,47.165],"105":[75.534,5.417],"106":[54.645,36.739],"107":[28.75,22.231],"109":[47.074,61.378],"110":[23.162,38.183],"111":[64.686,39.231],"112":[45.979,25.813]},ball:[7.86,31.858,.38]},{players:{"1":[2.5,34],"2":[52.727,16.591],"3":[12.5,28.769],"4":[22.5,44.462],"5":[23.638,33.639],"6":[42.5,34],"7":[38.331,27.9],"8":[52.5,44.462],"9":[57.68,29.147],"10":[70.561,30.851],"11":[65.616,54.923],"101":[102.5,34],"102":[88.759,46.774],"103":[87.5,34],"104":[89.663,45.872],"105":[76.873,5.884],"106":[55.836,36.324],"107":[30.625,22.013],"109":[48.669,60.711],"110":[24.939,38.88],"111":[63.383,39.231],"112":[47.392,25.32]},ball:[10.47,31.983,.357]},{players:{"1":[2.5,34],"2":[50.617,16.345],"3":[12.5,28.769],"4":[22.5,44.462],"5":[23.086,35.083],"6":[42.5,34],"7":[39.164,27.029],"8":[52.5,44.462],"9":[56.992,27.706],"10":[68.856,31.148],"11":[63.918,54.923],"101":[102.5,34],"102":[88.284,47.876],"103":[87.5,34],"104":[89.972,44.579],"105":[78.212,6.351],"106":[57.027,35.909],"107":[32.5,21.795],"109":[50.265,60.043],"110":[26.716,39.577],"111":[62.5,39.231],"112":[48.805,24.827]},ball:[13.31,32.12,.333]},{players:{"1":[2.5,34],"2":[48.507,16.1],"3":[12.5,28.769],"4":[22.5,44.462],"5":[22.534,36.526],"6":[42.5,34],"7":[39.996,26.158],"8":[52.5,44.462],"9":[56.303,26.265],"10":[67.15,31.446],"11":[62.221,54.923],"101":[102.5,34],"102":[87.808,48.978],"103":[87.5,34],"104":[90.281,43.285],"105":[79.551,6.818],"106":[58.218,35.493],"107":[34.375,21.577],"109":[51.86,59.375],"110":[28.493,40.274],"111":[62.5,39.231],"112":[50.218,24.334]},ball:[16.333,32.265,.308]},{players:{"1":[2.5,34],"2":[46.396,15.855],"3":[12.5,28.769],"4":[22.5,44.462],"5":[21.983,37.969],"6":[42.5,34],"7":[40.829,25.286],"8":[52.5,44.462],"9":[55.615,24.825],"10":[65.445,31.743],"11":[60.523,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[90.59,41.992],"105":[80.89,7.285],"106":[59.409,35.078],"107":[36.25,21.359],"109":[53.456,58.708],"110":[30.27,40.971],"111":[62.5,39.231],"112":[51.631,23.841]},ball:[19.494,32.416,.281]},{players:{"1":[2.5,34],"2":[44.286,15.609],"3":[12.5,28.769],"4":[22.5,44.462],"5":[21.431,39.412],"6":[42.5,34],"7":[41.662,24.415],"8":[52.5,44.462],"9":[54.926,23.384],"10":[63.739,32.04],"11":[58.825,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[90.899,40.699],"105":[82.229,7.752],"106":[60.599,34.663],"107":[38.125,21.141],"109":[55.052,58.04],"110":[32.047,41.668],"111":[62.5,39.231],"112":[52.5,23.538]},ball:[22.747,32.572,.253]},{players:{"1":[2.5,34],"2":[42.175,15.364],"3":[12.5,28.769],"4":[22.5,44.462],"5":[20.879,40.855],"6":[42.5,34],"7":[42.495,23.543],"8":[52.5,44.462],"9":[54.238,21.944],"10":[62.034,32.338],"11":[57.128,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[91.208,39.406],"105":[82.5,7.846],"106":[61.79,34.247],"107":[40,20.923],"109":[56.647,57.372],"110":[33.824,42.365],"111":[62.5,39.231],"112":[52.5,23.538]},ball:[26.046,32.731,.225]},{players:{"1":[2.5,34],"2":[40.065,15.119],"3":[12.5,28.769],"4":[22.5,44.462],"5":[20.327,42.298],"6":[42.5,34],"7":[42.5,23.538],"8":[52.5,44.462],"9":[53.549,20.503],"10":[60.328,32.635],"11":[55.43,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[91.517,38.113],"105":[82.5,7.846],"106":[62.5,34],"107":[41.875,20.705],"109":[58.243,56.705],"110":[35.601,43.063],"111":[62.5,39.231],"112":[52.5,23.538]},ball:[29.345,32.889,.197]},{players:{"1":[2.5,34],"2":[37.955,14.873],"3":[12.5,28.769],"4":[22.5,44.462],"5":[19.776,43.741],"6":[42.5,34],"7":[42.5,23.538],"8":[52.5,44.462],"9":[52.861,19.062],"10":[58.622,32.933],"11":[53.732,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[91.826,36.82],"105":[82.5,7.846],"106":[62.5,34],"107":[43.75,20.487],"109":[59.838,56.037],"110":[37.377,43.76],"111":[62.5,39.231],"112":[52.5,23.538]},ball:[32.599,33.045,.169]},{players:{"1":[2.5,34],"2":[35.844,14.628],"3":[12.5,28.769],"4":[22.5,44.462],"5":[19.224,45.184],"6":[42.5,34],"7":[42.5,23.538],"8":[52.5,44.462],"9":[52.5,18.308],"10":[56.917,33.23],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.135,35.527],"105":[82.5,7.846],"106":[62.5,34],"107":[45.625,20.269],"109":[61.434,55.369],"110":[39.154,44.457],"111":[62.5,39.231],"112":[52.5,23.538]},ball:[35.76,33.197,.142]},{players:{"1":[2.5,34],"2":[33.734,14.383],"3":[12.5,28.769],"4":[22.5,44.462],"5":[18.672,46.627],"6":[42.5,34],"7":[42.5,23.538],"8":[52.5,44.462],"9":[52.5,18.308],"10":[55.211,33.527],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.444,34.234],"105":[82.5,7.846],"106":[62.5,34],"107":[47.5,20.051],"109":[62.5,54.923],"110":[40.931,45.154],"111":[62.5,39.231],"112":[52.5,23.538]},ball:[38.783,33.342,.117]},{players:{"1":[2.5,34],"2":[31.624,14.137],"3":[12.5,28.769],"4":[22.5,44.462],"5":[18.12,48.07],"6":[42.5,34],"7":[42.5,23.538],"8":[52.5,44.462],"9":[52.5,18.308],"10":[53.506,33.825],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[49.375,19.833],"109":[62.5,54.923],"110":[42.708,45.851],"111":[62.5,39.231],"112":[52.5,23.538]},ball:[41.623,33.478,.093]},{players:{"1":[2.5,34],"2":[29.513,13.892],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.569,49.513],"6":[42.5,34],"7":[42.5,23.538],"8":[52.5,44.462],"9":[52.5,18.308],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[51.25,19.615],"109":[62.5,54.923],"110":[44.485,46.548],"111":[62.5,39.231],"112":[52.5,23.538]},ball:[44.233,33.603,.07]},{players:{"1":[2.5,34],"2":[27.403,13.647],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.5,49.692],"6":[42.5,34],"7":[42.5,23.538],"8":[52.5,44.462],"9":[52.5,18.308],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[53.125,19.397],"109":[62.5,54.923],"110":[46.262,47.245],"111":[62.5,39.231],"112":[52.5,23.538]},ball:[46.568,33.715,.05]},{players:{"1":[2.5,34],"2":[25.292,13.402],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.5,49.692],"6":[42.5,34],"7":[42.5,23.538],"8":[52.5,44.462],"9":[52.5,18.308],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[55,19.179],"109":[62.5,54.923],"110":[48.039,47.942],"111":[62.5,39.231],"112":[52.5,23.538]},ball:[48.581,33.812,.033]},{players:{"1":[2.5,34],"2":[23.182,13.156],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.5,49.692],"6":[42.5,34],"7":[42.5,23.538],"8":[52.5,44.462],"9":[52.5,18.308],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[56.875,18.962],"109":[62.5,54.923],"110":[49.816,48.639],"111":[62.5,39.231],"112":[52.5,23.538]},ball:[50.227,33.891,.019]},{players:{"1":[2.5,34],"2":[22.5,13.077],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.5,49.692],"6":[42.5,34],"7":[42.5,23.538],"8":[52.5,44.462],"9":[52.5,18.308],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[58.75,18.744],"109":[62.5,54.923],"110":[51.593,49.337],"111":[62.5,39.231],"112":[52.5,23.538]},ball:[51.459,33.95,.009]},{players:{"1":[2.5,34],"2":[22.5,13.077],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.5,49.692],"6":[42.5,34],"7":[42.5,23.538],"8":[52.5,44.462],"9":[52.5,18.308],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[60.625,18.526],"109":[62.5,54.923],"110":[52.5,49.692],"111":[62.5,39.231],"112":[52.5,23.538]},ball:[52.232,33.987,.002]}],curve:null,ball:[52.5,34],height:0,end:{"1":[2.5,34],"2":[22.5,13.077],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.5,49.692],"6":[42.5,34],"7":[42.5,23.538],"8":[52.5,44.462],"9":[52.5,18.308],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[62.5,18.308],"109":[62.5,54.923],"110":[52.5,49.692],"111":[62.5,39.231],"112":[52.5,23.538]},next:0,after:{"1":[2.5,34],"2":[22.5,13.077],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.5,49.692],"6":[42.5,34],"7":[42.5,23.538],"8":[52.5,44.462],"9":[52.5,18.308],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[62.5,18.308],"109":[62.5,54.923],"110":[52.5,49.692],"111":[62.5,39.231],"112":[52.5,23.538]}},{index:122,type:"pass",actor:10,side:0,start:[52.5,34],target:[52.5,44.462],round:36,duration:1.294,score:[0,1],carrier:10,previous:{"1":[2.5,34],"2":[22.5,13.077],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.5,49.692],"6":[42.5,34],"7":[42.5,23.538],"8":[52.5,44.462],"9":[52.5,18.308],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[62.5,18.308],"109":[62.5,54.923],"110":[52.5,49.692],"111":[62.5,39.231],"112":[52.5,23.538]},release:.13495959595959595,impact:.6438723461319986,path:{keys:["from","to","bend","apex","ratio","speed","kind","control","table","length","duration"],type:"ground"},time:36,stamina:{"1":98,"2":86,"3":87,"4":89,"5":89,"6":88,"7":84,"8":86,"9":78,"10":85,"11":89,"101":98,"102":85,"103":89,"104":88,"105":88,"106":89,"107":85,"109":85,"110":85,"111":86,"112":87},samples:[{players:{"1":[2.5,34],"2":[22.5,13.077],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.5,49.692],"6":[42.5,34],"7":[42.5,23.538],"8":[52.5,44.462],"9":[52.5,18.308],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[62.5,18.308],"109":[62.5,54.923],"110":[52.5,49.692],"111":[62.5,39.231],"112":[52.5,23.538]},ball:[52.5,34,0]},{players:{"1":[2.5,34],"2":[22.5,13.077],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.5,49.692],"6":[42.5,34],"7":[42.5,23.538],"8":[52.5,44.462],"9":[52.5,18.308],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[62.5,18.308],"109":[62.5,54.923],"110":[52.5,49.692],"111":[61.707,39.231],"112":[52.5,23.538]},ball:[52.5,34,0]},{players:{"1":[2.5,34],"2":[22.5,13.077],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.5,49.692],"6":[42.5,34],"7":[42.5,23.538],"8":[52.5,44.462],"9":[52.5,18.308],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[62.5,18.308],"109":[62.5,54.923],"110":[52.5,49.692],"111":[60.913,39.231],"112":[52.5,23.538]},ball:[52.5,34,0]},{players:{"1":[2.5,34],"2":[22.5,13.077],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.5,49.692],"6":[42.5,34],"7":[42.5,23.538],"8":[52.5,44.462],"9":[52.7,18.517],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[62.5,18.308],"109":[62.5,54.923],"110":[52.5,49.692],"111":[60.12,39.231],"112":[52.5,23.538]},ball:[52.455,34.607,0]},{players:{"1":[2.5,34],"2":[22.5,13.077],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.5,49.692],"6":[42.5,34],"7":[42.5,23.538],"8":[52.5,44.462],"9":[53.394,19.243],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[62.5,18.308],"109":[62.5,54.923],"110":[52.5,49.692],"111":[59.326,39.231],"112":[52.5,23.538]},ball:[52.367,35.809,0]},{players:{"1":[2.5,34],"2":[22.5,13.077],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.5,49.692],"6":[42.5,34],"7":[42.5,23.538],"8":[52.5,44.462],"9":[54.087,19.968],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[62.5,18.308],"109":[62.5,54.923],"110":[52.5,49.692],"111":[58.533,39.231],"112":[52.5,23.538]},ball:[52.281,36.984,0]},{players:{"1":[2.5,34],"2":[22.5,13.077],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.5,49.692],"6":[42.5,34],"7":[42.5,23.538],"8":[52.5,44.462],"9":[54.78,20.693],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[62.5,18.308],"109":[62.5,54.923],"110":[52.5,49.692],"111":[57.739,39.231],"112":[52.5,23.538]},ball:[52.196,38.132,0]},{players:{"1":[2.5,34],"2":[22.5,13.077],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.5,49.692],"6":[42.5,34],"7":[42.5,23.538],"8":[52.5,44.462],"9":[55.473,21.418],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[62.5,18.308],"109":[62.5,54.923],"110":[52.5,49.692],"111":[56.946,39.231],"112":[52.5,23.538]},ball:[52.114,39.254,0]},{players:{"1":[2.5,34],"2":[22.5,13.077],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.5,49.692],"6":[42.5,34],"7":[42.5,23.538],"8":[52.5,44.462],"9":[56.166,22.143],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[62.5,18.308],"109":[62.5,54.923],"110":[52.5,49.692],"111":[56.152,39.231],"112":[52.5,23.538]},ball:[52.033,40.348,0]},{players:{"1":[2.5,34],"2":[22.5,13.077],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.5,49.692],"6":[42.5,34],"7":[42.5,23.538],"8":[52.5,44.462],"9":[56.86,22.869],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[62.5,18.308],"109":[62.5,54.923],"110":[52.5,49.692],"111":[55.359,39.231],"112":[52.5,23.538]},ball:[51.955,41.416,0]},{players:{"1":[2.5,34],"2":[22.5,13.077],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.5,49.692],"6":[42.5,34],"7":[42.5,23.538],"8":[52.5,44.462],"9":[57.382,23.702],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[62.5,18.308],"109":[62.5,54.923],"110":[52.5,49.692],"111":[54.565,39.231],"112":[52.5,23.538]},ball:[51.879,42.457,0]},{players:{"1":[2.5,34],"2":[22.5,13.077],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.5,49.692],"6":[42.5,34],"7":[42.5,23.538],"8":[52.5,44.462],"9":[57.5,24.663],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[62.5,18.308],"109":[62.5,54.923],"110":[52.5,49.692],"111":[53.772,39.231],"112":[52.5,23.538]},ball:[51.804,43.471,0]},{players:{"1":[2.5,34],"2":[22.5,13.077],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.5,49.692],"6":[42.5,34],"7":[42.5,23.538],"8":[52.498,44.461],"9":[57.5,25.636],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[62.5,18.308],"109":[62.5,54.923],"110":[52.5,49.692],"111":[52.978,39.231],"112":[52.5,23.538]},ball:[51.736,44.402,0]},{players:{"1":[2.5,34],"2":[22.5,13.077],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.5,49.692],"6":[42.5,34],"7":[42.5,23.538],"8":[51.933,44.438],"9":[57.5,26.609],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[62.5,18.308],"109":[62.5,54.923],"110":[52.5,49.692],"111":[52.5,39.231],"112":[52.5,23.538]},ball:[51.736,44.402,0]},{players:{"1":[2.5,34],"2":[22.5,13.077],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.5,49.692],"6":[42.5,34],"7":[42.5,23.538],"8":[51.164,44.407],"9":[57.5,27.581],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[62.5,18.308],"109":[62.5,54.923],"110":[52.5,49.692],"111":[52.5,39.231],"112":[52.5,23.538]},ball:[51.736,44.402,0]},{players:{"1":[2.5,34],"2":[22.5,13.077],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.5,49.692],"6":[42.5,34],"7":[42.5,23.538],"8":[51.057,44.402],"9":[57.5,28.554],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[62.5,18.308],"109":[62.5,54.923],"110":[52.5,49.692],"111":[52.5,39.231],"112":[52.5,23.538]},ball:[51.737,44.402,0]},{players:{"1":[2.5,34],"2":[22.5,13.077],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.5,49.692],"6":[42.5,34],"7":[42.5,23.538],"8":[51.057,44.402],"9":[57.5,28.769],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[62.5,18.308],"109":[62.5,54.923],"110":[52.5,49.692],"111":[52.5,39.231],"112":[52.5,23.538]},ball:[51.746,44.402,0]},{players:{"1":[2.5,34],"2":[22.5,13.077],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.5,49.692],"6":[42.5,34],"7":[42.5,23.538],"8":[51.057,44.402],"9":[57.5,28.769],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[62.5,18.308],"109":[62.5,54.923],"110":[52.5,49.692],"111":[52.5,39.231],"112":[52.5,23.538]},ball:[51.76,44.402,0]},{players:{"1":[2.5,34],"2":[22.5,13.077],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.5,49.692],"6":[42.5,34],"7":[42.5,23.538],"8":[51.057,44.402],"9":[57.5,28.769],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[62.5,18.308],"109":[62.5,54.923],"110":[52.5,49.692],"111":[52.5,39.231],"112":[52.5,23.538]},ball:[51.778,44.402,0]},{players:{"1":[2.5,34],"2":[22.5,13.077],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.5,49.692],"6":[42.5,34],"7":[42.5,23.538],"8":[51.057,44.402],"9":[57.5,28.769],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[62.5,18.308],"109":[62.5,54.923],"110":[52.5,49.692],"111":[52.5,39.231],"112":[52.5,23.538]},ball:[51.799,44.402,0]},{players:{"1":[2.5,34],"2":[22.5,13.077],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.5,49.692],"6":[42.5,34],"7":[42.5,23.538],"8":[51.057,44.402],"9":[57.5,28.769],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[62.5,18.308],"109":[62.5,54.923],"110":[52.5,49.692],"111":[52.5,39.231],"112":[52.5,23.538]},ball:[51.82,44.402,0]},{players:{"1":[2.5,34],"2":[22.5,13.077],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.5,49.692],"6":[42.5,34],"7":[42.5,23.538],"8":[51.057,44.402],"9":[57.5,28.769],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[62.5,18.308],"109":[62.5,54.923],"110":[52.5,49.692],"111":[52.5,39.231],"112":[52.5,23.538]},ball:[51.84,44.402,0]},{players:{"1":[2.5,34],"2":[22.5,13.077],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.5,49.692],"6":[42.5,34],"7":[42.5,23.538],"8":[51.057,44.402],"9":[57.5,28.769],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[62.5,18.308],"109":[62.5,54.923],"110":[52.5,49.692],"111":[52.5,39.231],"112":[52.5,23.538]},ball:[51.856,44.402,0]},{players:{"1":[2.5,34],"2":[22.5,13.077],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.5,49.692],"6":[42.5,34],"7":[42.5,23.538],"8":[51.057,44.402],"9":[57.5,28.769],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[62.5,18.308],"109":[62.5,54.923],"110":[52.5,49.692],"111":[52.5,39.231],"112":[52.5,23.538]},ball:[51.867,44.402,0]}],curve:[[52.5,34,0],[52.485,34.206,0],[52.47,34.411,0],[52.455,34.615,0],[52.44,34.818,0],[52.425,35.021,0],[52.41,35.223,0],[52.395,35.424,0],[52.381,35.624,0],[52.366,35.824,0],[52.351,36.023,0],[52.337,36.221,0],[52.322,36.418,0],[52.308,36.615,0],[52.293,36.811,0],[52.279,37.006,0],[52.265,37.2,0],[52.251,37.394,0],[52.236,37.587,0],[52.222,37.779,0],[52.208,37.97,0],[52.194,38.161,0],[52.18,38.351,0],[52.166,38.54,0],[52.153,38.728,0],[52.139,38.916,0],[52.125,39.102,0],[52.111,39.288,0],[52.098,39.474,0],[52.084,39.658,0],[52.071,39.842,0],[52.057,40.025,0],[52.044,40.207,0],[52.031,40.389,0],[52.017,40.57,0],[52.004,40.75,0],[51.991,40.929,0],[51.978,41.107,0],[51.965,41.285,0],[51.952,41.462,0],[51.939,41.638,0],[51.926,41.814,0],[51.913,41.989,0],[51.9,42.162,0],[51.887,42.336,0],[51.875,42.508,0],[51.862,42.68,0],[51.85,42.851,0],[51.837,43.021,0],[51.825,43.19,0],[51.812,43.359,0],[51.8,43.527,0],[51.788,43.694,0],[51.775,43.86,0],[51.763,44.026,0],[51.751,44.191,0],[51.739,44.355,0],[51.727,44.519,0],[51.715,44.681,0],[51.703,44.843,0],[51.691,45.004,0]],ball:[51.871,44.402],height:0,end:{"1":[2.5,34],"2":[22.5,13.077],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.5,49.692],"6":[42.5,34],"7":[42.5,23.538],"8":[51.057,44.402],"9":[57.5,28.769],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[62.5,18.308],"109":[62.5,54.923],"110":[52.5,49.692],"111":[52.5,39.231],"112":[52.5,23.538]},next:8,after:{"1":[2.5,34],"2":[22.5,13.077],"3":[12.5,28.769],"4":[22.5,44.462],"5":[17.5,49.692],"6":[42.5,34],"7":[42.5,23.538],"8":[51.057,44.402],"9":[57.5,28.769],"10":[52.5,34],"11":[52.5,54.923],"101":[102.5,34],"102":[87.5,49.692],"103":[87.5,34],"104":[92.5,34],"105":[82.5,7.846],"106":[62.5,34],"107":[62.5,18.308],"109":[62.5,54.923],"110":[52.5,49.692],"111":[52.5,39.231],"112":[52.5,23.538]}}]};var{sin:Bn,cos:Ri,atan2:_s,PI:xs,hypot:zl,min:lr,max:ar}=Math,ft=(i,e=0,t=1)=>lr(t,ar(e,i)),kn=(i,e,t)=>i+(e-i)*t,Tt=i=>(i=ft(i),i*i*(3-2*i)),ri=Object.keys(ro.squad).map(Number),si=ro.list,cu=ro.squad,s2=(i,e,t)=>i+_s(Bn(e-i),Ri(e-i))*t,un=9.94,hu=9.38;var Hl=si[5].actor,Ii=[0,1.98,2.56,4.55,6.68,9.09,11.5,16,18.6],kl=[.28,0,2.93,4.91,0,hu,0,16.85],r2=[1.98,0,4.55,6.68,0,un,0,17.72],Gl=i=>i<1.98?0:i<2.56?1:i<4.55?2:i<6.68?3:i<9.09?4:i<16?5:7,ao=i=>[105-i[0],68-i[1]],Wl=[105,si[5].height,68-si[5].ball[1]];function Pi(i,e,t){return i.map((n,s)=>kn(n,e[s],t))}function oo(i,e){let t=ft(e)*(i.length-1),n=Math.floor(t);return Pi(i[n],i[Math.min(n+1,i.length-1)],t-n)}var uu=Object.fromEntries(ri.map(i=>[i,si.map(e=>[...e.samples.map(t=>ao(t.players[i])),ao(e.end[i])])])),a2=Object.fromEntries(ri.map(i=>[i,uu[i].map(e=>{let t=[0];for(let n=1;n<e.length;n++)t.push(t[n-1]+zl(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]));return t})]));function o2(i,e,t){let n=uu[i][e],s=a2[i][e],r=s.at(-1);if(r<.02)return oo(n,t);let a=r*(t-.065*Bn(2*xs*t)*Math.min(1,Math.max(0,(9-r/(Ii[e+1]-Ii[e]))*.42))),o=1;for(;o<s.length-1&&s[o]<a;)o++;let c=Pi(n[o-1],n[o],ft((a-s[o-1])/(s[o]-s[o-1]||1)));return Pi(c,oo(n,t),e===5&&i===1?.52:.065)}function l2(i,e){let t=Gl(e),n=Ii[t],s=Ii[t+1]-n,r=ft((e-n)/s);t===5&&i===1&&(r=ft((e-9.23)/1.44));let a=o2(i,t,r);if(t===5&&e>10.08){if(i===110){let o=e-10.08,c=o*Tt(o/.86);return[a[0]+c*1.55,a[1]+c*3.23]}if(i===107||i===112){let o=ft((e-10.1)/5.9);return Pi(a,i===107?[98,50]:[90,47],o*o*(2-o))}}return a}function Bl(i,e){let t=e>=16?16:0,n=e>=16?18.6:15.99,s=h=>l2(i,ft(e+h,t,n)),r=s(-.13),a=s(-.062),o=s(0),c=s(.062),l=s(.13);return[0,1].map(h=>(r[h]+3*a[h]+6*o[h]+3*c[h]+l[h])/14)}function Vl(i){let e=Gl(i),t=si[e];if(e===1||e===4){let a=ft((i-Ii[e])/(Ii[e+1]-Ii[e])),o=c2[e],c=oo(o,a);return[105-c[0],.11+c[2]*.5,68-c[1]]}if(e===5&&i>=un){let a=i-un;return[105+(a<.125?a*19.2:2.4-1.08*(1-Math.exp(-(a-.125)*4.1))),.111+ar(0,.339-2.5*a*a)+ar(0,Bn((a-.37)*12))*.11*ft(1-(a-.37)*2),Wl[2]+lr(a,.125)*3.1-lr(.68,ar(0,a-.125)*1.6)]}let n=ft((i-kl[e])/(r2[e]-kl[e])),s=oo(t.curve,n),r=Pi(s,[t.ball[0],t.ball[1],t.height],Tt((n-.82)/.18));return[105-r[0],.11+r[2]*.77,68-r[1]]}var c2=si.map(i=>[...i.samples.map(e=>e.ball),[...i.ball,i.height]]),du=kl.map((i,e)=>{if(!i)return null;let t=si[e],n=ao(t.curve[0]),s=ao(t.curve[6]),r=_s(s[0]-n[0],s[1]-n[1]);return{time:i,id:t.actor,yaw:r,power:e===5?1:e===7?.57:.81}}).filter(Boolean),lo=90,or=Array.from({length:18.6*lo+1},(i,e)=>({t:e/lo,p:{}}));for(let i of ri){let e=i*.137,t=i>100?xs/2:-xs/2;for(let n of or){let s=n.t,r=s>=16?16:0,a=r?18.6:15.99,[o,c]=Bl(i,s),l=Bl(i,ar(r,s-.07)),h=Bl(i,lr(a,s+.07)),u=zl(h[0]-l[0],h[1]-l[1])/.14,f=Vl(s),p=_s(f[0]-o,f[2]-c),g=u>.8?_s(h[0]-l[0],h[1]-l[1]):p;i===1&&(g=-xs/2),i===101&&(g=xs/2);let v=null;for(let C of du)i===C.id&&Math.abs(s-C.time)<.55&&(g=s2(g,C.yaw,Tt((.55-Math.abs(s-C.time))/.24)),v=C);(s===0||s===16)&&(t=g),t+=ft(_s(Bn(g-t),Ri(g-t)),-.079,.079);let m=or[Math.round(s*lo)-1]?.p[i],d=!m||s===16?0:zl(o-m.x,c-m.z),T=kn(1.38,3.93,ft(u/6.8));e+=d/T;let S=i===1&&s<16?Tt((s-9.59)/.56):0,y=i===1&&s<16?Tt((s-6.83)/1.6)*(1-S):0,w=i===110&&s<16?Tt((s-10.49)/.6):0,A=ft(_s(Bn(p-t),Ri(p-t)),-.96,.96)*(1-w);n.p[i]={x:o,z:c,yaw:t,look:A,phase:e,speed:u,ready:y,dive:S,cheer:w,hit:v}}}function h2(i,e){let t=Vl(i);if(i<16&&i>=6.68&&i<=hu){let n=e[110],s=n.phase%1*xs*2,r=.61+.33*(1+Bn(s*2-.4)),a=Tt((i-6.68)/.26)*(1-Tt((i-8.82)/.4));t=Pi(t,[n.x+Bn(n.yaw)*r,.127+.077*Math.abs(Ri(s)),n.z+Ri(n.yaw)*r],a)}for(let n of du){let s=i-n.time;if(s<-.45||s>.27)continue;let r=e[n.id],a=s<=0?Tt((s+.45)/.34):1-Tt(s/.27),o=Vl(n.time),c=.57,l=[r.x+Bn(r.yaw)*c-.117*Ri(r.yaw),.113,r.z+Ri(r.yaw)*c+.117*Bn(r.yaw)];t=s<=0?Pi(t,l,a):t.map((h,u)=>h+a*(l[u]-o[u]))}return t}var u2=["x","z","yaw","look","phase","speed","ready","dive","cheer"];function Xl(i){i=ft(i,0,18.6);let e=i*lo,t=Math.floor(e),n=or[t],s=or[lr(t+1,or.length-1)],r={},a=s.t===16?0:e-t;for(let h of ri){let u=n.p[h],f=s.p[h],p=r[h]={hit:u.hit};for(let g of u2)p[g]=kn(u[g],f[g],a)}let o=Gl(i),c=si[o],l=i>un&&i<16?Hl:i>17.72?8:c.actor;return{t:i,p:r,ball:h2(i,r),focus:l,index:c.index,energy:c.stamina[l]||95}}var zn=[{name:"\u73B0\u573A\u8F6C\u64AD",from:0,to:10.92,rate:1},{name:"\u8FDB\u7403\u5E86\u795D",from:10.92,to:15.95,rate:1},{name:"\u56DE\u653E \xB7 \u7981\u533A\u4FA7\u9762",from:7.43,to:10.65,rate:.66},{name:"\u56DE\u653E \xB7 \u5C04\u624B\u8EAB\u540E",from:8.12,to:10.59,rate:.53},{name:"\u56DE\u653E \xB7 \u7403\u95E8\u540E\u65B9",from:8.59,to:10.7,rate:.46},{name:"\u4E2D\u5708\u5F00\u7403",from:16,to:18.59,rate:1}],en=0;for(let i of zn)i.start=en,en+=(i.to-i.from)/i.rate,i.end=en;function ql(i){let e=zn.findIndex(r=>i<r.end),t=e<0?5:e,n=zn[t],s=n.from+(ft(i,n.start,n.end)-n.start)*n.rate;return{...Xl(s),index:t,chapter:n,clock:i}}var vn=i=>document.getElementById(i),d2=vn("hud"),se=d2.getContext("2d"),fu=Math.PI*2;function It(i,e,t,n,s,r=0){se.beginPath(),se.roundRect(i,e,t,n,r),se.fillStyle=s,se.fill()}function Bt(i,e,t,n,s="#fff",r="left",a=700){se.font=a+" "+n+'px Arial, Match, "Microsoft YaHei", sans-serif',se.textAlign=r,se.fillStyle=s,se.fillText(i,e,t)}function co(i,e,t,n){se.beginPath(),se.arc(i,e,t,0,fu),se.fillStyle=n,se.fill()}var Vn="#0a1628",ys="#67f5bf";function ho(i,e,t,n=1){se.save(),se.translate(i,e),se.scale(n,n),se.beginPath(),se.moveTo(-17,-18),se.lineTo(0,-22),se.lineTo(17,-18),se.lineTo(16,3),se.quadraticCurveTo(14,14,0,21),se.quadraticCurveTo(-14,14,-16,3),se.closePath(),se.fillStyle=t?"#b91531":"#faffff",se.fill(),se.lineWidth=2,se.strokeStyle=t?"#fcddae":"#59a4f8",se.stroke(),se.fillStyle=t?"#ffedc9":"#11569a",se.beginPath(),se.moveTo(-13,6),se.lineTo(-4,-10),se.lineTo(0,-2),se.lineTo(6,-13),se.lineTo(13,6),se.lineTo(0,0),se.closePath(),se.fill(),se.fillRect(-9,8,18,2),se.restore()}function Yl(i){return Math.floor(i/60)+":"+String(Math.floor(i%60)).padStart(2,"0")}function f2(i){se.save(),se.globalAlpha=.89,It(800,834,320,206,"rgba(5,21,25,.52)",8),se.strokeStyle="#efefefd6",se.lineWidth=1.5,se.strokeRect(809,842,302,190),se.strokeRect(809+302/2,842,0,190),se.beginPath(),se.arc(809+302/2,842+190/2,302*.084,0,fu),se.stroke(),se.strokeRect(809,842+190*.21,302*.156,190*.58),se.strokeRect(809+302*.844,842+190*.21,302*.156,190*.58);for(let r of ri){let a=i.p[r],o=809+a.x*302/105,c=842+a.z*190/68;r===i.focus&&co(o,c,9,"#7effbb"),co(o,c,6.3,"#101727"),co(o,c,4.6,r>100?"#ff4156":"#fff")}co(809+i.ball[0]*302/105,842+i.ball[2]*190/68,4,"#ffdc42"),se.restore()}function pu(i,e){se.clearRect(0,0,1920,1080);let t=i.index>=2&&i.index<=4,n=i.t>=un||i.index>0?1:0;se.save(),se.translate(70,53),se.shadowColor="#00112640",se.shadowBlur=12,se.shadowOffsetY=5,It(0,0,425,58,Vn,5),se.shadowColor="transparent",It(0,0,107,58,ys,[5,0,0,5]),It(107,0,6,58,"#ff3549"),It(419,0,6,58,"#e7efff");let s=2285+Math.min(10,i.t)+(i.index===5?i.t-15:0);if(Bt(Yl(s),53,39,29,Vn,"center",800),ho(144,29,!0,.89),Bt("HBC",191,39,25,"#fff","center",800),It(230,0,76,58,"#fafbff"),Bt(n+"\u20130",268,40,32,Vn,"center",900),Bt("BAY",349,39,25,"#fff","center",800),ho(395,29,!1,.89),t&&(It(0,58,213,39,Vn),Bt("REPLAY   /   0"+(i.index-1),17,85,20,ys)),se.restore(),se.save(),se.globalAlpha=.91,se.shadowColor="#00112277",se.shadowBlur=8,se.font="italic 900 30px Arial",se.textAlign="right",se.fillStyle="#fff",se.fillText("MATCHDAY",1786,83),It(1799,57,51,32,"#ffffff",3),Bt("TV",1824,81,23,Vn,"center",900),Bt(t?"REPLAY":"LIVE",1847,112,17,"#ffffffdd","right",900),se.restore(),i.index===0&&i.t<un||i.index===5){e&&(se.save(),se.translate(e[0],e[1]),se.beginPath(),se.moveTo(-10,-16),se.lineTo(10,-16),se.lineTo(0,0),se.closePath(),se.fillStyle=ys,se.fill(),se.lineWidth=2,se.strokeStyle="#042532aa",se.stroke(),se.restore()),f2(i);let a=i.focus;It(70,944,290,78,"#081427ec",5),It(70,945,6,76,a>100?"#ff334f":"#fcfcfc"),ho(112,983,a>100,1.05),Bt(String(a%100).padStart(2,"0"),155,986,31,ys),Bt(cu[a],211,985,28),It(155,1001,178,5,"#445365"),It(155,1001,178*i.energy/100,5,ys)}if(!t&&i.t>=un&&i.index!==5){let a=ft((i.t-un)*4)*ft((15.94-i.t)*3);se.save(),se.globalAlpha=a,se.translate(630,884+30*(1-a)),It(0,0,660,105,Vn,7),It(0,0,130,105,ys,[7,0,0,7]),Bt("GOAL",65,51,30,Vn,"center",900),Bt("39\u2032",65,83,24,Vn,"center"),ho(184,54,!0,1.38),Bt("10   \u963F\u4F26",237,53,35),Bt("HARBOUR CITY   /   \u6D77\u6E2F\u57CE",238,83,19,"#becdde"),It(516,0,144,105,"#f9faff",[0,7,7,0]),Bt("1 \u2013 0",588,68,44,Vn,"center",900),se.restore()}let r=Math.min(i.clock-i.chapter.start,i.chapter.end-i.clock);r<.125&&i.index!==0&&i.index!==1&&(se.save(),se.globalAlpha=1-ft(r*8),It(0,0,1920,1080,"#10243b"),se.restore())}function mu(i,e){let t=vn("stage"),n=vn("play"),s=vn("seek"),r=vn("chapters");s.max=en,zn.forEach((u,f)=>r.add(new Option(u.name,f)));let a;function o(){t.classList.add("active"),clearTimeout(a),a=setTimeout(()=>t.classList.remove("active"),2200)}function c(){n.innerHTML='<svg viewBox="0 0 24 24"><path d="'+(i.paused?"M6 3L21 12 6 21Z":"M5 3h5v18H5zM14 3h5v18h-5z")+'"/></svg>'}function l(){i.paused=!i.paused,c(),o()}function h(u){i.at=ft(u,0,en-.01),e(),o()}return t.addEventListener("pointermove",o),t.addEventListener("pointerdown",o),t.onclick=u=>{u.target.closest("#tools")||l()},n.onclick=l,c(),vn("restart").onclick=()=>{i.paused=!1,c(),h(0)},s.oninput=()=>h(+s.value),vn("speed").onchange=u=>{i.speed=+u.target.value,u.target.blur()},r.onchange=()=>{h(zn[+r.value].start+.14),r.blur()},vn("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.(),window.addEventListener("keydown",u=>{["INPUT","BUTTON","SELECT"].includes(u.target.tagName)||(u.code==="Space"&&(u.preventDefault(),l()),(u.key==="ArrowLeft"||u.key==="ArrowRight")&&h(i.at+(u.key==="ArrowLeft"?-1:1)),+u.key>=1&&+u.key<=6&&h(zn[+u.key-1].start+.17))}),u=>{s.value=u.clock,vn("track").style.setProperty("--p",100*u.clock/en+"%"),document.activeElement!==r&&(r.value=u.index),vn("timer").textContent=Yl(u.clock)+" / "+Yl(en)}}var vu=i=>document.getElementById(i),oi=(...i)=>new U(...i),p2=new URLSearchParams(location.search),uo=p2.has("test"),Mn=new no({antialias:!0,powerPreference:"high-performance",alpha:!1});Mn.setSize(1920,1080,!1);Mn.shadowMap.enabled=!0;Mn.shadowMap.type=$s;var dn=new es,ai=new At(24,16/9,.065,240);dn.background=new Ve(10406380);dn.fog=new Bs(12965343,.00445);vu("stage").prepend(Mn.domElement);var Zt=new os(16772046,2.16);Zt.position.set(82,44,58);dn.add(Zt,Zt.target);Zt.target.position.set(62,0,34);Zt.castShadow=!0;Object.assign(Zt.shadow.camera,{left:-33,right:33,top:28,bottom:-28,near:1,far:124});Zt.shadow.mapSize.set(2048,2048);Zt.shadow.normalBias=.018;Zt.shadow.bias=-15e-5;Zt.shadow.radius=1.7;dn.add(new Js(15004671,10203019,1.61));var Mu=new os(16774622,1);Mu.position.set(-8,6,-5);dn.add(Mu);var m2=ru(dn),g2=ri.map(i=>lu(i,dn));function _2(){let i=new rs(.112,3),e=i.attributes.position,t=new mn({color:16776946,roughness:.56}),n=new ht(i,t);n.castShadow=!0,dn.add(n);let s=new rs(1,0).attributes.position,r=new Set,a=[];for(let c=0;c<s.count;c++){let l=oi().fromBufferAttribute(s,c),h=l.toArray().join(",");if(r.has(h))continue;r.add(h);let u=new Mt().setFromUnitVectors(oi(0,0,1),l);for(let f=0;f<5;f++){let p=g=>oi(.034*Math.cos(g*Math.PI*.4),.034*Math.sin(g*Math.PI*.4),.1079).applyQuaternion(u);a.push(...l.clone().multiplyScalar(.1138).toArray(),...p(f).toArray(),...p(f+1).toArray())}}let o=new mt;return o.setAttribute("position",new je(a,3)),n.add(new ht(o,new cn({color:1318964,side:St}))),n}var gu=_2(),Su=ni(64,64),$l=Su.getContext("2d"),fo=$l.createRadialGradient(32,32,0,32,32,32);fo.addColorStop(0,"rgba(4,15,9,.69)");fo.addColorStop(.32,"rgba(4,16,10,.34)");fo.addColorStop(1,"rgba(4,15,9,0)");$l.fillStyle=fo;$l.fillRect(0,0,64,64);var po=new Hs(new Xt(1,1),new cn({map:ii(Su),transparent:!0,depthWrite:!1}),23);po.frustumCulled=!1;dn.add(po);var cr=new _t;cr.rotation.x=-Math.PI/2;function _u(i,e,t,n){cr.position.set(e,.015,t),cr.scale.set(n,n*.75,1),cr.updateMatrix(),po.setMatrixAt(i,cr.matrix)}var Zl=[];for(let i=0;i<=1120;i++){let e=Math.min(18.59,i/60),t=Xl(e).ball;Zl.push([t[0],t[2]])}function xu(i){let e=0,t=0,n=0;for(let s=-30;s<=30;s++){let r=ft(Math.round(i*60)+s,i>=16?960:0,i>=16?1114:928),a=31-Math.abs(s);e+=Zl[r][0]*a,t+=Zl[r][1]*a,n+=a}return[e/n,t/n]}function bu(i){let{t:e,p:t,index:n}=i,s=t[Hl],r=oi(...i.ball),a=ai.position,o=oi(),c;if(n===0||n===5){let[l,h]=xu(e),[u]=xu(e+.54),f=Tt((l-68)/26),p=ft(l+(u-l)*.36+1.4,20,95.2),g=kn(h,34.6,f*.46);n===5&&(p=52.5),a.set(p*.72+14.7,23.8-3.1*f,78.8+.32*(g-34)),o.set(p,.66,g),c=25.6-3.45*f}else if(n===1){let l=Tt((e-10.92)/4.9);a.set(s.x+2.86-1.99*l,1.39+.24*l,s.z+4.7-1.11*l),o.set(s.x-.19,1.26+.09*l,s.z),c=24.3-1.2*l}else if(n===2){let l=Tt((e-8.78)/1.72);a.set(96.8+l*3.2,2.82,53.7-2.3*l),o.set(kn(s.x+1.7,103.5,l),.96,kn(s.z,35,l)),c=27.5}else if(n===3){let l=Tt((e-8.17)/1.6);a.set(77.6+l*8.15,2.58,44.3-6.78*l),o.set(kn(s.x+1.1,102,Tt((e-9.18)/.94)),1.11,kn(s.z,35.15,l)),c=29}else a.set(110.16,1.95,39.45-.3*(e-8.59)),o.set(99.14,.83-1.89*Tt((e-9.6)/.55),34.45),c=45;return ai.fov=c,ai.lookAt(o),ai.updateProjectionMatrix(),ai.updateMatrixWorld(),Zt.target.position.set(o.x,0,o.z),Zt.position.copy(Zt.target.position).add(oi(30,41,17)),a.distanceTo(o)}var Jl=new Qt(1920,1080,{samples:2,depthTexture:new yi(1920,1080)}),Tu=new es,x2=new Mi(-1,1,1,-1,0,1),Eu=new Wt({uniforms:{rgb:{value:Jl.texture},dep:{value:Jl.depthTexture},focus:{value:4}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D rgb,dep;uniform float focus;
 void main(){
 float z=texture2D(dep,v).x;
 float d=.065*240./(240.-z*(240.-.065));
 vec3 src=texture2D(rgb,v).rgb;
 float coc=smoothstep(.48,6.,d-focus);
 if(coc>0.01){
  vec3 col=src;float w=1.;
  for(int i=0;i<22;i++){
   float j=float(i)+.5;
   vec2 u=v+vec2(cos(j*2.4),sin(j*2.4))*sqrt(j)*3.15*coc/vec2(1920.,1080.);
   if(texture2D(dep,u).x>z-.003){col+=texture2D(rgb,u).rgb;w+=1.;}
  }
  src=col/w;
 }
 gl_FragColor=vec4(src,1.);
 #include <colorspace_fragment>
 }`});Tu.add(new ht(new Xt(2,2),Eu));uo&&dn.traverse(i=>{let e=i.geometry?.attributes.position?.array;e?.some(t=>!Number.isFinite(t))&&console.error("invalid",i.type,i.geometry.type,e.length,e.findIndex(t=>!Number.isFinite(t)))});var Li={at:0,paused:uo,speed:1},wu;function mo(){let i=ql(Li.at),e=i.t,t=bu(i);g2.forEach(({pose:a,id:o},c)=>{let l=i.p[o];a(l,e),_u(c,l.x,l.z,1.3)}),gu.position.set(...i.ball),gu.rotation.set(-e*7,.7*e,-e*10.2),_u(22,i.ball[0],i.ball[2],.49+.16*Math.min(2,i.ball[1])),po.instanceMatrix.needsUpdate=!0,m2(e,e>=16?-1:e-un-.102,Wl);let n=i.index===1;n&&Mn.setRenderTarget(Jl),Mn.render(dn,ai),n&&(Mn.setRenderTarget(null),Eu.uniforms.focus.value=t,Mn.render(Tu,x2));let s=i.p[i.focus],r=oi(s.x,2.17,s.z).project(ai);return pu(i,[(r.x+1)*960,(1-r.y)*540]),wu?.(i),vu("waiting").hidden=!0,i}wu=mu(Li,mo);mo();var yu=performance.now();function Au(i){let e=(i-yu)/1e3;yu=i,!Li.paused&&!document.hidden&&(Li.at=(Li.at+Math.min(e,.11)*Li.speed)%en,mo()),requestAnimationFrame(Au)}uo||requestAnimationFrame(Au);uo&&(window.lab={chapters:zn,duration:en,seek(i){Li.at=i;let e=mo();return{time:e.t,index:e.index,ball:e.ball,p:e.p}},audit(){let i=0,e=0,t=[];for(let n=0;n<en;n+=.04){let s=ql(n);bu(s);let r=oi(...s.ball).project(ai);s.index!==1&&(e++,Math.abs(r.x)<1&&Math.abs(r.y)<1&&r.z<1?i++:t.push([s.index,n.toFixed(2)]))}return{visible:i,checked:e,missing:[t[0],t.at(-1)],res:[Mn.domElement.width,Mn.domElement.height]}}});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
