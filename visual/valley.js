/*! The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE. */
(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Jh=0,Bc=1,Xh=2;var ps=1,jh=2,Mn=3,Kn=0,Ge=1,Je=2,Jn=0,Ui=1,Tc=2,Dc=3,vc=4,qh=5,li=100,Wh=101,Zh=102,$h=103,tl=104,el=200,nl=201,il=202,rl=203,so=204,oo=205,sl=206,ol=207,al=208,cl=209,hl=210,ll=211,fl=212,Al=213,ul=214,Mo=0,yo=1,_o=2,Fi=3,So=4,Uo=5,Fo=6,Io=7,Qo=0,dl=1,pl=2,Xn=0,El=1,gl=2,ml=3,Cl=4,Bl=5,Tl=6,Dl=7;var wc=300,Li=301,zi=302,Ro=303,Oo=304,Es=306,dr=1e3,hi=1001,ao=1002,ke=1003,vl=1004;var gs=1005;var Le=1006,Lo=1007;var mi=1008,Yc=1008,pn=1009,xc=1010,bc=1011,vr=1012,zo=1013,Ci=1014,En=1015,wr=1016,No=1017,Go=1018,Yr=1020,Pc=35902,Mc=35899,yc=1021,_c=1022,an=1023,pr=1026,xr=1027,Ni=1028,Ho=1029,Sc=1030,Vo=1031;var Ko=1033,ms=33776,Cs=33777,Bs=33778,Ts=33779,ko=35840,Jo=35841,Xo=35842,jo=35843,qo=36196,Wo=37492,Zo=37496,$o=37808,ta=37809,ea=37810,na=37811,ia=37812,ra=37813,sa=37814,oa=37815,aa=37816,ca=37817,ha=37818,la=37819,fa=37820,Aa=37821,ua=36492,da=36494,pa=36495,Ea=36283,ga=36284,ma=36285,Ca=36286;var Kr=2300,co=2301,ro=2302,fc=2400,Ac=2401,uc=2402;var wl=3200,Yl=3201;var Uc=0,xl=1,jn="",Oe="srgb",Ii="srgb-linear",kr="linear",jt="srgb";var Si=7680;var dc=519,bl=512,Pl=513,Ml=514,Fc=515,yl=516,_l=517,Sl=518,Ul=519,pc=35044;var Ic="300 es",dn=2e3,Jr=2001;var kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},_e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Na=Math.PI/180,ho=180/Math.PI;function Ds(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_e[i&255]+_e[i>>8&255]+_e[i>>16&255]+_e[i>>24&255]+"-"+_e[t&255]+_e[t>>8&255]+"-"+_e[t>>16&15|64]+_e[t>>24&255]+"-"+_e[e&63|128]+_e[e>>8&255]+"-"+_e[e>>16&255]+_e[e>>24&255]+_e[n&255]+_e[n>>8&255]+_e[n>>16&255]+_e[n>>24&255]).toLowerCase()}function Nt(i,t,e){return Math.max(t,Math.min(e,i))}function nA(i,t){return(i%t+t)%t}function Ga(i,t,e){return(1-e)*i+e*t}function Or(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ke(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ot=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Nt(this.x,t.x,e.x),this.y=Nt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Nt(this.x,t,e),this.y=Nt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Nt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Nt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let c=n[r+0],h=n[r+1],l=n[r+2],f=n[r+3],u=s[o+0],d=s[o+1],C=s[o+2],B=s[o+3];if(a===0){t[e+0]=c,t[e+1]=h,t[e+2]=l,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=C,t[e+3]=B;return}if(f!==B||c!==u||h!==d||l!==C){let p=1-a,A=c*u+h*d+l*C+f*B,Y=A>=0?1:-1,x=1-A*A;if(x>Number.EPSILON){let y=Math.sqrt(x),M=Math.atan2(y,A*Y);p=Math.sin(p*M)/y,a=Math.sin(a*M)/y}let D=a*Y;if(c=c*p+u*D,h=h*p+d*D,l=l*p+C*D,f=f*p+B*D,p===1-a){let y=1/Math.sqrt(c*c+h*h+l*l+f*f);c*=y,h*=y,l*=y,f*=y}}t[e]=c,t[e+1]=h,t[e+2]=l,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,r,s,o){let a=n[r],c=n[r+1],h=n[r+2],l=n[r+3],f=s[o],u=s[o+1],d=s[o+2],C=s[o+3];return t[e]=a*C+l*f+c*d-h*u,t[e+1]=c*C+l*u+h*f-a*d,t[e+2]=h*C+l*d+a*u-c*f,t[e+3]=l*C-a*f-c*u-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,h=a(n/2),l=a(r/2),f=a(s/2),u=c(n/2),d=c(r/2),C=c(s/2);switch(o){case"XYZ":this._x=u*l*f+h*d*C,this._y=h*d*f-u*l*C,this._z=h*l*C+u*d*f,this._w=h*l*f-u*d*C;break;case"YXZ":this._x=u*l*f+h*d*C,this._y=h*d*f-u*l*C,this._z=h*l*C-u*d*f,this._w=h*l*f+u*d*C;break;case"ZXY":this._x=u*l*f-h*d*C,this._y=h*d*f+u*l*C,this._z=h*l*C+u*d*f,this._w=h*l*f-u*d*C;break;case"ZYX":this._x=u*l*f-h*d*C,this._y=h*d*f+u*l*C,this._z=h*l*C-u*d*f,this._w=h*l*f+u*d*C;break;case"YZX":this._x=u*l*f+h*d*C,this._y=h*d*f+u*l*C,this._z=h*l*C-u*d*f,this._w=h*l*f-u*d*C;break;case"XZY":this._x=u*l*f-h*d*C,this._y=h*d*f-u*l*C,this._z=h*l*C+u*d*f,this._w=h*l*f+u*d*C;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],h=e[2],l=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(l-c)*d,this._y=(s-h)*d,this._z=(o-r)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(l-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+h)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(s-h)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+l)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-r)/d,this._x=(s+h)/d,this._y=(c+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Nt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,h=e._z,l=e._w;return this._x=n*l+o*a+r*h-s*c,this._y=r*l+o*c+s*a-n*h,this._z=s*l+o*h+n*c-r*a,this._w=o*l-n*a-r*c-s*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let h=Math.sqrt(c),l=Math.atan2(h,a),f=Math.sin((1-e)*l)/h,u=Math.sin(e*l)/h;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=r*f+this._y*u,this._z=s*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,h=2*(o*r-a*n),l=2*(a*e-s*r),f=2*(s*n-o*e);return this.x=e+c*h+o*f-a*l,this.y=n+c*l+a*h-s*f,this.z=r+c*f+s*l-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Nt(this.x,t.x,e.x),this.y=Nt(this.y,t.y,e.y),this.z=Nt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Nt(this.x,t,e),this.y=Nt(this.y,t,e),this.z=Nt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Nt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ha.copy(this).projectOnVector(t),this.sub(Ha)}reflect(t){return this.sub(Ha.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Nt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ha=new R,wh=new Ze,Ft=class i{constructor(t,e,n,r,s,o,a,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,h)}set(t,e,n,r,s,o,a,c,h){let l=this.elements;return l[0]=t,l[1]=r,l[2]=a,l[3]=e,l[4]=s,l[5]=c,l[6]=n,l[7]=o,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],l=n[4],f=n[7],u=n[2],d=n[5],C=n[8],B=r[0],p=r[3],A=r[6],Y=r[1],x=r[4],D=r[7],y=r[2],M=r[5],v=r[8];return s[0]=o*B+a*Y+c*y,s[3]=o*p+a*x+c*M,s[6]=o*A+a*D+c*v,s[1]=h*B+l*Y+f*y,s[4]=h*p+l*x+f*M,s[7]=h*A+l*D+f*v,s[2]=u*B+d*Y+C*y,s[5]=u*p+d*x+C*M,s[8]=u*A+d*D+C*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8];return e*o*l-e*a*h-n*s*l+n*a*c+r*s*h-r*o*c}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8],f=l*o-a*h,u=a*c-l*s,d=h*s-o*c,C=e*f+n*u+r*d;if(C===0)return this.set(0,0,0,0,0,0,0,0,0);let B=1/C;return t[0]=f*B,t[1]=(r*h-l*n)*B,t[2]=(a*n-r*o)*B,t[3]=u*B,t[4]=(l*e-r*c)*B,t[5]=(r*s-a*e)*B,t[6]=d*B,t[7]=(n*c-h*e)*B,t[8]=(o*e-n*s)*B,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){let c=Math.cos(s),h=Math.sin(s);return this.set(n*c,n*h,-n*(c*o+h*a)+o+t,-r*h,r*c,-r*(-h*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Va.makeScale(t,e)),this}rotate(t){return this.premultiply(Va.makeRotation(-t)),this}translate(t,e){return this.premultiply(Va.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Va=new Ft;function Qc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fl(){let i=Xr("canvas");return i.style.display="block",i}var Yh={};function Er(i){i in Yh||(Yh[i]=!0,console.warn(i))}function Il(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var xh=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bh=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function iA(){let i={enabled:!0,workingColorSpace:Ii,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===jt&&(r.r=Vn(r.r),r.g=Vn(r.g),r.b=Vn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===jt&&(r.r=ur(r.r),r.g=ur(r.g),r.b=ur(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===jn?kr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Er("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Er("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ii]:{primaries:t,whitePoint:n,transfer:kr,toXYZ:xh,fromXYZ:bh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:n,transfer:jt,toXYZ:xh,fromXYZ:bh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),i}var Vt=iA();function Vn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var tr,lo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{tr===void 0&&(tr=Xr("canvas")),tr.width=t.width,tr.height=t.height;let r=tr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=tr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Vn(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Vn(e[n]/255)*255):e[n]=Vn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rA=0,gr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rA++}),this.uuid=Ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ka(r[o].image)):s.push(Ka(r[o]))}else s=Ka(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function Ka(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?lo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var sA=0,ka=new R,ze=class i extends kn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hi,r=hi,s=Le,o=mi,a=an,c=pn,h=i.DEFAULT_ANISOTROPY,l=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sA++}),this.uuid=Ds(),this.name="",this.source=new gr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ka).x}get height(){return this.source.getSize(ka).y}get depth(){return this.source.getSize(ka).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dr:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dr:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=wc;ze.DEFAULT_ANISOTROPY=1;var le=class i{constructor(t=0,e=0,n=0,r=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,c=t.elements,h=c[0],l=c[4],f=c[8],u=c[1],d=c[5],C=c[9],B=c[2],p=c[6],A=c[10];if(Math.abs(l-u)<.01&&Math.abs(f-B)<.01&&Math.abs(C-p)<.01){if(Math.abs(l+u)<.1&&Math.abs(f+B)<.1&&Math.abs(C+p)<.1&&Math.abs(h+d+A-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(h+1)/2,D=(d+1)/2,y=(A+1)/2,M=(l+u)/4,v=(f+B)/4,w=(C+p)/4;return x>D&&x>y?x<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(x),r=M/n,s=v/n):D>y?D<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(D),n=M/r,s=w/r):y<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),n=v/s,r=w/s),this.set(n,r,s,e),this}let Y=Math.sqrt((p-C)*(p-C)+(f-B)*(f-B)+(u-l)*(u-l));return Math.abs(Y)<.001&&(Y=1),this.x=(p-C)/Y,this.y=(f-B)/Y,this.z=(u-l)/Y,this.w=Math.acos((h+d+A-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Nt(this.x,t.x,e.x),this.y=Nt(this.y,t.y,e.y),this.z=Nt(this.z,t.z,e.z),this.w=Nt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Nt(this.x,t,e),this.y=Nt(this.y,t,e),this.z=Nt(this.z,t,e),this.w=Nt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Nt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fo=class extends kn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Le,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);let r={width:t,height:e,depth:n.depth},s=new ze(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Le,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new gr(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends fo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},jr=class extends ze{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=ke,this.minFilter=ke,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ao=class extends ze{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=ke,this.minFilter=ke,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bn=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,fn):fn.fromBufferAttribute(s,o),fn.applyMatrix4(t.matrixWorld),this.expandByPoint(fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ls.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ls.copy(n.boundingBox)),Ls.applyMatrix4(t.matrixWorld),this.union(Ls)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fn),fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Lr),zs.subVectors(this.max,Lr),er.subVectors(t.a,Lr),nr.subVectors(t.b,Lr),ir.subVectors(t.c,Lr),ni.subVectors(nr,er),ii.subVectors(ir,nr),Pi.subVectors(er,ir);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-Pi.z,Pi.y,ni.z,0,-ni.x,ii.z,0,-ii.x,Pi.z,0,-Pi.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-Pi.y,Pi.x,0];return!Ja(e,er,nr,ir,zs)||(e=[1,0,0,0,1,0,0,0,1],!Ja(e,er,nr,ir,zs))?!1:(Ns.crossVectors(ni,ii),e=[Ns.x,Ns.y,Ns.z],Ja(e,er,nr,ir,zs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},On=[new R,new R,new R,new R,new R,new R,new R,new R],fn=new R,Ls=new bn,er=new R,nr=new R,ir=new R,ni=new R,ii=new R,Pi=new R,Lr=new R,zs=new R,Ns=new R,Mi=new R;function Ja(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Mi.fromArray(i,s);let a=r.x*Math.abs(Mi.x)+r.y*Math.abs(Mi.y)+r.z*Math.abs(Mi.z),c=t.dot(Mi),h=e.dot(Mi),l=n.dot(Mi);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>a)return!1}return!0}var oA=new bn,zr=new R,Xa=new R,fi=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):oA.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zr.subVectors(t,this.center);let e=zr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(zr,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zr.copy(t.center).add(Xa)),this.expandByPoint(zr.copy(t.center).sub(Xa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ln=new R,ja=new R,Gs=new R,ri=new R,qa=new R,Hs=new R,Wa=new R,qr=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ln.copy(this.origin).addScaledVector(this.direction,e),Ln.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){ja.copy(t).add(e).multiplyScalar(.5),Gs.copy(e).sub(t).normalize(),ri.copy(this.origin).sub(ja);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Gs),a=ri.dot(this.direction),c=-ri.dot(Gs),h=ri.lengthSq(),l=Math.abs(1-o*o),f,u,d,C;if(l>0)if(f=o*c-a,u=o*a-c,C=s*l,f>=0)if(u>=-C)if(u<=C){let B=1/l;f*=B,u*=B,d=f*(f+o*u+2*a)+u*(o*f+u+2*c)+h}else u=s,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+h;else u=-s,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+h;else u<=-C?(f=Math.max(0,-(-o*s+a)),u=f>0?-s:Math.min(Math.max(-s,-c),s),d=-f*f+u*(u+2*c)+h):u<=C?(f=0,u=Math.min(Math.max(-s,-c),s),d=u*(u+2*c)+h):(f=Math.max(0,-(o*s+a)),u=f>0?s:Math.min(Math.max(-s,-c),s),d=-f*f+u*(u+2*c)+h);else u=o>0?-s:s,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(ja).addScaledVector(Gs,u),d}intersectSphere(t,e){Ln.subVectors(t.center,this.origin);let n=Ln.dot(this.direction),r=Ln.dot(Ln)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,c,h=1/this.direction.x,l=1/this.direction.y,f=1/this.direction.z,u=this.origin;return h>=0?(n=(t.min.x-u.x)*h,r=(t.max.x-u.x)*h):(n=(t.max.x-u.x)*h,r=(t.min.x-u.x)*h),l>=0?(s=(t.min.y-u.y)*l,o=(t.max.y-u.y)*l):(s=(t.max.y-u.y)*l,o=(t.min.y-u.y)*l),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Ln)!==null}intersectTriangle(t,e,n,r,s){qa.subVectors(e,t),Hs.subVectors(n,t),Wa.crossVectors(qa,Hs);let o=this.direction.dot(Wa),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ri.subVectors(this.origin,t);let c=a*this.direction.dot(Hs.crossVectors(ri,Hs));if(c<0)return null;let h=a*this.direction.dot(qa.cross(ri));if(h<0||c+h>o)return null;let l=-a*ri.dot(Wa);return l<0?null:this.at(l/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class i{constructor(t,e,n,r,s,o,a,c,h,l,f,u,d,C,B,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,h,l,f,u,d,C,B,p)}set(t,e,n,r,s,o,a,c,h,l,f,u,d,C,B,p){let A=this.elements;return A[0]=t,A[4]=e,A[8]=n,A[12]=r,A[1]=s,A[5]=o,A[9]=a,A[13]=c,A[2]=h,A[6]=l,A[10]=f,A[14]=u,A[3]=d,A[7]=C,A[11]=B,A[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,r=1/rr.setFromMatrixColumn(t,0).length(),s=1/rr.setFromMatrixColumn(t,1).length(),o=1/rr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),h=Math.sin(r),l=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let u=o*l,d=o*f,C=a*l,B=a*f;e[0]=c*l,e[4]=-c*f,e[8]=h,e[1]=d+C*h,e[5]=u-B*h,e[9]=-a*c,e[2]=B-u*h,e[6]=C+d*h,e[10]=o*c}else if(t.order==="YXZ"){let u=c*l,d=c*f,C=h*l,B=h*f;e[0]=u+B*a,e[4]=C*a-d,e[8]=o*h,e[1]=o*f,e[5]=o*l,e[9]=-a,e[2]=d*a-C,e[6]=B+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*l,d=c*f,C=h*l,B=h*f;e[0]=u-B*a,e[4]=-o*f,e[8]=C+d*a,e[1]=d+C*a,e[5]=o*l,e[9]=B-u*a,e[2]=-o*h,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*l,d=o*f,C=a*l,B=a*f;e[0]=c*l,e[4]=C*h-d,e[8]=u*h+B,e[1]=c*f,e[5]=B*h+u,e[9]=d*h-C,e[2]=-h,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,d=o*h,C=a*c,B=a*h;e[0]=c*l,e[4]=B-u*f,e[8]=C*f+d,e[1]=f,e[5]=o*l,e[9]=-a*l,e[2]=-h*l,e[6]=d*f+C,e[10]=u-B*f}else if(t.order==="XZY"){let u=o*c,d=o*h,C=a*c,B=a*h;e[0]=c*l,e[4]=-f,e[8]=h*l,e[1]=u*f+B,e[5]=o*l,e[9]=d*f-C,e[2]=C*f-d,e[6]=a*l,e[10]=B*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(aA,t,cA)}lookAt(t,e,n){let r=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),si.crossVectors(n,qe),si.lengthSq()===0&&(Math.abs(n.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),si.crossVectors(n,qe)),si.normalize(),Vs.crossVectors(qe,si),r[0]=si.x,r[4]=Vs.x,r[8]=qe.x,r[1]=si.y,r[5]=Vs.y,r[9]=qe.y,r[2]=si.z,r[6]=Vs.z,r[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],l=n[1],f=n[5],u=n[9],d=n[13],C=n[2],B=n[6],p=n[10],A=n[14],Y=n[3],x=n[7],D=n[11],y=n[15],M=r[0],v=r[4],w=r[8],E=r[12],g=r[1],P=r[5],S=r[9],F=r[13],O=r[2],z=r[6],H=r[10],$=r[14],V=r[3],st=r[7],lt=r[11],vt=r[15];return s[0]=o*M+a*g+c*O+h*V,s[4]=o*v+a*P+c*z+h*st,s[8]=o*w+a*S+c*H+h*lt,s[12]=o*E+a*F+c*$+h*vt,s[1]=l*M+f*g+u*O+d*V,s[5]=l*v+f*P+u*z+d*st,s[9]=l*w+f*S+u*H+d*lt,s[13]=l*E+f*F+u*$+d*vt,s[2]=C*M+B*g+p*O+A*V,s[6]=C*v+B*P+p*z+A*st,s[10]=C*w+B*S+p*H+A*lt,s[14]=C*E+B*F+p*$+A*vt,s[3]=Y*M+x*g+D*O+y*V,s[7]=Y*v+x*P+D*z+y*st,s[11]=Y*w+x*S+D*H+y*lt,s[15]=Y*E+x*F+D*$+y*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],h=t[13],l=t[2],f=t[6],u=t[10],d=t[14],C=t[3],B=t[7],p=t[11],A=t[15];return C*(+s*c*f-r*h*f-s*a*u+n*h*u+r*a*d-n*c*d)+B*(+e*c*d-e*h*u+s*o*u-r*o*d+r*h*l-s*c*l)+p*(+e*h*f-e*a*d-s*o*f+n*o*d+s*a*l-n*h*l)+A*(-r*a*l-e*c*f+e*a*u+r*o*f-n*o*u+n*c*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8],f=t[9],u=t[10],d=t[11],C=t[12],B=t[13],p=t[14],A=t[15],Y=f*p*h-B*u*h+B*c*d-a*p*d-f*c*A+a*u*A,x=C*u*h-l*p*h-C*c*d+o*p*d+l*c*A-o*u*A,D=l*B*h-C*f*h+C*a*d-o*B*d-l*a*A+o*f*A,y=C*f*c-l*B*c-C*a*u+o*B*u+l*a*p-o*f*p,M=e*Y+n*x+r*D+s*y;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let v=1/M;return t[0]=Y*v,t[1]=(B*u*s-f*p*s-B*r*d+n*p*d+f*r*A-n*u*A)*v,t[2]=(a*p*s-B*c*s+B*r*h-n*p*h-a*r*A+n*c*A)*v,t[3]=(f*c*s-a*u*s-f*r*h+n*u*h+a*r*d-n*c*d)*v,t[4]=x*v,t[5]=(l*p*s-C*u*s+C*r*d-e*p*d-l*r*A+e*u*A)*v,t[6]=(C*c*s-o*p*s-C*r*h+e*p*h+o*r*A-e*c*A)*v,t[7]=(o*u*s-l*c*s+l*r*h-e*u*h-o*r*d+e*c*d)*v,t[8]=D*v,t[9]=(C*f*s-l*B*s-C*n*d+e*B*d+l*n*A-e*f*A)*v,t[10]=(o*B*s-C*a*s+C*n*h-e*B*h-o*n*A+e*a*A)*v,t[11]=(l*a*s-o*f*s-l*n*h+e*f*h+o*n*d-e*a*d)*v,t[12]=y*v,t[13]=(l*B*r-C*f*r+C*n*u-e*B*u-l*n*p+e*f*p)*v,t[14]=(C*a*r-o*B*r-C*n*c+e*B*c+o*n*p-e*a*p)*v,t[15]=(o*f*r-l*a*r+l*n*c-e*f*c-o*n*u+e*a*u)*v,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,h=s*o,l=s*a;return this.set(h*o+n,h*a-r*c,h*c+r*a,0,h*a+r*c,l*a+n,l*c-r*o,0,h*c-r*a,l*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,h=s+s,l=o+o,f=a+a,u=s*h,d=s*l,C=s*f,B=o*l,p=o*f,A=a*f,Y=c*h,x=c*l,D=c*f,y=n.x,M=n.y,v=n.z;return r[0]=(1-(B+A))*y,r[1]=(d+D)*y,r[2]=(C-x)*y,r[3]=0,r[4]=(d-D)*M,r[5]=(1-(u+A))*M,r[6]=(p+Y)*M,r[7]=0,r[8]=(C+x)*v,r[9]=(p-Y)*v,r[10]=(1-(u+B))*v,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements,s=rr.set(r[0],r[1],r[2]).length(),o=rr.set(r[4],r[5],r[6]).length(),a=rr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],An.copy(this);let h=1/s,l=1/o,f=1/a;return An.elements[0]*=h,An.elements[1]*=h,An.elements[2]*=h,An.elements[4]*=l,An.elements[5]*=l,An.elements[6]*=l,An.elements[8]*=f,An.elements[9]*=f,An.elements[10]*=f,e.setFromRotationMatrix(An),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=dn,c=!1){let h=this.elements,l=2*s/(e-t),f=2*s/(n-r),u=(e+t)/(e-t),d=(n+r)/(n-r),C,B;if(c)C=s/(o-s),B=o*s/(o-s);else if(a===dn)C=-(o+s)/(o-s),B=-2*o*s/(o-s);else if(a===Jr)C=-o/(o-s),B=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=l,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=f,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=C,h[14]=B,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=dn,c=!1){let h=this.elements,l=2/(e-t),f=2/(n-r),u=-(e+t)/(e-t),d=-(n+r)/(n-r),C,B;if(c)C=1/(o-s),B=o/(o-s);else if(a===dn)C=-2/(o-s),B=-(o+s)/(o-s);else if(a===Jr)C=-1/(o-s),B=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=l,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=f,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=C,h[14]=B,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},rr=new R,An=new qt,aA=new R(0,0,0),cA=new R(1,1,1),si=new R,Vs=new R,qe=new R,Ph=new qt,Mh=new Ze,Ne=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],h=r[5],l=r[9],f=r[2],u=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(Nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Nt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Nt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-l,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ph.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ph,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mh.setFromEuler(this),this.setFromQuaternion(Mh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ne.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hA=0,yh=new R,sr=new Ze,zn=new qt,Ks=new R,Nr=new R,lA=new R,fA=new Ze,_h=new R(1,0,0),Sh=new R(0,1,0),Uh=new R(0,0,1),Fh={type:"added"},AA={type:"removed"},or={type:"childadded",child:null},Za={type:"childremoved",child:null},Ie=class i extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hA++}),this.uuid=Ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new R,e=new Ne,n=new Ze,r=new R(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new qt},normalMatrix:{value:new Ft}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.multiply(sr),this}rotateOnWorldAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.premultiply(sr),this}rotateX(t){return this.rotateOnAxis(_h,t)}rotateY(t){return this.rotateOnAxis(Sh,t)}rotateZ(t){return this.rotateOnAxis(Uh,t)}translateOnAxis(t,e){return yh.copy(t).applyQuaternion(this.quaternion),this.position.add(yh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_h,t)}translateY(t){return this.translateOnAxis(Sh,t)}translateZ(t){return this.translateOnAxis(Uh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ks.copy(t):Ks.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(Nr,Ks,this.up):zn.lookAt(Ks,Nr,this.up),this.quaternion.setFromRotationMatrix(zn),r&&(zn.extractRotation(r.matrixWorld),sr.setFromRotationMatrix(zn),this.quaternion.premultiply(sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fh),or.child=t,this.dispatchEvent(or),or.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(AA),Za.child=t,this.dispatchEvent(Za),Za.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fh),or.child=t,this.dispatchEvent(or),or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,t,lA),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,fA,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){let f=c[h];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),h=o(t.textures),l=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),C=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),l.length>0&&(n.images=l),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),C.length>0&&(n.nodes=C)}return n.object=r,n;function o(a){let c=[];for(let h in a){let l=a[h];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};Ie.DEFAULT_UP=new R(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var un=new R,Nn=new R,$a=new R,Gn=new R,ar=new R,cr=new R,Ih=new R,tc=new R,ec=new R,nc=new R,ic=new le,rc=new le,sc=new le,ci=class i{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),un.subVectors(t,e),r.cross(un);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){un.subVectors(r,e),Nn.subVectors(n,e),$a.subVectors(t,e);let o=un.dot(un),a=un.dot(Nn),c=un.dot($a),h=Nn.dot(Nn),l=Nn.dot($a),f=o*h-a*a;if(f===0)return s.set(0,0,0),null;let u=1/f,d=(h*c-a*l)*u,C=(o*l-a*c)*u;return s.set(1-d-C,C,d)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,n,r,s,o,a,c){return this.getBarycoord(t,e,n,r,Gn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Gn.x),c.addScaledVector(o,Gn.y),c.addScaledVector(a,Gn.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return ic.setScalar(0),rc.setScalar(0),sc.setScalar(0),ic.fromBufferAttribute(t,e),rc.fromBufferAttribute(t,n),sc.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(ic,s.x),o.addScaledVector(rc,s.y),o.addScaledVector(sc,s.z),o}static isFrontFacing(t,e,n,r){return un.subVectors(n,e),Nn.subVectors(t,e),un.cross(Nn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),un.cross(Nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,a;ar.subVectors(r,n),cr.subVectors(s,n),tc.subVectors(t,n);let c=ar.dot(tc),h=cr.dot(tc);if(c<=0&&h<=0)return e.copy(n);ec.subVectors(t,r);let l=ar.dot(ec),f=cr.dot(ec);if(l>=0&&f<=l)return e.copy(r);let u=c*f-l*h;if(u<=0&&c>=0&&l<=0)return o=c/(c-l),e.copy(n).addScaledVector(ar,o);nc.subVectors(t,s);let d=ar.dot(nc),C=cr.dot(nc);if(C>=0&&d<=C)return e.copy(s);let B=d*h-c*C;if(B<=0&&h>=0&&C<=0)return a=h/(h-C),e.copy(n).addScaledVector(cr,a);let p=l*C-d*f;if(p<=0&&f-l>=0&&d-C>=0)return Ih.subVectors(s,r),a=(f-l)/(f-l+(d-C)),e.copy(r).addScaledVector(Ih,a);let A=1/(p+B+u);return o=B*A,a=u*A,e.copy(n).addScaledVector(ar,o).addScaledVector(cr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ql={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},ks={h:0,s:0,l:0};function oc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Vt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Vt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Vt.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Vt.workingColorSpace){if(t=nA(t,1),e=Nt(e,0,1),n=Nt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=oc(o,s,t+1/3),this.g=oc(o,s,t),this.b=oc(o,s,t-1/3)}return Vt.colorSpaceToWorking(this,r),this}setStyle(t,e=Oe){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let n=Ql[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vn(t.r),this.g=Vn(t.g),this.b=Vn(t.b),this}copyLinearToSRGB(t){return this.r=ur(t.r),this.g=ur(t.g),this.b=ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return Vt.workingToColorSpace(Se.copy(this),t),Math.round(Nt(Se.r*255,0,255))*65536+Math.round(Nt(Se.g*255,0,255))*256+Math.round(Nt(Se.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Vt.workingColorSpace){Vt.workingToColorSpace(Se.copy(this),e);let n=Se.r,r=Se.g,s=Se.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,h,l=(a+o)/2;if(a===o)c=0,h=0;else{let f=o-a;switch(h=l<=.5?f/(o+a):f/(2-o-a),o){case n:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-n)/f+2;break;case s:c=(n-r)/f+4;break}c/=6}return t.h=c,t.s=h,t.l=l,t}getRGB(t,e=Vt.workingColorSpace){return Vt.workingToColorSpace(Se.copy(this),e),t.r=Se.r,t.g=Se.g,t.b=Se.b,t}getStyle(t=Oe){Vt.workingToColorSpace(Se.copy(this),t);let e=Se.r,n=Se.g,r=Se.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(oi),this.setHSL(oi.h+t,oi.s+e,oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(oi),t.getHSL(ks);let n=Ga(oi.h,ks.h,e),r=Ga(oi.s,ks.s,e),s=Ga(oi.l,ks.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Se=new yt;yt.NAMES=Ql;var uA=0,Ai=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uA++}),this.uuid=Ds(),this.name="",this.type="Material",this.blending=Ui,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=so,this.blendDst=oo,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=Fi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Si,this.stencilZFail=Si,this.stencilZPass=Si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ui&&(n.blending=this.blending),this.side!==Kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==so&&(n.blendSrc=this.blendSrc),this.blendDst!==oo&&(n.blendDst=this.blendDst),this.blendEquation!==li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Qi=class extends Ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ne,this.combine=Qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ee=new R,Js=new Ot,dA=0,Fe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dA++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=pc,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Js.fromBufferAttribute(this,e),Js.applyMatrix3(t),this.setXY(e,Js.x,Js.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Or(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ke(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Or(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Or(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Or(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Or(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),r=Ke(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),r=Ke(r,this.array),s=Ke(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==pc&&(t.usage=this.usage),t}};var Wr=class extends Fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Zr=class extends Fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ue=class extends Fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},pA=0,on=new qt,ac=new Ie,hr=new R,We=new bn,Gr=new bn,ve=new R,$e=class i extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pA++}),this.uuid=Ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qc(t)?Zr:Wr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ft().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return ac.lookAt(t),ac.updateMatrix(),this.applyMatrix4(ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ue(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];We.setFromBufferAttribute(s),this.morphTargetsRelative?(ve.addVectors(this.boundingBox.min,We.min),this.boundingBox.expandByPoint(ve),ve.addVectors(this.boundingBox.max,We.max),this.boundingBox.expandByPoint(ve)):(this.boundingBox.expandByPoint(We.min),this.boundingBox.expandByPoint(We.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let n=this.boundingSphere.center;if(We.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Gr.setFromBufferAttribute(a),this.morphTargetsRelative?(ve.addVectors(We.min,Gr.min),We.expandByPoint(ve),ve.addVectors(We.max,Gr.max),We.expandByPoint(ve)):(We.expandByPoint(Gr.min),We.expandByPoint(Gr.max))}We.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)ve.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(ve));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let h=0,l=a.count;h<l;h++)ve.fromBufferAttribute(a,h),c&&(hr.fromBufferAttribute(t,h),ve.add(hr)),r=Math.max(r,n.distanceToSquared(ve))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new R,c[w]=new R;let h=new R,l=new R,f=new R,u=new Ot,d=new Ot,C=new Ot,B=new R,p=new R;function A(w,E,g){h.fromBufferAttribute(n,w),l.fromBufferAttribute(n,E),f.fromBufferAttribute(n,g),u.fromBufferAttribute(s,w),d.fromBufferAttribute(s,E),C.fromBufferAttribute(s,g),l.sub(h),f.sub(h),d.sub(u),C.sub(u);let P=1/(d.x*C.y-C.x*d.y);isFinite(P)&&(B.copy(l).multiplyScalar(C.y).addScaledVector(f,-d.y).multiplyScalar(P),p.copy(f).multiplyScalar(d.x).addScaledVector(l,-C.x).multiplyScalar(P),a[w].add(B),a[E].add(B),a[g].add(B),c[w].add(p),c[E].add(p),c[g].add(p))}let Y=this.groups;Y.length===0&&(Y=[{start:0,count:t.count}]);for(let w=0,E=Y.length;w<E;++w){let g=Y[w],P=g.start,S=g.count;for(let F=P,O=P+S;F<O;F+=3)A(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let x=new R,D=new R,y=new R,M=new R;function v(w){y.fromBufferAttribute(r,w),M.copy(y);let E=a[w];x.copy(E),x.sub(y.multiplyScalar(y.dot(E))).normalize(),D.crossVectors(M,E);let P=D.dot(c[w])<0?-1:1;o.setXYZW(w,x.x,x.y,x.z,P)}for(let w=0,E=Y.length;w<E;++w){let g=Y[w],P=g.start,S=g.count;for(let F=P,O=P+S;F<O;F+=3)v(t.getX(F+0)),v(t.getX(F+1)),v(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let r=new R,s=new R,o=new R,a=new R,c=new R,h=new R,l=new R,f=new R;if(t)for(let u=0,d=t.count;u<d;u+=3){let C=t.getX(u+0),B=t.getX(u+1),p=t.getX(u+2);r.fromBufferAttribute(e,C),s.fromBufferAttribute(e,B),o.fromBufferAttribute(e,p),l.subVectors(o,s),f.subVectors(r,s),l.cross(f),a.fromBufferAttribute(n,C),c.fromBufferAttribute(n,B),h.fromBufferAttribute(n,p),a.add(l),c.add(l),h.add(l),n.setXYZ(C,a.x,a.y,a.z),n.setXYZ(B,c.x,c.y,c.z),n.setXYZ(p,h.x,h.y,h.z)}else for(let u=0,d=e.count;u<d;u+=3)r.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),l.subVectors(o,s),f.subVectors(r,s),l.cross(f),n.setXYZ(u+0,l.x,l.y,l.z),n.setXYZ(u+1,l.x,l.y,l.z),n.setXYZ(u+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ve.fromBufferAttribute(t,e),ve.normalize(),t.setXYZ(e,ve.x,ve.y,ve.z)}toNonIndexed(){function t(a,c){let h=a.array,l=a.itemSize,f=a.normalized,u=new h.constructor(c.length*l),d=0,C=0;for(let B=0,p=c.length;B<p;B++){a.isInterleavedBufferAttribute?d=c[B]*a.data.stride+a.offset:d=c[B]*l;for(let A=0;A<l;A++)u[C++]=h[d++]}return new Fe(u,l,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],h=t(c,n);e.setAttribute(a,h)}let s=this.morphAttributes;for(let a in s){let c=[],h=s[a];for(let l=0,f=h.length;l<f;l++){let u=h[l],d=t(u,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],l=[];for(let f=0,u=h.length;f<u;f++){let d=h[f];l.push(d.toJSON(t.data))}l.length>0&&(r[c]=l,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let h in r){let l=r[h];this.setAttribute(h,l.clone(e))}let s=t.morphAttributes;for(let h in s){let l=[],f=s[h];for(let u=0,d=f.length;u<d;u++)l.push(f[u].clone(e));this.morphAttributes[h]=l}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,l=o.length;h<l;h++){let f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qh=new qt,yi=new qr,Xs=new fi,Rh=new R,js=new R,qs=new R,Ws=new R,cc=new R,Zs=new R,Oh=new R,$s=new R,me=class extends Ie{constructor(t=new $e,e=new Qi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){Zs.set(0,0,0);for(let c=0,h=s.length;c<h;c++){let l=a[c],f=s[c];l!==0&&(cc.fromBufferAttribute(f,t),o?Zs.addScaledVector(cc,l):Zs.addScaledVector(cc.sub(e),l))}e.add(Zs)}return e}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xs.copy(n.boundingSphere),Xs.applyMatrix4(s),yi.copy(t.ray).recast(t.near),!(Xs.containsPoint(yi.origin)===!1&&(yi.intersectSphere(Xs,Rh)===null||yi.origin.distanceToSquared(Rh)>(t.far-t.near)**2))&&(Qh.copy(s).invert(),yi.copy(t.ray).applyMatrix4(Qh),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,yi)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,h=s.attributes.uv,l=s.attributes.uv1,f=s.attributes.normal,u=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let C=0,B=u.length;C<B;C++){let p=u[C],A=o[p.materialIndex],Y=Math.max(p.start,d.start),x=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let D=Y,y=x;D<y;D+=3){let M=a.getX(D),v=a.getX(D+1),w=a.getX(D+2);r=to(this,A,t,n,h,l,f,M,v,w),r&&(r.faceIndex=Math.floor(D/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{let C=Math.max(0,d.start),B=Math.min(a.count,d.start+d.count);for(let p=C,A=B;p<A;p+=3){let Y=a.getX(p),x=a.getX(p+1),D=a.getX(p+2);r=to(this,o,t,n,h,l,f,Y,x,D),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let C=0,B=u.length;C<B;C++){let p=u[C],A=o[p.materialIndex],Y=Math.max(p.start,d.start),x=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let D=Y,y=x;D<y;D+=3){let M=D,v=D+1,w=D+2;r=to(this,A,t,n,h,l,f,M,v,w),r&&(r.faceIndex=Math.floor(D/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{let C=Math.max(0,d.start),B=Math.min(c.count,d.start+d.count);for(let p=C,A=B;p<A;p+=3){let Y=p,x=p+1,D=p+2;r=to(this,o,t,n,h,l,f,Y,x,D),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}}};function EA(i,t,e,n,r,s,o,a){let c;if(t.side===Ge?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,t.side===Kn,a),c===null)return null;$s.copy(a),$s.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo($s);return h<e.near||h>e.far?null:{distance:h,point:$s.clone(),object:i}}function to(i,t,e,n,r,s,o,a,c,h){i.getVertexPosition(a,js),i.getVertexPosition(c,qs),i.getVertexPosition(h,Ws);let l=EA(i,t,e,n,js,qs,Ws,Oh);if(l){let f=new R;ci.getBarycoord(Oh,js,qs,Ws,f),r&&(l.uv=ci.getInterpolatedAttribute(r,a,c,h,f,new Ot)),s&&(l.uv1=ci.getInterpolatedAttribute(s,a,c,h,f,new Ot)),o&&(l.normal=ci.getInterpolatedAttribute(o,a,c,h,f,new R),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let u={a,b:c,c:h,normal:new R,materialIndex:0};ci.getNormal(js,qs,Ws,u.normal),l.face=u,l.barycoord=f}return l}var ui=class i extends $e{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],h=[],l=[],f=[],u=0,d=0;C("z","y","x",-1,-1,n,e,t,o,s,0),C("z","y","x",1,-1,n,e,-t,o,s,1),C("x","z","y",1,1,t,n,e,r,o,2),C("x","z","y",1,-1,t,n,-e,r,o,3),C("x","y","z",1,-1,t,e,n,r,s,4),C("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new ue(h,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(f,2));function C(B,p,A,Y,x,D,y,M,v,w,E){let g=D/v,P=y/w,S=D/2,F=y/2,O=M/2,z=v+1,H=w+1,$=0,V=0,st=new R;for(let lt=0;lt<H;lt++){let vt=lt*P-F;for(let Lt=0;Lt<z;Lt++){let ee=Lt*g-S;st[B]=ee*Y,st[p]=vt*x,st[A]=O,h.push(st.x,st.y,st.z),st[B]=0,st[p]=0,st[A]=M>0?1:-1,l.push(st.x,st.y,st.z),f.push(Lt/v),f.push(1-lt/w),$+=1}}for(let lt=0;lt<w;lt++)for(let vt=0;vt<v;vt++){let Lt=u+vt+z*lt,ee=u+vt+z*(lt+1),se=u+(vt+1)+z*(lt+1),Jt=u+(vt+1)+z*lt;c.push(Lt,ee,Jt),c.push(ee,se,Jt),V+=6}a.addGroup(d,V,E),d+=V,u+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Gi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Qe(i){let t={};for(let e=0;e<i.length;e++){let n=Gi(i[e]);for(let r in n)t[r]=n[r]}return t}function gA(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Rc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Vt.workingColorSpace}var Rl={clone:Gi,merge:Qe},mA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,CA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends Ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mA,this.fragmentShader=CA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gi(t.uniforms),this.uniformsGroups=gA(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},$r=class extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ai=new R,Lh=new Ot,zh=new Ot,Ue=class extends $r{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ho*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Na*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ho*2*Math.atan(Math.tan(Na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,Lh,zh),e.subVectors(zh,Lh)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Na*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/h,r*=o.width/c,n*=o.height/h}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},lr=-90,fr=1,uo=class extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ue(lr,fr,t,e);r.layers=this.layers,this.add(r);let s=new Ue(lr,fr,t,e);s.layers=this.layers,this.add(s);let o=new Ue(lr,fr,t,e);o.layers=this.layers,this.add(o);let a=new Ue(lr,fr,t,e);a.layers=this.layers,this.add(a);let c=new Ue(lr,fr,t,e);c.layers=this.layers,this.add(c);let h=new Ue(lr,fr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,c]=e;for(let h of e)this.remove(h);if(t===dn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,h,l]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),C=t.xr.enabled;t.xr.enabled=!1;let B=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,c),t.setRenderTarget(n,4,r),t.render(e,h),n.texture.generateMipmaps=B,t.setRenderTarget(n,5,r),t.render(e,l),t.setRenderTarget(f,u,d),t.xr.enabled=C,n.texture.needsPMREMUpdate=!0}},ts=class extends ze{constructor(t=[],e=Li,n,r,s,o,a,c,h,l){super(t,e,n,r,s,o,a,c,h,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},po=class extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new ts(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ui(5,5,5),s=new tn({name:"CubemapFromEquirect",uniforms:Gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:Jn});s.uniforms.tEquirect.value=e;let o=new me(r,s),a=e.minFilter;return e.minFilter===mi&&(e.minFilter=Le),new uo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}},Hn=class extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}},BA={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let B of t.hand.values()){let p=e.getJointPose(B,n),A=this._getHandJoint(h,B);p!==null&&(A.matrix.fromArray(p.transform.matrix),A.matrix.decompose(A.position,A.rotation,A.scale),A.matrixWorldNeedsUpdate=!0,A.jointRadius=p.radius),A.visible=p!==null}let l=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],u=l.position.distanceTo(f.position),d=.02,C=.005;h.inputState.pinching&&u>d+C?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=d-C&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(BA)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Hn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var es=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new yt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ns=class extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ne,this.environmentIntensity=1,this.environmentRotation=new Ne,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var di=class extends ze{constructor(t=null,e=1,n=1,r,s,o,a,c,h=ke,l=ke,f,u){super(null,o,a,c,h,l,r,s,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var is=class extends Fe{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ar=new qt,Nh=new qt,eo=[],Gh=new bn,TA=new qt,Hr=new me,Vr=new fi,Ri=class extends me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new is(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,TA)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ar),Gh.copy(t.boundingBox).applyMatrix4(Ar),this.boundingBox.union(Gh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ar),Vr.copy(t.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(Vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(n),t.ray.intersectsSphere(Vr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ar),Nh.multiplyMatrices(n,Ar),Hr.matrixWorld=Nh,Hr.raycast(t,eo);for(let o=0,a=eo.length;o<a;o++){let c=eo[o];c.instanceId=s,c.object=this,e.push(c)}eo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new is(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new di(new Float32Array(r*this.count),r,this.count,Ni,En));let s=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hc=new R,DA=new R,vA=new Ft,Yn=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=hc.subVectors(n,e).cross(DA.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(hc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||vA.getNormalMatrix(t),r=this.coplanarPoint(hc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},_i=new fi,wA=new Ot(.5,.5),no=new R,Br=class{constructor(t=new Yn,e=new Yn,n=new Yn,r=new Yn,s=new Yn,o=new Yn){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=dn,n=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],h=s[3],l=s[4],f=s[5],u=s[6],d=s[7],C=s[8],B=s[9],p=s[10],A=s[11],Y=s[12],x=s[13],D=s[14],y=s[15];if(r[0].setComponents(h-o,d-l,A-C,y-Y).normalize(),r[1].setComponents(h+o,d+l,A+C,y+Y).normalize(),r[2].setComponents(h+a,d+f,A+B,y+x).normalize(),r[3].setComponents(h-a,d-f,A-B,y-x).normalize(),n)r[4].setComponents(c,u,p,D).normalize(),r[5].setComponents(h-c,d-u,A-p,y-D).normalize();else if(r[4].setComponents(h-c,d-u,A-p,y-D).normalize(),e===dn)r[5].setComponents(h+c,d+u,A+p,y+D).normalize();else if(e===Jr)r[5].setComponents(c,u,p,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(t){_i.center.set(0,0,0);let e=wA.distanceTo(t.center);return _i.radius=.7071067811865476+e,_i.applyMatrix4(t.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(no.x=r.normal.x>0?t.max.x:t.min.x,no.y=r.normal.y>0?t.max.y:t.min.y,no.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(no)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var rs=class extends ze{constructor(t,e,n,r,s,o,a,c,h){super(t,e,n,r,s,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},ss=class extends ze{constructor(t,e,n=Ci,r,s,o,a=ke,c=ke,h,l=pr,f=1){if(l!==pr&&l!==xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,r,s,o,a,c,l,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},os=class extends ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Tr=class i extends $e{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let h=this;r=Math.floor(r),s=Math.floor(s);let l=[],f=[],u=[],d=[],C=0,B=[],p=n/2,A=0;Y(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(l),this.setAttribute("position",new ue(f,3)),this.setAttribute("normal",new ue(u,3)),this.setAttribute("uv",new ue(d,2));function Y(){let D=new R,y=new R,M=0,v=(e-t)/n;for(let w=0;w<=s;w++){let E=[],g=w/s,P=g*(e-t)+t;for(let S=0;S<=r;S++){let F=S/r,O=F*c+a,z=Math.sin(O),H=Math.cos(O);y.x=P*z,y.y=-g*n+p,y.z=P*H,f.push(y.x,y.y,y.z),D.set(z,v,H).normalize(),u.push(D.x,D.y,D.z),d.push(F,1-g),E.push(C++)}B.push(E)}for(let w=0;w<r;w++)for(let E=0;E<s;E++){let g=B[E][w],P=B[E+1][w],S=B[E+1][w+1],F=B[E][w+1];(t>0||E!==0)&&(l.push(g,P,F),M+=3),(e>0||E!==s-1)&&(l.push(P,S,F),M+=3)}h.addGroup(A,M,0),A+=M}function x(D){let y=C,M=new Ot,v=new R,w=0,E=D===!0?t:e,g=D===!0?1:-1;for(let S=1;S<=r;S++)f.push(0,p*g,0),u.push(0,g,0),d.push(.5,.5),C++;let P=C;for(let S=0;S<=r;S++){let O=S/r*c+a,z=Math.cos(O),H=Math.sin(O);v.x=E*H,v.y=p*g,v.z=E*z,f.push(v.x,v.y,v.z),u.push(0,g,0),M.x=z*.5+.5,M.y=H*.5*g+.5,d.push(M.x,M.y),C++}for(let S=0;S<r;S++){let F=y+S,O=P+S;D===!0?l.push(O,O+1,F):l.push(O+1,O,F),w+=3}h.addGroup(A,w,D===!0?1:2),A+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Dr=class i extends Tr{constructor(t=1,e=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Eo=class i extends $e{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};let s=[],o=[];a(r),h(n),l(),this.setAttribute("position",new ue(s,3)),this.setAttribute("normal",new ue(s.slice(),3)),this.setAttribute("uv",new ue(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(Y){let x=new R,D=new R,y=new R;for(let M=0;M<e.length;M+=3)d(e[M+0],x),d(e[M+1],D),d(e[M+2],y),c(x,D,y,Y)}function c(Y,x,D,y){let M=y+1,v=[];for(let w=0;w<=M;w++){v[w]=[];let E=Y.clone().lerp(D,w/M),g=x.clone().lerp(D,w/M),P=M-w;for(let S=0;S<=P;S++)S===0&&w===M?v[w][S]=E:v[w][S]=E.clone().lerp(g,S/P)}for(let w=0;w<M;w++)for(let E=0;E<2*(M-w)-1;E++){let g=Math.floor(E/2);E%2===0?(u(v[w][g+1]),u(v[w+1][g]),u(v[w][g])):(u(v[w][g+1]),u(v[w+1][g+1]),u(v[w+1][g]))}}function h(Y){let x=new R;for(let D=0;D<s.length;D+=3)x.x=s[D+0],x.y=s[D+1],x.z=s[D+2],x.normalize().multiplyScalar(Y),s[D+0]=x.x,s[D+1]=x.y,s[D+2]=x.z}function l(){let Y=new R;for(let x=0;x<s.length;x+=3){Y.x=s[x+0],Y.y=s[x+1],Y.z=s[x+2];let D=p(Y)/2/Math.PI+.5,y=A(Y)/Math.PI+.5;o.push(D,1-y)}C(),f()}function f(){for(let Y=0;Y<o.length;Y+=6){let x=o[Y+0],D=o[Y+2],y=o[Y+4],M=Math.max(x,D,y),v=Math.min(x,D,y);M>.9&&v<.1&&(x<.2&&(o[Y+0]+=1),D<.2&&(o[Y+2]+=1),y<.2&&(o[Y+4]+=1))}}function u(Y){s.push(Y.x,Y.y,Y.z)}function d(Y,x){let D=Y*3;x.x=t[D+0],x.y=t[D+1],x.z=t[D+2]}function C(){let Y=new R,x=new R,D=new R,y=new R,M=new Ot,v=new Ot,w=new Ot;for(let E=0,g=0;E<s.length;E+=9,g+=6){Y.set(s[E+0],s[E+1],s[E+2]),x.set(s[E+3],s[E+4],s[E+5]),D.set(s[E+6],s[E+7],s[E+8]),M.set(o[g+0],o[g+1]),v.set(o[g+2],o[g+3]),w.set(o[g+4],o[g+5]),y.copy(Y).add(x).add(D).divideScalar(3);let P=p(y);B(M,g+0,Y,P),B(v,g+2,x,P),B(w,g+4,D,P)}}function B(Y,x,D,y){y<0&&Y.x===1&&(o[x]=Y.x-1),D.x===0&&D.z===0&&(o[x]=y/2/Math.PI+.5)}function p(Y){return Math.atan2(Y.z,-Y.x)}function A(Y){return Math.atan2(-Y.y,Math.sqrt(Y.x*Y.x+Y.z*Y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var as=class i extends Eo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Pn=class i extends $e{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(r),h=a+1,l=c+1,f=t/a,u=e/c,d=[],C=[],B=[],p=[];for(let A=0;A<l;A++){let Y=A*u-o;for(let x=0;x<h;x++){let D=x*f-s;C.push(D,-Y,0),B.push(0,0,1),p.push(x/a),p.push(1-A/c)}}for(let A=0;A<c;A++)for(let Y=0;Y<a;Y++){let x=Y+h*A,D=Y+h*(A+1),y=Y+1+h*(A+1),M=Y+1+h*A;d.push(x,D,M),d.push(D,y,M)}this.setIndex(d),this.setAttribute("position",new ue(C,3)),this.setAttribute("normal",new ue(B,3)),this.setAttribute("uv",new ue(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var cs=class i extends $e{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),h=0,l=[],f=new R,u=new R,d=[],C=[],B=[],p=[];for(let A=0;A<=n;A++){let Y=[],x=A/n,D=0;A===0&&o===0?D=.5/e:A===n&&c===Math.PI&&(D=-.5/e);for(let y=0;y<=e;y++){let M=y/e;f.x=-t*Math.cos(r+M*s)*Math.sin(o+x*a),f.y=t*Math.cos(o+x*a),f.z=t*Math.sin(r+M*s)*Math.sin(o+x*a),C.push(f.x,f.y,f.z),u.copy(f).normalize(),B.push(u.x,u.y,u.z),p.push(M+D,1-x),Y.push(h++)}l.push(Y)}for(let A=0;A<n;A++)for(let Y=0;Y<e;Y++){let x=l[A][Y+1],D=l[A][Y],y=l[A+1][Y],M=l[A+1][Y+1];(A!==0||o>0)&&d.push(x,D,M),(A!==n-1||c<Math.PI)&&d.push(D,y,M)}this.setIndex(d),this.setAttribute("position",new ue(C,3)),this.setAttribute("normal",new ue(B,3)),this.setAttribute("uv",new ue(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var pi=class extends Ai{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uc,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ne,this.combine=Qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},go=class extends Ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},mo=class extends Ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function io(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function YA(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Oi=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Co=class extends Oi{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fc,endingEnd:fc}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ac:s=t,a=2*e-n;break;case uc:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ac:o=t,c=2*n-e;break;case uc:o=1,c=n+r[1]-r[0];break;default:o=t-1,c=e}let h=(n-e)*.5,l=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(c-n),this._offsetPrev=s*l,this._offsetNext=o*l}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,l=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,C=(n-e)/(r-e),B=C*C,p=B*C,A=-u*p+2*u*B-u*C,Y=(1+u)*p+(-1.5-2*u)*B+(-.5+u)*C+1,x=(-1-d)*p+(1.5+d)*B+.5*C,D=d*p-d*B;for(let y=0;y!==a;++y)s[y]=A*o[l+y]+Y*o[h+y]+x*o[c+y]+D*o[f+y];return s}},Bo=class extends Oi{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,l=(n-e)/(r-e),f=1-l;for(let u=0;u!==a;++u)s[u]=o[h+u]*f+o[c+u]*l;return s}},To=class extends Oi{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},en=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=io(e,this.TimeBufferType),this.values=io(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:io(t.times,Array),values:io(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new To(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Co(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Kr:e=this.InterpolantFactoryMethodDiscrete;break;case co:e=this.InterpolantFactoryMethodLinear;break;case ro:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return co;case this.InterpolantFactoryMethodSmooth:return ro}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(r!==void 0&&YA(r))for(let a=0,c=r.length;a!==c;++a){let h=r[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ro,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,h=t[a],l=t[a+1];if(h!==l&&(a!==1||h!==t[0]))if(r)c=!0;else{let f=a*n,u=f-n,d=f+n;for(let C=0;C!==n;++C){let B=e[f+C];if(B!==e[u+C]||B!==e[d+C]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,c=o*n,h=0;h!==n;++h)e[c+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};en.prototype.ValueTypeName="";en.prototype.TimeBufferType=Float32Array;en.prototype.ValueBufferType=Float32Array;en.prototype.DefaultInterpolation=co;var Ei=class extends en{constructor(t,e,n){super(t,e,n)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=Kr;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends en{constructor(t,e,n,r){super(t,e,n,r)}};Do.prototype.ValueTypeName="color";var vo=class extends en{constructor(t,e,n,r){super(t,e,n,r)}};vo.prototype.ValueTypeName="number";var wo=class extends Oi{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(r-e),h=t*a;for(let l=h+a;h!==l;h+=4)Ze.slerpFlat(s,0,o,h-a,o,h,c);return s}},hs=class extends en{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new wo(this.times,this.values,this.getValueSize(),t)}};hs.prototype.ValueTypeName="quaternion";hs.prototype.InterpolantFactoryMethodSmooth=void 0;var gi=class extends en{constructor(t,e,n){super(t,e,n)}};gi.prototype.ValueTypeName="string";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=Kr;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends en{constructor(t,e,n,r){super(t,e,n,r)}};Yo.prototype.ValueTypeName="vector";var xo=class{constructor(t,e,n){let r=this,s=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(l){a++,s===!1&&r.onStart!==void 0&&r.onStart(l,o,a),s=!0},this.itemEnd=function(l){o++,r.onProgress!==void 0&&r.onProgress(l,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(l){r.onError!==void 0&&r.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,f){return h.push(l,f),this},this.removeHandler=function(l){let f=h.indexOf(l);return f!==-1&&h.splice(f,2),this},this.getHandler=function(l){for(let f=0,u=h.length;f<u;f+=2){let d=h[f],C=h[f+1];if(d.global&&(d.lastIndex=0),d.test(l))return C}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ol=new xo,bo=class{constructor(t){this.manager=t!==void 0?t:Ol,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ls=class extends Ie{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},fs=class extends ls{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},lc=new qt,Hh=new R,Vh=new R,Ec=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Br,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Hh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hh),Vh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vh),e.updateMatrixWorld(),lc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(lc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var As=class extends $r{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,o=n+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,o=s+h*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gc=class extends Ec{constructor(){super(new As(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},us=class extends ls{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new gc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Po=class extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Oc="\\[\\]\\.:\\/",xA=new RegExp("["+Oc+"]","g"),Lc="[^"+Oc+"]",bA="[^"+Oc.replace("\\.","")+"]",PA=/((?:WC+[\/:])*)/.source.replace("WC",Lc),MA=/(WCOD+)?/.source.replace("WCOD",bA),yA=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lc),_A=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lc),SA=new RegExp("^"+PA+MA+yA+_A+"$"),UA=["material","materials","bones","map"],mc=class{constructor(t,e,n){let r=n||re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xA,"")}static parseTrackName(t){let e=SA.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);UA.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===h){h=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[r];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};re.Composite=mc;re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};re.prototype.GetterByBindingType=[re.prototype._getValue_direct,re.prototype._getValue_array,re.prototype._getValue_arrayElement,re.prototype._getValue_toArray];re.prototype.SetterByBindingTypeAndVersioning=[[re.prototype._setValue_direct,re.prototype._setValue_direct_setNeedsUpdate,re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[re.prototype._setValue_array,re.prototype._setValue_array_setNeedsUpdate,re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[re.prototype._setValue_arrayElement,re.prototype._setValue_arrayElement_setNeedsUpdate,re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[re.prototype._setValue_fromArray,re.prototype._setValue_fromArray_setNeedsUpdate,re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hg=new Float32Array(1);var Kh=new qt,ds=class{constructor(t,e,n=0,r=1/0){this.ray=new qr(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Kh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Kh),this}intersectObject(t,e=!0,n=[]){return Cc(t,this,n,e),n.sort(kh),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)Cc(t[r],this,n,e);return n.sort(kh),n}};function kh(i,t){return i.distance-t.distance}function Cc(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)Cc(s[o],t,e,!0)}}function zc(i,t,e,n){let r=FA(n);switch(e){case yc:return i*t;case Ni:return i*t/r.components*r.byteLength;case Ho:return i*t/r.components*r.byteLength;case Sc:return i*t*2/r.components*r.byteLength;case Vo:return i*t*2/r.components*r.byteLength;case _c:return i*t*3/r.components*r.byteLength;case an:return i*t*4/r.components*r.byteLength;case Ko:return i*t*4/r.components*r.byteLength;case ms:case Cs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bs:case Ts:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jo:case jo:return Math.max(i,16)*Math.max(t,8)/4;case ko:case Xo:return Math.max(i,8)*Math.max(t,8)/2;case qo:case Wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ta:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ea:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case na:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ia:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ra:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case sa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case oa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case aa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ca:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ha:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case la:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Aa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ua:case da:case pa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ea:case ga:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ma:case Ca:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function FA(i){switch(i){case pn:case xc:return{byteLength:1,components:1};case vr:case bc:case wr:return{byteLength:2,components:1};case No:case Go:return{byteLength:2,components:4};case Ci:case zo:case En:return{byteLength:4,components:1};case Pc:case Mc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function hf(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function QA(i){let t=new WeakMap;function e(a,c){let h=a.array,l=a.usage,f=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,l),a.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,h){let l=c.array,f=c.updateRanges;if(i.bindBuffer(h,a),f.length===0)i.bufferSubData(h,0,l);else{f.sort((d,C)=>d.start-C.start);let u=0;for(let d=1;d<f.length;d++){let C=f[u],B=f[d];B.start<=C.start+C.count+1?C.count=Math.max(C.count,B.start+B.count-C.start):(++u,f[u]=B)}f.length=u+1;for(let d=0,C=f.length;d<C;d++){let B=f[d];i.bufferSubData(h,B.start*l.BYTES_PER_ELEMENT,l,B.start,B.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let l=t.get(a);(!l||l.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:r,remove:s,update:o}}var RA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,OA=`#ifdef USE_ALPHAHASH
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
#endif`,LA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,NA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,GA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,HA=`#ifdef USE_AOMAP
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
#endif`,VA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,KA=`#ifdef USE_BATCHING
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
#endif`,kA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,JA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,XA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qA=`#ifdef USE_IRIDESCENCE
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
#endif`,WA=`#ifdef USE_BUMPMAP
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
#endif`,ZA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$A=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,eu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,iu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ru=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,su=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ou=`#define PI 3.141592653589793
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
} // validated`,au=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cu=`vec3 transformedNormal = objectNormal;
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
#endif`,hu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Au=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uu="gl_FragColor = linearToOutputTexel( gl_FragColor );",du=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pu=`#ifdef USE_ENVMAP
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
#endif`,Eu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,gu=`#ifdef USE_ENVMAP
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
#endif`,mu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cu=`#ifdef USE_ENVMAP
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
#endif`,Bu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Du=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wu=`#ifdef USE_GRADIENTMAP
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
}`,Yu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pu=`uniform bool receiveShadow;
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
#endif`,Mu=`#ifdef USE_ENVMAP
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
#endif`,yu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_u=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Su=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fu=`PhysicalMaterial material;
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
#endif`,Iu=`struct PhysicalMaterial {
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
}`,Qu=`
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
#endif`,Ru=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ou=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ku=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ku=`#if defined( USE_POINTS_UV )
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
#endif`,Ju=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ju=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zu=`#ifdef USE_MORPHTARGETS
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
#endif`,$u=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,td=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ed=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,id=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sd=`#ifdef USE_NORMALMAP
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
#endif`,od=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ad=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ld=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ad=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ud=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ed=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,md=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Td=`float getShadowMask() {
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
}`,Dd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vd=`#ifdef USE_SKINNING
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
#endif`,wd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yd=`#ifdef USE_SKINNING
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
#endif`,xd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Md=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yd=`#ifdef USE_TRANSMISSION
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
#endif`,_d=`#ifdef USE_TRANSMISSION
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
#endif`,Sd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ud=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Id=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rd=`uniform sampler2D t2D;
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
}`,Od=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ld=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gd=`#include <common>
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
}`,Hd=`#if DEPTH_PACKING == 3200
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
}`,Vd=`#define DISTANCE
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
}`,Kd=`#define DISTANCE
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
}`,kd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xd=`uniform float scale;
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
}`,jd=`uniform vec3 diffuse;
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
}`,qd=`#include <common>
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
}`,Wd=`uniform vec3 diffuse;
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
}`,Zd=`#define LAMBERT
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
}`,$d=`#define LAMBERT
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
}`,tp=`#define MATCAP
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
}`,ep=`#define MATCAP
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
}`,np=`#define NORMAL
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
}`,ip=`#define NORMAL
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
}`,rp=`#define PHONG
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
}`,sp=`#define PHONG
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
}`,op=`#define STANDARD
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
}`,ap=`#define STANDARD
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
}`,cp=`#define TOON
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
}`,hp=`#define TOON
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
}`,lp=`uniform float size;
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
}`,fp=`uniform vec3 diffuse;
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
}`,Ap=`#include <common>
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
}`,up=`uniform vec3 color;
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
}`,dp=`uniform float rotation;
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
}`,pp=`uniform vec3 diffuse;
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
}`,Rt={alphahash_fragment:RA,alphahash_pars_fragment:OA,alphamap_fragment:LA,alphamap_pars_fragment:zA,alphatest_fragment:NA,alphatest_pars_fragment:GA,aomap_fragment:HA,aomap_pars_fragment:VA,batching_pars_vertex:KA,batching_vertex:kA,begin_vertex:JA,beginnormal_vertex:XA,bsdfs:jA,iridescence_fragment:qA,bumpmap_pars_fragment:WA,clipping_planes_fragment:ZA,clipping_planes_pars_fragment:$A,clipping_planes_pars_vertex:tu,clipping_planes_vertex:eu,color_fragment:nu,color_pars_fragment:iu,color_pars_vertex:ru,color_vertex:su,common:ou,cube_uv_reflection_fragment:au,defaultnormal_vertex:cu,displacementmap_pars_vertex:hu,displacementmap_vertex:lu,emissivemap_fragment:fu,emissivemap_pars_fragment:Au,colorspace_fragment:uu,colorspace_pars_fragment:du,envmap_fragment:pu,envmap_common_pars_fragment:Eu,envmap_pars_fragment:gu,envmap_pars_vertex:mu,envmap_physical_pars_fragment:Mu,envmap_vertex:Cu,fog_vertex:Bu,fog_pars_vertex:Tu,fog_fragment:Du,fog_pars_fragment:vu,gradientmap_pars_fragment:wu,lightmap_pars_fragment:Yu,lights_lambert_fragment:xu,lights_lambert_pars_fragment:bu,lights_pars_begin:Pu,lights_toon_fragment:yu,lights_toon_pars_fragment:_u,lights_phong_fragment:Su,lights_phong_pars_fragment:Uu,lights_physical_fragment:Fu,lights_physical_pars_fragment:Iu,lights_fragment_begin:Qu,lights_fragment_maps:Ru,lights_fragment_end:Ou,logdepthbuf_fragment:Lu,logdepthbuf_pars_fragment:zu,logdepthbuf_pars_vertex:Nu,logdepthbuf_vertex:Gu,map_fragment:Hu,map_pars_fragment:Vu,map_particle_fragment:Ku,map_particle_pars_fragment:ku,metalnessmap_fragment:Ju,metalnessmap_pars_fragment:Xu,morphinstance_vertex:ju,morphcolor_vertex:qu,morphnormal_vertex:Wu,morphtarget_pars_vertex:Zu,morphtarget_vertex:$u,normal_fragment_begin:td,normal_fragment_maps:ed,normal_pars_fragment:nd,normal_pars_vertex:id,normal_vertex:rd,normalmap_pars_fragment:sd,clearcoat_normal_fragment_begin:od,clearcoat_normal_fragment_maps:ad,clearcoat_pars_fragment:cd,iridescence_pars_fragment:hd,opaque_fragment:ld,packing:fd,premultiplied_alpha_fragment:Ad,project_vertex:ud,dithering_fragment:dd,dithering_pars_fragment:pd,roughnessmap_fragment:Ed,roughnessmap_pars_fragment:gd,shadowmap_pars_fragment:md,shadowmap_pars_vertex:Cd,shadowmap_vertex:Bd,shadowmask_pars_fragment:Td,skinbase_vertex:Dd,skinning_pars_vertex:vd,skinning_vertex:wd,skinnormal_vertex:Yd,specularmap_fragment:xd,specularmap_pars_fragment:bd,tonemapping_fragment:Pd,tonemapping_pars_fragment:Md,transmission_fragment:yd,transmission_pars_fragment:_d,uv_pars_fragment:Sd,uv_pars_vertex:Ud,uv_vertex:Fd,worldpos_vertex:Id,background_vert:Qd,background_frag:Rd,backgroundCube_vert:Od,backgroundCube_frag:Ld,cube_vert:zd,cube_frag:Nd,depth_vert:Gd,depth_frag:Hd,distanceRGBA_vert:Vd,distanceRGBA_frag:Kd,equirect_vert:kd,equirect_frag:Jd,linedashed_vert:Xd,linedashed_frag:jd,meshbasic_vert:qd,meshbasic_frag:Wd,meshlambert_vert:Zd,meshlambert_frag:$d,meshmatcap_vert:tp,meshmatcap_frag:ep,meshnormal_vert:np,meshnormal_frag:ip,meshphong_vert:rp,meshphong_frag:sp,meshphysical_vert:op,meshphysical_frag:ap,meshtoon_vert:cp,meshtoon_frag:hp,points_vert:lp,points_frag:fp,shadow_vert:Ap,shadow_frag:up,sprite_vert:dp,sprite_frag:pp},ot={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},yn={basic:{uniforms:Qe([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Rt.meshbasic_vert,fragmentShader:Rt.meshbasic_frag},lambert:{uniforms:Qe([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new yt(0)}}]),vertexShader:Rt.meshlambert_vert,fragmentShader:Rt.meshlambert_frag},phong:{uniforms:Qe([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30}}]),vertexShader:Rt.meshphong_vert,fragmentShader:Rt.meshphong_frag},standard:{uniforms:Qe([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag},toon:{uniforms:Qe([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new yt(0)}}]),vertexShader:Rt.meshtoon_vert,fragmentShader:Rt.meshtoon_frag},matcap:{uniforms:Qe([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Rt.meshmatcap_vert,fragmentShader:Rt.meshmatcap_frag},points:{uniforms:Qe([ot.points,ot.fog]),vertexShader:Rt.points_vert,fragmentShader:Rt.points_frag},dashed:{uniforms:Qe([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Rt.linedashed_vert,fragmentShader:Rt.linedashed_frag},depth:{uniforms:Qe([ot.common,ot.displacementmap]),vertexShader:Rt.depth_vert,fragmentShader:Rt.depth_frag},normal:{uniforms:Qe([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Rt.meshnormal_vert,fragmentShader:Rt.meshnormal_frag},sprite:{uniforms:Qe([ot.sprite,ot.fog]),vertexShader:Rt.sprite_vert,fragmentShader:Rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Rt.background_vert,fragmentShader:Rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Rt.backgroundCube_vert,fragmentShader:Rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Rt.cube_vert,fragmentShader:Rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Rt.equirect_vert,fragmentShader:Rt.equirect_frag},distanceRGBA:{uniforms:Qe([ot.common,ot.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Rt.distanceRGBA_vert,fragmentShader:Rt.distanceRGBA_frag},shadow:{uniforms:Qe([ot.lights,ot.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:Rt.shadow_vert,fragmentShader:Rt.shadow_frag}};yn.physical={uniforms:Qe([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag};var Ba={r:0,b:0,g:0},Hi=new Ne,Ep=new qt;function gp(i,t,e,n,r,s,o){let a=new yt(0),c=s===!0?0:1,h,l,f=null,u=0,d=null;function C(x){let D=x.isScene===!0?x.background:null;return D&&D.isTexture&&(D=(x.backgroundBlurriness>0?e:t).get(D)),D}function B(x){let D=!1,y=C(x);y===null?A(a,c):y&&y.isColor&&(A(y,1),D=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||D)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(x,D){let y=C(D);y&&(y.isCubeTexture||y.mapping===Es)?(l===void 0&&(l=new me(new ui(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Gi(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,v,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),Hi.copy(D.backgroundRotation),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),l.material.uniforms.envMap.value=y,l.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ep.makeRotationFromEuler(Hi)),l.material.toneMapped=Vt.getTransfer(y.colorSpace)!==jt,(f!==y||u!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=y,u=y.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new me(new Pn(2,2),new tn({name:"BackgroundMaterial",uniforms:Gi(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,h.material.toneMapped=Vt.getTransfer(y.colorSpace)!==jt,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||u!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=y,u=y.version,d=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null))}function A(x,D){x.getRGB(Ba,Rc(i)),n.buffers.color.setClear(Ba.r,Ba.g,Ba.b,D,o)}function Y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,D=1){a.set(x),c=D,A(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,A(a,c)},render:B,addToRenderList:p,dispose:Y}}function mp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null),s=r,o=!1;function a(g,P,S,F,O){let z=!1,H=f(F,S,P);s!==H&&(s=H,h(s.object)),z=d(g,F,S,O),z&&C(g,F,S,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,D(g,P,S,F),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return i.createVertexArray()}function h(g){return i.bindVertexArray(g)}function l(g){return i.deleteVertexArray(g)}function f(g,P,S){let F=S.wireframe===!0,O=n[g.id];O===void 0&&(O={},n[g.id]=O);let z=O[P.id];z===void 0&&(z={},O[P.id]=z);let H=z[F];return H===void 0&&(H=u(c()),z[F]=H),H}function u(g){let P=[],S=[],F=[];for(let O=0;O<e;O++)P[O]=0,S[O]=0,F[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:S,attributeDivisors:F,object:g,attributes:{},index:null}}function d(g,P,S,F){let O=s.attributes,z=P.attributes,H=0,$=S.getAttributes();for(let V in $)if($[V].location>=0){let lt=O[V],vt=z[V];if(vt===void 0&&(V==="instanceMatrix"&&g.instanceMatrix&&(vt=g.instanceMatrix),V==="instanceColor"&&g.instanceColor&&(vt=g.instanceColor)),lt===void 0||lt.attribute!==vt||vt&&lt.data!==vt.data)return!0;H++}return s.attributesNum!==H||s.index!==F}function C(g,P,S,F){let O={},z=P.attributes,H=0,$=S.getAttributes();for(let V in $)if($[V].location>=0){let lt=z[V];lt===void 0&&(V==="instanceMatrix"&&g.instanceMatrix&&(lt=g.instanceMatrix),V==="instanceColor"&&g.instanceColor&&(lt=g.instanceColor));let vt={};vt.attribute=lt,lt&&lt.data&&(vt.data=lt.data),O[V]=vt,H++}s.attributes=O,s.attributesNum=H,s.index=F}function B(){let g=s.newAttributes;for(let P=0,S=g.length;P<S;P++)g[P]=0}function p(g){A(g,0)}function A(g,P){let S=s.newAttributes,F=s.enabledAttributes,O=s.attributeDivisors;S[g]=1,F[g]===0&&(i.enableVertexAttribArray(g),F[g]=1),O[g]!==P&&(i.vertexAttribDivisor(g,P),O[g]=P)}function Y(){let g=s.newAttributes,P=s.enabledAttributes;for(let S=0,F=P.length;S<F;S++)P[S]!==g[S]&&(i.disableVertexAttribArray(S),P[S]=0)}function x(g,P,S,F,O,z,H){H===!0?i.vertexAttribIPointer(g,P,S,O,z):i.vertexAttribPointer(g,P,S,F,O,z)}function D(g,P,S,F){B();let O=F.attributes,z=S.getAttributes(),H=P.defaultAttributeValues;for(let $ in z){let V=z[$];if(V.location>=0){let st=O[$];if(st===void 0&&($==="instanceMatrix"&&g.instanceMatrix&&(st=g.instanceMatrix),$==="instanceColor"&&g.instanceColor&&(st=g.instanceColor)),st!==void 0){let lt=st.normalized,vt=st.itemSize,Lt=t.get(st);if(Lt===void 0)continue;let ee=Lt.buffer,se=Lt.type,Jt=Lt.bytesPerElement,J=se===i.INT||se===i.UNSIGNED_INT||st.gpuType===zo;if(st.isInterleavedBufferAttribute){let q=st.data,ut=q.stride,_t=st.offset;if(q.isInstancedInterleavedBuffer){for(let Dt=0;Dt<V.locationSize;Dt++)A(V.location+Dt,q.meshPerAttribute);g.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Dt=0;Dt<V.locationSize;Dt++)p(V.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let Dt=0;Dt<V.locationSize;Dt++)x(V.location+Dt,vt/V.locationSize,se,lt,ut*Jt,(_t+vt/V.locationSize*Dt)*Jt,J)}else{if(st.isInstancedBufferAttribute){for(let q=0;q<V.locationSize;q++)A(V.location+q,st.meshPerAttribute);g.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let q=0;q<V.locationSize;q++)p(V.location+q);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let q=0;q<V.locationSize;q++)x(V.location+q,vt/V.locationSize,se,lt,vt*Jt,vt/V.locationSize*q*Jt,J)}}else if(H!==void 0){let lt=H[$];if(lt!==void 0)switch(lt.length){case 2:i.vertexAttrib2fv(V.location,lt);break;case 3:i.vertexAttrib3fv(V.location,lt);break;case 4:i.vertexAttrib4fv(V.location,lt);break;default:i.vertexAttrib1fv(V.location,lt)}}}}Y()}function y(){w();for(let g in n){let P=n[g];for(let S in P){let F=P[S];for(let O in F)l(F[O].object),delete F[O];delete P[S]}delete n[g]}}function M(g){if(n[g.id]===void 0)return;let P=n[g.id];for(let S in P){let F=P[S];for(let O in F)l(F[O].object),delete F[O];delete P[S]}delete n[g.id]}function v(g){for(let P in n){let S=n[P];if(S[g.id]===void 0)continue;let F=S[g.id];for(let O in F)l(F[O].object),delete F[O];delete S[g.id]}}function w(){E(),o=!0,s!==r&&(s=r,h(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:w,resetDefaultState:E,dispose:y,releaseStatesOfGeometry:M,releaseStatesOfProgram:v,initAttributes:B,enableAttribute:p,disableUnusedAttributes:Y}}function Cp(i,t,e){let n;function r(h){n=h}function s(h,l){i.drawArrays(n,h,l),e.update(l,n,1)}function o(h,l,f){f!==0&&(i.drawArraysInstanced(n,h,l,f),e.update(l,n,f))}function a(h,l,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,l,0,f);let d=0;for(let C=0;C<f;C++)d+=l[C];e.update(d,n,1)}function c(h,l,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let C=0;C<h.length;C++)o(h[C],l[C],u[C]);else{d.multiDrawArraysInstancedWEBGL(n,h,0,l,0,u,0,f);let C=0;for(let B=0;B<f;B++)C+=l[B]*u[B];e.update(C,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Bp(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(v){return!(v!==an&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let w=v===wr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==pn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&v!==En&&!w)}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",l=c(h);l!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",l,"instead."),h=l);let f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),C=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),B=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),A=i.getParameter(i.MAX_VERTEX_ATTRIBS),Y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),D=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=C>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:C,maxTextureSize:B,maxCubemapSize:p,maxAttributes:A,maxVertexUniforms:Y,maxVaryings:x,maxFragmentUniforms:D,vertexTextures:y,maxSamples:M}}function Tp(i){let t=this,e=null,n=0,r=!1,s=!1,o=new Yn,a=new Ft,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||r;return r=u,n=f.length,d},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){e=l(f,u,0)},this.setState=function(f,u,d){let C=f.clippingPlanes,B=f.clipIntersection,p=f.clipShadows,A=i.get(f);if(!r||C===null||C.length===0||s&&!p)s?l(null):h();else{let Y=s?0:n,x=Y*4,D=A.clippingState||null;c.value=D,D=l(C,u,x,d);for(let y=0;y!==x;++y)D[y]=e[y];A.clippingState=D,this.numIntersection=B?this.numPlanes:0,this.numPlanes+=Y}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function l(f,u,d,C){let B=f!==null?f.length:0,p=null;if(B!==0){if(p=c.value,C!==!0||p===null){let A=d+B*4,Y=u.matrixWorldInverse;a.getNormalMatrix(Y),(p===null||p.length<A)&&(p=new Float32Array(A));for(let x=0,D=d;x!==B;++x,D+=4)o.copy(f[x]).applyMatrix4(Y,a),o.normal.toArray(p,D),p[D+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=B,t.numIntersection=0,p}}function Dp(i){let t=new WeakMap;function e(o,a){return a===Ro?o.mapping=Li:a===Oo&&(o.mapping=zi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ro||a===Oo)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new po(c.height);return h.fromEquirectangularTexture(i,o),t.set(o,h),o.addEventListener("dispose",r),e(h.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var Pr=4,Ll=[.125,.215,.35,.446,.526,.582],ki=20,Nc=new As,zl=new yt,Gc=null,Hc=0,Vc=0,Kc=!1,Ki=(1+Math.sqrt(5))/2,br=1/Ki,Nl=[new R(-Ki,br,0),new R(Ki,br,0),new R(-br,0,Ki),new R(br,0,Ki),new R(0,Ki,-br),new R(0,Ki,br),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],vp=new R,va=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){let{size:o=256,position:a=vp}=s;Gc=this._renderer.getRenderTarget(),Hc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),Kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Gc,Hc,Vc),this._renderer.xr.enabled=Kc,t.scissorTest=!1,Ta(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Li||t.mapping===zi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Gc=this._renderer.getRenderTarget(),Hc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),Kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Le,minFilter:Le,generateMipmaps:!1,type:wr,format:an,colorSpace:Ii,depthBuffer:!1},r=Gl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gl(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wp(s)),this._blurMaterial=Yp(s,t,e)}return r}_compileMaterial(t){let e=new me(this._lodPlanes[0],t);this._renderer.compile(e,Nc)}_sceneToCubeUV(t,e,n,r,s){let c=new Ue(90,1,e,n),h=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(zl),f.toneMapping=Xn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let B=new Qi({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),p=new me(new ui,B),A=!1,Y=t.background;Y?Y.isColor&&(B.color.copy(Y),t.background=null,A=!0):(B.color.copy(zl),A=!0);for(let x=0;x<6;x++){let D=x%3;D===0?(c.up.set(0,h[x],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+l[x],s.y,s.z)):D===1?(c.up.set(0,0,h[x]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+l[x],s.z)):(c.up.set(0,h[x],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+l[x]));let y=this._cubeSize;Ta(r,D*y,x>2?y:0,y,y),f.setRenderTarget(r),A&&f.render(p,c),f.render(t,c)}p.geometry.dispose(),p.material.dispose(),f.toneMapping=d,f.autoClear=u,t.background=Y}_textureToCubeUV(t,e){let n=this._renderer,r=t.mapping===Li||t.mapping===zi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hl());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new me(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let c=this._cubeSize;Ta(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Nc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Nl[(r-s-1)%Nl.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,f=new me(this._lodPlanes[r],h),u=h.uniforms,d=this._sizeLods[n]-1,C=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*ki-1),B=s/C,p=isFinite(s)?1+Math.floor(l*B):ki;p>ki&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ki}`);let A=[],Y=0;for(let v=0;v<ki;++v){let w=v/B,E=Math.exp(-w*w/2);A.push(E),v===0?Y+=E:v<p&&(Y+=2*E)}for(let v=0;v<A.length;v++)A[v]=A[v]/Y;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=A,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:x}=this;u.dTheta.value=C,u.mipInt.value=x-n;let D=this._sizeLods[r],y=3*D*(r>x-Pr?r-x+Pr:0),M=4*(this._cubeSize-D);Ta(e,y,M,3*D,2*D),c.setRenderTarget(e),c.render(f,Nc)}};function wp(i){let t=[],e=[],n=[],r=i,s=i-Pr+1+Ll.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let c=1/a;o>i-Pr?c=Ll[o-i+Pr-1]:o===0&&(c=0),n.push(c);let h=1/(a-2),l=-h,f=1+h,u=[l,l,f,l,f,f,l,l,f,f,l,f],d=6,C=6,B=3,p=2,A=1,Y=new Float32Array(B*C*d),x=new Float32Array(p*C*d),D=new Float32Array(A*C*d);for(let M=0;M<d;M++){let v=M%3*2/3-1,w=M>2?0:-1,E=[v,w,0,v+2/3,w,0,v+2/3,w+1,0,v,w,0,v+2/3,w+1,0,v,w+1,0];Y.set(E,B*C*M),x.set(u,p*C*M);let g=[M,M,M,M,M,M];D.set(g,A*C*M)}let y=new $e;y.setAttribute("position",new Fe(Y,B)),y.setAttribute("uv",new Fe(x,p)),y.setAttribute("faceIndex",new Fe(D,A)),t.push(y),r>Pr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Gl(i,t,e){let n=new xn(i,t,e);return n.texture.mapping=Es,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ta(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function Yp(i,t,e){let n=new Float32Array(ki),r=new R(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:eh(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Hl(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:eh(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Vl(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function eh(){return`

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
	`}function xp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,h=c===Ro||c===Oo,l=c===Li||c===zi;if(h||l){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new va(i)),f=h?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return h&&d&&d.height>0||l&&d&&r(d)?(e===null&&(e=new va(i)),f=h?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let c=0,h=6;for(let l=0;l<h;l++)a[l]!==void 0&&c++;return c===h}function s(a){let c=a.target;c.removeEventListener("dispose",s);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function bp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Er("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Pp(i,t,e,n){let r={},s=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let C in u.attributes)t.remove(u.attributes[C]);u.removeEventListener("dispose",o),delete r[u.id];let d=s.get(u);d&&(t.remove(d),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let d in u)t.update(u[d],i.ARRAY_BUFFER)}function h(f){let u=[],d=f.index,C=f.attributes.position,B=0;if(d!==null){let Y=d.array;B=d.version;for(let x=0,D=Y.length;x<D;x+=3){let y=Y[x+0],M=Y[x+1],v=Y[x+2];u.push(y,M,M,v,v,y)}}else if(C!==void 0){let Y=C.array;B=C.version;for(let x=0,D=Y.length/3-1;x<D;x+=3){let y=x+0,M=x+1,v=x+2;u.push(y,M,M,v,v,y)}}else return;let p=new(Qc(u)?Zr:Wr)(u,1);p.version=B;let A=s.get(f);A&&t.remove(A),s.set(f,p)}function l(f){let u=s.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&h(f)}else h(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:l}}function Mp(i,t,e){let n;function r(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,s,u*o),e.update(d,n,1)}function h(u,d,C){C!==0&&(i.drawElementsInstanced(n,d,s,u*o,C),e.update(d,n,C))}function l(u,d,C){if(C===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,u,0,C);let p=0;for(let A=0;A<C;A++)p+=d[A];e.update(p,n,1)}function f(u,d,C,B){if(C===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let A=0;A<u.length;A++)h(u[A]/o,d[A],B[A]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,s,u,0,B,0,C);let A=0;for(let Y=0;Y<C;Y++)A+=d[Y]*B[Y];e.update(A,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=l,this.renderMultiDrawInstances=f}function yp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function _p(i,t,e){let n=new WeakMap,r=new le;function s(o,a,c){let h=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=l!==void 0?l.length:0,u=n.get(a);if(u===void 0||u.count!==f){let E=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,C=a.morphAttributes.normal!==void 0,B=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],A=a.morphAttributes.normal||[],Y=a.morphAttributes.color||[],x=0;d===!0&&(x=1),C===!0&&(x=2),B===!0&&(x=3);let D=a.attributes.position.count*x,y=1;D>t.maxTextureSize&&(y=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);let M=new Float32Array(D*y*4*f),v=new jr(M,D,y,f);v.type=En,v.needsUpdate=!0;let w=x*4;for(let g=0;g<f;g++){let P=p[g],S=A[g],F=Y[g],O=D*y*4*g;for(let z=0;z<P.count;z++){let H=z*w;d===!0&&(r.fromBufferAttribute(P,z),M[O+H+0]=r.x,M[O+H+1]=r.y,M[O+H+2]=r.z,M[O+H+3]=0),C===!0&&(r.fromBufferAttribute(S,z),M[O+H+4]=r.x,M[O+H+5]=r.y,M[O+H+6]=r.z,M[O+H+7]=0),B===!0&&(r.fromBufferAttribute(F,z),M[O+H+8]=r.x,M[O+H+9]=r.y,M[O+H+10]=r.z,M[O+H+11]=F.itemSize===4?r.w:1)}}u={count:f,texture:v,size:new Ot(D,y)},n.set(a,u),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let B=0;B<h.length;B++)d+=h[B];let C=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",C),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function Sp(i,t,e,n){let r=new WeakMap;function s(c){let h=n.render.frame,l=c.geometry,f=t.get(c,l);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function o(){r=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:s,dispose:o}}var lf=new ze,Kl=new ss(1,1),ff=new jr,Af=new Ao,uf=new ts,kl=[],Jl=[],Xl=new Float32Array(16),jl=new Float32Array(9),ql=new Float32Array(4);function yr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=kl[r];if(s===void 0&&(s=new Float32Array(r),kl[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ya(i,t){let e=Jl[t];e===void 0&&(e=new Int32Array(t),Jl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Up(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Fp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function Ip(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function Qp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function Rp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Ce(e,n))return;ql.set(n),i.uniformMatrix2fv(this.addr,!1,ql),Be(e,n)}}function Op(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Ce(e,n))return;jl.set(n),i.uniformMatrix3fv(this.addr,!1,jl),Be(e,n)}}function Lp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Ce(e,n))return;Xl.set(n),i.uniformMatrix4fv(this.addr,!1,Xl),Be(e,n)}}function zp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Np(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function Gp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function Hp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function Vp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Kp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function kp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function Jp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function Xp(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Kl.compareFunction=Fc,s=Kl):s=lf,e.setTexture2D(t||s,r)}function jp(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Af,r)}function qp(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||uf,r)}function Wp(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||ff,r)}function Zp(i){switch(i){case 5126:return Up;case 35664:return Fp;case 35665:return Ip;case 35666:return Qp;case 35674:return Rp;case 35675:return Op;case 35676:return Lp;case 5124:case 35670:return zp;case 35667:case 35671:return Np;case 35668:case 35672:return Gp;case 35669:case 35673:return Hp;case 5125:return Vp;case 36294:return Kp;case 36295:return kp;case 36296:return Jp;case 35678:case 36198:case 36298:case 36306:case 35682:return Xp;case 35679:case 36299:case 36307:return jp;case 35680:case 36300:case 36308:case 36293:return qp;case 36289:case 36303:case 36311:case 36292:return Wp}}function $p(i,t){i.uniform1fv(this.addr,t)}function tE(i,t){let e=yr(t,this.size,2);i.uniform2fv(this.addr,e)}function eE(i,t){let e=yr(t,this.size,3);i.uniform3fv(this.addr,e)}function nE(i,t){let e=yr(t,this.size,4);i.uniform4fv(this.addr,e)}function iE(i,t){let e=yr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function rE(i,t){let e=yr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function sE(i,t){let e=yr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function oE(i,t){i.uniform1iv(this.addr,t)}function aE(i,t){i.uniform2iv(this.addr,t)}function cE(i,t){i.uniform3iv(this.addr,t)}function hE(i,t){i.uniform4iv(this.addr,t)}function lE(i,t){i.uniform1uiv(this.addr,t)}function fE(i,t){i.uniform2uiv(this.addr,t)}function AE(i,t){i.uniform3uiv(this.addr,t)}function uE(i,t){i.uniform4uiv(this.addr,t)}function dE(i,t,e){let n=this.cache,r=t.length,s=Ya(e,r);Ce(n,s)||(i.uniform1iv(this.addr,s),Be(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||lf,s[o])}function pE(i,t,e){let n=this.cache,r=t.length,s=Ya(e,r);Ce(n,s)||(i.uniform1iv(this.addr,s),Be(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Af,s[o])}function EE(i,t,e){let n=this.cache,r=t.length,s=Ya(e,r);Ce(n,s)||(i.uniform1iv(this.addr,s),Be(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||uf,s[o])}function gE(i,t,e){let n=this.cache,r=t.length,s=Ya(e,r);Ce(n,s)||(i.uniform1iv(this.addr,s),Be(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||ff,s[o])}function mE(i){switch(i){case 5126:return $p;case 35664:return tE;case 35665:return eE;case 35666:return nE;case 35674:return iE;case 35675:return rE;case 35676:return sE;case 5124:case 35670:return oE;case 35667:case 35671:return aE;case 35668:case 35672:return cE;case 35669:case 35673:return hE;case 5125:return lE;case 36294:return fE;case 36295:return AE;case 36296:return uE;case 35678:case 36198:case 36298:case 36306:case 35682:return dE;case 35679:case 36299:case 36307:return pE;case 35680:case 36300:case 36308:case 36293:return EE;case 36289:case 36303:case 36311:case 36292:return gE}}var Jc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Zp(e.type)}},Xc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mE(e.type)}},jc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],n)}}},kc=/(\w+)(\])?(\[|\.)?/g;function Wl(i,t){i.seq.push(t),i.map[t.id]=t}function CE(i,t,e){let n=i.name,r=n.length;for(kc.lastIndex=0;;){let s=kc.exec(n),o=kc.lastIndex,a=s[1],c=s[2]==="]",h=s[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===r){Wl(e,h===void 0?new Jc(a,i,t):new Xc(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new jc(a),Wl(e,f)),e=f}}}var Mr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);CE(s,o,this)}}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&n.push(o)}return n}};function Zl(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var BE=37297,TE=0;function DE(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var $l=new Ft;function vE(i){Vt._getMatrix($l,Vt.workingColorSpace,i);let t=`mat3( ${$l.elements.map(e=>e.toFixed(4))} )`;switch(Vt.getTransfer(i)){case kr:return[t,"LinearTransferOETF"];case jt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function tf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+DE(i.getShaderSource(t),a)}else return s}function wE(i,t){let e=vE(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function YE(i,t){let e;switch(t){case El:e="Linear";break;case gl:e="Reinhard";break;case ml:e="Cineon";break;case Cl:e="ACESFilmic";break;case Tl:e="AgX";break;case Dl:e="Neutral";break;case Bl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Da=new R;function xE(){Vt.getLuminanceCoefficients(Da);let i=Da.x.toFixed(4),t=Da.y.toFixed(4),e=Da.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bE(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vs).join(`
`)}function PE(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ME(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function vs(i){return i!==""}function ef(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yE=/^[ \t]*#include +<([\w\d./]+)>/gm;function qc(i){return i.replace(yE,SE)}var _E=new Map;function SE(i,t){let e=Rt[t];if(e===void 0){let n=_E.get(t);if(n!==void 0)e=Rt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return qc(e)}var UE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rf(i){return i.replace(UE,FE)}function FE(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function sf(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function IE(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ps?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===jh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Mn&&(t="SHADOWMAP_TYPE_VSM"),t}function QE(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Li:case zi:t="ENVMAP_TYPE_CUBE";break;case Es:t="ENVMAP_TYPE_CUBE_UV";break}return t}function RE(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case zi:t="ENVMAP_MODE_REFRACTION";break}return t}function OE(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Qo:t="ENVMAP_BLENDING_MULTIPLY";break;case dl:t="ENVMAP_BLENDING_MIX";break;case pl:t="ENVMAP_BLENDING_ADD";break}return t}function LE(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function zE(i,t,e,n){let r=i.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=IE(e),h=QE(e),l=RE(e),f=OE(e),u=LE(e),d=bE(e),C=PE(s),B=r.createProgram(),p,A,Y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,C].filter(vs).join(`
`),p.length>0&&(p+=`
`),A=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,C].filter(vs).join(`
`),A.length>0&&(A+=`
`)):(p=[sf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,C,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),A=[sf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,C,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xn?"#define TONE_MAPPING":"",e.toneMapping!==Xn?Rt.tonemapping_pars_fragment:"",e.toneMapping!==Xn?YE("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Rt.colorspace_pars_fragment,wE("linearToOutputTexel",e.outputColorSpace),xE(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vs).join(`
`)),o=qc(o),o=ef(o,e),o=nf(o,e),a=qc(a),a=ef(a,e),a=nf(a,e),o=rf(o),a=rf(a),e.isRawShaderMaterial!==!0&&(Y=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,A=["#define varying in",e.glslVersion===Ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+A);let x=Y+p+o,D=Y+A+a,y=Zl(r,r.VERTEX_SHADER,x),M=Zl(r,r.FRAGMENT_SHADER,D);r.attachShader(B,y),r.attachShader(B,M),e.index0AttributeName!==void 0?r.bindAttribLocation(B,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(B,0,"position"),r.linkProgram(B);function v(P){if(i.debug.checkShaderErrors){let S=r.getProgramInfoLog(B)||"",F=r.getShaderInfoLog(y)||"",O=r.getShaderInfoLog(M)||"",z=S.trim(),H=F.trim(),$=O.trim(),V=!0,st=!0;if(r.getProgramParameter(B,r.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,B,y,M);else{let lt=tf(r,y,"vertex"),vt=tf(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(B,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+lt+`
`+vt)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(H===""||$==="")&&(st=!1);st&&(P.diagnostics={runnable:V,programLog:z,vertexShader:{log:H,prefix:p},fragmentShader:{log:$,prefix:A}})}r.deleteShader(y),r.deleteShader(M),w=new Mr(r,B),E=ME(r,B)}let w;this.getUniforms=function(){return w===void 0&&v(this),w};let E;this.getAttributes=function(){return E===void 0&&v(this),E};let g=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=r.getProgramParameter(B,BE)),g},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(B),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=TE++,this.cacheKey=t,this.usedTimes=1,this.program=B,this.vertexShader=y,this.fragmentShader=M,this}var NE=0,Wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Zc(t),e.set(t,n)),n}},Zc=class{constructor(t){this.id=NE++,this.code=t,this.usedTimes=0}};function GE(i,t,e,n,r,s,o){let a=new mr,c=new Wc,h=new Set,l=[],f=r.logarithmicDepthBuffer,u=r.vertexTextures,d=r.precision,C={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function B(E){return h.add(E),E===0?"uv":`uv${E}`}function p(E,g,P,S,F){let O=S.fog,z=F.geometry,H=E.isMeshStandardMaterial?S.environment:null,$=(E.isMeshStandardMaterial?e:t).get(E.envMap||H),V=$&&$.mapping===Es?$.image.height:null,st=C[E.type];E.precision!==null&&(d=r.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let lt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,vt=lt!==void 0?lt.length:0,Lt=0;z.morphAttributes.position!==void 0&&(Lt=1),z.morphAttributes.normal!==void 0&&(Lt=2),z.morphAttributes.color!==void 0&&(Lt=3);let ee,se,Jt,J;if(st){let Xt=yn[st];ee=Xt.vertexShader,se=Xt.fragmentShader}else ee=E.vertexShader,se=E.fragmentShader,c.update(E),Jt=c.getVertexShaderID(E),J=c.getFragmentShaderID(E);let q=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),_t=F.isInstancedMesh===!0,Dt=F.isBatchedMesh===!0,Ht=!!E.map,ye=!!E.matcap,_=!!$,oe=!!E.aoMap,Ut=!!E.lightMap,Pt=!!E.bumpMap,Et=!!E.normalMap,ae=!!E.displacementMap,gt=!!E.emissiveMap,Qt=!!E.metalnessMap,De=!!E.roughnessMap,pe=E.anisotropy>0,b=E.clearcoat>0,m=E.dispersion>0,L=E.iridescence>0,k=E.sheen>0,j=E.transmission>0,K=pe&&!!E.anisotropyMap,Tt=b&&!!E.clearcoatMap,it=b&&!!E.clearcoatNormalMap,mt=b&&!!E.clearcoatRoughnessMap,Ct=L&&!!E.iridescenceMap,et=L&&!!E.iridescenceThicknessMap,ht=k&&!!E.sheenColorMap,bt=k&&!!E.sheenRoughnessMap,Bt=!!E.specularMap,at=!!E.specularColorMap,It=!!E.specularIntensityMap,U=j&&!!E.transmissionMap,nt=j&&!!E.thicknessMap,rt=!!E.gradientMap,At=!!E.alphaMap,W=E.alphaTest>0,X=!!E.alphaHash,pt=!!E.extensions,St=Xn;E.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(St=i.toneMapping);let ne={shaderID:st,shaderType:E.type,shaderName:E.name,vertexShader:ee,fragmentShader:se,defines:E.defines,customVertexShaderID:Jt,customFragmentShaderID:J,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:Dt,batchingColor:Dt&&F._colorsTexture!==null,instancing:_t,instancingColor:_t&&F.instanceColor!==null,instancingMorph:_t&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Ii,alphaToCoverage:!!E.alphaToCoverage,map:Ht,matcap:ye,envMap:_,envMapMode:_&&$.mapping,envMapCubeUVHeight:V,aoMap:oe,lightMap:Ut,bumpMap:Pt,normalMap:Et,displacementMap:u&&ae,emissiveMap:gt,normalMapObjectSpace:Et&&E.normalMapType===xl,normalMapTangentSpace:Et&&E.normalMapType===Uc,metalnessMap:Qt,roughnessMap:De,anisotropy:pe,anisotropyMap:K,clearcoat:b,clearcoatMap:Tt,clearcoatNormalMap:it,clearcoatRoughnessMap:mt,dispersion:m,iridescence:L,iridescenceMap:Ct,iridescenceThicknessMap:et,sheen:k,sheenColorMap:ht,sheenRoughnessMap:bt,specularMap:Bt,specularColorMap:at,specularIntensityMap:It,transmission:j,transmissionMap:U,thicknessMap:nt,gradientMap:rt,opaque:E.transparent===!1&&E.blending===Ui&&E.alphaToCoverage===!1,alphaMap:At,alphaTest:W,alphaHash:X,combine:E.combine,mapUv:Ht&&B(E.map.channel),aoMapUv:oe&&B(E.aoMap.channel),lightMapUv:Ut&&B(E.lightMap.channel),bumpMapUv:Pt&&B(E.bumpMap.channel),normalMapUv:Et&&B(E.normalMap.channel),displacementMapUv:ae&&B(E.displacementMap.channel),emissiveMapUv:gt&&B(E.emissiveMap.channel),metalnessMapUv:Qt&&B(E.metalnessMap.channel),roughnessMapUv:De&&B(E.roughnessMap.channel),anisotropyMapUv:K&&B(E.anisotropyMap.channel),clearcoatMapUv:Tt&&B(E.clearcoatMap.channel),clearcoatNormalMapUv:it&&B(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&B(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&B(E.iridescenceMap.channel),iridescenceThicknessMapUv:et&&B(E.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&B(E.sheenColorMap.channel),sheenRoughnessMapUv:bt&&B(E.sheenRoughnessMap.channel),specularMapUv:Bt&&B(E.specularMap.channel),specularColorMapUv:at&&B(E.specularColorMap.channel),specularIntensityMapUv:It&&B(E.specularIntensityMap.channel),transmissionMapUv:U&&B(E.transmissionMap.channel),thicknessMapUv:nt&&B(E.thicknessMap.channel),alphaMapUv:At&&B(E.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Et||pe),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!z.attributes.uv&&(Ht||At),fog:!!O,useFog:E.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ut,skinning:F.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Lt,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:St,decodeVideoTexture:Ht&&E.map.isVideoTexture===!0&&Vt.getTransfer(E.map.colorSpace)===jt,decodeVideoTextureEmissive:gt&&E.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(E.emissiveMap.colorSpace)===jt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Je,flipSided:E.side===Ge,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:pt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&E.extensions.multiDraw===!0||Dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return ne.vertexUv1s=h.has(1),ne.vertexUv2s=h.has(2),ne.vertexUv3s=h.has(3),h.clear(),ne}function A(E){let g=[];if(E.shaderID?g.push(E.shaderID):(g.push(E.customVertexShaderID),g.push(E.customFragmentShaderID)),E.defines!==void 0)for(let P in E.defines)g.push(P),g.push(E.defines[P]);return E.isRawShaderMaterial===!1&&(Y(g,E),x(g,E),g.push(i.outputColorSpace)),g.push(E.customProgramCacheKey),g.join()}function Y(E,g){E.push(g.precision),E.push(g.outputColorSpace),E.push(g.envMapMode),E.push(g.envMapCubeUVHeight),E.push(g.mapUv),E.push(g.alphaMapUv),E.push(g.lightMapUv),E.push(g.aoMapUv),E.push(g.bumpMapUv),E.push(g.normalMapUv),E.push(g.displacementMapUv),E.push(g.emissiveMapUv),E.push(g.metalnessMapUv),E.push(g.roughnessMapUv),E.push(g.anisotropyMapUv),E.push(g.clearcoatMapUv),E.push(g.clearcoatNormalMapUv),E.push(g.clearcoatRoughnessMapUv),E.push(g.iridescenceMapUv),E.push(g.iridescenceThicknessMapUv),E.push(g.sheenColorMapUv),E.push(g.sheenRoughnessMapUv),E.push(g.specularMapUv),E.push(g.specularColorMapUv),E.push(g.specularIntensityMapUv),E.push(g.transmissionMapUv),E.push(g.thicknessMapUv),E.push(g.combine),E.push(g.fogExp2),E.push(g.sizeAttenuation),E.push(g.morphTargetsCount),E.push(g.morphAttributeCount),E.push(g.numDirLights),E.push(g.numPointLights),E.push(g.numSpotLights),E.push(g.numSpotLightMaps),E.push(g.numHemiLights),E.push(g.numRectAreaLights),E.push(g.numDirLightShadows),E.push(g.numPointLightShadows),E.push(g.numSpotLightShadows),E.push(g.numSpotLightShadowsWithMaps),E.push(g.numLightProbes),E.push(g.shadowMapType),E.push(g.toneMapping),E.push(g.numClippingPlanes),E.push(g.numClipIntersection),E.push(g.depthPacking)}function x(E,g){a.disableAll(),g.supportsVertexTextures&&a.enable(0),g.instancing&&a.enable(1),g.instancingColor&&a.enable(2),g.instancingMorph&&a.enable(3),g.matcap&&a.enable(4),g.envMap&&a.enable(5),g.normalMapObjectSpace&&a.enable(6),g.normalMapTangentSpace&&a.enable(7),g.clearcoat&&a.enable(8),g.iridescence&&a.enable(9),g.alphaTest&&a.enable(10),g.vertexColors&&a.enable(11),g.vertexAlphas&&a.enable(12),g.vertexUv1s&&a.enable(13),g.vertexUv2s&&a.enable(14),g.vertexUv3s&&a.enable(15),g.vertexTangents&&a.enable(16),g.anisotropy&&a.enable(17),g.alphaHash&&a.enable(18),g.batching&&a.enable(19),g.dispersion&&a.enable(20),g.batchingColor&&a.enable(21),g.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),g.fog&&a.enable(0),g.useFog&&a.enable(1),g.flatShading&&a.enable(2),g.logarithmicDepthBuffer&&a.enable(3),g.reversedDepthBuffer&&a.enable(4),g.skinning&&a.enable(5),g.morphTargets&&a.enable(6),g.morphNormals&&a.enable(7),g.morphColors&&a.enable(8),g.premultipliedAlpha&&a.enable(9),g.shadowMapEnabled&&a.enable(10),g.doubleSided&&a.enable(11),g.flipSided&&a.enable(12),g.useDepthPacking&&a.enable(13),g.dithering&&a.enable(14),g.transmission&&a.enable(15),g.sheen&&a.enable(16),g.opaque&&a.enable(17),g.pointsUvs&&a.enable(18),g.decodeVideoTexture&&a.enable(19),g.decodeVideoTextureEmissive&&a.enable(20),g.alphaToCoverage&&a.enable(21),E.push(a.mask)}function D(E){let g=C[E.type],P;if(g){let S=yn[g];P=Rl.clone(S.uniforms)}else P=E.uniforms;return P}function y(E,g){let P;for(let S=0,F=l.length;S<F;S++){let O=l[S];if(O.cacheKey===g){P=O,++P.usedTimes;break}}return P===void 0&&(P=new zE(i,g,E,s),l.push(P)),P}function M(E){if(--E.usedTimes===0){let g=l.indexOf(E);l[g]=l[l.length-1],l.pop(),E.destroy()}}function v(E){c.remove(E)}function w(){c.dispose()}return{getParameters:p,getProgramCacheKey:A,getUniforms:D,acquireProgram:y,releaseProgram:M,releaseShaderCache:v,programs:l,dispose:w}}function HE(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function VE(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function of(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function af(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(f,u,d,C,B,p){let A=i[t];return A===void 0?(A={id:f.id,object:f,geometry:u,material:d,groupOrder:C,renderOrder:f.renderOrder,z:B,group:p},i[t]=A):(A.id=f.id,A.object=f,A.geometry=u,A.material=d,A.groupOrder=C,A.renderOrder=f.renderOrder,A.z=B,A.group=p),t++,A}function a(f,u,d,C,B,p){let A=o(f,u,d,C,B,p);d.transmission>0?n.push(A):d.transparent===!0?r.push(A):e.push(A)}function c(f,u,d,C,B,p){let A=o(f,u,d,C,B,p);d.transmission>0?n.unshift(A):d.transparent===!0?r.unshift(A):e.unshift(A)}function h(f,u){e.length>1&&e.sort(f||VE),n.length>1&&n.sort(u||of),r.length>1&&r.sort(u||of)}function l(){for(let f=t,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:l,sort:h}}function KE(){let i=new WeakMap;function t(n,r){let s=i.get(n),o;return s===void 0?(o=new af,i.set(n,[o])):r>=s.length?(o=new af,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function kE(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new yt};break;case"SpotLight":e={position:new R,direction:new R,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":e={color:new yt,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function JE(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var XE=0;function jE(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function qE(i){let t=new kE,e=JE(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new R);let r=new R,s=new qt,o=new qt;function a(h){let l=0,f=0,u=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,C=0,B=0,p=0,A=0,Y=0,x=0,D=0,y=0,M=0,v=0;h.sort(jE);for(let E=0,g=h.length;E<g;E++){let P=h[E],S=P.color,F=P.intensity,O=P.distance,z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)l+=S.r*F,f+=S.g*F,u+=S.b*F;else if(P.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(P.sh.coefficients[H],F);v++}else if(P.isDirectionalLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,V=e.get(P);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=P.shadow.matrix,Y++}n.directional[d]=H,d++}else if(P.isSpotLight){let H=t.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(S).multiplyScalar(F),H.distance=O,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,n.spot[B]=H;let $=P.shadow;if(P.map&&(n.spotLightMap[y]=P.map,y++,$.updateMatrices(P),P.castShadow&&M++),n.spotLightMatrix[B]=$.matrix,P.castShadow){let V=e.get(P);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,n.spotShadow[B]=V,n.spotShadowMap[B]=z,D++}B++}else if(P.isRectAreaLight){let H=t.get(P);H.color.copy(S).multiplyScalar(F),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=H,p++}else if(P.isPointLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){let $=P.shadow,V=e.get(P);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,V.shadowCameraNear=$.camera.near,V.shadowCameraFar=$.camera.far,n.pointShadow[C]=V,n.pointShadowMap[C]=z,n.pointShadowMatrix[C]=P.shadow.matrix,x++}n.point[C]=H,C++}else if(P.isHemisphereLight){let H=t.get(P);H.skyColor.copy(P.color).multiplyScalar(F),H.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[A]=H,A++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=f,n.ambient[2]=u;let w=n.hash;(w.directionalLength!==d||w.pointLength!==C||w.spotLength!==B||w.rectAreaLength!==p||w.hemiLength!==A||w.numDirectionalShadows!==Y||w.numPointShadows!==x||w.numSpotShadows!==D||w.numSpotMaps!==y||w.numLightProbes!==v)&&(n.directional.length=d,n.spot.length=B,n.rectArea.length=p,n.point.length=C,n.hemi.length=A,n.directionalShadow.length=Y,n.directionalShadowMap.length=Y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=D,n.spotShadowMap.length=D,n.directionalShadowMatrix.length=Y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=D+y-M,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=v,w.directionalLength=d,w.pointLength=C,w.spotLength=B,w.rectAreaLength=p,w.hemiLength=A,w.numDirectionalShadows=Y,w.numPointShadows=x,w.numSpotShadows=D,w.numSpotMaps=y,w.numLightProbes=v,n.version=XE++)}function c(h,l){let f=0,u=0,d=0,C=0,B=0,p=l.matrixWorldInverse;for(let A=0,Y=h.length;A<Y;A++){let x=h[A];if(x.isDirectionalLight){let D=n.directional[f];D.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),D.direction.sub(r),D.direction.transformDirection(p),f++}else if(x.isSpotLight){let D=n.spot[d];D.position.setFromMatrixPosition(x.matrixWorld),D.position.applyMatrix4(p),D.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),D.direction.sub(r),D.direction.transformDirection(p),d++}else if(x.isRectAreaLight){let D=n.rectArea[C];D.position.setFromMatrixPosition(x.matrixWorld),D.position.applyMatrix4(p),o.identity(),s.copy(x.matrixWorld),s.premultiply(p),o.extractRotation(s),D.halfWidth.set(x.width*.5,0,0),D.halfHeight.set(0,x.height*.5,0),D.halfWidth.applyMatrix4(o),D.halfHeight.applyMatrix4(o),C++}else if(x.isPointLight){let D=n.point[u];D.position.setFromMatrixPosition(x.matrixWorld),D.position.applyMatrix4(p),u++}else if(x.isHemisphereLight){let D=n.hemi[B];D.direction.setFromMatrixPosition(x.matrixWorld),D.direction.transformDirection(p),B++}}}return{setup:a,setupView:c,state:n}}function cf(i){let t=new qE(i),e=[],n=[];function r(l){h.camera=l,e.length=0,n.length=0}function s(l){e.push(l)}function o(l){n.push(l)}function a(){t.setup(e)}function c(l){t.setupView(e,l)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:h,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function WE(i){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new cf(i),t.set(r,[a])):s>=o.length?(a=new cf(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var ZE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$E=`uniform sampler2D shadow_pass;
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
}`;function tg(i,t,e){let n=new Br,r=new Ot,s=new Ot,o=new le,a=new go({depthPacking:Yl}),c=new mo,h={},l=e.maxTextureSize,f={[Kn]:Ge,[Ge]:Kn,[Je]:Je},u=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:ZE,fragmentShader:$E}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let C=new $e;C.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let B=new me(C,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ps;let A=this.type;this.render=function(M,v,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;let E=i.getRenderTarget(),g=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),S=i.state;S.setBlending(Jn),S.buffers.depth.getReversed()===!0?S.buffers.color.setClear(0,0,0,0):S.buffers.color.setClear(1,1,1,1),S.buffers.depth.setTest(!0),S.setScissorTest(!1);let F=A!==Mn&&this.type===Mn,O=A===Mn&&this.type!==Mn;for(let z=0,H=M.length;z<H;z++){let $=M[z],V=$.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);let st=V.getFrameExtents();if(r.multiply(st),s.copy(V.mapSize),(r.x>l||r.y>l)&&(r.x>l&&(s.x=Math.floor(l/st.x),r.x=s.x*st.x,V.mapSize.x=s.x),r.y>l&&(s.y=Math.floor(l/st.y),r.y=s.y*st.y,V.mapSize.y=s.y)),V.map===null||F===!0||O===!0){let vt=this.type!==Mn?{minFilter:ke,magFilter:ke}:{};V.map!==null&&V.map.dispose(),V.map=new xn(r.x,r.y,vt),V.map.texture.name=$.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let lt=V.getViewportCount();for(let vt=0;vt<lt;vt++){let Lt=V.getViewport(vt);o.set(s.x*Lt.x,s.y*Lt.y,s.x*Lt.z,s.y*Lt.w),S.viewport(o),V.updateMatrices($,vt),n=V.getFrustum(),D(v,w,V.camera,$,this.type)}V.isPointLightShadow!==!0&&this.type===Mn&&Y(V,w),V.needsUpdate=!1}A=this.type,p.needsUpdate=!1,i.setRenderTarget(E,g,P)};function Y(M,v){let w=t.update(B);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new xn(r.x,r.y)),u.uniforms.shadow_pass.value=M.map.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(v,null,w,u,B,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(v,null,w,d,B,null)}function x(M,v,w,E){let g=null,P=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)g=P;else if(g=w.isPointLight===!0?c:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let S=g.uuid,F=v.uuid,O=h[S];O===void 0&&(O={},h[S]=O);let z=O[F];z===void 0&&(z=g.clone(),O[F]=z,v.addEventListener("dispose",y)),g=z}if(g.visible=v.visible,g.wireframe=v.wireframe,E===Mn?g.side=v.shadowSide!==null?v.shadowSide:v.side:g.side=v.shadowSide!==null?v.shadowSide:f[v.side],g.alphaMap=v.alphaMap,g.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,g.map=v.map,g.clipShadows=v.clipShadows,g.clippingPlanes=v.clippingPlanes,g.clipIntersection=v.clipIntersection,g.displacementMap=v.displacementMap,g.displacementScale=v.displacementScale,g.displacementBias=v.displacementBias,g.wireframeLinewidth=v.wireframeLinewidth,g.linewidth=v.linewidth,w.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let S=i.properties.get(g);S.light=w}return g}function D(M,v,w,E,g){if(M.visible===!1)return;if(M.layers.test(v.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&g===Mn)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let F=t.update(M),O=M.material;if(Array.isArray(O)){let z=F.groups;for(let H=0,$=z.length;H<$;H++){let V=z[H],st=O[V.materialIndex];if(st&&st.visible){let lt=x(M,st,E,g);M.onBeforeShadow(i,M,v,w,F,lt,V),i.renderBufferDirect(w,null,F,lt,M,V),M.onAfterShadow(i,M,v,w,F,lt,V)}}}else if(O.visible){let z=x(M,O,E,g);M.onBeforeShadow(i,M,v,w,F,z,null),i.renderBufferDirect(w,null,F,z,M,null),M.onAfterShadow(i,M,v,w,F,z,null)}}let S=M.children;for(let F=0,O=S.length;F<O;F++)D(S[F],v,w,E,g)}function y(M){M.target.removeEventListener("dispose",y);for(let w in h){let E=h[w],g=M.target.uuid;g in E&&(E[g].dispose(),delete E[g])}}}var eg={[Mo]:yo,[_o]:Fo,[So]:Io,[Fi]:Uo,[yo]:Mo,[Fo]:_o,[Io]:So,[Uo]:Fi};function ng(i,t){function e(){let U=!1,nt=new le,rt=null,At=new le(0,0,0,0);return{setMask:function(W){rt!==W&&!U&&(i.colorMask(W,W,W,W),rt=W)},setLocked:function(W){U=W},setClear:function(W,X,pt,St,ne){ne===!0&&(W*=St,X*=St,pt*=St),nt.set(W,X,pt,St),At.equals(nt)===!1&&(i.clearColor(W,X,pt,St),At.copy(nt))},reset:function(){U=!1,rt=null,At.set(-1,0,0,0)}}}function n(){let U=!1,nt=!1,rt=null,At=null,W=null;return{setReversed:function(X){if(nt!==X){let pt=t.get("EXT_clip_control");X?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT),nt=X;let St=W;W=null,this.setClear(St)}},getReversed:function(){return nt},setTest:function(X){X?q(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(X){rt!==X&&!U&&(i.depthMask(X),rt=X)},setFunc:function(X){if(nt&&(X=eg[X]),At!==X){switch(X){case Mo:i.depthFunc(i.NEVER);break;case yo:i.depthFunc(i.ALWAYS);break;case _o:i.depthFunc(i.LESS);break;case Fi:i.depthFunc(i.LEQUAL);break;case So:i.depthFunc(i.EQUAL);break;case Uo:i.depthFunc(i.GEQUAL);break;case Fo:i.depthFunc(i.GREATER);break;case Io:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=X}},setLocked:function(X){U=X},setClear:function(X){W!==X&&(nt&&(X=1-X),i.clearDepth(X),W=X)},reset:function(){U=!1,rt=null,At=null,W=null,nt=!1}}}function r(){let U=!1,nt=null,rt=null,At=null,W=null,X=null,pt=null,St=null,ne=null;return{setTest:function(Xt){U||(Xt?q(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(Xt){nt!==Xt&&!U&&(i.stencilMask(Xt),nt=Xt)},setFunc:function(Xt,Rn,wn){(rt!==Xt||At!==Rn||W!==wn)&&(i.stencilFunc(Xt,Rn,wn),rt=Xt,At=Rn,W=wn)},setOp:function(Xt,Rn,wn){(X!==Xt||pt!==Rn||St!==wn)&&(i.stencilOp(Xt,Rn,wn),X=Xt,pt=Rn,St=wn)},setLocked:function(Xt){U=Xt},setClear:function(Xt){ne!==Xt&&(i.clearStencil(Xt),ne=Xt)},reset:function(){U=!1,nt=null,rt=null,At=null,W=null,X=null,pt=null,St=null,ne=null}}}let s=new e,o=new n,a=new r,c=new WeakMap,h=new WeakMap,l={},f={},u=new WeakMap,d=[],C=null,B=!1,p=null,A=null,Y=null,x=null,D=null,y=null,M=null,v=new yt(0,0,0),w=0,E=!1,g=null,P=null,S=null,F=null,O=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,$=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=$>=1):V.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=$>=2);let st=null,lt={},vt=i.getParameter(i.SCISSOR_BOX),Lt=i.getParameter(i.VIEWPORT),ee=new le().fromArray(vt),se=new le().fromArray(Lt);function Jt(U,nt,rt,At){let W=new Uint8Array(4),X=i.createTexture();i.bindTexture(U,X),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pt=0;pt<rt;pt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,W):i.texImage2D(nt+pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,W);return X}let J={};J[i.TEXTURE_2D]=Jt(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=Jt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=Jt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=Jt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(i.DEPTH_TEST),o.setFunc(Fi),Pt(!1),Et(Bc),q(i.CULL_FACE),oe(Jn);function q(U){l[U]!==!0&&(i.enable(U),l[U]=!0)}function ut(U){l[U]!==!1&&(i.disable(U),l[U]=!1)}function _t(U,nt){return f[U]!==nt?(i.bindFramebuffer(U,nt),f[U]=nt,U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=nt),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function Dt(U,nt){let rt=d,At=!1;if(U){rt=u.get(nt),rt===void 0&&(rt=[],u.set(nt,rt));let W=U.textures;if(rt.length!==W.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let X=0,pt=W.length;X<pt;X++)rt[X]=i.COLOR_ATTACHMENT0+X;rt.length=W.length,At=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,At=!0);At&&i.drawBuffers(rt)}function Ht(U){return C!==U?(i.useProgram(U),C=U,!0):!1}let ye={[li]:i.FUNC_ADD,[Wh]:i.FUNC_SUBTRACT,[Zh]:i.FUNC_REVERSE_SUBTRACT};ye[$h]=i.MIN,ye[tl]=i.MAX;let _={[el]:i.ZERO,[nl]:i.ONE,[il]:i.SRC_COLOR,[so]:i.SRC_ALPHA,[hl]:i.SRC_ALPHA_SATURATE,[al]:i.DST_COLOR,[sl]:i.DST_ALPHA,[rl]:i.ONE_MINUS_SRC_COLOR,[oo]:i.ONE_MINUS_SRC_ALPHA,[cl]:i.ONE_MINUS_DST_COLOR,[ol]:i.ONE_MINUS_DST_ALPHA,[ll]:i.CONSTANT_COLOR,[fl]:i.ONE_MINUS_CONSTANT_COLOR,[Al]:i.CONSTANT_ALPHA,[ul]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(U,nt,rt,At,W,X,pt,St,ne,Xt){if(U===Jn){B===!0&&(ut(i.BLEND),B=!1);return}if(B===!1&&(q(i.BLEND),B=!0),U!==qh){if(U!==p||Xt!==E){if((A!==li||D!==li)&&(i.blendEquation(i.FUNC_ADD),A=li,D=li),Xt)switch(U){case Ui:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tc:i.blendFunc(i.ONE,i.ONE);break;case Dc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Dc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}Y=null,x=null,y=null,M=null,v.set(0,0,0),w=0,p=U,E=Xt}return}W=W||nt,X=X||rt,pt=pt||At,(nt!==A||W!==D)&&(i.blendEquationSeparate(ye[nt],ye[W]),A=nt,D=W),(rt!==Y||At!==x||X!==y||pt!==M)&&(i.blendFuncSeparate(_[rt],_[At],_[X],_[pt]),Y=rt,x=At,y=X,M=pt),(St.equals(v)===!1||ne!==w)&&(i.blendColor(St.r,St.g,St.b,ne),v.copy(St),w=ne),p=U,E=!1}function Ut(U,nt){U.side===Je?ut(i.CULL_FACE):q(i.CULL_FACE);let rt=U.side===Ge;nt&&(rt=!rt),Pt(rt),U.blending===Ui&&U.transparent===!1?oe(Jn):oe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);let At=U.stencilWrite;a.setTest(At),At&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),gt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(U){g!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),g=U)}function Et(U){U!==Jh?(q(i.CULL_FACE),U!==P&&(U===Bc?i.cullFace(i.BACK):U===Xh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),P=U}function ae(U){U!==S&&(H&&i.lineWidth(U),S=U)}function gt(U,nt,rt){U?(q(i.POLYGON_OFFSET_FILL),(F!==nt||O!==rt)&&(i.polygonOffset(nt,rt),F=nt,O=rt)):ut(i.POLYGON_OFFSET_FILL)}function Qt(U){U?q(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function De(U){U===void 0&&(U=i.TEXTURE0+z-1),st!==U&&(i.activeTexture(U),st=U)}function pe(U,nt,rt){rt===void 0&&(st===null?rt=i.TEXTURE0+z-1:rt=st);let At=lt[rt];At===void 0&&(At={type:void 0,texture:void 0},lt[rt]=At),(At.type!==U||At.texture!==nt)&&(st!==rt&&(i.activeTexture(rt),st=rt),i.bindTexture(U,nt||J[U]),At.type=U,At.texture=nt)}function b(){let U=lt[st];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function m(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function L(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Tt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function mt(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(U){ee.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ee.copy(U))}function bt(U){se.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),se.copy(U))}function Bt(U,nt){let rt=h.get(nt);rt===void 0&&(rt=new WeakMap,h.set(nt,rt));let At=rt.get(U);At===void 0&&(At=i.getUniformBlockIndex(nt,U.name),rt.set(U,At))}function at(U,nt){let At=h.get(nt).get(U);c.get(nt)!==At&&(i.uniformBlockBinding(nt,At,U.__bindingPointIndex),c.set(nt,At))}function It(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},st=null,lt={},f={},u=new WeakMap,d=[],C=null,B=!1,p=null,A=null,Y=null,x=null,D=null,y=null,M=null,v=new yt(0,0,0),w=0,E=!1,g=null,P=null,S=null,F=null,O=null,ee.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:q,disable:ut,bindFramebuffer:_t,drawBuffers:Dt,useProgram:Ht,setBlending:oe,setMaterial:Ut,setFlipSided:Pt,setCullFace:Et,setLineWidth:ae,setPolygonOffset:gt,setScissorTest:Qt,activeTexture:De,bindTexture:pe,unbindTexture:b,compressedTexImage2D:m,compressedTexImage3D:L,texImage2D:Ct,texImage3D:et,updateUBOMapping:Bt,uniformBlockBinding:at,texStorage2D:it,texStorage3D:mt,texSubImage2D:k,texSubImage3D:j,compressedTexSubImage2D:K,compressedTexSubImage3D:Tt,scissor:ht,viewport:bt,reset:It}}function ig(i,t,e,n,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ot,l=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function C(b,m){return d?new OffscreenCanvas(b,m):Xr("canvas")}function B(b,m,L){let k=1,j=pe(b);if((j.width>L||j.height>L)&&(k=L/Math.max(j.width,j.height)),k<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let K=Math.floor(k*j.width),Tt=Math.floor(k*j.height);f===void 0&&(f=C(K,Tt));let it=m?C(K,Tt):f;return it.width=K,it.height=Tt,it.getContext("2d").drawImage(b,0,0,K,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+K+"x"+Tt+")."),it}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),b;return b}function p(b){return b.generateMipmaps}function A(b){i.generateMipmap(b)}function Y(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(b,m,L,k,j=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let K=m;if(m===i.RED&&(L===i.FLOAT&&(K=i.R32F),L===i.HALF_FLOAT&&(K=i.R16F),L===i.UNSIGNED_BYTE&&(K=i.R8)),m===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(K=i.R8UI),L===i.UNSIGNED_SHORT&&(K=i.R16UI),L===i.UNSIGNED_INT&&(K=i.R32UI),L===i.BYTE&&(K=i.R8I),L===i.SHORT&&(K=i.R16I),L===i.INT&&(K=i.R32I)),m===i.RG&&(L===i.FLOAT&&(K=i.RG32F),L===i.HALF_FLOAT&&(K=i.RG16F),L===i.UNSIGNED_BYTE&&(K=i.RG8)),m===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(K=i.RG8UI),L===i.UNSIGNED_SHORT&&(K=i.RG16UI),L===i.UNSIGNED_INT&&(K=i.RG32UI),L===i.BYTE&&(K=i.RG8I),L===i.SHORT&&(K=i.RG16I),L===i.INT&&(K=i.RG32I)),m===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(K=i.RGB8UI),L===i.UNSIGNED_SHORT&&(K=i.RGB16UI),L===i.UNSIGNED_INT&&(K=i.RGB32UI),L===i.BYTE&&(K=i.RGB8I),L===i.SHORT&&(K=i.RGB16I),L===i.INT&&(K=i.RGB32I)),m===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),L===i.UNSIGNED_INT&&(K=i.RGBA32UI),L===i.BYTE&&(K=i.RGBA8I),L===i.SHORT&&(K=i.RGBA16I),L===i.INT&&(K=i.RGBA32I)),m===i.RGB&&(L===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),L===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),m===i.RGBA){let Tt=j?kr:Vt.getTransfer(k);L===i.FLOAT&&(K=i.RGBA32F),L===i.HALF_FLOAT&&(K=i.RGBA16F),L===i.UNSIGNED_BYTE&&(K=Tt===jt?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function D(b,m){let L;return b?m===null||m===Ci||m===Yr?L=i.DEPTH24_STENCIL8:m===En?L=i.DEPTH32F_STENCIL8:m===vr&&(L=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):m===null||m===Ci||m===Yr?L=i.DEPTH_COMPONENT24:m===En?L=i.DEPTH_COMPONENT32F:m===vr&&(L=i.DEPTH_COMPONENT16),L}function y(b,m){return p(b)===!0||b.isFramebufferTexture&&b.minFilter!==ke&&b.minFilter!==Le?Math.log2(Math.max(m.width,m.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?m.mipmaps.length:1}function M(b){let m=b.target;m.removeEventListener("dispose",M),w(m),m.isVideoTexture&&l.delete(m)}function v(b){let m=b.target;m.removeEventListener("dispose",v),g(m)}function w(b){let m=n.get(b);if(m.__webglInit===void 0)return;let L=b.source,k=u.get(L);if(k){let j=k[m.__cacheKey];j.usedTimes--,j.usedTimes===0&&E(b),Object.keys(k).length===0&&u.delete(L)}n.remove(b)}function E(b){let m=n.get(b);i.deleteTexture(m.__webglTexture);let L=b.source,k=u.get(L);delete k[m.__cacheKey],o.memory.textures--}function g(b){let m=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(m.__webglFramebuffer[k]))for(let j=0;j<m.__webglFramebuffer[k].length;j++)i.deleteFramebuffer(m.__webglFramebuffer[k][j]);else i.deleteFramebuffer(m.__webglFramebuffer[k]);m.__webglDepthbuffer&&i.deleteRenderbuffer(m.__webglDepthbuffer[k])}else{if(Array.isArray(m.__webglFramebuffer))for(let k=0;k<m.__webglFramebuffer.length;k++)i.deleteFramebuffer(m.__webglFramebuffer[k]);else i.deleteFramebuffer(m.__webglFramebuffer);if(m.__webglDepthbuffer&&i.deleteRenderbuffer(m.__webglDepthbuffer),m.__webglMultisampledFramebuffer&&i.deleteFramebuffer(m.__webglMultisampledFramebuffer),m.__webglColorRenderbuffer)for(let k=0;k<m.__webglColorRenderbuffer.length;k++)m.__webglColorRenderbuffer[k]&&i.deleteRenderbuffer(m.__webglColorRenderbuffer[k]);m.__webglDepthRenderbuffer&&i.deleteRenderbuffer(m.__webglDepthRenderbuffer)}let L=b.textures;for(let k=0,j=L.length;k<j;k++){let K=n.get(L[k]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(L[k])}n.remove(b)}let P=0;function S(){P=0}function F(){let b=P;return b>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+r.maxTextures),P+=1,b}function O(b){let m=[];return m.push(b.wrapS),m.push(b.wrapT),m.push(b.wrapR||0),m.push(b.magFilter),m.push(b.minFilter),m.push(b.anisotropy),m.push(b.internalFormat),m.push(b.format),m.push(b.type),m.push(b.generateMipmaps),m.push(b.premultiplyAlpha),m.push(b.flipY),m.push(b.unpackAlignment),m.push(b.colorSpace),m.join()}function z(b,m){let L=n.get(b);if(b.isVideoTexture&&Qt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&L.__version!==b.version){let k=b.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(L,b,m);return}}else b.isExternalTexture&&(L.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+m)}function H(b,m){let L=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&L.__version!==b.version){J(L,b,m);return}e.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+m)}function $(b,m){let L=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&L.__version!==b.version){J(L,b,m);return}e.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+m)}function V(b,m){let L=n.get(b);if(b.version>0&&L.__version!==b.version){q(L,b,m);return}e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+m)}let st={[dr]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[ao]:i.MIRRORED_REPEAT},lt={[ke]:i.NEAREST,[vl]:i.NEAREST_MIPMAP_NEAREST,[gs]:i.NEAREST_MIPMAP_LINEAR,[Le]:i.LINEAR,[Lo]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},vt={[bl]:i.NEVER,[Ul]:i.ALWAYS,[Pl]:i.LESS,[Fc]:i.LEQUAL,[Ml]:i.EQUAL,[Sl]:i.GEQUAL,[yl]:i.GREATER,[_l]:i.NOTEQUAL};function Lt(b,m){if(m.type===En&&t.has("OES_texture_float_linear")===!1&&(m.magFilter===Le||m.magFilter===Lo||m.magFilter===gs||m.magFilter===mi||m.minFilter===Le||m.minFilter===Lo||m.minFilter===gs||m.minFilter===mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,st[m.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,st[m.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,st[m.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,lt[m.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,lt[m.minFilter]),m.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,vt[m.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(m.magFilter===ke||m.minFilter!==gs&&m.minFilter!==mi||m.type===En&&t.has("OES_texture_float_linear")===!1)return;if(m.anisotropy>1||n.get(m).__currentAnisotropy){let L=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(m.anisotropy,r.getMaxAnisotropy())),n.get(m).__currentAnisotropy=m.anisotropy}}}function ee(b,m){let L=!1;b.__webglInit===void 0&&(b.__webglInit=!0,m.addEventListener("dispose",M));let k=m.source,j=u.get(k);j===void 0&&(j={},u.set(k,j));let K=O(m);if(K!==b.__cacheKey){j[K]===void 0&&(j[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,L=!0),j[K].usedTimes++;let Tt=j[b.__cacheKey];Tt!==void 0&&(j[b.__cacheKey].usedTimes--,Tt.usedTimes===0&&E(m)),b.__cacheKey=K,b.__webglTexture=j[K].texture}return L}function se(b,m,L){return Math.floor(Math.floor(b/L)/m)}function Jt(b,m,L,k){let K=b.updateRanges;if(K.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,m.width,m.height,L,k,m.data);else{K.sort((et,ht)=>et.start-ht.start);let Tt=0;for(let et=1;et<K.length;et++){let ht=K[Tt],bt=K[et],Bt=ht.start+ht.count,at=se(bt.start,m.width,4),It=se(ht.start,m.width,4);bt.start<=Bt+1&&at===It&&se(bt.start+bt.count-1,m.width,4)===at?ht.count=Math.max(ht.count,bt.start+bt.count-ht.start):(++Tt,K[Tt]=bt)}K.length=Tt+1;let it=i.getParameter(i.UNPACK_ROW_LENGTH),mt=i.getParameter(i.UNPACK_SKIP_PIXELS),Ct=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,m.width);for(let et=0,ht=K.length;et<ht;et++){let bt=K[et],Bt=Math.floor(bt.start/4),at=Math.ceil(bt.count/4),It=Bt%m.width,U=Math.floor(Bt/m.width),nt=at,rt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,It),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),e.texSubImage2D(i.TEXTURE_2D,0,It,U,nt,rt,L,k,m.data)}b.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,it),i.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function J(b,m,L){let k=i.TEXTURE_2D;(m.isDataArrayTexture||m.isCompressedArrayTexture)&&(k=i.TEXTURE_2D_ARRAY),m.isData3DTexture&&(k=i.TEXTURE_3D);let j=ee(b,m),K=m.source;e.bindTexture(k,b.__webglTexture,i.TEXTURE0+L);let Tt=n.get(K);if(K.version!==Tt.__version||j===!0){e.activeTexture(i.TEXTURE0+L);let it=Vt.getPrimaries(Vt.workingColorSpace),mt=m.colorSpace===jn?null:Vt.getPrimaries(m.colorSpace),Ct=m.colorSpace===jn||it===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,m.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let et=B(m.image,!1,r.maxTextureSize);et=De(m,et);let ht=s.convert(m.format,m.colorSpace),bt=s.convert(m.type),Bt=x(m.internalFormat,ht,bt,m.colorSpace,m.isVideoTexture);Lt(k,m);let at,It=m.mipmaps,U=m.isVideoTexture!==!0,nt=Tt.__version===void 0||j===!0,rt=K.dataReady,At=y(m,et);if(m.isDepthTexture)Bt=D(m.format===xr,m.type),nt&&(U?e.texStorage2D(i.TEXTURE_2D,1,Bt,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,Bt,et.width,et.height,0,ht,bt,null));else if(m.isDataTexture)if(It.length>0){U&&nt&&e.texStorage2D(i.TEXTURE_2D,At,Bt,It[0].width,It[0].height);for(let W=0,X=It.length;W<X;W++)at=It[W],U?rt&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,at.width,at.height,ht,bt,at.data):e.texImage2D(i.TEXTURE_2D,W,Bt,at.width,at.height,0,ht,bt,at.data);m.generateMipmaps=!1}else U?(nt&&e.texStorage2D(i.TEXTURE_2D,At,Bt,et.width,et.height),rt&&Jt(m,et,ht,bt)):e.texImage2D(i.TEXTURE_2D,0,Bt,et.width,et.height,0,ht,bt,et.data);else if(m.isCompressedTexture)if(m.isCompressedArrayTexture){U&&nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Bt,It[0].width,It[0].height,et.depth);for(let W=0,X=It.length;W<X;W++)if(at=It[W],m.format!==an)if(ht!==null)if(U){if(rt)if(m.layerUpdates.size>0){let pt=zc(at.width,at.height,m.format,m.type);for(let St of m.layerUpdates){let ne=at.data.subarray(St*pt/at.data.BYTES_PER_ELEMENT,(St+1)*pt/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,St,at.width,at.height,1,ht,ne)}m.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,at.width,at.height,et.depth,ht,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,Bt,at.width,at.height,et.depth,0,at.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,at.width,at.height,et.depth,ht,bt,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,W,Bt,at.width,at.height,et.depth,0,ht,bt,at.data)}else{U&&nt&&e.texStorage2D(i.TEXTURE_2D,At,Bt,It[0].width,It[0].height);for(let W=0,X=It.length;W<X;W++)at=It[W],m.format!==an?ht!==null?U?rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,at.width,at.height,ht,at.data):e.compressedTexImage2D(i.TEXTURE_2D,W,Bt,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?rt&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,at.width,at.height,ht,bt,at.data):e.texImage2D(i.TEXTURE_2D,W,Bt,at.width,at.height,0,ht,bt,at.data)}else if(m.isDataArrayTexture)if(U){if(nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Bt,et.width,et.height,et.depth),rt)if(m.layerUpdates.size>0){let W=zc(et.width,et.height,m.format,m.type);for(let X of m.layerUpdates){let pt=et.data.subarray(X*W/et.data.BYTES_PER_ELEMENT,(X+1)*W/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,X,et.width,et.height,1,ht,bt,pt)}m.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,ht,bt,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Bt,et.width,et.height,et.depth,0,ht,bt,et.data);else if(m.isData3DTexture)U?(nt&&e.texStorage3D(i.TEXTURE_3D,At,Bt,et.width,et.height,et.depth),rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,ht,bt,et.data)):e.texImage3D(i.TEXTURE_3D,0,Bt,et.width,et.height,et.depth,0,ht,bt,et.data);else if(m.isFramebufferTexture){if(nt)if(U)e.texStorage2D(i.TEXTURE_2D,At,Bt,et.width,et.height);else{let W=et.width,X=et.height;for(let pt=0;pt<At;pt++)e.texImage2D(i.TEXTURE_2D,pt,Bt,W,X,0,ht,bt,null),W>>=1,X>>=1}}else if(It.length>0){if(U&&nt){let W=pe(It[0]);e.texStorage2D(i.TEXTURE_2D,At,Bt,W.width,W.height)}for(let W=0,X=It.length;W<X;W++)at=It[W],U?rt&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,ht,bt,at):e.texImage2D(i.TEXTURE_2D,W,Bt,ht,bt,at);m.generateMipmaps=!1}else if(U){if(nt){let W=pe(et);e.texStorage2D(i.TEXTURE_2D,At,Bt,W.width,W.height)}rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,bt,et)}else e.texImage2D(i.TEXTURE_2D,0,Bt,ht,bt,et);p(m)&&A(k),Tt.__version=K.version,m.onUpdate&&m.onUpdate(m)}b.__version=m.version}function q(b,m,L){if(m.image.length!==6)return;let k=ee(b,m),j=m.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+L);let K=n.get(j);if(j.version!==K.__version||k===!0){e.activeTexture(i.TEXTURE0+L);let Tt=Vt.getPrimaries(Vt.workingColorSpace),it=m.colorSpace===jn?null:Vt.getPrimaries(m.colorSpace),mt=m.colorSpace===jn||Tt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,m.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Ct=m.isCompressedTexture||m.image[0].isCompressedTexture,et=m.image[0]&&m.image[0].isDataTexture,ht=[];for(let X=0;X<6;X++)!Ct&&!et?ht[X]=B(m.image[X],!0,r.maxCubemapSize):ht[X]=et?m.image[X].image:m.image[X],ht[X]=De(m,ht[X]);let bt=ht[0],Bt=s.convert(m.format,m.colorSpace),at=s.convert(m.type),It=x(m.internalFormat,Bt,at,m.colorSpace),U=m.isVideoTexture!==!0,nt=K.__version===void 0||k===!0,rt=j.dataReady,At=y(m,bt);Lt(i.TEXTURE_CUBE_MAP,m);let W;if(Ct){U&&nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,It,bt.width,bt.height);for(let X=0;X<6;X++){W=ht[X].mipmaps;for(let pt=0;pt<W.length;pt++){let St=W[pt];m.format!==an?Bt!==null?U?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,pt,0,0,St.width,St.height,Bt,St.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,pt,It,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,pt,0,0,St.width,St.height,Bt,at,St.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,pt,It,St.width,St.height,0,Bt,at,St.data)}}}else{if(W=m.mipmaps,U&&nt){W.length>0&&At++;let X=pe(ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,It,X.width,X.height)}for(let X=0;X<6;X++)if(et){U?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,ht[X].width,ht[X].height,Bt,at,ht[X].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,It,ht[X].width,ht[X].height,0,Bt,at,ht[X].data);for(let pt=0;pt<W.length;pt++){let ne=W[pt].image[X].image;U?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,pt+1,0,0,ne.width,ne.height,Bt,at,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,pt+1,It,ne.width,ne.height,0,Bt,at,ne.data)}}else{U?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,Bt,at,ht[X]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,It,Bt,at,ht[X]);for(let pt=0;pt<W.length;pt++){let St=W[pt];U?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,pt+1,0,0,Bt,at,St.image[X]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,pt+1,It,Bt,at,St.image[X])}}}p(m)&&A(i.TEXTURE_CUBE_MAP),K.__version=j.version,m.onUpdate&&m.onUpdate(m)}b.__version=m.version}function ut(b,m,L,k,j,K){let Tt=s.convert(L.format,L.colorSpace),it=s.convert(L.type),mt=x(L.internalFormat,Tt,it,L.colorSpace),Ct=n.get(m),et=n.get(L);if(et.__renderTarget=m,!Ct.__hasExternalTextures){let ht=Math.max(1,m.width>>K),bt=Math.max(1,m.height>>K);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,K,mt,ht,bt,m.depth,0,Tt,it,null):e.texImage2D(j,K,mt,ht,bt,0,Tt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),gt(m)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,k,j,et.__webglTexture,0,ae(m)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,k,j,et.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(b,m,L){if(i.bindRenderbuffer(i.RENDERBUFFER,b),m.depthBuffer){let k=m.depthTexture,j=k&&k.isDepthTexture?k.type:null,K=D(m.stencilBuffer,j),Tt=m.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=ae(m);gt(m)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it,K,m.width,m.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,it,K,m.width,m.height):i.renderbufferStorage(i.RENDERBUFFER,K,m.width,m.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,b)}else{let k=m.textures;for(let j=0;j<k.length;j++){let K=k[j],Tt=s.convert(K.format,K.colorSpace),it=s.convert(K.type),mt=x(K.internalFormat,Tt,it,K.colorSpace),Ct=ae(m);L&&gt(m)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,mt,m.width,m.height):gt(m)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct,mt,m.width,m.height):i.renderbufferStorage(i.RENDERBUFFER,mt,m.width,m.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(b,m){if(m&&m.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(m.depthTexture&&m.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let k=n.get(m.depthTexture);k.__renderTarget=m,(!k.__webglTexture||m.depthTexture.image.width!==m.width||m.depthTexture.image.height!==m.height)&&(m.depthTexture.image.width=m.width,m.depthTexture.image.height=m.height,m.depthTexture.needsUpdate=!0),z(m.depthTexture,0);let j=k.__webglTexture,K=ae(m);if(m.depthTexture.format===pr)gt(m)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(m.depthTexture.format===xr)gt(m)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Ht(b){let m=n.get(b),L=b.isWebGLCubeRenderTarget===!0;if(m.__boundDepthTexture!==b.depthTexture){let k=b.depthTexture;if(m.__depthDisposeCallback&&m.__depthDisposeCallback(),k){let j=()=>{delete m.__boundDepthTexture,delete m.__depthDisposeCallback,k.removeEventListener("dispose",j)};k.addEventListener("dispose",j),m.__depthDisposeCallback=j}m.__boundDepthTexture=k}if(b.depthTexture&&!m.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");let k=b.texture.mipmaps;k&&k.length>0?Dt(m.__webglFramebuffer[0],b):Dt(m.__webglFramebuffer,b)}else if(L){m.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(e.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer[k]),m.__webglDepthbuffer[k]===void 0)m.__webglDepthbuffer[k]=i.createRenderbuffer(),_t(m.__webglDepthbuffer[k],b,!1);else{let j=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=m.__webglDepthbuffer[k];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,K)}}else{let k=b.texture.mipmaps;if(k&&k.length>0?e.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer),m.__webglDepthbuffer===void 0)m.__webglDepthbuffer=i.createRenderbuffer(),_t(m.__webglDepthbuffer,b,!1);else{let j=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=m.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,K)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(b,m,L){let k=n.get(b);m!==void 0&&ut(k.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&Ht(b)}function _(b){let m=b.texture,L=n.get(b),k=n.get(m);b.addEventListener("dispose",v);let j=b.textures,K=b.isWebGLCubeRenderTarget===!0,Tt=j.length>1;if(Tt||(k.__webglTexture===void 0&&(k.__webglTexture=i.createTexture()),k.__version=m.version,o.memory.textures++),K){L.__webglFramebuffer=[];for(let it=0;it<6;it++)if(m.mipmaps&&m.mipmaps.length>0){L.__webglFramebuffer[it]=[];for(let mt=0;mt<m.mipmaps.length;mt++)L.__webglFramebuffer[it][mt]=i.createFramebuffer()}else L.__webglFramebuffer[it]=i.createFramebuffer()}else{if(m.mipmaps&&m.mipmaps.length>0){L.__webglFramebuffer=[];for(let it=0;it<m.mipmaps.length;it++)L.__webglFramebuffer[it]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let it=0,mt=j.length;it<mt;it++){let Ct=n.get(j[it]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(b.samples>0&&gt(b)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let it=0;it<j.length;it++){let mt=j[it];L.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[it]);let Ct=s.convert(mt.format,mt.colorSpace),et=s.convert(mt.type),ht=x(mt.internalFormat,Ct,et,mt.colorSpace,b.isXRRenderTarget===!0),bt=ae(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,ht,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,L.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),_t(L.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture),Lt(i.TEXTURE_CUBE_MAP,m);for(let it=0;it<6;it++)if(m.mipmaps&&m.mipmaps.length>0)for(let mt=0;mt<m.mipmaps.length;mt++)ut(L.__webglFramebuffer[it][mt],b,m,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,mt);else ut(L.__webglFramebuffer[it],b,m,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);p(m)&&A(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let it=0,mt=j.length;it<mt;it++){let Ct=j[it],et=n.get(Ct),ht=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ht=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,et.__webglTexture),Lt(ht,Ct),ut(L.__webglFramebuffer,b,Ct,i.COLOR_ATTACHMENT0+it,ht,0),p(Ct)&&A(ht)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(it=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,k.__webglTexture),Lt(it,m),m.mipmaps&&m.mipmaps.length>0)for(let mt=0;mt<m.mipmaps.length;mt++)ut(L.__webglFramebuffer[mt],b,m,i.COLOR_ATTACHMENT0,it,mt);else ut(L.__webglFramebuffer,b,m,i.COLOR_ATTACHMENT0,it,0);p(m)&&A(it),e.unbindTexture()}b.depthBuffer&&Ht(b)}function oe(b){let m=b.textures;for(let L=0,k=m.length;L<k;L++){let j=m[L];if(p(j)){let K=Y(b),Tt=n.get(j).__webglTexture;e.bindTexture(K,Tt),A(K),e.unbindTexture()}}}let Ut=[],Pt=[];function Et(b){if(b.samples>0){if(gt(b)===!1){let m=b.textures,L=b.width,k=b.height,j=i.COLOR_BUFFER_BIT,K=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(b),it=m.length>1;if(it)for(let Ct=0;Ct<m.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer);let mt=b.texture.mipmaps;mt&&mt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Ct=0;Ct<m.length;Ct++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Ct]);let et=n.get(m[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,et,0)}i.blitFramebuffer(0,0,L,k,0,0,L,k,j,i.NEAREST),c===!0&&(Ut.length=0,Pt.length=0,Ut.push(i.COLOR_ATTACHMENT0+Ct),b.depthBuffer&&b.resolveDepthBuffer===!1&&(Ut.push(K),Pt.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Pt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ut))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let Ct=0;Ct<m.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Ct]);let et=n.get(m[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&c){let m=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[m])}}}function ae(b){return Math.min(r.maxSamples,b.samples)}function gt(b){let m=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&m.__useRenderToTexture!==!1}function Qt(b){let m=o.render.frame;l.get(b)!==m&&(l.set(b,m),b.update())}function De(b,m){let L=b.colorSpace,k=b.format,j=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||L!==Ii&&L!==jn&&(Vt.getTransfer(L)===jt?(k!==an||j!==pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),m}function pe(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(h.width=b.naturalWidth||b.width,h.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(h.width=b.displayWidth,h.height=b.displayHeight):(h.width=b.width,h.height=b.height),h}this.allocateTextureUnit=F,this.resetTextureUnits=S,this.setTexture2D=z,this.setTexture2DArray=H,this.setTexture3D=$,this.setTextureCube=V,this.rebindTextures=ye,this.setupRenderTarget=_,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=gt}function rg(i,t){function e(n,r=jn){let s,o=Vt.getTransfer(r);if(n===pn)return i.UNSIGNED_BYTE;if(n===No)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Go)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xc)return i.BYTE;if(n===bc)return i.SHORT;if(n===vr)return i.UNSIGNED_SHORT;if(n===zo)return i.INT;if(n===Ci)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===wr)return i.HALF_FLOAT;if(n===yc)return i.ALPHA;if(n===_c)return i.RGB;if(n===an)return i.RGBA;if(n===pr)return i.DEPTH_COMPONENT;if(n===xr)return i.DEPTH_STENCIL;if(n===Ni)return i.RED;if(n===Ho)return i.RED_INTEGER;if(n===Sc)return i.RG;if(n===Vo)return i.RG_INTEGER;if(n===Ko)return i.RGBA_INTEGER;if(n===ms||n===Cs||n===Bs||n===Ts)if(o===jt)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ms)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Bs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ts)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ms)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Bs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ts)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ko||n===Jo||n===Xo||n===jo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ko)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qo||n===Wo||n===Zo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===qo||n===Wo)return o===jt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Zo)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$o||n===ta||n===ea||n===na||n===ia||n===ra||n===sa||n===oa||n===aa||n===ca||n===ha||n===la||n===fa||n===Aa)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===$o)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ta)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ea)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===na)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ia)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ra)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sa)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oa)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===aa)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ca)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ha)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===la)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fa)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Aa)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ua||n===da||n===pa)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===ua)return o===jt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===da)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ea||n===ga||n===ma||n===Ca)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ea)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ga)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ma)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ca)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var sg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,og=`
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

}`,$c=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new os(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new tn({vertexShader:sg,fragmentShader:og,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new Pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},th=class extends kn{constructor(t,e){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,h=null,l=null,f=null,u=null,d=null,C=null,B=typeof XRWebGLBinding<"u",p=new $c,A={},Y=e.getContextAttributes(),x=null,D=null,y=[],M=[],v=new Ot,w=null,E=new Ue;E.viewport=new le;let g=new Ue;g.viewport=new le;let P=[E,g],S=new Po,F=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let q=y[J];return q===void 0&&(q=new Cr,y[J]=q),q.getTargetRaySpace()},this.getControllerGrip=function(J){let q=y[J];return q===void 0&&(q=new Cr,y[J]=q),q.getGripSpace()},this.getHand=function(J){let q=y[J];return q===void 0&&(q=new Cr,y[J]=q),q.getHandSpace()};function z(J){let q=M.indexOf(J.inputSource);if(q===-1)return;let ut=y[q];ut!==void 0&&(ut.update(J.inputSource,J.frame,h||o),ut.dispatchEvent({type:J.type,data:J.inputSource}))}function H(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",$);for(let J=0;J<y.length;J++){let q=M[J];q!==null&&(M[J]=null,y[J].disconnect(q))}F=null,O=null,p.reset();for(let J in A)delete A[J];t.setRenderTarget(x),d=null,u=null,f=null,r=null,D=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(v.width,v.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(J){h=J},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&B&&(f=new XRWebGLBinding(r,e)),f},this.getFrame=function(){return C},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(x=t.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",H),r.addEventListener("inputsourceschange",$),Y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(v),B&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,_t=null,Dt=null;Y.depth&&(Dt=Y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=Y.stencil?xr:pr,_t=Y.stencil?Yr:Ci);let Ht={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(Ht),r.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),D=new xn(u.textureWidth,u.textureHeight,{format:an,type:pn,depthTexture:new ss(u.textureWidth,u.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:Y.stencil,colorSpace:t.outputColorSpace,samples:Y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let ut={antialias:Y.antialias,alpha:!0,depth:Y.depth,stencil:Y.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,ut),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),D=new xn(d.framebufferWidth,d.framebufferHeight,{format:an,type:pn,colorSpace:t.outputColorSpace,stencilBuffer:Y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await r.requestReferenceSpace(a),Jt.setContext(r),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function $(J){for(let q=0;q<J.removed.length;q++){let ut=J.removed[q],_t=M.indexOf(ut);_t>=0&&(M[_t]=null,y[_t].disconnect(ut))}for(let q=0;q<J.added.length;q++){let ut=J.added[q],_t=M.indexOf(ut);if(_t===-1){for(let Ht=0;Ht<y.length;Ht++)if(Ht>=M.length){M.push(ut),_t=Ht;break}else if(M[Ht]===null){M[Ht]=ut,_t=Ht;break}if(_t===-1)break}let Dt=y[_t];Dt&&Dt.connect(ut)}}let V=new R,st=new R;function lt(J,q,ut){V.setFromMatrixPosition(q.matrixWorld),st.setFromMatrixPosition(ut.matrixWorld);let _t=V.distanceTo(st),Dt=q.projectionMatrix.elements,Ht=ut.projectionMatrix.elements,ye=Dt[14]/(Dt[10]-1),_=Dt[14]/(Dt[10]+1),oe=(Dt[9]+1)/Dt[5],Ut=(Dt[9]-1)/Dt[5],Pt=(Dt[8]-1)/Dt[0],Et=(Ht[8]+1)/Ht[0],ae=ye*Pt,gt=ye*Et,Qt=_t/(-Pt+Et),De=Qt*-Pt;if(q.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(De),J.translateZ(Qt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Dt[10]===-1)J.projectionMatrix.copy(q.projectionMatrix),J.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let pe=ye+Qt,b=_+Qt,m=ae-De,L=gt+(_t-De),k=oe*_/b*pe,j=Ut*_/b*pe;J.projectionMatrix.makePerspective(m,L,k,j,pe,b),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function vt(J,q){q===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(q.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let q=J.near,ut=J.far;p.texture!==null&&(p.depthNear>0&&(q=p.depthNear),p.depthFar>0&&(ut=p.depthFar)),S.near=g.near=E.near=q,S.far=g.far=E.far=ut,(F!==S.near||O!==S.far)&&(r.updateRenderState({depthNear:S.near,depthFar:S.far}),F=S.near,O=S.far),S.layers.mask=J.layers.mask|6,E.layers.mask=S.layers.mask&3,g.layers.mask=S.layers.mask&5;let _t=J.parent,Dt=S.cameras;vt(S,_t);for(let Ht=0;Ht<Dt.length;Ht++)vt(Dt[Ht],_t);Dt.length===2?lt(S,E,g):S.projectionMatrix.copy(E.projectionMatrix),Lt(J,S,_t)};function Lt(J,q,ut){ut===null?J.matrix.copy(q.matrixWorld):(J.matrix.copy(ut.matrixWorld),J.matrix.invert(),J.matrix.multiply(q.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(q.projectionMatrix),J.projectionMatrixInverse.copy(q.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ho*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(J){c=J,u!==null&&(u.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(S)},this.getCameraTexture=function(J){return A[J]};let ee=null;function se(J,q){if(l=q.getViewerPose(h||o),C=q,l!==null){let ut=l.views;d!==null&&(t.setRenderTargetFramebuffer(D,d.framebuffer),t.setRenderTarget(D));let _t=!1;ut.length!==S.cameras.length&&(S.cameras.length=0,_t=!0);for(let _=0;_<ut.length;_++){let oe=ut[_],Ut=null;if(d!==null)Ut=d.getViewport(oe);else{let Et=f.getViewSubImage(u,oe);Ut=Et.viewport,_===0&&(t.setRenderTargetTextures(D,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(D))}let Pt=P[_];Pt===void 0&&(Pt=new Ue,Pt.layers.enable(_),Pt.viewport=new le,P[_]=Pt),Pt.matrix.fromArray(oe.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(oe.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),_===0&&(S.matrix.copy(Pt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),_t===!0&&S.cameras.push(Pt)}let Dt=r.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&B){f=n.getBinding();let _=f.getDepthInformation(ut[0]);_&&_.isValid&&_.texture&&p.init(_,r.renderState)}if(Dt&&Dt.includes("camera-access")&&B){t.state.unbindTexture(),f=n.getBinding();for(let _=0;_<ut.length;_++){let oe=ut[_].camera;if(oe){let Ut=A[oe];Ut||(Ut=new os,A[oe]=Ut);let Pt=f.getCameraImage(oe);Ut.sourceTexture=Pt}}}}for(let ut=0;ut<y.length;ut++){let _t=M[ut],Dt=y[ut];_t!==null&&Dt!==void 0&&Dt.update(_t,q,h||o)}ee&&ee(J,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),C=null}let Jt=new hf;Jt.setAnimationLoop(se),this.setAnimationLoop=function(J){ee=J},this.dispose=function(){}}},Vi=new Ne,ag=new qt;function cg(i,t){function e(p,A){p.matrixAutoUpdate===!0&&p.updateMatrix(),A.value.copy(p.matrix)}function n(p,A){A.color.getRGB(p.fogColor.value,Rc(i)),A.isFog?(p.fogNear.value=A.near,p.fogFar.value=A.far):A.isFogExp2&&(p.fogDensity.value=A.density)}function r(p,A,Y,x,D){A.isMeshBasicMaterial||A.isMeshLambertMaterial?s(p,A):A.isMeshToonMaterial?(s(p,A),f(p,A)):A.isMeshPhongMaterial?(s(p,A),l(p,A)):A.isMeshStandardMaterial?(s(p,A),u(p,A),A.isMeshPhysicalMaterial&&d(p,A,D)):A.isMeshMatcapMaterial?(s(p,A),C(p,A)):A.isMeshDepthMaterial?s(p,A):A.isMeshDistanceMaterial?(s(p,A),B(p,A)):A.isMeshNormalMaterial?s(p,A):A.isLineBasicMaterial?(o(p,A),A.isLineDashedMaterial&&a(p,A)):A.isPointsMaterial?c(p,A,Y,x):A.isSpriteMaterial?h(p,A):A.isShadowMaterial?(p.color.value.copy(A.color),p.opacity.value=A.opacity):A.isShaderMaterial&&(A.uniformsNeedUpdate=!1)}function s(p,A){p.opacity.value=A.opacity,A.color&&p.diffuse.value.copy(A.color),A.emissive&&p.emissive.value.copy(A.emissive).multiplyScalar(A.emissiveIntensity),A.map&&(p.map.value=A.map,e(A.map,p.mapTransform)),A.alphaMap&&(p.alphaMap.value=A.alphaMap,e(A.alphaMap,p.alphaMapTransform)),A.bumpMap&&(p.bumpMap.value=A.bumpMap,e(A.bumpMap,p.bumpMapTransform),p.bumpScale.value=A.bumpScale,A.side===Ge&&(p.bumpScale.value*=-1)),A.normalMap&&(p.normalMap.value=A.normalMap,e(A.normalMap,p.normalMapTransform),p.normalScale.value.copy(A.normalScale),A.side===Ge&&p.normalScale.value.negate()),A.displacementMap&&(p.displacementMap.value=A.displacementMap,e(A.displacementMap,p.displacementMapTransform),p.displacementScale.value=A.displacementScale,p.displacementBias.value=A.displacementBias),A.emissiveMap&&(p.emissiveMap.value=A.emissiveMap,e(A.emissiveMap,p.emissiveMapTransform)),A.specularMap&&(p.specularMap.value=A.specularMap,e(A.specularMap,p.specularMapTransform)),A.alphaTest>0&&(p.alphaTest.value=A.alphaTest);let Y=t.get(A),x=Y.envMap,D=Y.envMapRotation;x&&(p.envMap.value=x,Vi.copy(D),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),p.envMapRotation.value.setFromMatrix4(ag.makeRotationFromEuler(Vi)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=A.reflectivity,p.ior.value=A.ior,p.refractionRatio.value=A.refractionRatio),A.lightMap&&(p.lightMap.value=A.lightMap,p.lightMapIntensity.value=A.lightMapIntensity,e(A.lightMap,p.lightMapTransform)),A.aoMap&&(p.aoMap.value=A.aoMap,p.aoMapIntensity.value=A.aoMapIntensity,e(A.aoMap,p.aoMapTransform))}function o(p,A){p.diffuse.value.copy(A.color),p.opacity.value=A.opacity,A.map&&(p.map.value=A.map,e(A.map,p.mapTransform))}function a(p,A){p.dashSize.value=A.dashSize,p.totalSize.value=A.dashSize+A.gapSize,p.scale.value=A.scale}function c(p,A,Y,x){p.diffuse.value.copy(A.color),p.opacity.value=A.opacity,p.size.value=A.size*Y,p.scale.value=x*.5,A.map&&(p.map.value=A.map,e(A.map,p.uvTransform)),A.alphaMap&&(p.alphaMap.value=A.alphaMap,e(A.alphaMap,p.alphaMapTransform)),A.alphaTest>0&&(p.alphaTest.value=A.alphaTest)}function h(p,A){p.diffuse.value.copy(A.color),p.opacity.value=A.opacity,p.rotation.value=A.rotation,A.map&&(p.map.value=A.map,e(A.map,p.mapTransform)),A.alphaMap&&(p.alphaMap.value=A.alphaMap,e(A.alphaMap,p.alphaMapTransform)),A.alphaTest>0&&(p.alphaTest.value=A.alphaTest)}function l(p,A){p.specular.value.copy(A.specular),p.shininess.value=Math.max(A.shininess,1e-4)}function f(p,A){A.gradientMap&&(p.gradientMap.value=A.gradientMap)}function u(p,A){p.metalness.value=A.metalness,A.metalnessMap&&(p.metalnessMap.value=A.metalnessMap,e(A.metalnessMap,p.metalnessMapTransform)),p.roughness.value=A.roughness,A.roughnessMap&&(p.roughnessMap.value=A.roughnessMap,e(A.roughnessMap,p.roughnessMapTransform)),A.envMap&&(p.envMapIntensity.value=A.envMapIntensity)}function d(p,A,Y){p.ior.value=A.ior,A.sheen>0&&(p.sheenColor.value.copy(A.sheenColor).multiplyScalar(A.sheen),p.sheenRoughness.value=A.sheenRoughness,A.sheenColorMap&&(p.sheenColorMap.value=A.sheenColorMap,e(A.sheenColorMap,p.sheenColorMapTransform)),A.sheenRoughnessMap&&(p.sheenRoughnessMap.value=A.sheenRoughnessMap,e(A.sheenRoughnessMap,p.sheenRoughnessMapTransform))),A.clearcoat>0&&(p.clearcoat.value=A.clearcoat,p.clearcoatRoughness.value=A.clearcoatRoughness,A.clearcoatMap&&(p.clearcoatMap.value=A.clearcoatMap,e(A.clearcoatMap,p.clearcoatMapTransform)),A.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=A.clearcoatRoughnessMap,e(A.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),A.clearcoatNormalMap&&(p.clearcoatNormalMap.value=A.clearcoatNormalMap,e(A.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(A.clearcoatNormalScale),A.side===Ge&&p.clearcoatNormalScale.value.negate())),A.dispersion>0&&(p.dispersion.value=A.dispersion),A.iridescence>0&&(p.iridescence.value=A.iridescence,p.iridescenceIOR.value=A.iridescenceIOR,p.iridescenceThicknessMinimum.value=A.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=A.iridescenceThicknessRange[1],A.iridescenceMap&&(p.iridescenceMap.value=A.iridescenceMap,e(A.iridescenceMap,p.iridescenceMapTransform)),A.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=A.iridescenceThicknessMap,e(A.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),A.transmission>0&&(p.transmission.value=A.transmission,p.transmissionSamplerMap.value=Y.texture,p.transmissionSamplerSize.value.set(Y.width,Y.height),A.transmissionMap&&(p.transmissionMap.value=A.transmissionMap,e(A.transmissionMap,p.transmissionMapTransform)),p.thickness.value=A.thickness,A.thicknessMap&&(p.thicknessMap.value=A.thicknessMap,e(A.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=A.attenuationDistance,p.attenuationColor.value.copy(A.attenuationColor)),A.anisotropy>0&&(p.anisotropyVector.value.set(A.anisotropy*Math.cos(A.anisotropyRotation),A.anisotropy*Math.sin(A.anisotropyRotation)),A.anisotropyMap&&(p.anisotropyMap.value=A.anisotropyMap,e(A.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=A.specularIntensity,p.specularColor.value.copy(A.specularColor),A.specularColorMap&&(p.specularColorMap.value=A.specularColorMap,e(A.specularColorMap,p.specularColorMapTransform)),A.specularIntensityMap&&(p.specularIntensityMap.value=A.specularIntensityMap,e(A.specularIntensityMap,p.specularIntensityMapTransform))}function C(p,A){A.matcap&&(p.matcap.value=A.matcap)}function B(p,A){let Y=t.get(A).light;p.referencePosition.value.setFromMatrixPosition(Y.matrixWorld),p.nearDistance.value=Y.shadow.camera.near,p.farDistance.value=Y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function hg(i,t,e,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(Y,x){let D=x.program;n.uniformBlockBinding(Y,D)}function h(Y,x){let D=r[Y.id];D===void 0&&(C(Y),D=l(Y),r[Y.id]=D,Y.addEventListener("dispose",p));let y=x.program;n.updateUBOMapping(Y,y);let M=t.render.frame;s[Y.id]!==M&&(u(Y),s[Y.id]=M)}function l(Y){let x=f();Y.__bindingPointIndex=x;let D=i.createBuffer(),y=Y.__size,M=Y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,D),i.bufferData(i.UNIFORM_BUFFER,y,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,D),D}function f(){for(let Y=0;Y<a;Y++)if(o.indexOf(Y)===-1)return o.push(Y),Y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(Y){let x=r[Y.id],D=Y.uniforms,y=Y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let M=0,v=D.length;M<v;M++){let w=Array.isArray(D[M])?D[M]:[D[M]];for(let E=0,g=w.length;E<g;E++){let P=w[E];if(d(P,M,E,y)===!0){let S=P.__offset,F=Array.isArray(P.value)?P.value:[P.value],O=0;for(let z=0;z<F.length;z++){let H=F[z],$=B(H);typeof H=="number"||typeof H=="boolean"?(P.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,S+O,P.__data)):H.isMatrix3?(P.__data[0]=H.elements[0],P.__data[1]=H.elements[1],P.__data[2]=H.elements[2],P.__data[3]=0,P.__data[4]=H.elements[3],P.__data[5]=H.elements[4],P.__data[6]=H.elements[5],P.__data[7]=0,P.__data[8]=H.elements[6],P.__data[9]=H.elements[7],P.__data[10]=H.elements[8],P.__data[11]=0):(H.toArray(P.__data,O),O+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,S,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(Y,x,D,y){let M=Y.value,v=x+"_"+D;if(y[v]===void 0)return typeof M=="number"||typeof M=="boolean"?y[v]=M:y[v]=M.clone(),!0;{let w=y[v];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return y[v]=M,!0}else if(w.equals(M)===!1)return w.copy(M),!0}return!1}function C(Y){let x=Y.uniforms,D=0,y=16;for(let v=0,w=x.length;v<w;v++){let E=Array.isArray(x[v])?x[v]:[x[v]];for(let g=0,P=E.length;g<P;g++){let S=E[g],F=Array.isArray(S.value)?S.value:[S.value];for(let O=0,z=F.length;O<z;O++){let H=F[O],$=B(H),V=D%y,st=V%$.boundary,lt=V+st;D+=st,lt!==0&&y-lt<$.storage&&(D+=y-lt),S.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),S.__offset=D,D+=$.storage}}}let M=D%y;return M>0&&(D+=y-M),Y.__size=D,Y.__cache={},this}function B(Y){let x={boundary:0,storage:0};return typeof Y=="number"||typeof Y=="boolean"?(x.boundary=4,x.storage=4):Y.isVector2?(x.boundary=8,x.storage=8):Y.isVector3||Y.isColor?(x.boundary=16,x.storage=12):Y.isVector4?(x.boundary=16,x.storage=16):Y.isMatrix3?(x.boundary=48,x.storage=48):Y.isMatrix4?(x.boundary=64,x.storage=64):Y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",Y),x}function p(Y){let x=Y.target;x.removeEventListener("dispose",p);let D=o.indexOf(x.__bindingPointIndex);o.splice(D,1),i.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function A(){for(let Y in r)i.deleteBuffer(r[Y]);o=[],r={},s={}}return{bind:c,update:h,dispose:A}}var wa=class{constructor(t={}){let{canvas:e=Fl(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let C=new Uint32Array(4),B=new Int32Array(4),p=null,A=null,Y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,y=!1;this._outputColorSpace=Oe;let M=0,v=0,w=null,E=-1,g=null,P=new le,S=new le,F=null,O=new yt(0),z=0,H=e.width,$=e.height,V=1,st=null,lt=null,vt=new le(0,0,H,$),Lt=new le(0,0,H,$),ee=!1,se=new Br,Jt=!1,J=!1,q=new qt,ut=new R,_t=new le,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ht=!1;function ye(){return w===null?V:1}let _=n;function oe(T,I){return e.getContext(T,I)}try{let T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:l,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",W,!1),_===null){let I="webgl2";if(_=oe(I,T),_===null)throw oe(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Ut,Pt,Et,ae,gt,Qt,De,pe,b,m,L,k,j,K,Tt,it,mt,Ct,et,ht,bt,Bt,at,It;function U(){Ut=new bp(_),Ut.init(),Bt=new rg(_,Ut),Pt=new Bp(_,Ut,t,Bt),Et=new ng(_,Ut),Pt.reversedDepthBuffer&&u&&Et.buffers.depth.setReversed(!0),ae=new yp(_),gt=new HE,Qt=new ig(_,Ut,Et,gt,Pt,Bt,ae),De=new Dp(D),pe=new xp(D),b=new QA(_),at=new mp(_,b),m=new Pp(_,b,ae,at),L=new Sp(_,m,b,ae),et=new _p(_,Pt,Qt),it=new Tp(gt),k=new GE(D,De,pe,Ut,Pt,at,it),j=new cg(D,gt),K=new KE,Tt=new WE(Ut),Ct=new gp(D,De,pe,Et,L,d,c),mt=new tg(D,L,Pt),It=new hg(_,ae,Pt,Et),ht=new Cp(_,Ut,ae),bt=new Mp(_,Ut,ae),ae.programs=k.programs,D.capabilities=Pt,D.extensions=Ut,D.properties=gt,D.renderLists=K,D.shadowMap=mt,D.state=Et,D.info=ae}U();let nt=new th(D,_);this.xr=nt,this.getContext=function(){return _},this.getContextAttributes=function(){return _.getContextAttributes()},this.forceContextLoss=function(){let T=Ut.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ut.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(T){T!==void 0&&(V=T,this.setSize(H,$,!1))},this.getSize=function(T){return T.set(H,$)},this.setSize=function(T,I,N=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=T,$=I,e.width=Math.floor(T*V),e.height=Math.floor(I*V),N===!0&&(e.style.width=T+"px",e.style.height=I+"px"),this.setViewport(0,0,T,I)},this.getDrawingBufferSize=function(T){return T.set(H*V,$*V).floor()},this.setDrawingBufferSize=function(T,I,N){H=T,$=I,V=N,e.width=Math.floor(T*N),e.height=Math.floor(I*N),this.setViewport(0,0,T,I)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(vt)},this.setViewport=function(T,I,N,G){T.isVector4?vt.set(T.x,T.y,T.z,T.w):vt.set(T,I,N,G),Et.viewport(P.copy(vt).multiplyScalar(V).round())},this.getScissor=function(T){return T.copy(Lt)},this.setScissor=function(T,I,N,G){T.isVector4?Lt.set(T.x,T.y,T.z,T.w):Lt.set(T,I,N,G),Et.scissor(S.copy(Lt).multiplyScalar(V).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(T){Et.setScissorTest(ee=T)},this.setOpaqueSort=function(T){st=T},this.setTransparentSort=function(T){lt=T},this.getClearColor=function(T){return T.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(T=!0,I=!0,N=!0){let G=0;if(T){let Q=!1;if(w!==null){let tt=w.texture.format;Q=tt===Ko||tt===Vo||tt===Ho}if(Q){let tt=w.texture.type,ct=tt===pn||tt===Ci||tt===vr||tt===Yr||tt===No||tt===Go,dt=Ct.getClearColor(),ft=Ct.getClearAlpha(),xt=dt.r,Mt=dt.g,wt=dt.b;ct?(C[0]=xt,C[1]=Mt,C[2]=wt,C[3]=ft,_.clearBufferuiv(_.COLOR,0,C)):(B[0]=xt,B[1]=Mt,B[2]=wt,B[3]=ft,_.clearBufferiv(_.COLOR,0,B))}else G|=_.COLOR_BUFFER_BIT}I&&(G|=_.DEPTH_BUFFER_BIT),N&&(G|=_.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),_.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",W,!1),Ct.dispose(),K.dispose(),Tt.dispose(),gt.dispose(),De.dispose(),pe.dispose(),L.dispose(),at.dispose(),It.dispose(),k.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",wn),nt.removeEventListener("sessionend",mh),xi.stop()};function rt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let T=ae.autoReset,I=mt.enabled,N=mt.autoUpdate,G=mt.needsUpdate,Q=mt.type;U(),ae.autoReset=T,mt.enabled=I,mt.autoUpdate=N,mt.needsUpdate=G,mt.type=Q}function W(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function X(T){let I=T.target;I.removeEventListener("dispose",X),pt(I)}function pt(T){St(T),gt.remove(T)}function St(T){let I=gt.get(T).programs;I!==void 0&&(I.forEach(function(N){k.releaseProgram(N)}),T.isShaderMaterial&&k.releaseShaderCache(T))}this.renderBufferDirect=function(T,I,N,G,Q,tt){I===null&&(I=Dt);let ct=Q.isMesh&&Q.matrixWorld.determinant()<0,dt=qf(T,I,N,G,Q);Et.setMaterial(G,ct);let ft=N.index,xt=1;if(G.wireframe===!0){if(ft=m.getWireframeAttribute(N),ft===void 0)return;xt=2}let Mt=N.drawRange,wt=N.attributes.position,zt=Mt.start*xt,Wt=(Mt.start+Mt.count)*xt;tt!==null&&(zt=Math.max(zt,tt.start*xt),Wt=Math.min(Wt,(tt.start+tt.count)*xt)),ft!==null?(zt=Math.max(zt,0),Wt=Math.min(Wt,ft.count)):wt!=null&&(zt=Math.max(zt,0),Wt=Math.min(Wt,wt.count));let Ae=Wt-zt;if(Ae<0||Ae===1/0)return;at.setup(Q,G,dt,N,ft);let ie,Zt=ht;if(ft!==null&&(ie=b.get(ft),Zt=bt,Zt.setIndex(ie)),Q.isMesh)G.wireframe===!0?(Et.setLineWidth(G.wireframeLinewidth*ye()),Zt.setMode(_.LINES)):Zt.setMode(_.TRIANGLES);else if(Q.isLine){let Yt=G.linewidth;Yt===void 0&&(Yt=1),Et.setLineWidth(Yt*ye()),Q.isLineSegments?Zt.setMode(_.LINES):Q.isLineLoop?Zt.setMode(_.LINE_LOOP):Zt.setMode(_.LINE_STRIP)}else Q.isPoints?Zt.setMode(_.POINTS):Q.isSprite&&Zt.setMode(_.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)Er("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Zt.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(Ut.get("WEBGL_multi_draw"))Zt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Yt=Q._multiDrawStarts,ce=Q._multiDrawCounts,Kt=Q._multiDrawCount,Xe=ft?b.get(ft).bytesPerElement:1,$i=gt.get(G).currentProgram.getUniforms();for(let je=0;je<Kt;je++)$i.setValue(_,"_gl_DrawID",je),Zt.render(Yt[je]/Xe,ce[je])}else if(Q.isInstancedMesh)Zt.renderInstances(zt,Ae,Q.count);else if(N.isInstancedBufferGeometry){let Yt=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,ce=Math.min(N.instanceCount,Yt);Zt.renderInstances(zt,Ae,ce)}else Zt.render(zt,Ae)};function ne(T,I,N){T.transparent===!0&&T.side===Je&&T.forceSinglePass===!1?(T.side=Ge,T.needsUpdate=!0,Os(T,I,N),T.side=Kn,T.needsUpdate=!0,Os(T,I,N),T.side=Je):Os(T,I,N)}this.compile=function(T,I,N=null){N===null&&(N=T),A=Tt.get(N),A.init(I),x.push(A),N.traverseVisible(function(Q){Q.isLight&&Q.layers.test(I.layers)&&(A.pushLight(Q),Q.castShadow&&A.pushShadow(Q))}),T!==N&&T.traverseVisible(function(Q){Q.isLight&&Q.layers.test(I.layers)&&(A.pushLight(Q),Q.castShadow&&A.pushShadow(Q))}),A.setupLights();let G=new Set;return T.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let tt=Q.material;if(tt)if(Array.isArray(tt))for(let ct=0;ct<tt.length;ct++){let dt=tt[ct];ne(dt,N,Q),G.add(dt)}else ne(tt,N,Q),G.add(tt)}),A=x.pop(),G},this.compileAsync=function(T,I,N=null){let G=this.compile(T,I,N);return new Promise(Q=>{function tt(){if(G.forEach(function(ct){gt.get(ct).currentProgram.isReady()&&G.delete(ct)}),G.size===0){Q(T);return}setTimeout(tt,10)}Ut.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let Xt=null;function Rn(T){Xt&&Xt(T)}function wn(){xi.stop()}function mh(){xi.start()}let xi=new hf;xi.setAnimationLoop(Rn),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(T){Xt=T,nt.setAnimationLoop(T),T===null?xi.stop():xi.start()},nt.addEventListener("sessionstart",wn),nt.addEventListener("sessionend",mh),this.render=function(T,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(I),I=nt.getCamera()),T.isScene===!0&&T.onBeforeRender(D,T,I,w),A=Tt.get(T,x.length),A.init(I),x.push(A),q.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),se.setFromProjectionMatrix(q,dn,I.reversedDepth),J=this.localClippingEnabled,Jt=it.init(this.clippingPlanes,J),p=K.get(T,Y.length),p.init(),Y.push(p),nt.enabled===!0&&nt.isPresenting===!0){let tt=D.xr.getDepthSensingMesh();tt!==null&&La(tt,I,-1/0,D.sortObjects)}La(T,I,0,D.sortObjects),p.finish(),D.sortObjects===!0&&p.sort(st,lt),Ht=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Ht&&Ct.addToRenderList(p,T),this.info.render.frame++,Jt===!0&&it.beginShadows();let N=A.state.shadowsArray;mt.render(N,T,I),Jt===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=p.opaque,Q=p.transmissive;if(A.setupLights(),I.isArrayCamera){let tt=I.cameras;if(Q.length>0)for(let ct=0,dt=tt.length;ct<dt;ct++){let ft=tt[ct];Bh(G,Q,T,ft)}Ht&&Ct.render(T);for(let ct=0,dt=tt.length;ct<dt;ct++){let ft=tt[ct];Ch(p,T,ft,ft.viewport)}}else Q.length>0&&Bh(G,Q,T,I),Ht&&Ct.render(T),Ch(p,T,I);w!==null&&v===0&&(Qt.updateMultisampleRenderTarget(w),Qt.updateRenderTargetMipmap(w)),T.isScene===!0&&T.onAfterRender(D,T,I),at.resetDefaultState(),E=-1,g=null,x.pop(),x.length>0?(A=x[x.length-1],Jt===!0&&it.setGlobalState(D.clippingPlanes,A.state.camera)):A=null,Y.pop(),Y.length>0?p=Y[Y.length-1]:p=null};function La(T,I,N,G){if(T.visible===!1)return;if(T.layers.test(I.layers)){if(T.isGroup)N=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(I);else if(T.isLight)A.pushLight(T),T.castShadow&&A.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||se.intersectsSprite(T)){G&&_t.setFromMatrixPosition(T.matrixWorld).applyMatrix4(q);let ct=L.update(T),dt=T.material;dt.visible&&p.push(T,ct,dt,N,_t.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||se.intersectsObject(T))){let ct=L.update(T),dt=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),_t.copy(T.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),_t.copy(ct.boundingSphere.center)),_t.applyMatrix4(T.matrixWorld).applyMatrix4(q)),Array.isArray(dt)){let ft=ct.groups;for(let xt=0,Mt=ft.length;xt<Mt;xt++){let wt=ft[xt],zt=dt[wt.materialIndex];zt&&zt.visible&&p.push(T,ct,zt,N,_t.z,wt)}}else dt.visible&&p.push(T,ct,dt,N,_t.z,null)}}let tt=T.children;for(let ct=0,dt=tt.length;ct<dt;ct++)La(tt[ct],I,N,G)}function Ch(T,I,N,G){let Q=T.opaque,tt=T.transmissive,ct=T.transparent;A.setupLightsView(N),Jt===!0&&it.setGlobalState(D.clippingPlanes,N),G&&Et.viewport(P.copy(G)),Q.length>0&&Rs(Q,I,N),tt.length>0&&Rs(tt,I,N),ct.length>0&&Rs(ct,I,N),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Bh(T,I,N,G){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;A.state.transmissionRenderTarget[G.id]===void 0&&(A.state.transmissionRenderTarget[G.id]=new xn(1,1,{generateMipmaps:!0,type:Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float")?wr:pn,minFilter:mi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Vt.workingColorSpace}));let tt=A.state.transmissionRenderTarget[G.id],ct=G.viewport||P;tt.setSize(ct.z*D.transmissionResolutionScale,ct.w*D.transmissionResolutionScale);let dt=D.getRenderTarget(),ft=D.getActiveCubeFace(),xt=D.getActiveMipmapLevel();D.setRenderTarget(tt),D.getClearColor(O),z=D.getClearAlpha(),z<1&&D.setClearColor(16777215,.5),D.clear(),Ht&&Ct.render(N);let Mt=D.toneMapping;D.toneMapping=Xn;let wt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),A.setupLightsView(G),Jt===!0&&it.setGlobalState(D.clippingPlanes,G),Rs(T,N,G),Qt.updateMultisampleRenderTarget(tt),Qt.updateRenderTargetMipmap(tt),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let Wt=0,Ae=I.length;Wt<Ae;Wt++){let ie=I[Wt],Zt=ie.object,Yt=ie.geometry,ce=ie.material,Kt=ie.group;if(ce.side===Je&&Zt.layers.test(G.layers)){let Xe=ce.side;ce.side=Ge,ce.needsUpdate=!0,Th(Zt,N,G,Yt,ce,Kt),ce.side=Xe,ce.needsUpdate=!0,zt=!0}}zt===!0&&(Qt.updateMultisampleRenderTarget(tt),Qt.updateRenderTargetMipmap(tt))}D.setRenderTarget(dt,ft,xt),D.setClearColor(O,z),wt!==void 0&&(G.viewport=wt),D.toneMapping=Mt}function Rs(T,I,N){let G=I.isScene===!0?I.overrideMaterial:null;for(let Q=0,tt=T.length;Q<tt;Q++){let ct=T[Q],dt=ct.object,ft=ct.geometry,xt=ct.group,Mt=ct.material;Mt.allowOverride===!0&&G!==null&&(Mt=G),dt.layers.test(N.layers)&&Th(dt,I,N,ft,Mt,xt)}}function Th(T,I,N,G,Q,tt){T.onBeforeRender(D,I,N,G,Q,tt),T.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Q.onBeforeRender(D,I,N,G,T,tt),Q.transparent===!0&&Q.side===Je&&Q.forceSinglePass===!1?(Q.side=Ge,Q.needsUpdate=!0,D.renderBufferDirect(N,I,G,Q,T,tt),Q.side=Kn,Q.needsUpdate=!0,D.renderBufferDirect(N,I,G,Q,T,tt),Q.side=Je):D.renderBufferDirect(N,I,G,Q,T,tt),T.onAfterRender(D,I,N,G,Q,tt)}function Os(T,I,N){I.isScene!==!0&&(I=Dt);let G=gt.get(T),Q=A.state.lights,tt=A.state.shadowsArray,ct=Q.state.version,dt=k.getParameters(T,Q.state,tt,I,N),ft=k.getProgramCacheKey(dt),xt=G.programs;G.environment=T.isMeshStandardMaterial?I.environment:null,G.fog=I.fog,G.envMap=(T.isMeshStandardMaterial?pe:De).get(T.envMap||G.environment),G.envMapRotation=G.environment!==null&&T.envMap===null?I.environmentRotation:T.envMapRotation,xt===void 0&&(T.addEventListener("dispose",X),xt=new Map,G.programs=xt);let Mt=xt.get(ft);if(Mt!==void 0){if(G.currentProgram===Mt&&G.lightsStateVersion===ct)return vh(T,dt),Mt}else dt.uniforms=k.getUniforms(T),T.onBeforeCompile(dt,D),Mt=k.acquireProgram(dt,ft),xt.set(ft,Mt),G.uniforms=dt.uniforms;let wt=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(wt.clippingPlanes=it.uniform),vh(T,dt),G.needsLights=Zf(T),G.lightsStateVersion=ct,G.needsLights&&(wt.ambientLightColor.value=Q.state.ambient,wt.lightProbe.value=Q.state.probe,wt.directionalLights.value=Q.state.directional,wt.directionalLightShadows.value=Q.state.directionalShadow,wt.spotLights.value=Q.state.spot,wt.spotLightShadows.value=Q.state.spotShadow,wt.rectAreaLights.value=Q.state.rectArea,wt.ltc_1.value=Q.state.rectAreaLTC1,wt.ltc_2.value=Q.state.rectAreaLTC2,wt.pointLights.value=Q.state.point,wt.pointLightShadows.value=Q.state.pointShadow,wt.hemisphereLights.value=Q.state.hemi,wt.directionalShadowMap.value=Q.state.directionalShadowMap,wt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,wt.spotShadowMap.value=Q.state.spotShadowMap,wt.spotLightMatrix.value=Q.state.spotLightMatrix,wt.spotLightMap.value=Q.state.spotLightMap,wt.pointShadowMap.value=Q.state.pointShadowMap,wt.pointShadowMatrix.value=Q.state.pointShadowMatrix),G.currentProgram=Mt,G.uniformsList=null,Mt}function Dh(T){if(T.uniformsList===null){let I=T.currentProgram.getUniforms();T.uniformsList=Mr.seqWithValue(I.seq,T.uniforms)}return T.uniformsList}function vh(T,I){let N=gt.get(T);N.outputColorSpace=I.outputColorSpace,N.batching=I.batching,N.batchingColor=I.batchingColor,N.instancing=I.instancing,N.instancingColor=I.instancingColor,N.instancingMorph=I.instancingMorph,N.skinning=I.skinning,N.morphTargets=I.morphTargets,N.morphNormals=I.morphNormals,N.morphColors=I.morphColors,N.morphTargetsCount=I.morphTargetsCount,N.numClippingPlanes=I.numClippingPlanes,N.numIntersection=I.numClipIntersection,N.vertexAlphas=I.vertexAlphas,N.vertexTangents=I.vertexTangents,N.toneMapping=I.toneMapping}function qf(T,I,N,G,Q){I.isScene!==!0&&(I=Dt),Qt.resetTextureUnits();let tt=I.fog,ct=G.isMeshStandardMaterial?I.environment:null,dt=w===null?D.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Ii,ft=(G.isMeshStandardMaterial?pe:De).get(G.envMap||ct),xt=G.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,Mt=!!N.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),wt=!!N.morphAttributes.position,zt=!!N.morphAttributes.normal,Wt=!!N.morphAttributes.color,Ae=Xn;G.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Ae=D.toneMapping);let ie=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Zt=ie!==void 0?ie.length:0,Yt=gt.get(G),ce=A.state.lights;if(Jt===!0&&(J===!0||T!==g)){let Re=T===g&&G.id===E;it.setState(G,T,Re)}let Kt=!1;G.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==ce.state.version||Yt.outputColorSpace!==dt||Q.isBatchedMesh&&Yt.batching===!1||!Q.isBatchedMesh&&Yt.batching===!0||Q.isBatchedMesh&&Yt.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Yt.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Yt.instancing===!1||!Q.isInstancedMesh&&Yt.instancing===!0||Q.isSkinnedMesh&&Yt.skinning===!1||!Q.isSkinnedMesh&&Yt.skinning===!0||Q.isInstancedMesh&&Yt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Yt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Yt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Yt.instancingMorph===!1&&Q.morphTexture!==null||Yt.envMap!==ft||G.fog===!0&&Yt.fog!==tt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==it.numPlanes||Yt.numIntersection!==it.numIntersection)||Yt.vertexAlphas!==xt||Yt.vertexTangents!==Mt||Yt.morphTargets!==wt||Yt.morphNormals!==zt||Yt.morphColors!==Wt||Yt.toneMapping!==Ae||Yt.morphTargetsCount!==Zt)&&(Kt=!0):(Kt=!0,Yt.__version=G.version);let Xe=Yt.currentProgram;Kt===!0&&(Xe=Os(G,I,Q));let $i=!1,je=!1,Rr=!1,he=Xe.getUniforms(),rn=Yt.uniforms;if(Et.useProgram(Xe.program)&&($i=!0,je=!0,Rr=!0),G.id!==E&&(E=G.id,je=!0),$i||g!==T){Et.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),he.setValue(_,"projectionMatrix",T.projectionMatrix),he.setValue(_,"viewMatrix",T.matrixWorldInverse);let Ve=he.map.cameraPosition;Ve!==void 0&&Ve.setValue(_,ut.setFromMatrixPosition(T.matrixWorld)),Pt.logarithmicDepthBuffer&&he.setValue(_,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&he.setValue(_,"isOrthographic",T.isOrthographicCamera===!0),g!==T&&(g=T,je=!0,Rr=!0)}if(Q.isSkinnedMesh){he.setOptional(_,Q,"bindMatrix"),he.setOptional(_,Q,"bindMatrixInverse");let Re=Q.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),he.setValue(_,"boneTexture",Re.boneTexture,Qt))}Q.isBatchedMesh&&(he.setOptional(_,Q,"batchingTexture"),he.setValue(_,"batchingTexture",Q._matricesTexture,Qt),he.setOptional(_,Q,"batchingIdTexture"),he.setValue(_,"batchingIdTexture",Q._indirectTexture,Qt),he.setOptional(_,Q,"batchingColorTexture"),Q._colorsTexture!==null&&he.setValue(_,"batchingColorTexture",Q._colorsTexture,Qt));let sn=N.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&et.update(Q,N,Xe),(je||Yt.receiveShadow!==Q.receiveShadow)&&(Yt.receiveShadow=Q.receiveShadow,he.setValue(_,"receiveShadow",Q.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(rn.envMap.value=ft,rn.flipEnvMap.value=ft.isCubeTexture&&ft.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&I.environment!==null&&(rn.envMapIntensity.value=I.environmentIntensity),je&&(he.setValue(_,"toneMappingExposure",D.toneMappingExposure),Yt.needsLights&&Wf(rn,Rr),tt&&G.fog===!0&&j.refreshFogUniforms(rn,tt),j.refreshMaterialUniforms(rn,G,V,$,A.state.transmissionRenderTarget[T.id]),Mr.upload(_,Dh(Yt),rn,Qt)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Mr.upload(_,Dh(Yt),rn,Qt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&he.setValue(_,"center",Q.center),he.setValue(_,"modelViewMatrix",Q.modelViewMatrix),he.setValue(_,"normalMatrix",Q.normalMatrix),he.setValue(_,"modelMatrix",Q.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Re=G.uniformsGroups;for(let Ve=0,za=Re.length;Ve<za;Ve++){let bi=Re[Ve];It.update(bi,Xe),It.bind(bi,Xe)}}return Xe}function Wf(T,I){T.ambientLightColor.needsUpdate=I,T.lightProbe.needsUpdate=I,T.directionalLights.needsUpdate=I,T.directionalLightShadows.needsUpdate=I,T.pointLights.needsUpdate=I,T.pointLightShadows.needsUpdate=I,T.spotLights.needsUpdate=I,T.spotLightShadows.needsUpdate=I,T.rectAreaLights.needsUpdate=I,T.hemisphereLights.needsUpdate=I}function Zf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return v},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(T,I,N){let G=gt.get(T);G.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),gt.get(T.texture).__webglTexture=I,gt.get(T.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:N,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,I){let N=gt.get(T);N.__webglFramebuffer=I,N.__useDefaultFramebuffer=I===void 0};let $f=_.createFramebuffer();this.setRenderTarget=function(T,I=0,N=0){w=T,M=I,v=N;let G=!0,Q=null,tt=!1,ct=!1;if(T){let ft=gt.get(T);if(ft.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(_.FRAMEBUFFER,null),G=!1;else if(ft.__webglFramebuffer===void 0)Qt.setupRenderTarget(T);else if(ft.__hasExternalTextures)Qt.rebindTextures(T,gt.get(T.texture).__webglTexture,gt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let wt=T.depthTexture;if(ft.__boundDepthTexture!==wt){if(wt!==null&&gt.has(wt)&&(T.width!==wt.image.width||T.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(T)}}let xt=T.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(ct=!0);let Mt=gt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Mt[I])?Q=Mt[I][N]:Q=Mt[I],tt=!0):T.samples>0&&Qt.useMultisampledRTT(T)===!1?Q=gt.get(T).__webglMultisampledFramebuffer:Array.isArray(Mt)?Q=Mt[N]:Q=Mt,P.copy(T.viewport),S.copy(T.scissor),F=T.scissorTest}else P.copy(vt).multiplyScalar(V).floor(),S.copy(Lt).multiplyScalar(V).floor(),F=ee;if(N!==0&&(Q=$f),Et.bindFramebuffer(_.FRAMEBUFFER,Q)&&G&&Et.drawBuffers(T,Q),Et.viewport(P),Et.scissor(S),Et.setScissorTest(F),tt){let ft=gt.get(T.texture);_.framebufferTexture2D(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_CUBE_MAP_POSITIVE_X+I,ft.__webglTexture,N)}else if(ct){let ft=I;for(let xt=0;xt<T.textures.length;xt++){let Mt=gt.get(T.textures[xt]);_.framebufferTextureLayer(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0+xt,Mt.__webglTexture,N,ft)}}else if(T!==null&&N!==0){let ft=gt.get(T.texture);_.framebufferTexture2D(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_2D,ft.__webglTexture,N)}E=-1},this.readRenderTargetPixels=function(T,I,N,G,Q,tt,ct,dt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=gt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ct!==void 0&&(ft=ft[ct]),ft){Et.bindFramebuffer(_.FRAMEBUFFER,ft);try{let xt=T.textures[dt],Mt=xt.format,wt=xt.type;if(!Pt.textureFormatReadable(Mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=T.width-G&&N>=0&&N<=T.height-Q&&(T.textures.length>1&&_.readBuffer(_.COLOR_ATTACHMENT0+dt),_.readPixels(I,N,G,Q,Bt.convert(Mt),Bt.convert(wt),tt))}finally{let xt=w!==null?gt.get(w).__webglFramebuffer:null;Et.bindFramebuffer(_.FRAMEBUFFER,xt)}}},this.readRenderTargetPixelsAsync=async function(T,I,N,G,Q,tt,ct,dt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=gt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ct!==void 0&&(ft=ft[ct]),ft)if(I>=0&&I<=T.width-G&&N>=0&&N<=T.height-Q){Et.bindFramebuffer(_.FRAMEBUFFER,ft);let xt=T.textures[dt],Mt=xt.format,wt=xt.type;if(!Pt.textureFormatReadable(Mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let zt=_.createBuffer();_.bindBuffer(_.PIXEL_PACK_BUFFER,zt),_.bufferData(_.PIXEL_PACK_BUFFER,tt.byteLength,_.STREAM_READ),T.textures.length>1&&_.readBuffer(_.COLOR_ATTACHMENT0+dt),_.readPixels(I,N,G,Q,Bt.convert(Mt),Bt.convert(wt),0);let Wt=w!==null?gt.get(w).__webglFramebuffer:null;Et.bindFramebuffer(_.FRAMEBUFFER,Wt);let Ae=_.fenceSync(_.SYNC_GPU_COMMANDS_COMPLETE,0);return _.flush(),await Il(_,Ae,4),_.bindBuffer(_.PIXEL_PACK_BUFFER,zt),_.getBufferSubData(_.PIXEL_PACK_BUFFER,0,tt),_.deleteBuffer(zt),_.deleteSync(Ae),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,I=null,N=0){let G=Math.pow(2,-N),Q=Math.floor(T.image.width*G),tt=Math.floor(T.image.height*G),ct=I!==null?I.x:0,dt=I!==null?I.y:0;Qt.setTexture2D(T,0),_.copyTexSubImage2D(_.TEXTURE_2D,N,0,0,ct,dt,Q,tt),Et.unbindTexture()};let tA=_.createFramebuffer(),eA=_.createFramebuffer();this.copyTextureToTexture=function(T,I,N=null,G=null,Q=0,tt=null){tt===null&&(Q!==0?(Er("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),tt=Q,Q=0):tt=0);let ct,dt,ft,xt,Mt,wt,zt,Wt,Ae,ie=T.isCompressedTexture?T.mipmaps[tt]:T.image;if(N!==null)ct=N.max.x-N.min.x,dt=N.max.y-N.min.y,ft=N.isBox3?N.max.z-N.min.z:1,xt=N.min.x,Mt=N.min.y,wt=N.isBox3?N.min.z:0;else{let sn=Math.pow(2,-Q);ct=Math.floor(ie.width*sn),dt=Math.floor(ie.height*sn),T.isDataArrayTexture?ft=ie.depth:T.isData3DTexture?ft=Math.floor(ie.depth*sn):ft=1,xt=0,Mt=0,wt=0}G!==null?(zt=G.x,Wt=G.y,Ae=G.z):(zt=0,Wt=0,Ae=0);let Zt=Bt.convert(I.format),Yt=Bt.convert(I.type),ce;I.isData3DTexture?(Qt.setTexture3D(I,0),ce=_.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Qt.setTexture2DArray(I,0),ce=_.TEXTURE_2D_ARRAY):(Qt.setTexture2D(I,0),ce=_.TEXTURE_2D),_.pixelStorei(_.UNPACK_FLIP_Y_WEBGL,I.flipY),_.pixelStorei(_.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),_.pixelStorei(_.UNPACK_ALIGNMENT,I.unpackAlignment);let Kt=_.getParameter(_.UNPACK_ROW_LENGTH),Xe=_.getParameter(_.UNPACK_IMAGE_HEIGHT),$i=_.getParameter(_.UNPACK_SKIP_PIXELS),je=_.getParameter(_.UNPACK_SKIP_ROWS),Rr=_.getParameter(_.UNPACK_SKIP_IMAGES);_.pixelStorei(_.UNPACK_ROW_LENGTH,ie.width),_.pixelStorei(_.UNPACK_IMAGE_HEIGHT,ie.height),_.pixelStorei(_.UNPACK_SKIP_PIXELS,xt),_.pixelStorei(_.UNPACK_SKIP_ROWS,Mt),_.pixelStorei(_.UNPACK_SKIP_IMAGES,wt);let he=T.isDataArrayTexture||T.isData3DTexture,rn=I.isDataArrayTexture||I.isData3DTexture;if(T.isDepthTexture){let sn=gt.get(T),Re=gt.get(I),Ve=gt.get(sn.__renderTarget),za=gt.get(Re.__renderTarget);Et.bindFramebuffer(_.READ_FRAMEBUFFER,Ve.__webglFramebuffer),Et.bindFramebuffer(_.DRAW_FRAMEBUFFER,za.__webglFramebuffer);for(let bi=0;bi<ft;bi++)he&&(_.framebufferTextureLayer(_.READ_FRAMEBUFFER,_.COLOR_ATTACHMENT0,gt.get(T).__webglTexture,Q,wt+bi),_.framebufferTextureLayer(_.DRAW_FRAMEBUFFER,_.COLOR_ATTACHMENT0,gt.get(I).__webglTexture,tt,Ae+bi)),_.blitFramebuffer(xt,Mt,ct,dt,zt,Wt,ct,dt,_.DEPTH_BUFFER_BIT,_.NEAREST);Et.bindFramebuffer(_.READ_FRAMEBUFFER,null),Et.bindFramebuffer(_.DRAW_FRAMEBUFFER,null)}else if(Q!==0||T.isRenderTargetTexture||gt.has(T)){let sn=gt.get(T),Re=gt.get(I);Et.bindFramebuffer(_.READ_FRAMEBUFFER,tA),Et.bindFramebuffer(_.DRAW_FRAMEBUFFER,eA);for(let Ve=0;Ve<ft;Ve++)he?_.framebufferTextureLayer(_.READ_FRAMEBUFFER,_.COLOR_ATTACHMENT0,sn.__webglTexture,Q,wt+Ve):_.framebufferTexture2D(_.READ_FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_2D,sn.__webglTexture,Q),rn?_.framebufferTextureLayer(_.DRAW_FRAMEBUFFER,_.COLOR_ATTACHMENT0,Re.__webglTexture,tt,Ae+Ve):_.framebufferTexture2D(_.DRAW_FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_2D,Re.__webglTexture,tt),Q!==0?_.blitFramebuffer(xt,Mt,ct,dt,zt,Wt,ct,dt,_.COLOR_BUFFER_BIT,_.NEAREST):rn?_.copyTexSubImage3D(ce,tt,zt,Wt,Ae+Ve,xt,Mt,ct,dt):_.copyTexSubImage2D(ce,tt,zt,Wt,xt,Mt,ct,dt);Et.bindFramebuffer(_.READ_FRAMEBUFFER,null),Et.bindFramebuffer(_.DRAW_FRAMEBUFFER,null)}else rn?T.isDataTexture||T.isData3DTexture?_.texSubImage3D(ce,tt,zt,Wt,Ae,ct,dt,ft,Zt,Yt,ie.data):I.isCompressedArrayTexture?_.compressedTexSubImage3D(ce,tt,zt,Wt,Ae,ct,dt,ft,Zt,ie.data):_.texSubImage3D(ce,tt,zt,Wt,Ae,ct,dt,ft,Zt,Yt,ie):T.isDataTexture?_.texSubImage2D(_.TEXTURE_2D,tt,zt,Wt,ct,dt,Zt,Yt,ie.data):T.isCompressedTexture?_.compressedTexSubImage2D(_.TEXTURE_2D,tt,zt,Wt,ie.width,ie.height,Zt,ie.data):_.texSubImage2D(_.TEXTURE_2D,tt,zt,Wt,ct,dt,Zt,Yt,ie);_.pixelStorei(_.UNPACK_ROW_LENGTH,Kt),_.pixelStorei(_.UNPACK_IMAGE_HEIGHT,Xe),_.pixelStorei(_.UNPACK_SKIP_PIXELS,$i),_.pixelStorei(_.UNPACK_SKIP_ROWS,je),_.pixelStorei(_.UNPACK_SKIP_IMAGES,Rr),tt===0&&I.generateMipmaps&&_.generateMipmap(ce),Et.unbindTexture()},this.initRenderTarget=function(T){gt.get(T).__webglFramebuffer===void 0&&Qt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Qt.setTextureCube(T,0):T.isData3DTexture?Qt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Qt.setTexture2DArray(T,0):Qt.setTexture2D(T,0),Et.unbindTexture()},this.resetState=function(){M=0,v=0,w=null,Et.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Vt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Vt._getUnpackColorSpace()}};var Ji=(i,t)=>Math.round(t/.5+184)*481+Math.round(i/.5+240),Ys=i=>[(i%481-240)*.5,(Math.floor(i/481)-184)*.5],Pe=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),{sin:qn,cos:hT,abs:Bi,hypot:Sr,min:Ef,max:gf,floor:cn}=Math,we=(i,t,e)=>i+(t-i)*e;function xe(i,t,e){let n=Pe((e-i)/(t-i));return n*n*(3-2*n)}var df=70483,Ye=()=>(df=Math.imul(1664525,df)+1013904223>>>0)/4294967296,kt=(i,t)=>we(i,t,Ye()),ba=Float32Array.from({length:65536},()=>Ye());function be(i,t){let e=cn(i),n=cn(t),r=e+n*257&65535,s=xe(0,1,i-e),o=xe(0,1,t-n);return we(we(ba[r],ba[r+1&65535],s),we(ba[r+257&65535],ba[r+258&65535],s),o)}var mf=(i,t,e,n)=>gf(0,1-i*i/(e*e)-t*t/(n*n))**2,Cf=i=>4.2*qn(i*.251)+1.9*qn(i*.433),nh=Cf(-23),_a=[[0,0,9,1.25],[nh,-23,8,1.06]],ih=[-23,8],Bf=[38,-13],rh=[-20,7],lg=[-25,19];var _n=[{key:"mill",title:"\u6C34\u78E8\u9547",at:ih,anchor:[-34,8],range:4.2},{key:"bridge",title:"\u96FE\u6749\u65E7\u6865",at:[0,0],anchor:[0,0],range:3.6},{key:"pass",title:"\u96FE\u677E\u53E3",at:Bf,anchor:[41,-14],range:4.2}],fg=[[ih,rh,[-16,4],[-14,1],[-10,0],[10,0],[16,-1],[21,-5],[25,-6],[30,-7],[33,-10],Bf,[45,-15],[55,-18],[64,-14]],[[-16,4],[-21,-4],[-21,-9],[-18,-14],[-17,-20],[nh-9,-23],[nh+9,-23],[17,-22],[23,-16],[25,-6]],[[16,-1],[20,5],[23,9],[22,15],[16,18]],[ih,[-24,13],lg],[[-21,-4],[-33,-5],[-40,0],[-49,2],[-65,0]]],ws=new Float32Array(481*353).fill(30);for(let i of fg)for(let t=1;t<i.length;t++){let[e,n]=i[t-1],[r,s]=i[t],o=Math.ceil(Sr(e-r,n-s)*4);for(let a=0;a<=o;a++){let c=we(e,r,a/o),h=we(n,s,a/o),l=Ji(c,h);for(let f=-10;f<=10;f++)for(let u=-10;u<=10;u++){let d=l+u+f*481;ws[d]=Ef(ws[d],Sr((d%481-240)*.5-c,(cn(d/481)-184)*.5-h))}}}var Sn=(i,t)=>ws[Ji(i,t)]??30,Ag=i=>24+3*qn(i*.142)+1.8*qn(i*.32)+4*qn(i*.068)-1.5*mf(i+31,0,16,10),Te=new Float32Array(481*353),ya=new Float32Array(481*353),ug=[[-61,-37,26,26,13],[-42,-29,22,24,14],[-29,-35,16,16,8],[-15,-48,24,21,18],[10,-46,23,21,13],[35,-39,28,24,22],[46,-26,20,13,12],[52,-4,20,14,13],[44,2,16,10,7],[65,8,20,23,15],[-68,17,22,18,8],[-41,44,14,11,5],[49,43,16,11,6],[28,50,8,6,4]];for(let i=0;i<Te.length;i++){let[t,e]=Ys(i),n=be(t*.12,e*.12),r=be(t*.45,e*.45),s=be(t*.77,e*.77),o=(n-.5)*1.16+(r-.5)*.44+(s-.5)*.14,a=Ag(t)-e+o*1.6,c=Bi(t-Cf(e))-(4.5+qn(e*.36)*.74+xe(4,22,e)*5.3)+o,h=Ef(a,c),l=0;for(let[u,d,C,B,p]of ug)l+=mf(t-u+o*3,e-d+o*3,C,B)*p;let f=1.75+1.27*qn(t*.15)*qn(e*.19)+1.48*be(t*.072,e*.076)+o*.78;f+=l*(.44+n*.32+r*.22+s*.1),f=we(f,2.05,xe(14,8,Sr((t+34)*.88,e-9))),f=we(f,2.4+qn(t*.25)*.37,xe(4.7,0,ws[i])*.8),f=we(f,2.32,xe(6,1,Sr(t-39,e+13))),f=we(gf(-6,h*.54),f,xe(0,4,h)),e>32&&(f+=l*2.15);for(let[u,d,C]of _a){let B=Bi(t-u)-C;B>-1&&B<4&&Bi(e-d)<4&&(f=we(f,2.81,xe(4,1.1,Bi(e-d))*xe(-1,0,B)*xe(4,.3,B)))}Te[i]=f}for(let i=481;i<Te.length-481;i++)ya[i]=Sr(Te[i+481]-Te[i-481],Te[i+1]-Te[i-1]);var Xi=(i,t)=>ya[Ji(i,t)]||0;function ge(i,t){let e=Pe(240+i*2,0,479.99),n=Pe(184+t*2,0,353-1.01),r=cn(e)+481*cn(n);return e-=cn(e),n-=cn(n),e+n<=1?Te[r]+e*(Te[r+1]-Te[r])+n*(Te[r+481]-Te[r]):Te[r+1+481]+(1-e)*(Te[r+481]-Te[r+1+481])+(1-n)*(Te[r+1]-Te[r+1+481])}var Un=(i,t)=>_a.some(([e,n,r,s])=>Bi(i-e)<=r&&Bi(t-n)<=s),Tf=(i,t)=>Un(i,t)?2.82:ge(i,t),Pa=[-62,64,-33,31],hn=new Float32Array(481*353);for(let i=0;i<hn.length;i++){let[t,e]=Ys(i);t<Pa[0]||t>Pa[1]||e<Pa[2]||e>Pa[3]||(Un(t,e)?hn[i]=1:Te[i]>.26&&ya[i]<1.12&&Te[i]<8.8&&(hn[i]=1+ya[i]*.25+(ws[i]>.95?.07:0)))}function Ur(i,t,e){let n=Ji(i,t),r=Math.ceil(e*2);for(let s=-r;s<=r;s++)for(let o=-r;o<=r;o++)o*o+s*s<=e*e*4&&(hn[n+o+s*481]=0)}var dg=(i,t)=>i>-100&&i<100&&t>-80&&t<70&&hn[Ji(i,t)]>0,pg=[1,-1,481,-481,482,-480,480,-482],pf=new Int32Array(481*353),_r=new Float32Array(481*353),Ma=new Uint8Array(481*353),Df=(i,t)=>Sr(i%481-t%481,cn(i/481)-cn(t/481));function Eg(i,t){let e=Math.ceil(Df(i,t)*3),n=i;for(let r=1;r<=e;r++){let s=Math.round(we(i%481,t%481,r/e)),o=Math.round(we(cn(i/481),cn(t/481),r/e)),a=s+o*481;if(!hn[a]||!hn[n%481+o*481]||!hn[s+cn(n/481)*481])return!1;n=a}return!0}function vf(i,t){if(!dg(...t))return null;let e=Ji(...i),n=Ji(...t);if(e===n)return[];_r.fill(1/0),Ma.fill(0),_r[e]=0;let r=[];function s(o){let a=r.length,c={k:o,f:_r[o]+Df(o,n)};for(;a>0;){let h=a-1>>1;if(r[h].f<=c.f)break;r[a]=r[h],a=h}r[a]=c}for(s(e);r.length;){let{k:o}=r[0],a=r.pop();if(r.length){let c=0;for(;c*2+1<r.length;){let h=2*c+1;if(h+1<r.length&&r[h+1].f<r[h].f&&h++,r[h].f>=a.f)break;r[c]=r[h],c=h}r[c]=a}if(!Ma[o]){if(o===n){let c=[o];for(;c.at(-1)!==e;)c.push(pf[c.at(-1)]);c.reverse();let h=[];for(let l=0;l<c.length-1;){let f=l+1;for(;f<c.length-1&&Eg(c[l],c[f+1]);)f++;h.push(Ys(c[f])),l=f}return h}Ma[o]=1;for(let c of pg){let h=o+c;if(!hn[h]||Ma[h])continue;let l=Bi(c)!==1&&Bi(c)!==481;if(l&&(!hn[o+Math.sign(c)*481]||!hn[h-Math.sign(c)*481]))continue;let f=_r[o]+hn[h]*(l?Math.SQRT2:1);f<_r[h]&&(pf[h]=o,_r[h]=f,s(h))}}}return null}function gg(i,t){let e=document.createElement("canvas");e.width=e.height=256;let n=e.getContext("2d",{willReadFrequently:!0});function r(a){let[c,h,l]=t;n.fillStyle="rgb("+[c*a+Math.max(0,a-1)*30,h*a,l*(.75+.25*a)].join(",")+")"}function s(a,c,h,l,f=0){n.beginPath(),n.ellipse(a,c,h,l,f,0,Math.PI*2),n.fill()}if(i){r(.42);for(let a=0;a<14;a++){let c=206-a*13,h=99-a*6.2;for(let l=0;l<14;l++){let f=l*2.4+a*3,u=Math.sin(f),d=Math.cos(f),C=kt(.74,1.23)*h;for(let B=0;B<23;B++){let p=B/23,A=128+p*u*C,Y=c+p*C*(d*.33+.17)-6;r((1-.34*u+.09*a)*kt(.36,.69)+p*.19),s(A,Y,kt(5,14)*(1.2-p*.6),kt(3,9),u*kt(.1,1.2)),r((1-.32*u+.07*a)*kt(.51,.92)+p*.15),s(A-2,Y-5,kt(4,10),kt(1.8,4.6),-u*.6)}}}}else{let a=[];for(let c=0;c<36;c++){let h=c*2.4,l=83*Math.sqrt(Ye()),f=l*Math.sin(h),u=l*Math.cos(h);a.push([128+f,128+u,kt(21,41)])}a.sort((c,h)=>h[1]-c[1]);for(let[c,h,l]of a){let f=1.72-h/200-c/420;r(f*.52),s(c,h,l,l*.95);for(let u=0;u<92;u++){let d=u*2.4,C=l*Math.sqrt(Ye()),B=C*Math.sin(d),p=C*Math.cos(d);r(Math.max(.31,f*kt(.65,1.25)-(.24*B+.3*p)/l)),s(c+B,h+p,kt(2,7),kt(2,4),d)}}}let o=new rs(e);return o.colorSpace=Oe,new Qi({map:o,alphaTest:.46,side:Je})}function wf(i,t){let e=[[68,121,46],[91,131,59],[53,108,61],[146,149,52],[175,109,40],[32,91,65],[46,108,68],[48,100,78]],n=new qt,r=new Ze().setFromEuler(new Ne(-.57,0,0)),s=new Pn(1,1);e.forEach((o,a)=>{let c=a>=5,h=t.filter(f=>f[4]===a),l=new Ri(s,gg(c,o),h.length);h.forEach(([f,u,d,C],B)=>{let p=C*(c?4.3:3.35);n.compose(new R(f,u+p*.59,d),r,new R(p*(c?.72:1.06),p,1)),l.setMatrixAt(B,n),l.setColorAt(B,new yt().setScalar(kt(.7,1.27)))}),i.add(l)})}var Sa={house0:"/+KtJPpw/pv7JPpw/mUEJPr6CmUE/+KtJPpw/pv7JPr6CmUEJPr6Cpv7/+Kt3AVw/pv73AX6Cpv73AX6CmUE/+Kt3AVw/pv73AX6CmUE3AVw/mUE/+KtJPpw/pv73AVw/pv73AVw/mUE/+KtJPpw/pv73AVw/mUEJPpw/mUE/+KtJPr6Cpv7JPr6CmUE3AX6CmUE/+KtJPr6Cpv73AX6CmUE3AX6Cpv7/+KtJPpw/pv7JPr6Cpv73AX6Cpv7/+KtJPpw/pv73AX6Cpv73AVw/pv7/+KtJPpw/mUE3AVw/mUE3AX6CmUE/+KtJPpw/mUE3AX6CmUEJPr6CmUEoYtyp/k//VD7p/k//bAEp/nhALAEoYtyp/k//VD7p/nhALAEp/nhAFD7oYtyWQY//VD7WQbhAFD7WQbhALAEoYtyWQY//VD7WQbhALAEWQY//bAEoYtyp/k//VD7WQY//VD7WQY//bAEoYtyp/k//VD7WQY//bAEp/k//bAEoYtyp/nhAFD7p/nhALAEWQbhALAEoYtyp/nhAFD7WQbhALAEWQbhAFD7oYtyp/k//VD7p/nhAFD7WQbhAFD7oYtyp/k//VD7WQbhAFD7WQY//VD7oYtyp/k//bAEWQY//bAEWQbhALAEoYtyp/k//bAEWQbhALAEp/nhALAEYTch9/m5AGT79/m5AJwE9/k7AZwEYTch9/m5AGT79/k7AZwE9/k7AWT7YTchCQa5AGT7CQY7AWT7CQY7AZwEYTchCQa5AGT7CQY7AZwECQa5AJwEYTch9/m5AGT7CQa5AGT7CQa5AJwEYTch9/m5AGT7CQa5AJwE9/m5AJwEYTch9/k7AWT79/k7AZwECQY7AZwEYTch9/k7AWT7CQY7AZwECQY7AWT7YTch9/m5AGT79/k7AWT7CQY7AWT7YTch9/m5AGT7CQY7AWT7CQa5AGT7YTch9/m5AJwECQa5AJwECQY7AZwEYTch9/m5AJwECQY7AZwE9/k7AZwEYTchJvr6AFr7Jvr6AL77JvoOBr77YTchJvr6AFr7JvoOBr77JvoOBlr7YTchhfr6AFr7hfoOBlr7hfoOBr77YTchhfr6AFr7hfoOBr77hfr6AL77YTchJvr6AFr7hfr6AFr7hfr6AL77YTchJvr6AFr7hfr6AL77Jvr6AL77YTchJvoOBlr7hfoOBlr7hfoOBr77YTchJvoOBlr7hfoOBr77JvoOBr77YTchJvr6AFr7JvoOBlr7hfoOBlr7YTchJvr6AFr7hfoOBlr7hfr6AFr7YTchJvr6AL77hfr6AL77hfoOBr77YTchJvr6AL77hfoOBr77JvoOBr77YTch5v36AFr75v36AL775v0OBr77YTch5v36AFr75v0OBr775v0OBlr7YTchRv76AFr7Rv4OBlr7Rv4OBr77YTchRv76AFr7Rv4OBr77Rv76AL77YTch5v36AFr7Rv76AFr7Rv76AL77YTch5v36AFr7Rv76AL775v36AL77YTch5v0OBlr7Rv4OBlr7Rv4OBr77YTch5v0OBlr7Rv4OBr775v0OBr77YTch5v36AFr75v0OBlr7Rv4OBlr7YTch5v36AFr7Rv4OBlr7Rv76AFr7YTch5v36AL77Rv76AL77Rv4OBr77YTch5v36AL77Rv4OBr775v0OBr77YTchugH6AFr7ugH6AL77ugEOBr77YTchugH6AFr7ugEOBr77ugEOBlr7YTchGgL6AFr7GgIOBlr7GgIOBr77YTchGgL6AFr7GgIOBr77GgL6AL77YTchugH6AFr7GgL6AFr7GgL6AL77YTchugH6AFr7GgL6AL77ugH6AL77YTchugEOBlr7GgIOBlr7GgIOBr77YTchugEOBlr7GgIOBr77ugEOBr77YTchugH6AFr7ugEOBlr7GgIOBlr7YTchugH6AFr7GgIOBlr7GgL6AFr7YTchugH6AL77GgL6AL77GgIOBr77YTchugH6AL77GgIOBr77ugEOBr77YTchewX6AFr7ewX6AL77ewUOBr77YTchewX6AFr7ewUOBr77ewUOBlr7YTch2gX6AFr72gUOBlr72gUOBr77YTch2gX6AFr72gUOBr772gX6AL77YTchewX6AFr72gX6AFr72gX6AL77YTchewX6AFr72gX6AL77ewX6AL77YTchewUOBlr7ewUOBr772gUOBr77YTchewUOBlr72gUOBr772gUOBlr7YTchewX6AFr7ewUOBlr72gUOBlr7YTchewX6AFr72gUOBlr72gX6AFr7YTchewX6AL772gX6AL772gUOBr77YTchewX6AL772gUOBr77ewUOBr77YTchFPtOAlD7FPtOAqD7FPv2BKD7YTchFPtOAlD7FPv2BKD7FPv2BFD7YTchRP1OAlD7RP32BFD7RP32BKD7YTchRP1OAlD7RP32BKD7RP1OAqD7YTchFPtOAlD7RP1OAlD7RP1OAqD7YTchFPtOAlD7RP1OAqD7FPtOAqD7YTchFPv2BFD7FPv2BKD7RP32BKD7YTchFPv2BFD7RP32BKD7RP32BFD7YTchFPtOAlD7FPv2BFD7RP32BFD7YTchFPtOAlD7RP32BFD7RP1OAlD7YTchFPtOAqD7RP1OAqD7RP32BKD7YTchFPtOAqD7RP32BKD7FPv2BKD7KENUVfuKAjL7VfuKAlr7Vfu6BFr7KENUVfuKAjL7Vfu6BFr7Vfu6BDL7KENUA/2KAjL7A/26BDL7A/26BFr7KENUA/2KAjL7A/26BFr7A/2KAlr7KENUVfuKAjL7A/2KAjL7A/2KAlr7KENUVfuKAjL7A/2KAlr7VfuKAlr7KENUVfu6BDL7Vfu6BFr7A/26BFr7KENUVfu6BDL7A/26BFr7A/26BDL7KENUVfuKAjL7Vfu6BDL7A/26BDL7KENUVfuKAjL7A/26BDL7A/2KAjL7KENUVfuKAlr7A/2KAlr7A/26BFr7KENUVfuKAlr7A/26BFr7Vfu6BFr7o2Y1FfyAAhT7FfyAAjz7FfzEBDz7o2Y1FfyAAhT7FfzEBDz7FfzEBBT7o2Y1QvyAAhT7QvzEBBT7QvzEBDz7o2Y1QvyAAhT7QvzEBDz7QvyAAjz7o2Y1FfyAAhT7QvyAAhT7QvyAAjz7o2Y1FfyAAhT7QvyAAjz7FfyAAjz7o2Y1FfzEBBT7FfzEBDz7QvzEBDz7o2Y1FfzEBBT7QvzEBDz7QvzEBBT7o2Y1FfyAAhT7FfzEBBT7QvzEBBT7o2Y1FfyAAhT7QvzEBBT7QvyAAhT7o2Y1FfyAAjz7QvyAAjz7QvzEBDz7o2Y1FfyAAjz7QvzEBDz7FfzEBDz7o2Y1UPu7AxT7UPu7Azz7UPvtAzz7o2Y1UPu7AxT7UPvtAzz7UPvtAxT7o2Y1CP27AxT7CP3tAxT7CP3tAzz7o2Y1CP27AxT7CP3tAzz7CP27Azz7o2Y1UPu7AxT7CP27AxT7CP27Azz7o2Y1UPu7AxT7CP27Azz7UPu7Azz7o2Y1UPvtAxT7UPvtAzz7CP3tAzz7o2Y1UPvtAxT7CP3tAzz7CP3tAxT7o2Y1UPu7AxT7UPvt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z/lEAhICH/pEAjoCz/lEAjoCo2Y1z/nYBBICz/nYBDoCH/rYBDoCo2Y1z/nYBBICH/rYBDoCH/rYBBICo2Y1z/lEAhICz/nYBBICH/rYBBICo2Y1z/lEAhICH/rYBBICH/pEAhICo2Y1z/lEAjoCH/pEAjoCH/rYBDoCo2Y1z/lEAjoCH/rYBDoCz/nYBDoCYTchJvr6AEIEJvr6AKYEJvoOBqYEYTchJvr6AEIEJvoOBqYEJvoOBkIEYTchhfr6AEIEhfoOBkIEhfoOBqYEYTchhfr6AEIEhfoOBqYEhfr6AKYEYTchJvr6AEIEhfr6AEIEhfr6AKYEYTchJvr6AEIEhfr6AKYEJvr6AKYEYTchJvoOBkIEJvoOBqYEhfoOBqYEYTchJvoOBkIEhfoOBqYEhfoOBkIEYTchJvr6AEIEJvoOBkIEhfoOBkIEYTchJvr6AEIEhfoOBkIEhfr6AEIEYTchJvr6AKYEhfr6AKYEhfoOBqYEYTchJvr6AKYEhfoOBqYEJvoOBqYEYTch5v36AEIE5v36AKYE5v0OBqYEYTch5v36AEIE5v0OBqYE5v0OBkIEYTchRv76AEIERv4OBkIERv4OBqYEYTchRv76AEIERv4OBqYERv76AKYEYTch5v36AEIERv76AEIERv76AKYEYTch5v36AEIERv76AKYE5v36AKYEYTch5v0OBkIERv4OBkIERv4OBqYEYTch5v0OBkIERv4OBqYE5v0OBqYEYTch5v36AEIE5v0OBkIERv4OBkIEYTch5v36AEIERv4OBkIERv76AEIEYTch5v36AKYERv76AKYERv4OBqYEYTch5v36AKYERv4OBqYE5v0OBqYEYTchugH6AEIEugH6AKYEugEOBqYEYTchugH6AEIEugEOBqYEugEOBkIEYTchGgL6AEIEGgIOBkIEGgIOBqYEYTchGgL6AEIEGgIOBqYEGgL6AKYEYTchugH6AEIEGgL6AEIEGgL6AKYEYTchugH6AEIEGgL6AKYEugH6AKYEYTchugEOBkIEugEOBqYEGgIOBqYEYTchugEOBkIEGgIOBqYEGgIOBkIEYTchugH6AEIEugEOBkIEGgIOBkIEYTchugH6AEIEGgIOBkIEGgL6AEIEYTchugH6AKYEGgL6AKYEGgIOBqYEYTchugH6AKYEGgIOBqYEugEOBqYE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vAL2BGAEYTch7AROAmAE7AT2BGAE7AT2BLAEYTch7AROAmAE7AT2BLAE7AROArAEYTchvAJOAmAE7AROAmAE7AROArAEYTchvAJOAmAE7AROArAEvAJOArAEYTchvAL2BGAEvAL2BLAE7AT2BLAEYTchvAL2BGAE7AT2BLAE7AT2BGAEYTchvAJOAmAEvAL2BGAE7AT2BGAEYTchvAJOAmAE7AT2BGAE7AROAmAEYTchvAJOArAE7AROArAE7AT2BLAEYTchvAJOArAE7AT2BLAEvAL2BLAEKENU/QKKAqYE/QKKAs4E/QK6BM4EKENU/QKKAqYE/QK6BM4E/QK6BKYEKENUqwSKAqYEqwS6BKYEqwS6BM4EKENUqwSKAqYEqwS6BM4EqwSKAs4EKENU/QKKAqYEqwSKAqYEqwSKAs4EKENU/QKKAqYEqwSKAs4E/QKKAs4EKENU/QK6BKYE/QK6BM4EqwS6BM4EKENU/QK6BKYEqwS6BM4EqwS6BKYEKENU/QKKAqYE/QK6BKYEqwS6BKYEKENU/QKKAqYEqwS6BKYEqwSKAqYEKENU/QKKAs4EqwSKAs4EqwS6BM4EKENU/QKKAs4EqwS6BM4E/QK6BM4Eo2Y1vgOAAsQEvgOAAuwEvgPEBOwEo2Y1vgOAAsQEvgPEBOwEvgPEBMQEo2Y16wOAAsQE6wPEBMQE6wPEBOwEo2Y16wOAAsQE6wPEBOwE6wOAAuwEo2Y1vgOAAsQE6wOAAsQE6wOAAuwEo2Y1vgOAAsQE6wOAAuwEvgOAAuwEo2Y1vgPEBMQEvgPEBOwE6wPEBOwEo2Y1vgPEBMQE6wPEBOwE6wPEBMQEo2Y1vgOAAsQEvgPEBMQE6wPEBMQEo2Y1vgOAAsQE6wPEBMQE6wOAAsQEo2Y1vgOAAuwE6wOAAuwE6wPEBOwEo2Y1vgOAAuwE6wPEBOwEvgPEBOwEo2Y1+AK7A8QE+AK7A+wE+ALtA+wEo2Y1+AK7A8QE+ALtA+wE+ALtA8QEo2Y1sAS7A8QEsATtA8QEsATtA+wEo2Y1sAS7A8QEsATtA+wEsAS7A+wEo2Y1+AK7A8QEsAS7A8QEsAS7A+wEo2Y1+AK7A8QEsAS7A+wE+AK7A+wEo2Y1+ALtA8QE+ALtA+wEsATtA+wEo2Y1+ALtA8QEsATtA+wEsATtA8QEo2Y1+AK7A8QE+ALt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Blr75v0OBr775v0iC777YTch5v0OBlr75v0iC7775v0iC1r7YTchRv4OBlr7Rv4iC1r7Rv4iC777YTchRv4OBlr7Rv4iC777Rv4OBr77YTch5v0iC1r75v0iC777Rv4iC777YTch5v0iC1r7Rv4iC777Rv4iC1r7YTch5v0OBlr75v0iC1r7Rv4iC1r7YTch5v0OBlr7Rv4iC1r7Rv4OBlr7YTch5v0OBr77Rv4OBr77Rv4iC777YTch5v0OBr77Rv4iC7775v0iC777YTchugEOBlr7ugEOBr77ugEiC777YTchugEOBlr7ugEiC777ugEiC1r7YTchGgIOBlr7GgIiC1r7GgIiC777YTchGgIOBlr7GgIiC777GgIOBr77YTchugEiC1r7ugEiC777GgIiC777YTchugEiC1r7GgIiC777GgIiC1r7YTchugEOBlr7ugEiC1r7GgIiC1r7YTchugEOBlr7GgIiC1r7GgIOBlr7YTchugEOBr77GgIOBr77GgIiC777YTchugEOBr77GgIiC777ugEiC777YTchewUOBlr7ewUOBr77ewUiC777YTchewUOBlr7ewUiC777ewUiC1r7YTch2gUOBlr72gUiC1r72gUiC777YTch2gUOBlr72gUiC7772gUOBr77YTchewUiC1r7ewUiC7772gUiC777YTchewUiC1r72gUiC7772gUiC1r7YTchewUOBlr7ewUiC1r72gUiC1r7YTchewUOBlr72gUiC1r72gUOBlr7YTchewUOBr772gUOBr772gUiC777YTchewUOBr772gUiC777ewUiC777YTchFPtiB1D7FPtiB6D7FPsKCqD7YTchFPtiB1D7FPsKCqD7FPsKClD7YTchRP1iB1D7RP0KClD7RP0KCqD7YTchRP1iB1D7RP0KCqD7RP1iB6D7YTchFPtiB1D7RP1iB1D7RP1iB6D7YTchFPtiB1D7RP1iB6D7FPtiB6D7YTchFPsKClD7FPsKCqD7RP0KCqD7YTchFPsKClD7RP0KCqD7RP0KClD7YTchFPtiB1D7FPsKClD7RP0KClD7YTchFPtiB1D7RP0KClD7RP1iB1D7YTchFPtiB6D7RP1iB6D7RP0KCqD7YTchFPtiB6D7RP0KCqD7FPsKCqD7KENUVfueBzL7VfueB1r7VfvOCVr7KENUVfueBzL7VfvOCVr7VfvOCTL7KENUA/2eBzL7A/3OCTL7A/3OCVr7KENUA/2eBzL7A/3OCVr7A/2eB1r7KENUVfueBzL7A/2eBzL7A/2eB1r7KENUVfueBzL7A/2eB1r7VfueB1r7KENUVfvOCTL7VfvOCVr7A/3OCVr7KENUVfvOCTL7A/3OCVr7A/3OCTL7KENUVfueBzL7VfvOCTL7A/3OCTL7KENUVfueBzL7A/3OCTL7A/2eBzL7KENUVfueB1r7A/2eB1r7A/3OCVr7KENUVfueB1r7A/3OCVr7VfvOCVr7o2Y1FfyUBxT7FfyUBzz7FfzYCTz7o2Y1FfyUBxT7FfzYCTz7FfzYCRT7o2Y1QvyUBxT7QvzYCRT7QvzYCTz7o2Y1QvyUBxT7QvzYCTz7QvyUBzz7o2Y1FfyUBxT7QvyUBxT7QvyUBzz7o2Y1FfyUBxT7QvyUBzz7FfyUBzz7o2Y1FfzYCRT7FfzYCTz7QvzYCTz7o2Y1FfzYCRT7QvzYCTz7QvzYCRT7o2Y1FfyUBxT7FfzYCRT7QvzYCRT7o2Y1FfyUBxT7QvzYCRT7QvyUBxT7o2Y1FfyUBzz7QvyUBzz7QvzYCTz7o2Y1FfyUBzz7QvzYCTz7FfzYCTz7o2Y1UPvPCBT7UPvPCDz7UPsBCTz7o2Y1UPvPCBT7UPsBCTz7UPsBCRT7o2Y1CP3PCBT7CP0BCRT7CP0BCTz7o2Y1CP3PCBT7CP0BCTz7CP3PCDz7o2Y1UPvPCBT7CP3PCBT7CP3PCDz7o2Y1UPvPCBT7CP3PCDz7UPvPCDz7o2Y1UPsBCRT7UPsBCTz7CP0BCTz7o2Y1UPsBCRT7CP0BCTz7CP0BCRT7o2Y1UPvPCBT7UPsBCRT7CP0BCRT7o2Y1UPvPCBT7CP0BCRT7CP3PCBT7o2Y1UPvPCDz7CP3PCDz7CP0BCTz7o2Y1UPvPCDz7CP0BCTz7UPsBCTz7o2Y1tfo1B8n6tfo1B4f7tfp7B4f7o2Y1tfo1B8n6tfp7B4f7tfp7B8n6o2Y1o/01B8n6o/17B8n6o/17B4f7o2Y1o/01B8n6o/17B4f7o/01B4f7o2Y1tfo1B8n6o/01B8n6o/01B4f7o2Y1tfo1B8n6o/01B4f7tfo1B4f7o2Y1tfp7B8n6tfp7B4f7o/17B4f7o2Y1tfp7B8n6o/17B4f7o/17B8n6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B9b8R/pdB97+ND1H9/ldB9b8R/pdB97+9/ldB97+ND1H9/nnCdb89/nnCd7+R/rnCd7+ND1H9/nnCdb8R/rnCd7+R/rnCdb8ND1H9/ldB9b89/nnCdb8R/rnCdb8ND1H9/ldB9b8R/rnCdb8R/pdB9b8ND1H9/ldB97+R/pdB97+R/rnCd7+ND1H9/ldB97+R/rnCd7+9/nnCd7+o2Y1z/lYB8b9z/lYB+79z/nsCe79o2Y1z/lYB8b9z/nsCe79z/nsCcb9o2Y1H/pYB8b9H/rsCcb9H/rsCe79o2Y1H/pYB8b9H/rsCe79H/pYB+79o2Y1z/lYB8b9H/pYB8b9H/pYB+79o2Y1z/lYB8b9H/pYB+79z/lYB+79o2Y1z/nsCcb9z/nsCe79H/rsCe79o2Y1z/nsCcb9H/rsCe79H/rsCcb9o2Y1z/lYB8b9z/nsCcb9H/rsCcb9o2Y1z/lYB8b9H/rsCcb9H/pYB8b9o2Y1z/lYB+79H/pYB+79H/rsCe79o2Y1z/lYB+79H/rsCe79z/nsCe79ND1H9/ldByIB9/ldByoD9/nnCSoDND1H9/ldByIB9/nnCSoD9/nnCSIBND1HR/pdByIBR/rnCSIBR/rnCSoDND1HR/pdByIBR/rnCSoDR/pdByoDND1H9/ldByIBR/pdByIBR/pdByoDND1H9/ldByIBR/pdByoD9/ldByoDND1H9/nnCSIB9/nnCSoDR/rnCSoDND1H9/nnCSIBR/rnCSoDR/rnCSIBND1H9/ldByIB9/nnCSIBR/rnCSIBND1H9/ldByIBR/rnCSIBR/pdByIBND1H9/ldByoDR/pdByoDR/rnCSoDND1H9/ldByoDR/rnCSoD9/nnCSoDo2Y1z/lYBxICz/lYBzoCz/nsCToCo2Y1z/lYBxICz/nsCToCz/nsCRICo2Y1H/pYBxICH/rsCRICH/rsCToCo2Y1H/pYBxICH/rsCToCH/pYBzoCo2Y1z/lYBxICH/pYBxICH/pYBzoCo2Y1z/lYBxICH/pYBzoCz/lYBzoCo2Y1z/nsCRICz/nsCToCH/rsCToCo2Y1z/nsCRICH/rsCToCH/rsCRICo2Y1z/lYBxICz/nsCRICH/rsCRICo2Y1z/lYBxICH/rsCRICH/pYBxICo2Y1z/lYBzoCH/pYBzoCH/rsCToCo2Y1z/lYBzoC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XQI1BzcFo2Y1XQJ7B3kEXQJ7BzcFSwV7BzcFo2Y1XQJ7B3kESwV7BzcFSwV7B3kEo2Y1XQI1B3kEXQJ7B3kESwV7B3kEo2Y1XQI1B3kESwV7B3kESwU1B3kEo2Y1XQI1BzcFSwU1BzcFSwV7BzcFo2Y1XQI1BzcFSwV7BzcFXQJ7BzcFND1HuQVdB9b8uQVdB97+uQXnCd7+ND1HuQVdB9b8uQXnCd7+uQXnCdb8ND1HCQZdB9b8CQbnCdb8CQbnCd7+ND1HCQZdB9b8CQbnCd7+CQZdB97+ND1HuQVdB9b8CQZdB9b8CQZdB97+ND1HuQVdB9b8CQZdB97+uQVdB97+ND1HuQXnCdb8uQXnCd7+CQbnCd7+ND1HuQXnCdb8CQbnCd7+CQbnCdb8ND1HuQVdB9b8uQXnCdb8CQbnCdb8ND1HuQVdB9b8CQbnCdb8CQZdB9b8ND1HuQVdB97+CQZdB97+CQbnCd7+ND1HuQVdB97+CQbnCd7+uQXnCd7+o2Y14QVYB8b94QVYB+794QXsCe79o2Y14QVYB8b94QXsCe794QXsCcb9o2Y1MQZYB8b9MQbsCcb9MQbsCe79o2Y1MQZYB8b9MQbsCe79MQZYB+79o2Y14QVYB8b9MQZYB8b9MQZYB+79o2Y14QVYB8b9MQZYB+794QVYB+79o2Y14QXsCcb94QXsCe79MQbsCe79o2Y14QXsCcb9MQbsCe79MQbsCcb9o2Y14QVYB8b94QXsCcb9MQbsCcb9o2Y14QVYB8b9MQbsCcb9MQZYB8b9o2Y14QVYB+79MQZYB+79MQbsCe79o2Y14QVYB+79MQbsCe794QXsCe79ND1HuQVdByIBuQVdByoDuQXnCSoDND1HuQVdByIBuQXnCSoDuQXnCSIBND1HCQZdByIBCQbnCSIBCQbnCSoDND1HCQZdByIBCQbnCSoDCQZdByoDND1HuQVdByIBCQZdByIBCQZdByoDND1HuQVdByIBCQZdByoDuQVdByoDND1HuQXnCSIBuQXnCSoDCQbnCSoDND1HuQXnCSIBCQbnCSoDCQbnCSIBND1HuQVdByIBuQXnCSIBCQbnCSIBND1HuQVdByIBCQbnCSIBCQZdByIBND1HuQVdByoDCQZdByoDCQbnCSoDND1HuQVdByoDCQbnCSoDuQXnCSoDo2Y14QVYBxIC4QVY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DXz9/fjdDbb9/fjdDXz9fTMgAwe3DXz9AwfdDXz9AwfdDbb9fTMgAwe3DXz9AwfdDbb9Awe3Dbb9fTMg/fi3DXz9Awe3DXz9Awe3Dbb9fTMg/fi3DXz9Awe3Dbb9/fi3Dbb9fTMg/fjdDXz9/fjdDbb9AwfdDbb9fTMg/fjdDXz9AwfdDbb9AwfdDXz9fTMg/fi3DXz9/fjdDXz9AwfdDXz9fTMg/fi3DXz9AwfdDXz9Awe3DXz9fTMg/fi3Dbb9Awe3Dbb9AwfdDbb9fTMg/fi3Dbb9AwfdDbb9/fjdDbb9fTMg/fgDDa/8/fgDDen8/fgpDen8fTMg/fgDDa/8/fgpDen8/fgpDa/8fTMgAwcDDa/8AwcpDa/8AwcpDen8fTMgAwcDDa/8AwcpDen8AwcDDen8fTMg/fgDDa/8AwcDDa/8AwcDDen8fTMg/fgDDa/8AwcDDen8/fgDDen8fTMg/fgpDa/8/fgpDen8AwcpDen8fTMg/fgpDa/8AwcpDen8AwcpDa/8fTMg/fgDDa/8/fgpDa/8AwcpDa/8fTMg/fgDDa/8AwcpDa/8AwcDDa/8fTMg/fgDDen8AwcDDen8AwcpDen8fTMg/fgDDen8AwcpDen8/fgpDen8fTMg/fhPDOP7/fhPDBz8/fh1DBz8fTMg/fhPDOP7/fh1DBz8/fh1DOP7fTMgAwdPDOP7Awd1DOP7Awd1DBz8fTMgAwdPDOP7Awd1DBz8AwdPDBz8fTMg/fhPDOP7AwdPDOP7AwdPDBz8fTMg/fhPDOP7AwdPDBz8/fhPDBz8fTMg/fh1DOP7/fh1DBz8Awd1DBz8fTMg/fh1DOP7Awd1DBz8Awd1DOP7fTMg/fhPDOP7/fh1DOP7Awd1DOP7fTMg/fhPDOP7Awd1DOP7AwdPDOP7fTMg/fhPDBz8AwdPDBz8Awd1DBz8fTMg/fhPDBz8Awd1DBz8/fh1DBz8fTMg/fibCxb7/fibC077/fjBC077fTMg/fibCxb7/fjBC077/fjBCxb7fTMgAwebCxb7AwfBCxb7AwfBC077fTMgAwebCxb7AwfBC077AwebC077fTMg/fibCxb7AwebCxb7AwebC077fTMg/fibCxb7AwebC077/fibC077fTMg/fjBCxb7/fjBC077AwfBC077fTMg/fjBCxb7AwfBC077AwfBCxb7fTMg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Dn4BfTMg/fhrDn4BAweRDn4BAwdrDn4BfTMg/fhrDrYBAwdrDrYBAweRDrYBfTMg/fhrDrYBAweRDrYB/fiRDrYBfTMg/fi3DUoC/fi3DYQC/fjdDYQCfTMg/fi3DUoC/fjdDYQC/fjdDUoCfTMgAwe3DUoCAwfdDUoCAwfdDYQCfTMgAwe3DUoCAwfdDYQCAwe3DYQCfTMg/fi3DUoCAwe3DUoCAwe3DYQCfTMg/fi3DUoCAwe3DYQC/fi3DYQCfTMg/fjdDUoC/fjdDYQCAwfdDYQCfTMg/fjdDUoCAwfdDYQCAwfdDUoCfTMg/fi3DUoC/fjdDUoCAwfdDUoCfTMg/fi3DUoCAwfdDUoCAwe3DUoCfTMg/fi3DYQCAwe3DYQCAwfdDYQCfTMg/fi3DYQCAwfdDYQC/fjdDYQCfTMg/fgDDRcD/fgDDVED/fgpDVEDfTMg/fgDDRcD/fgpDVED/fgpDRcDfTMgAwcDDRcDAwcpDRcDAwcpDVEDfTMgAwcDDRcDAwcpDVEDAwcDDVEDfTMg/fgDDRcDAwcDDRcDAwcDDVEDfTMg/fgDDRcDAwcDDVED/fgDDVEDfTMg/fgpDRcD/fgpDVEDAwcpDVEDfTMg/fgpDRcDAwcpDVEDAwcpDRcDfTMg/fgDDRcD/fgpDRcDAwcpDRcDfTMg/fgDDRcDAwcpDRcDAwcDDRcDfTMg/fgDDVEDAwcDDVEDAwcpDVEDfTMg/fgDDVEDAwcpDVED/fgpDVEDfTMg/fhPDOQD/fhPDB0E/fh1DB0EfTMg/fhPDOQD/fh1DB0E/fh1DOQDfTMgAwdPDOQDAwd1DOQDAwd1DB0EfTMgAwdPDOQDAwd1DB0EAwdPDB0EfTMg/fhPDOQDAwdPDOQDAwdPDB0EfTMg/fhPDOQDAwdPDB0E/fhPDB0EfTMg/fh1DOQD/fh1DB0EAwd1DB0EfTMg/fh1DOQDAwd1DB0EAwd1DOQDfTMg/fhPDOQD/fh1DOQDAwd1DOQDfTMg/fhPDOQDAwd1DOQDAwdPDOQDfTMg/fhPDB0EAwdPDB0EAwd1DB0EfTMg/fhPDB0EAwd1DB0E/fh1DB0EfTMg/fibC7IE/fibC+oE/fjBC+oEfTMg/fibC7IE/fjBC+oE/fjBC7IEfTMgAwebC7IEAwfBC7IEAwfBC+oEfTMgAwebC7IEAwfBC+oEAwebC+oEfTMg/fibC7IEAwebC7IEAwebC+oEfTMg/fibC7IEAwebC+oE/fibC+oEfTMg/fjBC7IE/fjBC+oEAwfBC+oEfTMg/fjBC7IEAwfBC+oEAwfBC7IEfTMg/fibC7IE/fjBC7IEAwfBC7IEfTMg/fibC7IEAwfBC7IEAwebC7IEfTMg/fibC+oEAwebC+oEAwfBC+oEfTMg/fibC+oEAwfBC+oE/fjBC+oEYTchB/m0CloFB/m0Cr4FB/lAC74FYTchB/m0CloFB/lAC74FB/lAC1oFYTch+Qa0CloF+QZAC1oF+QZAC74FYTch+Qa0CloF+QZAC74F+Qa0Cr4FYTchB/m0CloF+Qa0CloF+Qa0Cr4FYTchB/m0CloF+Qa0Cr4FB/m0Cr4FYTchB/lAC1oFB/lAC74F+QZAC74FYTchB/lAC1oF+QZAC74F+QZAC1oFYTchB/m0CloFB/lAC1oF+QZAC1oFYTchB/m0CloF+QZAC1oF+Qa0CloFYTchB/m0Cr4F+Qa0Cr4F+QZAC74FYTchB/m0Cr4F+QZAC74FB/lAC74FFnV5DP7MDJADDP53DUwGDP7YDTQGFnV5DP7MDJADDP7YDTQGDP4tDXgDFnV59AHMDJAD9AEtDXgD9AHYDTQGFnV59AHMDJAD9AHYDTQG9AF3DUwGFnV5DP7MDJAD9AHMDJAD9AF3DUwGFnV5DP7MDJAD9AF3DUwGDP53DUwGFnV5DP4tDXgDDP7YDTQG9AHYDTQGFnV5DP4tDXgD9AHYDTQG9AEtDXgDFnV5DP7MDJADDP4tDXgD9AEtDXgDFnV5DP7MDJAD9AEtDXgD9AHMDJADFnV5DP53DUwG9AF3DUwG9AHYDTQGFnV5DP53DUwG9AHYDTQGDP7YDTQGrkIj3/iMD6H/3/iMD18A3/gYEF8ArkIj3/iMD6H/3/gYEF8A3/gYEKH/rkIjIQeMD6H/IQcYEKH/IQcYEF8ArkIjIQeMD6H/IQcYEF8AIQeMD18ArkIj3/iMD6H/IQeMD6H/IQeMD18ArkIj3/iMD6H/IQeMD18A3/iMD18ArkIj3/gYEKH/3/gYEF8AIQcYEF8ArkIj3/gYEKH/IQcYEF8AIQcYEKH/rkIj3/iMD6H/3/gYEKH/IQcYEKH/rkIj3/iMD6H/IQcYEKH/IQeMD6H/rkIj3/iMD18AIQeMD18AIQcYEF8ArkIj3/iMD18AIQcYEF8A3/gYEF8AoYtyDANXDT/9DANXDdn+DAPBEdn+oYtyDANXDT/9DAPBEdn+DAPBET/9oYtynARXDT/9nATBET/9nATBEdn+oYtynARXDT/9nATBEdn+nARXDdn+oYtyDANXDT/9nARXDT/9nARXDdn+oYtyDANXDT/9nARXDdn+DANXDdn+oYtyDAPBET/9DAPBEdn+nATBEdn+oYtyDAPBET/9nATBEdn+nATBET/9oYtyDANXDT/9DAPBET/9nATBET/9oYtyDANXDT/9nATBET/9nARXDT/9oYtyDANXDdn+nARXDdn+nATBEdn+oYtyDANXDdn+nATBEdn+DAPBEdn+YTch0AJxEQ390AJxEQv/0AIbEgv/YTch0AJxEQ390AIbEgv/0AIbEg39YTch2ARxEQ392AQbEg392AQbEgv/YTch2ARxEQ392AQbEgv/2ARxEQv/YTch0AJxEQ392ARxEQ392ARxEQv/YTch0AJxEQ392ARxEQv/0AJxEQv/YTch0AIbEg390AIbEgv/2AQbEgv/YTch0AIbEg392AQbEgv/2AQbEg39YTch0AJxEQ390AIbEg392AQbEg39YTch0AJxEQ392AQbEg392ARxEQ39YTch0AJxEQv/2ARxEQv/2AQbEgv/YTch0AJxEQv/2AQbEgv/0AIbEgv/",house1:"/+KtJPpw/pv7JPpw/mUEJPr6CmUE/+KtJPpw/pv7JPr6CmUEJPr6Cpv7/+Kt3AVw/pv73AX6Cpv73AX6CmUE/+Kt3AVw/pv73AX6CmUE3AVw/mUE/+KtJPpw/pv73AVw/pv73AVw/mUE/+KtJPpw/pv73AVw/mUEJPpw/mUE/+KtJPr6Cpv7JPr6CmUE3AX6CmUE/+KtJPr6Cpv73AX6CmUE3AX6Cpv7/+KtJPpw/pv7JPr6Cpv73AX6Cpv7/+KtJPpw/pv73AX6Cpv73AVw/pv7/+KtJPpw/mUE3AVw/mUE3AX6CmUE/+KtJPpw/mUE3AX6CmUEJPr6CmUEoYtyp/k//VD7p/k//bAEp/nhALAEoYtyp/k//VD7p/nhALAEp/nhAFD7oYtyWQY//VD7WQbhAFD7WQbhALAEoYtyWQY//VD7WQbhALAEWQY//bAEoYtyp/k//VD7WQY//VD7WQY//bAEoYtyp/k//VD7WQY//bAEp/k//bAEoYtyp/nhAFD7p/nhALAEWQbhALAEoYtyp/nhAFD7WQbhALAEWQbhAFD7oYtyp/k//VD7p/nhAFD7WQbhAFD7oYtyp/k//VD7WQbhAFD7WQY//VD7oYtyp/k//bAEWQY//bAEWQbhALAEoYtyp/k//bAEWQbhALAEp/nhALAEYTch9/m5AGT79/m5AJwE9/k7AZwEYTch9/m5AGT79/k7AZwE9/k7AWT7YTchCQa5AGT7CQY7AWT7CQY7AZwEYTchCQa5AGT7CQY7AZwECQa5AJwEYTch9/m5AGT7CQa5AGT7CQa5AJwEYTch9/m5AGT7CQa5AJwE9/m5AJwEYTch9/k7AWT79/k7AZwECQY7AZwEYTch9/k7AWT7CQY7AZwECQY7AWT7YTch9/m5AGT79/k7AWT7CQY7AWT7YTch9/m5AGT7CQY7AWT7CQa5AGT7YTch9/m5AJwECQa5AJwECQY7AZwEYTch9/m5AJwECQY7AZwE9/k7AZwEYTchJvr6AFr7Jvr6AL77JvoOBr77YTchJvr6AFr7JvoOBr77JvoOBlr7YTchhfr6AFr7hfoOBlr7hfoOBr77YTchhfr6AFr7hfoOBr77hfr6AL77YTchJvr6AFr7hfr6AFr7hfr6AL77YTchJvr6AFr7hfr6AL77Jvr6AL77YTchJvoOBlr7hfoOBlr7hfoOBr77YTchJvoOBlr7hfoOBr77JvoOBr77YTchJvr6AFr7JvoOBlr7hfoOBlr7YTchJvr6AFr7hfoOBlr7hfr6AFr7YTchJvr6AL77hfr6AL77hfoOBr77YTchJvr6AL77hfoOBr77JvoOBr77YTch5v36AFr75v36AL775v0OBr77YTch5v36AFr75v0OBr775v0OBlr7YTchRv76AFr7Rv4OBlr7Rv4OBr77YTchRv76AFr7Rv4OBr77Rv76AL77YTch5v36AFr7Rv76AFr7Rv76AL77YTch5v36AFr7Rv76AL775v36AL77YTch5v0OBlr7Rv4OBlr7Rv4OBr77YTch5v0OBlr7Rv4OBr775v0OBr77YTch5v36AFr75v0OBlr7Rv4OBlr7YTch5v36AFr7Rv4OBlr7Rv76AFr7YTch5v36AL77Rv76AL77Rv4OBr77YTch5v36AL77Rv4OBr775v0OBr77YTchugH6AFr7ugH6AL77ugEOBr77YTchugH6AFr7ugEOBr77ugEOBlr7YTchGgL6AFr7GgIOBlr7GgIOBr77YTchGgL6AFr7GgIOBr77GgL6AL77YTchugH6AFr7GgL6AFr7GgL6AL77YTchugH6AFr7GgL6AL77ugH6AL77YTchugEOBlr7GgIOBlr7GgIOBr77YTchugEOBlr7GgIOBr77ugEOBr77YTchugH6AFr7ugEOBlr7GgIOBlr7YTchugH6AFr7GgIOBlr7GgL6AFr7YTchugH6AL77GgL6AL77GgIOBr77YTchugH6AL77GgIOBr77ugEOBr77YTchewX6AFr7ewX6AL77ewUOBr77YTchewX6AFr7ewUOBr77ewUOBlr7YTch2gX6AFr72gUOBlr72gUOBr77YTch2gX6AFr72gUOBr772gX6AL77YTchewX6AFr72gX6AFr72gX6AL77YTchewX6AFr72gX6AL77ewX6AL77YTchewUOBlr7ewUOBr772gUOBr77YTchewUOBlr72gUOBr772gUOBlr7YTchewX6AFr7ewUOBlr72gUOBlr7YTchewX6AFr72gUOBlr72gX6AFr7YTchewX6AL772gX6AL772gUOBr77YTchewX6AL772gUOBr77ewUOBr77YTchFPtOAlD7FPtOAqD7FPv2BKD7YTchFPtOAlD7FPv2BKD7FPv2BFD7YTchRP1OAlD7RP32BFD7RP32BKD7YTchRP1OAlD7RP32BKD7RP1OAqD7YTchFPtOAlD7RP1OAlD7RP1OAqD7YTchFPtOAlD7RP1OAqD7FPtOAqD7YTchFPv2BFD7FPv2BKD7RP32BKD7YTchFPv2BFD7RP32BKD7RP32BFD7YTchFPtOAlD7FPv2BFD7RP32BFD7YTchFPtOAlD7RP32BFD7RP1OAlD7YTchFPtOAqD7RP1OAqD7RP32BKD7YTchFPtOAqD7RP32BKD7FPv2BKD7KENUVfuKAjL7VfuKAlr7Vfu6BFr7KENUVfuKAjL7Vfu6BFr7Vfu6BDL7KENUA/2KAjL7A/26BDL7A/26BFr7KENUA/2KAjL7A/26BFr7A/2KAlr7KENUVfuKAjL7A/2KAjL7A/2KAlr7KENUVfuKAjL7A/2KAlr7VfuKAlr7KENUVfu6BDL7Vfu6BFr7A/26BFr7KENUVfu6BDL7A/26BFr7A/26BDL7KENUVfuKAjL7Vfu6BDL7A/26BDL7KENUVfuKAjL7A/26BDL7A/2KAjL7KENUVfuKAlr7A/2KAlr7A/26BFr7KENUVfuKAlr7A/26BFr7Vfu6BFr7o2Y1FfyAAhT7FfyAAjz7FfzEBDz7o2Y1FfyAAhT7FfzEBDz7FfzEBBT7o2Y1QvyAAhT7QvzEBBT7QvzEBDz7o2Y1QvyAAhT7QvzEBDz7QvyAAjz7o2Y1FfyAAhT7QvyAAhT7QvyAAjz7o2Y1FfyAAhT7QvyAAjz7FfyAAjz7o2Y1FfzEBBT7FfzEBDz7QvzEBDz7o2Y1FfzEBBT7QvzEBDz7QvzEBBT7o2Y1FfyAAhT7FfzEBBT7QvzEBBT7o2Y1FfyAAhT7QvzEBBT7QvyAAhT7o2Y1FfyAAjz7QvyAAjz7QvzEBDz7o2Y1FfyAAjz7QvzEBDz7FfzEBDz7o2Y1UPu7AxT7UPu7Azz7UPvtAzz7o2Y1UPu7AxT7UPvtAzz7UPvtAxT7o2Y1CP27AxT7CP3tAxT7CP3tAzz7o2Y1CP27AxT7CP3tAzz7CP27Azz7o2Y1UPu7AxT7CP27AxT7CP27Azz7o2Y1UPu7AxT7CP27Azz7UPu7Azz7o2Y1UPvtAxT7UPvtAzz7CP3tAzz7o2Y1UPvtAxT7CP3tAzz7CP3tAxT7o2Y1UPu7AxT7UPvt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z/lEAhICH/pEAjoCz/lEAjoCo2Y1z/nYBBICz/nYBDoCH/rYBDoCo2Y1z/nYBBICH/rYBDoCH/rYBBICo2Y1z/lEAhICz/nYBBICH/rYBBICo2Y1z/lEAhICH/rYBBICH/pEAhICo2Y1z/lEAjoCH/pEAjoCH/rYBDoCo2Y1z/lEAjoCH/rYBDoCz/nYBDoCYTchJvr6AEIEJvr6AKYEJvoOBqYEYTchJvr6AEIEJvoOBqYEJvoOBkIEYTchhfr6AEIEhfoOBkIEhfoOBqYEYTchhfr6AEIEhfoOBqYEhfr6AKYEYTchJvr6AEIEhfr6AEIEhfr6AKYEYTchJvr6AEIEhfr6AKYEJvr6AKYEYTchJvoOBkIEJvoOBqYEhfoOBqYEYTchJvoOBkIEhfoOBqYEhfoOBkIEYTchJvr6AEIEJvoOBkIEhfoOBkIEYTchJvr6AEIEhfoOBkIEhfr6AEIEYTchJvr6AKYEhfr6AKYEhfoOBqYEYTchJvr6AKYEhfoOBqYEJvoOBqYEYTch5v36AEIE5v36AKYE5v0OBqYEYTch5v36AEIE5v0OBqYE5v0OBkIEYTchRv76AEIERv4OBkIERv4OBqYEYTchRv76AEIERv4OBqYERv76AKYEYTch5v36AEIERv76AEIERv76AKYEYTch5v36AEIERv76AKYE5v36AKYEYTch5v0OBkIERv4OBkIERv4OBqYEYTch5v0OBkIERv4OBqYE5v0OBqYEYTch5v36AEIE5v0OBkIERv4OBkIEYTch5v36AEIERv4OBkIERv76AEIEYTch5v36AKYERv76AKYERv4OBqYEYTch5v36AKYERv4OBqYE5v0OBqYEYTchugH6AEIEugH6AKYEugEOBqYEYTchugH6AEIEugEOBqYEugEOBkIEYTchGgL6AEIEGgIOBkIEGgIOBqYEYTchGgL6AEIEGgIOBqYEGgL6AKYEYTchugH6AEIEGgL6AEIEGgL6AKYEYTchugH6AEIEGgL6AKYEugH6AKYEYTchugEOBkIEugEOBqYEGgIOBqYEYTchugEOBkIEGgIOBqYEGgIOBkIEYTchugH6AEIEugEOBkIEGgIOBkIEYTchugH6AEIEGgIOBkIEGgL6AEIEYTchugH6AKYEGgL6AKYEGgIOBqYEYTchugH6AKYEGgIOBqYEugEOBqYEYTchewX6AEIEewX6AKYEewUOBqYEYTchewX6AEIEewUOBqYEewUOBkIEYTch2gX6AEIE2gUOBkIE2gUOBqYEYTch2gX6AEIE2gUOBqYE2gX6AKYEYTchewX6AEIE2gX6AEIE2gX6AKYEYTchewX6AEIE2gX6AKYEewX6AKYEYTchewUOBkIEewUOBqYE2gUOBqYEYTchewUOBkIE2gUOBqYE2gUOBkIEYTchewX6AEIEewUOBkIE2gUOBkIEYTchewX6AEIE2gUOBkIE2gX6AEIEYTchewX6AKYE2gX6AKYE2gUOBqYEYTchewX6AKYE2gUOBqYEewUOBqYEYTchFPtOAmAEFPtOArAEFPv2BLAEYTchFPtOAmAEFPv2BLAEFPv2BGAEYTchRP1OAmAERP32BGAERP32BLAEYTchRP1OAmAERP32BLAERP1OArAEYTchFPtOAmAERP1OAmAERP1OArAEYTchFPtOAmAERP1OArAEFPtOArAEYTchFPv2BGAEFPv2BLAERP32BLAEYTchFPv2BGAERP32BLAERP32BGAEYTchFPtOAmAEFPv2BGAERP32BGAEYTchFPtOAmAERP32BGAERP1OAmAEYTchFPtOArAERP1OArAERP32BLAEYTchFPtOArAERP32BLAEFPv2BLAEKENUVfuKAqYEVfuKAs4EVfu6BM4EKENUVfuKAqYEVfu6BM4EVfu6BKYEKENUA/2KAqYEA/26BKYEA/26BM4EKENUA/2KAqYEA/26BM4EA/2KAs4EKENUVfuKAqYEA/2KAqYEA/2KAs4EKENUVfuKAqYEA/2KAs4EVfuKAs4EKENUVfu6BKYEVfu6BM4EA/26BM4EKENUVfu6BKYEA/26BM4EA/26BKYEKENUVfuKAqYEVfu6BKYEA/26BKYEKENUVfuKAqYEA/26BKYEA/2KAqYEKENUVfuKAs4EA/2KAs4EA/26BM4EKENUVfuKAs4EA/26BM4EVfu6BM4Eo2Y1FfyAAsQEFfyAAuwEFfzEBOwEo2Y1FfyAAsQEFfzEBOwEFfzEBMQEo2Y1QvyAAsQEQvzEBMQEQvzEBOwEo2Y1QvyAAsQEQvzEBOwEQvyAAuwEo2Y1FfyAAsQEQvyAAsQEQvyAAuwEo2Y1FfyAAsQEQvyAAuwEFfyAAuwEo2Y1FfzEBMQEFfzEBOwEQvzEBOwEo2Y1FfzEBMQEQvzEBOwEQvzEBMQEo2Y1FfyAAsQEFfzEBMQEQvzEBMQEo2Y1FfyAAsQEQvzEBMQEQvyAAsQEo2Y1FfyAAuwEQvyAAuwEQvzEBOwEo2Y1FfyAAuwEQvzEBOwEFfzEBOwEo2Y1UPu7A8QEUPu7A+wEUPvtA+wEo2Y1UPu7A8QEUPvtA+wEUPvtA8QEo2Y1CP27A8QECP3tA8QECP3tA+wEo2Y1CP27A8QECP3tA+wECP27A+wEo2Y1UPu7A8QECP27A8QECP27A+wEo2Y1UPu7A8QECP27A+wEUPu7A+wEo2Y1UPvtA8QEUPvtA+wECP3tA+wEo2Y1UPvtA8QECP3tA+wECP3tA8QEo2Y1UPu7A8QEUPvtA8QECP3tA8QEo2Y1UPu7A8QECP3tA8QECP27A8QEo2Y1UPu7A+wECP27A+wECP3tA+wEo2Y1UPu7A+wECP3tA+wEUPvtA+wEo2Y1tfohAnkEtfohAjcFtfpnAjcFo2Y1tfohAnkEtfpnAjcFtfpnAnkEo2Y1o/0hAnkEo/1nAnkEo/1nAjcFo2Y1o/0hAnkEo/1nAjcFo/0hAjcFo2Y1tfohAnkEo/0hAnkEo/0hAjcFo2Y1tfohAnkEo/0hAjcFtfohAjcFo2Y1tfpnAnkEtfpnAjcFo/1nAjcFo2Y1tfpnAnkEo/1nAjcFo/1nAnkEo2Y1tfohAnkEtfpnAnkEo/1nAnkEo2Y1tfohAnkEo/1nAnkEo/0hAnkEo2Y1tfohAjcFo/0hAjcFo/1nAjcFo2Y1tfohAjcFo/1nAjcFtfpnAjcFYTch6P7wAGAE6P7wALAE6P48BbAEYTch6P7wAGAE6P48BbAE6P48BWAEYTchGAHwAGAEGAE8BWAEGAE8BbAEYTchGAHwAGAEGAE8BbAEGAHwALAEYTch6P7wAGAEGAHwAGAEGAHwALAEYTch6P7wAGAEGAHwALAE6P7wALAEYTch6P48BWAE6P48BbAEGAE8BbAEYTch6P48BWAEGAE8BbAEGAE8BWAEYTch6P7wAGAE6P48BWAEGAE8BWAEYTch6P7wAGAEGAE8BWAEGAHwAGAEYTch6P7wALAEGAHwALAEGAE8BbAEYTch6P7wALAEGAE8BbAE6P48BbAEYTchvAJOAmAEvAJOArAEvAL2BLAEYTchvAJOAmAEvAL2BLAEvAL2BGAEYTch7AROAmAE7AT2BGAE7AT2BLAEYTch7AROAmAE7AT2BLAE7AROArAEYTchvAJOAmAE7AROAmAE7AROArAEYTchvAJOAmAE7AROArAEvAJOArAEYTchvAL2BGAEvAL2BLAE7AT2BLAEYTchvAL2BGAE7AT2BLAE7AT2BGAEYTchvAJOAmAEvAL2BGAE7AT2BGAEYTchvAJOAmAE7AT2BGAE7AROAmAEYTchvAJOArAE7AROArAE7AT2BLAEYTchvAJOArAE7AT2BLAEvAL2BLAEKENU/QKKAqYE/QKKAs4E/QK6BM4EKENU/QKKAqYE/QK6BM4E/QK6BKYEKENUqwSKAqYEqwS6BKYEqwS6BM4EKENUqwSKAqYEqwS6BM4EqwSKAs4EKENU/QKKAqYEqwSKAqYEqwSKAs4EKENU/QKKAqYEqwSKAs4E/QKKAs4EKENU/QK6BKYE/QK6BM4EqwS6BM4EKENU/QK6BKYEqwS6BM4EqwS6BKYEKENU/QKKAqYE/QK6BKYEqwS6BKYEKENU/QKKAqYEqwS6BKYEqwSKAqYEKENU/QKKAs4EqwSKAs4EqwS6BM4EKENU/QKKAs4EqwS6BM4E/QK6BM4Eo2Y1vgOAAsQEvgOAAuwEvgPEBOwEo2Y1vgOAAsQEvgPEBOwEvgPEBMQEo2Y16wOAAsQE6wPEBMQE6wPEBOwEo2Y16wOAAsQE6wPEBOwE6wOAAuwEo2Y1vgOAAsQE6wOAAsQE6wOAAuwEo2Y1vgOAAsQE6wOAAuwEvgOAAuwEo2Y1vgPEBMQEvgPEBOwE6wPEBOwEo2Y1vgPEBMQE6wPEBOwE6wPEBMQEo2Y1vgOAAsQEvgPEBMQE6wPEBMQEo2Y1vgOAAsQE6wPEBMQE6wOAAsQEo2Y1vgOAAuwE6wOAAuwE6wPEBOwEo2Y1vgOAAuwE6wPEBOwEvgPEBOwEo2Y1+AK7A8QE+AK7A+wE+ALtA+wEo2Y1+AK7A8QE+ALtA+wE+ALtA8QEo2Y1sAS7A8QEsATtA8QEsATtA+wEo2Y1sAS7A8QEsATtA+wEsAS7A+wEo2Y1+AK7A8QEsAS7A8QEsAS7A+wEo2Y1+AK7A8QEsAS7A+wE+AK7A+wEo2Y1+ALtA8QE+ALtA+wEsATtA+wEo2Y1+ALtA8QEsATtA+wEsATtA8QEo2Y1+AK7A8QE+ALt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Blr75v0OBr775v0iC777YTch5v0OBlr75v0iC7775v0iC1r7YTchRv4OBlr7Rv4iC1r7Rv4iC777YTchRv4OBlr7Rv4iC777Rv4OBr77YTch5v0iC1r75v0iC777Rv4iC777YTch5v0iC1r7Rv4iC777Rv4iC1r7YTch5v0OBlr75v0iC1r7Rv4iC1r7YTch5v0OBlr7Rv4iC1r7Rv4OBlr7YTch5v0OBr77Rv4OBr77Rv4iC777YTch5v0OBr77Rv4iC7775v0iC777YTchugEOBlr7ugEOBr77ugEiC777YTchugEOBlr7ugEiC777ugEiC1r7YTchGgIOBlr7GgIiC1r7GgIiC777YTchGgIOBlr7GgIiC777GgIOBr77YTchugEiC1r7ugEiC777GgIiC777YTchugEiC1r7GgIiC777GgIiC1r7YTchugEOBlr7ugEiC1r7GgIiC1r7YTchugEOBlr7GgIiC1r7GgIOBlr7YTchugEOBr77GgIOBr77GgIiC777YTchugEOBr77GgIiC777ugEiC777YTchewUOBlr7ewUOBr77ewUiC777YTchewUOBlr7ewUiC777ewUiC1r7YTch2gUOBlr72gUiC1r72gUiC777YTch2gUOBlr72gUiC7772gUOBr77YTchewUiC1r7ewUiC7772gUiC777YTchewUiC1r72gUiC7772gUiC1r7YTchewUOBlr7ewUiC1r72gUiC1r7YTchewUOBlr72gUiC1r72gUOBlr7YTchewUOBr772gUOBr772gUiC777YTchewUOBr772gUiC777ewUiC777YTchFPtiB1D7FPtiB6D7FPsKCqD7YTchFPtiB1D7FPsKCqD7FPsKClD7YTchRP1iB1D7RP0KClD7RP0KCqD7YTchRP1iB1D7RP0KCqD7RP1iB6D7YTchFPtiB1D7RP1iB1D7RP1iB6D7YTchFPtiB1D7RP1iB6D7FPtiB6D7YTchFPsKClD7FPsKCqD7RP0KCqD7YTchFPsKClD7RP0KCqD7RP0KClD7YTchFPtiB1D7FPsKClD7RP0KClD7YTchFPtiB1D7RP0KClD7RP1iB1D7YTchFPtiB6D7RP1iB6D7RP0KCqD7YTchFPtiB6D7RP0KCqD7FPsKCqD7KENUVfueBzL7VfueB1r7VfvOCVr7KENUVfueBzL7VfvOCVr7VfvOCTL7KENUA/2eBzL7A/3OCTL7A/3OCVr7KENUA/2eBzL7A/3OCVr7A/2eB1r7KENUVfueBzL7A/2eBzL7A/2eB1r7KENUVfueBzL7A/2eB1r7VfueB1r7KENUVfvOCTL7VfvOCVr7A/3OCVr7KENUVfvOCTL7A/3OCVr7A/3OCTL7KENUVfueBzL7VfvOCTL7A/3OCTL7KENUVfueBzL7A/3OCTL7A/2eBzL7KENUVfueB1r7A/2eB1r7A/3OCVr7KENUVfueB1r7A/3OCVr7VfvOCVr7o2Y1FfyUBxT7FfyUBzz7FfzYCTz7o2Y1FfyUBxT7FfzYCTz7FfzYCRT7o2Y1QvyUBxT7QvzYCRT7QvzYCTz7o2Y1QvyUBxT7QvzYCTz7QvyUBzz7o2Y1FfyUBxT7QvyUBxT7QvyUBzz7o2Y1FfyUBxT7QvyUBzz7FfyUBzz7o2Y1FfzYCRT7FfzYCTz7QvzYCTz7o2Y1FfzYCRT7QvzYCTz7QvzYCRT7o2Y1FfyUBxT7FfzYCRT7QvzYCRT7o2Y1FfyUBxT7QvzYCRT7QvyUBxT7o2Y1FfyUBzz7QvyUBzz7QvzYCTz7o2Y1FfyUBzz7QvzYCTz7FfzYCTz7o2Y1UPvPCBT7UPvPCDz7UPsBCTz7o2Y1UPvPCBT7UPsBCTz7UPsBCRT7o2Y1CP3PCBT7CP0BCRT7CP0BCTz7o2Y1CP3PCBT7CP0BCTz7CP3PCDz7o2Y1UPvPCBT7CP3PCBT7CP3PCDz7o2Y1UPvPCBT7CP3PCDz7UPvPCDz7o2Y1UPsBCRT7UPsBCTz7CP0BCTz7o2Y1UPsBCRT7CP0BCTz7CP0BCRT7o2Y1UPvPCBT7UPsBCRT7CP0BCRT7o2Y1UPvPCBT7CP0BCRT7CP3PCBT7o2Y1UPvPCDz7CP3PCDz7CP0BCTz7o2Y1UPvPCDz7CP0BCTz7UPsBCTz7o2Y1tfo1B8n6tfo1B4f7tfp7B4f7o2Y1tfo1B8n6tfp7B4f7tfp7B8n6o2Y1o/01B8n6o/17B8n6o/17B4f7o2Y1o/01B8n6o/17B4f7o/01B4f7o2Y1tfo1B8n6o/01B8n6o/01B4f7o2Y1tfo1B8n6o/01B4f7tfo1B4f7o2Y1tfp7B8n6tfp7B4f7o/17B4f7o2Y1tfp7B8n6o/17B4f7o/17B8n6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B9b8R/pdB97+ND1H9/ldB9b8R/pdB97+9/ldB97+ND1H9/nnCdb89/nnCd7+R/rnCd7+ND1H9/nnCdb8R/rnCd7+R/rnCdb8ND1H9/ldB9b89/nnCdb8R/rnCdb8ND1H9/ldB9b8R/rnCdb8R/pdB9b8ND1H9/ldB97+R/pdB97+R/rnCd7+ND1H9/ldB97+R/rnCd7+9/nnCd7+o2Y1z/lYB8b9z/lYB+79z/nsCe79o2Y1z/lYB8b9z/nsCe79z/nsCcb9o2Y1H/pYB8b9H/rsCcb9H/rsCe79o2Y1H/pYB8b9H/rsCe79H/pYB+79o2Y1z/lYB8b9H/pYB8b9H/pYB+79o2Y1z/lYB8b9H/pYB+79z/lYB+79o2Y1z/nsCcb9z/nsCe79H/rsCe79o2Y1z/nsCcb9H/rsCe79H/rsCcb9o2Y1z/lYB8b9z/nsCcb9H/rsCcb9o2Y1z/lYB8b9H/rsCcb9H/pYB8b9o2Y1z/lYB+79H/pYB+79H/rsCe79o2Y1z/lYB+79H/rsCe79z/nsCe79ND1H9/ldByIB9/ldByoD9/nnCSoDND1H9/ldByIB9/nnCSoD9/nnCSIBND1HR/pdByIBR/rnCSIBR/rnCSoDND1HR/pdByIBR/rnCSoDR/pdByoDND1H9/ldByIBR/pdByIBR/pdByoDND1H9/ldByIBR/pdByoD9/ldByoDND1H9/nnCSIB9/nnCSoDR/rnCSoDND1H9/nnCSIBR/rnCSoDR/rnCSIBND1H9/ldByIB9/nnCSIBR/rnCSIBND1H9/ldByIBR/rnCSIBR/pdByIBND1H9/ldByoDR/pdByoDR/rnCSoDND1H9/ldByoDR/rnCSoD9/nnCSoDo2Y1z/lYBxICz/lYBzoCz/nsCToCo2Y1z/lYBxICz/nsCToCz/nsCRICo2Y1H/pYBxICH/rsCRICH/rsCToCo2Y1H/pYBxICH/rsCToCH/pYBzoCo2Y1z/lYBxICH/pYBxICH/pYBzoCo2Y1z/lYBxICH/pYBzoCz/lYBzoCo2Y1z/nsCRICz/nsCToCH/rsCToCo2Y1z/nsCRICH/rsCToCH/rsCRICo2Y1z/lYBxICz/nsCRICH/rsCRICo2Y1z/lYBxICH/rsCRICH/pYBxICo2Y1z/lYBzoCH/pYBzoCH/rsCToCo2Y1z/lYBzoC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XQI1BzcFo2Y1XQJ7B3kEXQJ7BzcFSwV7BzcFo2Y1XQJ7B3kESwV7BzcFSwV7B3kEo2Y1XQI1B3kEXQJ7B3kESwV7B3kEo2Y1XQI1B3kESwV7B3kESwU1B3kEo2Y1XQI1BzcFSwU1BzcFSwV7BzcFo2Y1XQI1BzcFSwV7BzcFXQJ7BzcFND1HuQVdB9b8uQVdB97+uQXnCd7+ND1HuQVdB9b8uQXnCd7+uQXnCdb8ND1HCQZdB9b8CQbnCdb8CQbnCd7+ND1HCQZdB9b8CQbnCd7+CQZdB97+ND1HuQVdB9b8CQZdB9b8CQZdB97+ND1HuQVdB9b8CQZdB97+uQVdB97+ND1HuQXnCdb8uQXnCd7+CQbnCd7+ND1HuQXnCdb8CQbnCd7+CQbnCdb8ND1HuQVdB9b8uQXnCdb8CQbnCdb8ND1HuQVdB9b8CQbnCdb8CQZdB9b8ND1HuQVdB97+CQZdB97+CQbnCd7+ND1HuQVdB97+CQbnCd7+uQXnCd7+o2Y14QVYB8b94QVYB+794QXsCe79o2Y14QVYB8b94QXsCe794QXsCcb9o2Y1MQZYB8b9MQbsCcb9MQbsCe79o2Y1MQZYB8b9MQbsCe79MQZYB+79o2Y14QVYB8b9MQZYB8b9MQZYB+79o2Y14QVYB8b9MQZYB+794QVYB+79o2Y14QXsCcb94QXsCe79MQbsCe79o2Y14QXsCcb9MQbsCe79MQbsCcb9o2Y14QVYB8b94QXsCcb9MQbsCcb9o2Y14QVYB8b9MQbsCcb9MQZYB8b9o2Y14QVYB+79MQZYB+79MQbsCe79o2Y14QVYB+79MQbsCe794QXsCe79ND1HuQVdByIBuQVdByoDuQXnCSoDND1HuQVdByIBuQXnCSoDuQXnCSIBND1HCQZdByIBCQbnCSIBCQbnCSoDND1HCQZdByIBCQbnCSoDCQZdByoDND1HuQVdByIBCQZdByIBCQZdByoDND1HuQVdByIBCQZdByoDuQVdByoDND1HuQXnCSIBuQXnCSoDCQbnCSoDND1HuQXnCSIBCQbnCSoDCQbnCSIBND1HuQVdByIBuQXnCSIBCQbnCSIBND1HuQVdByIBCQbnCSIBCQZdByIBND1HuQVdByoDCQZdByoDCQbnCSoDND1HuQVdByoDCQbnCSoDuQXnCSoDo2Y14QVYBxIC4QVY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DXz9/fjdDbb9/fjdDXz9fTMgAwe3DXz9AwfdDXz9AwfdDbb9fTMgAwe3DXz9AwfdDbb9Awe3Dbb9fTMg/fi3DXz9Awe3DXz9Awe3Dbb9fTMg/fi3DXz9Awe3Dbb9/fi3Dbb9fTMg/fjdDXz9/fjdDbb9AwfdDbb9fTMg/fjdDXz9AwfdDbb9AwfdDXz9fTMg/fi3DXz9/fjdDXz9AwfdDXz9fTMg/fi3DXz9AwfdDXz9Awe3DXz9fTMg/fi3Dbb9Awe3Dbb9AwfdDbb9fTMg/fi3Dbb9AwfdDbb9/fjdDbb9fTMg/fgDDa/8/fgDDen8/fgpDen8fTMg/fgDDa/8/fgpDen8/fgpDa/8fTMgAwcDDa/8AwcpDa/8AwcpDen8fTMgAwcDDa/8AwcpDen8AwcDDen8fTMg/fgDDa/8AwcDDa/8AwcDDen8fTMg/fgDDa/8AwcDDen8/fgDDen8fTMg/fgpDa/8/fgpDen8AwcpDen8fTMg/fgpDa/8AwcpDen8AwcpDa/8fTMg/fgDDa/8/fgpDa/8AwcpDa/8fTMg/fgDDa/8AwcpDa/8AwcDDa/8fTMg/fgDDen8AwcDDen8AwcpDen8fTMg/fgDDen8AwcpDen8/fgpDen8fTMg/fhPDOP7/fhPDBz8/fh1DBz8fTMg/fhPDOP7/fh1DBz8/fh1DOP7fTMgAwdPDOP7Awd1DOP7Awd1DBz8fTMgAwdPDOP7Awd1DBz8AwdPDBz8fTMg/fhPDOP7AwdPDOP7AwdPDBz8fTMg/fhPDOP7AwdPDBz8/fhPDBz8fTMg/fh1DOP7/fh1DBz8Awd1DBz8fTMg/fh1DOP7Awd1DBz8Awd1DOP7fTMg/fhPDOP7/fh1DOP7Awd1DOP7fTMg/fhPDOP7Awd1DOP7AwdPDOP7fTMg/fhPDBz8AwdPDBz8Awd1DBz8fTMg/fhPDBz8Awd1DBz8/fh1DBz8fTMg/fibCxb7/fibC077/fjBC077fTMg/fibCxb7/fjBC077/fjBCxb7fTMgAwebCxb7AwfBCxb7AwfBC077fTMgAwebCxb7AwfBC077AwebC077fTMg/fibCxb7AwebCxb7AwebC077fTMg/fibCxb7AwebC077/fibC077fTMg/fjBCxb7/fjBC077AwfBC077fTMg/fjBCxb7AwfBC077AwfBCxb7fTMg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Dn4BfTMg/fhrDn4BAweRDn4BAwdrDn4BfTMg/fhrDrYBAwdrDrYBAweRDrYBfTMg/fhrDrYBAweRDrYB/fiRDrYBfTMg/fi3DUoC/fi3DYQC/fjdDYQCfTMg/fi3DUoC/fjdDYQC/fjdDUoCfTMgAwe3DUoCAwfdDUoCAwfdDYQCfTMgAwe3DUoCAwfdDYQCAwe3DYQCfTMg/fi3DUoCAwe3DUoCAwe3DYQCfTMg/fi3DUoCAwe3DYQC/fi3DYQCfTMg/fjdDUoC/fjdDYQCAwfdDYQCfTMg/fjdDUoCAwfdDYQCAwfdDUoCfTMg/fi3DUoC/fjdDUoCAwfdDUoCfTMg/fi3DUoCAwfdDUoCAwe3DUoCfTMg/fi3DYQCAwe3DYQCAwfdDYQCfTMg/fi3DYQCAwfdDYQC/fjdDYQCfTMg/fgDDRcD/fgDDVED/fgpDVEDfTMg/fgDDRcD/fgpDVED/fgpDRcDfTMgAwcDDRcDAwcpDRcDAwcpDVEDfTMgAwcDDRcDAwcpDVEDAwcDDVEDfTMg/fgDDRcDAwcDDRcDAwcDDVEDfTMg/fgDDRcDAwcDDVED/fgDDVEDfTMg/fgpDRcD/fgpDVEDAwcpDVEDfTMg/fgpDRcDAwcpDVEDAwcpDRcDfTMg/fgDDRcD/fgpDRcDAwcpDRcDfTMg/fgDDRcDAwcpDRcDAwcDDRcDfTMg/fgDDVEDAwcDDVEDAwcpDVEDfTMg/fgDDVEDAwcpDVED/fgpDVEDfTMg/fhPDOQD/fhPDB0E/fh1DB0EfTMg/fhPDOQD/fh1DB0E/fh1DOQDfTMgAwdPDOQDAwd1DOQDAwd1DB0EfTMgAwdPDOQDAwd1DB0EAwdPDB0EfTMg/fhPDOQDAwdPDOQDAwdPDB0EfTMg/fhPDOQDAwdPDB0E/fhPDB0EfTMg/fh1DOQD/fh1DB0EAwd1DB0EfTMg/fh1DOQDAwd1DB0EAwd1DOQDfTMg/fhPDOQD/fh1DOQDAwd1DOQDfTMg/fhPDOQDAwd1DOQDAwdPDOQDfTMg/fhPDB0EAwdPDB0EAwd1DB0EfTMg/fhPDB0EAwd1DB0E/fh1DB0EfTMg/fibC7IE/fibC+oE/fjBC+oEfTMg/fibC7IE/fjBC+oE/fjBC7IEfTMgAwebC7IEAwfBC7IEAwfBC+oEfTMgAwebC7IEAwfBC+oEAwebC+oEfTMg/fibC7IEAwebC7IEAwebC+oEfTMg/fibC7IEAwebC+oE/fibC+oEfTMg/fjBC7IE/fjBC+oEAwfBC+oEfTMg/fjBC7IEAwfBC+oEAwfBC7IEfTMg/fibC7IE/fjBC7IEAwfBC7IEfTMg/fibC7IEAwfBC7IEAwebC7IEfTMg/fibC+oEAwebC+oEAwfBC+oEfTMg/fibC+oEAwfBC+oE/fjBC+oEYTchB/m0CloFB/m0Cr4FB/lAC74FYTchB/m0CloFB/lAC74FB/lAC1oFYTch+Qa0CloF+QZAC1oF+QZAC74FYTch+Qa0CloF+QZAC74F+Qa0Cr4FYTchB/m0CloF+Qa0CloF+Qa0Cr4FYTchB/m0CloF+Qa0Cr4FB/m0Cr4FYTchB/lAC1oFB/lAC74F+QZAC74FYTchB/lAC1oF+QZAC74F+QZAC1oFYTchB/m0CloFB/lAC1oF+QZAC1oFYTchB/m0CloF+QZAC1oF+Qa0CloFYTchB/m0Cr4F+Qa0Cr4F+QZAC74FYTchB/m0Cr4F+QZAC74FB/lAC74FFnV5DP7MDJADDP53DUwGDP7YDTQGFnV5DP7MDJADDP7YDTQGDP4tDXgDFnV59AHMDJAD9AEtDXgD9AHYDTQGFnV59AHMDJAD9AHYDTQG9AF3DUwGFnV5DP7MDJAD9AHMDJAD9AF3DUwGFnV5DP7MDJAD9AF3DUwGDP53DUwGFnV5DP4tDXgDDP7YDTQG9AHYDTQGFnV5DP4tDXgD9AHYDTQG9AEtDXgDFnV5DP7MDJADDP4tDXgD9AEtDXgDFnV5DP7MDJAD9AEtDXgD9AHMDJADFnV5DP53DUwG9AF3DUwG9AHYDTQGFnV5DP53DUwG9AHYDTQGDP7YDTQG2mIt3/iMD6H/3/iMD18A3/gYEF8A2mIt3/iMD6H/3/gYEF8A3/gYEKH/2mItIQeMD6H/IQcYEKH/IQcYEF8A2mItIQeMD6H/IQcYEF8AIQeMD18A2mIt3/iMD6H/IQeMD6H/IQeMD18A2mIt3/iMD6H/IQeMD18A3/iMD18A2mIt3/gYEKH/3/gYEF8AIQcYEF8A2mIt3/gYEKH/IQcYEF8AIQcYEKH/2mIt3/iMD6H/3/gYEKH/IQcYEKH/2mIt3/iMD6H/IQcYEKH/IQeMD6H/2mIt3/iMD18AIQeMD18AIQcYEF8A2mIt3/iMD18AIQcYEF8A3/gYEF8AoYtyDANXDT/9DANXDdn+DAPBEdn+oYtyDANXDT/9DAPBEdn+DAPBET/9oYtynARXDT/9nATBET/9nATBEdn+oYtynARXDT/9nATBEdn+nARXDdn+oYtyDANXDT/9nARXDT/9nARXDdn+oYtyDANXDT/9nARXDdn+DANXDdn+oYtyDAPBET/9DAPBEdn+nATBEdn+oYtyDAPBET/9nATBEdn+nATBET/9oYtyDANXDT/9DAPBET/9nATBET/9oYtyDANXDT/9nATBET/9nARXDT/9oYtyDANXDdn+nARXDdn+nATBEdn+oYtyDANXDdn+nATBEdn+DAPBEdn+YTch0AJxEQ390AJxEQv/0AIbEgv/YTch0AJxEQ390AIbEgv/0AIbEg39YTch2ARxEQ392AQbEg392AQbEgv/YTch2ARxEQ392AQbEgv/2ARxEQv/YTch0AJxEQ392ARxEQ392ARxEQv/YTch0AJxEQ392ARxEQv/0AJxEQv/YTch0AIbEg390AIbEgv/2AQbEgv/YTch0AIbEg392AQbEgv/2AQbEg39YTch0AJxEQ390AIbEg392AQbEg39YTch0AJxEQ392AQbEg392ARxEQ39YTch0AJxEQv/2ARxEQv/2AQbEgv/YTch0AJxEQv/2AQbEgv/0AIbEgv/",house2:"/+KtJPpw/pv7JPpw/mUEJPr6CmUE/+KtJPpw/pv7JPr6CmUEJPr6Cpv7/+Kt3AVw/pv73AX6Cpv73AX6CmUE/+Kt3AVw/pv73AX6CmUE3AVw/mUE/+KtJPpw/pv73AVw/pv73AVw/mUE/+KtJPpw/pv73AVw/mUEJPpw/mUE/+KtJPr6Cpv7JPr6CmUE3AX6CmUE/+KtJPr6Cpv73AX6CmUE3AX6Cpv7/+KtJPpw/pv7JPr6Cpv73AX6Cpv7/+KtJPpw/pv73AX6Cpv73AVw/pv7/+KtJPpw/mUE3AVw/mUE3AX6CmUE/+KtJPpw/mUE3AX6CmUEJPr6CmUEoYtyp/k//VD7p/k//bAEp/nhALAEoYtyp/k//VD7p/nhALAEp/nhAFD7oYtyWQY//VD7WQbhAFD7WQbhALAEoYtyWQY//VD7WQbhALAEWQY//bAEoYtyp/k//VD7WQY//VD7WQY//bAEoYtyp/k//VD7WQY//bAEp/k//bAEoYtyp/nhAFD7p/nhALAEWQbhALAEoYtyp/nhAFD7WQbhALAEWQbhAFD7oYtyp/k//VD7p/nhAFD7WQbhAFD7oYtyp/k//VD7WQbhAFD7WQY//VD7oYtyp/k//bAEWQY//bAEWQbhALAEoYtyp/k//bAEWQbhALAEp/nhALAEYTch9/m5AGT79/m5AJwE9/k7AZwEYTch9/m5AGT79/k7AZwE9/k7AWT7YTchCQa5AGT7CQY7AWT7CQY7AZwEYTchCQa5AGT7CQY7AZwECQa5AJwEYTch9/m5AGT7CQa5AGT7CQa5AJwEYTch9/m5AGT7CQa5AJwE9/m5AJwEYTch9/k7AWT79/k7AZwECQY7AZwEYTch9/k7AWT7CQY7AZwECQY7AWT7YTch9/m5AGT79/k7AWT7CQY7AWT7YTch9/m5AGT7CQY7AWT7CQa5AGT7YTch9/m5AJwECQa5AJwECQY7AZwEYTch9/m5AJwECQY7AZwE9/k7AZwEYTchJvr6AFr7Jvr6AL77JvoOBr77YTchJvr6AFr7JvoOBr77JvoOBlr7YTchhfr6AFr7hfoOBlr7hfoOBr77YTchhfr6AFr7hfoOBr77hfr6AL77YTchJvr6AFr7hfr6AFr7hfr6AL77YTchJvr6AFr7hfr6AL77Jvr6AL77YTchJvoOBlr7hfoOBlr7hfoOBr77YTchJvoOBlr7hfoOBr77JvoOBr77YTchJvr6AFr7JvoOBlr7hfoOBlr7YTchJvr6AFr7hfoOBlr7hfr6AFr7YTchJvr6AL77hfr6AL77hfoOBr77YTchJvr6AL77hfoOBr77JvoOBr77YTch5v36AFr75v36AL775v0OBr77YTch5v36AFr75v0OBr775v0OBlr7YTchRv76AFr7Rv4OBlr7Rv4OBr77YTchRv76AFr7Rv4OBr77Rv76AL77YTch5v36AFr7Rv76AFr7Rv76AL77YTch5v36AFr7Rv76AL775v36AL77YTch5v0OBlr7Rv4OBlr7Rv4OBr77YTch5v0OBlr7Rv4OBr775v0OBr77YTch5v36AFr75v0OBlr7Rv4OBlr7YTch5v36AFr7Rv4OBlr7Rv76AFr7YTch5v36AL77Rv76AL77Rv4OBr77YTch5v36AL77Rv4OBr775v0OBr77YTchugH6AFr7ugH6AL77ugEOBr77YTchugH6AFr7ugEOBr77ugEOBlr7YTchGgL6AFr7GgIOBlr7GgIOBr77YTchGgL6AFr7GgIOBr77GgL6AL77YTchugH6AFr7GgL6AFr7GgL6AL77YTchugH6AFr7GgL6AL77ugH6AL77YTchugEOBlr7GgIOBlr7GgIOBr77YTchugEOBlr7GgIOBr77ugEOBr77YTchugH6AFr7ugEOBlr7GgIOBlr7YTchugH6AFr7GgIOBlr7GgL6AFr7YTchugH6AL77GgL6AL77GgIOBr77YTchugH6AL77GgIOBr77ugEOBr77YTchewX6AFr7ewX6AL77ewUOBr77YTchewX6AFr7ewUOBr77ewUOBlr7YTch2gX6AFr72gUOBlr72gUOBr77YTch2gX6AFr72gUOBr772gX6AL77YTchewX6AFr72gX6AFr72gX6AL77YTchewX6AFr72gX6AL77ewX6AL77YTchewUOBlr7ewUOBr772gUOBr77YTchewUOBlr72gUOBr772gUOBlr7YTchewX6AFr7ewUOBlr72gUOBlr7YTchewX6AFr72gUOBlr72gX6AFr7YTchewX6AL772gX6AL772gUOBr77YTchewX6AL772gUOBr77ewUOBr77YTchFPtOAlD7FPtOAqD7FPv2BKD7YTchFPtOAlD7FPv2BKD7FPv2BFD7YTchRP1OAlD7RP32BFD7RP32BKD7YTchRP1OAlD7RP32BKD7RP1OAqD7YTchFPtOAlD7RP1OAlD7RP1OAqD7YTchFPtOAlD7RP1OAqD7FPtOAqD7YTchFPv2BFD7FPv2BKD7RP32BKD7YTchFPv2BFD7RP32BKD7RP32BFD7YTchFPtOAlD7FPv2BFD7RP32BFD7YTchFPtOAlD7RP32BFD7RP1OAlD7YTchFPtOAqD7RP1OAqD7RP32BKD7YTchFPtOAqD7RP32BKD7FPv2BKD7KENUVfuKAjL7VfuKAlr7Vfu6BFr7KENUVfuKAjL7Vfu6BFr7Vfu6BDL7KENUA/2KAjL7A/26BDL7A/26BFr7KENUA/2KAjL7A/26BFr7A/2KAlr7KENUVfuKAjL7A/2KAjL7A/2KAlr7KENUVfuKAjL7A/2KAlr7VfuKAlr7KENUVfu6BDL7Vfu6BFr7A/26BFr7KENUVfu6BDL7A/26BFr7A/26BDL7KENUVfuKAjL7Vfu6BDL7A/26BDL7KENUVfuKAjL7A/26BDL7A/2KAjL7KENUVfuKAlr7A/2KAlr7A/26BFr7KENUVfuKAlr7A/26BFr7Vfu6BFr7o2Y1FfyAAhT7FfyAAjz7FfzEBDz7o2Y1FfyAAhT7FfzEBDz7FfzEBBT7o2Y1QvyAAhT7QvzEBBT7QvzEBDz7o2Y1QvyAAhT7QvzEBDz7QvyAAjz7o2Y1FfyAAhT7QvyAAhT7QvyAAjz7o2Y1FfyAAhT7QvyAAjz7FfyAAjz7o2Y1FfzEBBT7FfzEBDz7QvzEBDz7o2Y1FfzEBBT7QvzEBDz7QvzEBBT7o2Y1FfyAAhT7FfzEBBT7QvzEBBT7o2Y1FfyAAhT7QvzEBBT7QvyAAhT7o2Y1FfyAAjz7QvyAAjz7QvzEBDz7o2Y1FfyAAjz7QvzEBDz7FfzEBDz7o2Y1UPu7AxT7UPu7Azz7UPvtAzz7o2Y1UPu7AxT7UPvtAzz7UPvtAxT7o2Y1CP27AxT7CP3tAxT7CP3tAzz7o2Y1CP27AxT7CP3tAzz7CP27Azz7o2Y1UPu7AxT7CP27AxT7CP27Azz7o2Y1UPu7AxT7CP27Azz7UPu7Azz7o2Y1UPvtAxT7UPvtAzz7CP3tAzz7o2Y1UPvtAxT7CP3tAzz7CP3tAxT7o2Y1UPu7AxT7UPvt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z/lEAhICH/pEAjoCz/lEAjoCo2Y1z/nYBBICz/nYBDoCH/rYBDoCo2Y1z/nYBBICH/rYBDoCH/rYBBICo2Y1z/lEAhICz/nYBBICH/rYBBICo2Y1z/lEAhICH/rYBBICH/pEAhICo2Y1z/lEAjoCH/pEAjoCH/rYBDoCo2Y1z/lEAjoCH/rYBDoCz/nYBDoCYTchJvr6AEIEJvr6AKYEJvoOBqYEYTchJvr6AEIEJvoOBqYEJvoOBkIEYTchhfr6AEIEhfoOBkIEhfoOBqYEYTchhfr6AEIEhfoOBqYEhfr6AKYEYTchJvr6AEIEhfr6AEIEhfr6AKYEYTchJvr6AEIEhfr6AKYEJvr6AKYEYTchJvoOBkIEJvoOBqYEhfoOBqYEYTchJvoOBkIEhfoOBqYEhfoOBkIEYTchJvr6AEIEJvoOBkIEhfoOBkIEYTchJvr6AEIEhfoOBkIEhfr6AEIEYTchJvr6AKYEhfr6AKYEhfoOBqYEYTchJvr6AKYEhfoOBqYEJvoOBqYEYTch5v36AEIE5v36AKYE5v0OBqYEYTch5v36AEIE5v0OBqYE5v0OBkIEYTchRv76AEIERv4OBkIERv4OBqYEYTchRv76AEIERv4OBqYERv76AKYEYTch5v36AEIERv76AEIERv76AKYEYTch5v36AEIERv76AKYE5v36AKYEYTch5v0OBkIERv4OBkIERv4OBqYEYTch5v0OBkIERv4OBqYE5v0OBqYEYTch5v36AEIE5v0OBkIERv4OBkIEYTch5v36AEIERv4OBkIERv76AEIEYTch5v36AKYERv76AKYERv4OBqYEYTch5v36AKYERv4OBqYE5v0OBqYEYTchugH6AEIEugH6AKYEugEOBqYEYTchugH6AEIEugEOBqYEugEOBkIEYTchGgL6AEIEGgIOBkIEGgIOBqYEYTchGgL6AEIEGgIOBqYEGgL6AKYEYTchugH6AEIEGgL6AEIEGgL6AKYEYTchugH6AEIEGgL6AKYEugH6AKYEYTchugEOBkIEugEOBqYEGgIOBqYEYTchugEOBkIEGgIOBqYEGgIOBkIEYTchugH6AEIEugEOBkIEGgIOBkIEYTchugH6AEIEGgIOBkIEGgL6AEIEYTchugH6AKYEGgL6AKYEGgIOBqYEYTchugH6AKYEGgIOBqYEugEOBqYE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vAL2BGAEYTch7AROAmAE7AT2BGAE7AT2BLAEYTch7AROAmAE7AT2BLAE7AROArAEYTchvAJOAmAE7AROAmAE7AROArAEYTchvAJOAmAE7AROArAEvAJOArAEYTchvAL2BGAEvAL2BLAE7AT2BLAEYTchvAL2BGAE7AT2BLAE7AT2BGAEYTchvAJOAmAEvAL2BGAE7AT2BGAEYTchvAJOAmAE7AT2BGAE7AROAmAEYTchvAJOArAE7AROArAE7AT2BLAEYTchvAJOArAE7AT2BLAEvAL2BLAEKENU/QKKAqYE/QKKAs4E/QK6BM4EKENU/QKKAqYE/QK6BM4E/QK6BKYEKENUqwSKAqYEqwS6BKYEqwS6BM4EKENUqwSKAqYEqwS6BM4EqwSKAs4EKENU/QKKAqYEqwSKAqYEqwSKAs4EKENU/QKKAqYEqwSKAs4E/QKKAs4EKENU/QK6BKYE/QK6BM4EqwS6BM4EKENU/QK6BKYEqwS6BM4EqwS6BKYEKENU/QKKAqYE/QK6BKYEqwS6BKYEKENU/QKKAqYEqwS6BKYEqwSKAqYEKENU/QKKAs4EqwSKAs4EqwS6BM4EKENU/QKKAs4EqwS6BM4E/QK6BM4Eo2Y1vgOAAsQEvgOAAuwEvgPEBOwEo2Y1vgOAAsQEvgPEBOwEvgPEBMQEo2Y16wOAAsQE6wPEBMQE6wPEBOwEo2Y16wOAAsQE6wPEBOwE6wOAAuwEo2Y1vgOAAsQE6wOAAsQE6wOAAuwEo2Y1vgOAAsQE6wOAAuwEvgOAAuwEo2Y1vgPEBMQEvgPEBOwE6wPEBOwEo2Y1vgPEBMQE6wPEBOwE6wPEBMQEo2Y1vgOAAsQEvgPEBMQE6wPEBMQEo2Y1vgOAAsQE6wPEBMQE6wOAAsQEo2Y1vgOAAuwE6wOAAuwE6wPEBOwEo2Y1vgOAAuwE6wPEBOwEvgPEBOwEo2Y1+AK7A8QE+AK7A+wE+ALtA+wEo2Y1+AK7A8QE+ALtA+wE+ALtA8QEo2Y1sAS7A8QEsATtA8QEsATtA+wEo2Y1sAS7A8QEsATtA+wEsAS7A+wEo2Y1+AK7A8QEsAS7A8QEsAS7A+wEo2Y1+AK7A8QEsAS7A+wE+AK7A+wEo2Y1+ALtA8QE+ALtA+wEsATtA+wEo2Y1+ALtA8QEsATtA+wEsATtA8QEo2Y1+AK7A8QE+ALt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Blr75v0OBr775v0iC777YTch5v0OBlr75v0iC7775v0iC1r7YTchRv4OBlr7Rv4iC1r7Rv4iC777YTchRv4OBlr7Rv4iC777Rv4OBr77YTch5v0iC1r75v0iC777Rv4iC777YTch5v0iC1r7Rv4iC777Rv4iC1r7YTch5v0OBlr75v0iC1r7Rv4iC1r7YTch5v0OBlr7Rv4iC1r7Rv4OBlr7YTch5v0OBr77Rv4OBr77Rv4iC777YTch5v0OBr77Rv4iC7775v0iC777YTchugEOBlr7ugEOBr77ugEiC777YTchugEOBlr7ugEiC777ugEiC1r7YTchGgIOBlr7GgIiC1r7GgIiC777YTchGgIOBlr7GgIiC777GgIOBr77YTchugEiC1r7ugEiC777GgIiC777YTchugEiC1r7GgIiC777GgIiC1r7YTchugEOBlr7ugEiC1r7GgIiC1r7YTchugEOBlr7GgIiC1r7GgIOBlr7YTchugEOBr77GgIOBr77GgIiC777YTchugEOBr77GgIiC777ugEiC777YTchewUOBlr7ewUOBr77ewUiC777YTchewUOBlr7ewUiC777ewUiC1r7YTch2gUOBlr72gUiC1r72gUiC777YTch2gUOBlr72gUiC7772gUOBr77YTchewUiC1r7ewUiC7772gUiC777YTchewUiC1r72gUiC7772gUiC1r7YTchewUOBlr7ewUiC1r72gUiC1r7YTchewUOBlr72gUiC1r72gUOBlr7YTchewUOBr772gUOBr772gUiC777YTchewUOBr772gUiC777ewUiC777YTchFPtiB1D7FPtiB6D7FPsKCqD7YTchFPtiB1D7FPsKCqD7FPsKClD7YTchRP1iB1D7RP0KClD7RP0KCqD7YTchRP1iB1D7RP0KCqD7RP1iB6D7YTchFPtiB1D7RP1iB1D7RP1iB6D7YTchFPtiB1D7RP1iB6D7FPtiB6D7YTchFPsKClD7FPsKCqD7RP0KCqD7YTchFPsKClD7RP0KCqD7RP0KClD7YTchFPtiB1D7FPsKClD7RP0KClD7YTchFPtiB1D7RP0KClD7RP1iB1D7YTchFPtiB6D7RP1iB6D7RP0KCqD7YTchFPtiB6D7RP0KCqD7FPsKCqD7KENUVfueBzL7VfueB1r7VfvOCVr7KENUVfueBzL7VfvOCVr7VfvOCTL7KENUA/2eBzL7A/3OCTL7A/3OCVr7KENUA/2eBzL7A/3OCVr7A/2eB1r7KENUVfueBzL7A/2eBzL7A/2eB1r7KENUVfueBzL7A/2eB1r7VfueB1r7KENUVfvOCTL7VfvOCVr7A/3OCVr7KENUVfvOCTL7A/3OCVr7A/3OCTL7KENUVfueBzL7VfvOCTL7A/3OCTL7KENUVfueBzL7A/3OCTL7A/2eBzL7KENUVfueB1r7A/2eB1r7A/3OCVr7KENUVfueB1r7A/3OCVr7VfvOCVr7o2Y1FfyUBxT7FfyUBzz7FfzYCTz7o2Y1FfyUBxT7FfzYCTz7FfzYCRT7o2Y1QvyUBxT7QvzYCRT7QvzYCTz7o2Y1QvyUBxT7QvzYCTz7QvyUBzz7o2Y1FfyUBxT7QvyUBxT7QvyUBzz7o2Y1FfyUBxT7QvyUBzz7FfyUBzz7o2Y1FfzYCRT7FfzYCTz7QvzYCTz7o2Y1FfzYCRT7QvzYCTz7QvzYCRT7o2Y1FfyUBxT7FfzYCRT7QvzYCRT7o2Y1FfyUBxT7QvzYCRT7QvyUBxT7o2Y1FfyUBzz7QvyUBzz7QvzYCTz7o2Y1FfyUBzz7QvzYCTz7FfzYCTz7o2Y1UPvPCBT7UPvPCDz7UPsBCTz7o2Y1UPvPCBT7UPsBCTz7UPsBCRT7o2Y1CP3PCBT7CP0BCRT7CP0BCTz7o2Y1CP3PCBT7CP0BCTz7CP3PCDz7o2Y1UPvPCBT7CP3PCBT7CP3PCDz7o2Y1UPvPCBT7CP3PCDz7UPvPCDz7o2Y1UPsBCRT7UPsBCTz7CP0BCTz7o2Y1UPsBCRT7CP0BCTz7CP0BCRT7o2Y1UPvPCBT7UPsBCRT7CP0BCRT7o2Y1UPvPCBT7CP0BCRT7CP3PCBT7o2Y1UPvPCDz7CP3PCDz7CP0BCTz7o2Y1UPvPCDz7CP0BCTz7UPsBCTz7o2Y1tfo1B8n6tfo1B4f7tfp7B4f7o2Y1tfo1B8n6tfp7B4f7tfp7B8n6o2Y1o/01B8n6o/17B8n6o/17B4f7o2Y1o/01B8n6o/17B4f7o/01B4f7o2Y1tfo1B8n6o/01B8n6o/01B4f7o2Y1tfo1B8n6o/01B4f7tfo1B4f7o2Y1tfp7B8n6tfp7B4f7o/17B4f7o2Y1tfp7B8n6o/17B4f7o/17B8n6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B9b8R/pdB97+ND1H9/ldB9b8R/pdB97+9/ldB97+ND1H9/nnCdb89/nnCd7+R/rnCd7+ND1H9/nnCdb8R/rnCd7+R/rnCdb8ND1H9/ldB9b89/nnCdb8R/rnCdb8ND1H9/ldB9b8R/rnCdb8R/pdB9b8ND1H9/ldB97+R/pdB97+R/rnCd7+ND1H9/ldB97+R/rnCd7+9/nnCd7+o2Y1z/lYB8b9z/lYB+79z/nsCe79o2Y1z/lYB8b9z/nsCe79z/nsCcb9o2Y1H/pYB8b9H/rsCcb9H/rsCe79o2Y1H/pYB8b9H/rsCe79H/pYB+79o2Y1z/lYB8b9H/pYB8b9H/pYB+79o2Y1z/lYB8b9H/pYB+79z/lYB+79o2Y1z/nsCcb9z/nsCe79H/rsCe79o2Y1z/nsCcb9H/rsCe79H/rsCcb9o2Y1z/lYB8b9z/nsCcb9H/rsCcb9o2Y1z/lYB8b9H/rsCcb9H/pYB8b9o2Y1z/lYB+79H/pYB+79H/rsCe79o2Y1z/lYB+79H/rsCe79z/nsCe79ND1H9/ldByIB9/ldByoD9/nnCSoDND1H9/ldByIB9/nnCSoD9/nnCSIBND1HR/pdByIBR/rnCSIBR/rnCSoDND1HR/pdByIBR/rnCSoDR/pdByoDND1H9/ldByIBR/pdByIBR/pdByoDND1H9/ldByIBR/pdByoD9/ldByoDND1H9/nnCSIB9/nnCSoDR/rnCSoDND1H9/nnCSIBR/rnCSoDR/rnCSIBND1H9/ldByIB9/nnCSIBR/rnCSIBND1H9/ldByIBR/rnCSIBR/pdByIBND1H9/ldByoDR/pdByoDR/rnCSoDND1H9/ldByoDR/rnCSoD9/nnCSoDo2Y1z/lYBxICz/lYBzoCz/nsCToCo2Y1z/lYBxICz/nsCToCz/nsCRICo2Y1H/pYBxICH/rsCRICH/rsCToCo2Y1H/pYBxICH/rsCToCH/pYBzoCo2Y1z/lYBxICH/pYBxICH/pYBzoCo2Y1z/lYBxICH/pYBzoCz/lYBzoCo2Y1z/nsCRICz/nsCToCH/rsCToCo2Y1z/nsCRICH/rsCToCH/rsCRICo2Y1z/lYBxICz/nsCRICH/rsCRICo2Y1z/lYBxICH/rsCRICH/pYBxICo2Y1z/lYBzoCH/pYBzoCH/rsCToCo2Y1z/lYBzoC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XQI1BzcFo2Y1XQJ7B3kEXQJ7BzcFSwV7BzcFo2Y1XQJ7B3kESwV7BzcFSwV7B3kEo2Y1XQI1B3kEXQJ7B3kESwV7B3kEo2Y1XQI1B3kESwV7B3kESwU1B3kEo2Y1XQI1BzcFSwU1BzcFSwV7BzcFo2Y1XQI1BzcFSwV7BzcFXQJ7BzcFND1HuQVdB9b8uQVdB97+uQXnCd7+ND1HuQVdB9b8uQXnCd7+uQXnCdb8ND1HCQZdB9b8CQbnCdb8CQbnCd7+ND1HCQZdB9b8CQbnCd7+CQZdB97+ND1HuQVdB9b8CQZdB9b8CQZdB97+ND1HuQVdB9b8CQZdB97+uQVdB97+ND1HuQXnCdb8uQXnCd7+CQbnCd7+ND1HuQXnCdb8CQbnCd7+CQbnCdb8ND1HuQVdB9b8uQXnCdb8CQbnCdb8ND1HuQVdB9b8CQbnCdb8CQZdB9b8ND1HuQVdB97+CQZdB97+CQbnCd7+ND1HuQVdB97+CQbnCd7+uQXnCd7+o2Y14QVYB8b94QVYB+794QXsCe79o2Y14QVYB8b94QXsCe794QXsCcb9o2Y1MQZYB8b9MQbsCcb9MQbsCe79o2Y1MQZYB8b9MQbsCe79MQZYB+79o2Y14QVYB8b9MQZYB8b9MQZYB+79o2Y14QVYB8b9MQZYB+794QVYB+79o2Y14QXsCcb94QXsCe79MQbsCe79o2Y14QXsCcb9MQbsCe79MQbsCcb9o2Y14QVYB8b94QXsCcb9MQbsCcb9o2Y14QVYB8b9MQbsCcb9MQZYB8b9o2Y14QVYB+79MQZYB+79MQbsCe79o2Y14QVYB+79MQbsCe794QXsCe79ND1HuQVdByIBuQVdByoDuQXnCSoDND1HuQVdByIBuQXnCSoDuQXnCSIBND1HCQZdByIBCQbnCSIBCQbnCSoDND1HCQZdByIBCQbnCSoDCQZdByoDND1HuQVdByIBCQZdByIBCQZdByoDND1HuQVdByIBCQZdByoDuQVdByoDND1HuQXnCSIBuQXnCSoDCQbnCSoDND1HuQXnCSIBCQbnCSoDCQbnCSIBND1HuQVdByIBuQXnCSIBCQbnCSIBND1HuQVdByIBCQbnCSIBCQZdByIBND1HuQVdByoDCQZdByoDCQbnCSoDND1HuQVdByoDCQbnCSoDuQXnCSoDo2Y14QVYBxIC4QVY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DXz9/fjdDbb9/fjdDXz9ND1HAwe3DXz9AwfdDXz9AwfdDbb9ND1HAwe3DXz9AwfdDbb9Awe3Dbb9ND1H/fi3DXz9Awe3DXz9Awe3Dbb9ND1H/fi3DXz9Awe3Dbb9/fi3Dbb9ND1H/fjdDXz9/fjdDbb9AwfdDbb9ND1H/fjdDXz9AwfdDbb9AwfdDXz9ND1H/fi3DXz9/fjdDXz9AwfdDXz9ND1H/fi3DXz9AwfdDXz9Awe3DXz9ND1H/fi3Dbb9Awe3Dbb9AwfdDbb9ND1H/fi3Dbb9AwfdDbb9/fjdDbb9ND1H/fgDDa/8/fgDDen8/fgpDen8ND1H/fgDDa/8/fgpDen8/fgpDa/8ND1HAwcDDa/8AwcpDa/8AwcpDen8ND1HAwcDDa/8AwcpDen8AwcDDen8ND1H/fgDDa/8AwcDDa/8AwcDDen8ND1H/fgDDa/8AwcDDen8/fgDDen8ND1H/fgpDa/8/fgpDen8AwcpDen8ND1H/fgpDa/8AwcpDen8AwcpDa/8ND1H/fgDDa/8/fgpDa/8AwcpDa/8ND1H/fgDDa/8AwcpDa/8AwcDDa/8ND1H/fgDDen8AwcDDen8AwcpDen8ND1H/fgDDen8AwcpDen8/fgpDen8ND1H/fhPDOP7/fhPDBz8/fh1DBz8ND1H/fhPDOP7/fh1DBz8/fh1DOP7ND1HAwdPDOP7Awd1DOP7Awd1DBz8ND1HAwdPDOP7Awd1DBz8AwdPDBz8ND1H/fhPDOP7AwdPDOP7AwdPDBz8ND1H/fhPDOP7AwdPDBz8/fhPDBz8ND1H/fh1DOP7/fh1DBz8Awd1DBz8ND1H/fh1DOP7Awd1DBz8Awd1DOP7ND1H/fhPDOP7/fh1DOP7Awd1DOP7ND1H/fhPDOP7Awd1DOP7AwdPDOP7ND1H/fhPDBz8AwdPDBz8Awd1DBz8ND1H/fhPDBz8Awd1DBz8/fh1DBz8ND1H/fibCxb7/fibC077/fjBC077ND1H/fibCxb7/fjBC077/fjBCxb7ND1HAwebCxb7AwfBCxb7AwfBC077ND1HAwebCxb7AwfBC077AwebC077ND1H/fibCxb7AwebCxb7AwebC077ND1H/fibCxb7AwebC077/fibC077ND1H/fjBCxb7/fjBC077AwfBC077ND1H/fjBCxb7AwfBC077AwfBCxb7ND1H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Dn4BND1H/fhrDn4BAweRDn4BAwdrDn4BND1H/fhrDrYBAwdrDrYBAweRDrYBND1H/fhrDrYBAweRDrYB/fiRDrYBND1H/fi3DUoC/fi3DYQC/fjdDYQCND1H/fi3DUoC/fjdDYQC/fjdDUoCND1HAwe3DUoCAwfdDUoCAwfdDYQCND1HAwe3DUoCAwfdDYQCAwe3DYQCND1H/fi3DUoCAwe3DUoCAwe3DYQCND1H/fi3DUoCAwe3DYQC/fi3DYQCND1H/fjdDUoC/fjdDYQCAwfdDYQCND1H/fjdDUoCAwfdDYQCAwfdDUoCND1H/fi3DUoC/fjdDUoCAwfdDUoCND1H/fi3DUoCAwfdDUoCAwe3DUoCND1H/fi3DYQCAwe3DYQCAwfdDYQCND1H/fi3DYQCAwfdDYQC/fjdDYQCND1H/fgDDRcD/fgDDVED/fgpDVEDND1H/fgDDRcD/fgpDVED/fgpDRcDND1HAwcDDRcDAwcpDRcDAwcpDVEDND1HAwcDDRcDAwcpDVEDAwcDDVEDND1H/fgDDRcDAwcDDRcDAwcDDVEDND1H/fgDDRcDAwcDDVED/fgDDVEDND1H/fgpDRcD/fgpDVEDAwcpDVEDND1H/fgpDRcDAwcpDVEDAwcpDRcDND1H/fgDDRcD/fgpDRcDAwcpDRcDND1H/fgDDRcDAwcpDRcDAwcDDRcDND1H/fgDDVEDAwcDDVEDAwcpDVEDND1H/fgDDVEDAwcpDVED/fgpDVEDND1H/fhPDOQD/fhPDB0E/fh1DB0END1H/fhPDOQD/fh1DB0E/fh1DOQDND1HAwdPDOQDAwd1DOQDAwd1DB0END1HAwdPDOQDAwd1DB0EAwdPDB0END1H/fhPDOQDAwdPDOQDAwdPDB0END1H/fhPDOQDAwdPDB0E/fhPDB0END1H/fh1DOQD/fh1DB0EAwd1DB0END1H/fh1DOQDAwd1DB0EAwd1DOQDND1H/fhPDOQD/fh1DOQDAwd1DOQDND1H/fhPDOQDAwd1DOQDAwdPDOQDND1H/fhPDB0EAwdPDB0EAwd1DB0END1H/fhPDB0EAwd1DB0E/fh1DB0END1H/fibC7IE/fibC+oE/fjBC+oEND1H/fibC7IE/fjBC+oE/fjBC7IEND1HAwebC7IEAwfBC7IEAwfBC+oEND1HAwebC7IEAwfBC+oEAwebC+oEND1H/fibC7IEAwebC7IEAwebC+oEND1H/fibC7IEAwebC+oE/fibC+oEND1H/fjBC7IE/fjBC+oEAwfBC+oEND1H/fjBC7IEAwfBC+oEAwfBC7IEND1H/fibC7IE/fjBC7IEAwfBC7IEND1H/fibC7IEAwfBC7IEAwebC7IEND1H/fibC+oEAwebC+oEAwfBC+oEND1H/fibC+oEAwfBC+oE/fjBC+oEYTchB/m0CloFB/m0Cr4FB/lAC74FYTchB/m0CloFB/lAC74FB/lAC1oFYTch+Qa0CloF+QZAC1oF+QZAC74FYTch+Qa0CloF+QZAC74F+Qa0Cr4FYTchB/m0CloF+Qa0CloF+Qa0Cr4FYTchB/m0CloF+Qa0Cr4FB/m0Cr4FYTchB/lAC1oFB/lAC74F+QZAC74FYTchB/lAC1oF+QZAC74F+QZAC1oFYTchB/m0CloFB/lAC1oF+QZAC1oFYTchB/m0CloF+QZAC1oF+Qa0CloFYTchB/m0Cr4F+Qa0Cr4F+QZAC74FYTchB/m0Cr4F+QZAC74FB/lAC74FFnV5DP7MDJADDP53DUwGDP7YDTQGFnV5DP7MDJADDP7YDTQGDP4tDXgDFnV59AHMDJAD9AEtDXgD9AHYDTQGFnV59AHMDJAD9AHYDTQG9AF3DUwGFnV5DP7MDJAD9AHMDJAD9AF3DUwGFnV5DP7MDJAD9AF3DUwGDP53DUwGFnV5DP4tDXgDDP7YDTQG9AHYDTQGFnV5DP4tDXgD9AHYDTQG9AEtDXgDFnV5DP7MDJADDP4tDXgD9AEtDXgDFnV5DP7MDJAD9AEtDXgD9AHMDJADFnV5DP53DUwG9AF3DUwG9AHYDTQGFnV5DP53DUwG9AHYDTQGDP7YDTQGMVRn3/iMD6H/3/iMD18A3/gYEF8AMVRn3/iMD6H/3/gYEF8A3/gYEKH/MVRnIQeMD6H/IQcYEKH/IQcYEF8AMVRnIQeMD6H/IQcYEF8AIQeMD18AMVRn3/iMD6H/IQeMD6H/IQeMD18AMVRn3/iMD6H/IQeMD18A3/iMD18AMVRn3/gYEKH/3/gYEF8AIQcYEF8AMVRn3/gYEKH/IQcYEF8AIQcYEKH/MVRn3/iMD6H/3/gYEKH/IQcYEKH/MVRn3/iMD6H/IQcYEKH/IQeMD6H/MVRn3/iMD18AIQeMD18AIQcYEF8AMVRn3/iMD18AIQcYEF8A3/gYEF8AoYtyDANXDT/9DANXDdn+DAPBEdn+oYtyDANXDT/9DAPBEdn+DAPBET/9oYtynARXDT/9nATBET/9nATBEdn+oYtynARXDT/9nATBEdn+nARXDdn+oYtyDANXDT/9nARXDT/9nARXDdn+oYtyDANXDT/9nARXDdn+DANXDdn+oYtyDAPBET/9DAPBEdn+nATBEdn+oYtyDAPBET/9nATBEdn+nATBET/9oYtyDANXDT/9DAPBET/9nATBET/9oYtyDANXDT/9nATBET/9nARXDT/9oYtyDANXDdn+nARXDdn+nATBEdn+oYtyDANXDdn+nATBEdn+DAPBEdn+YTch0AJxEQ390AJxEQv/0AIbEgv/YTch0AJxEQ390AIbEgv/0AIbEg39YTch2ARxEQ392AQbEg392AQbEgv/YTch2ARxEQ392AQbEgv/2ARxEQv/YTch0AJxEQ392ARxEQ392ARxEQv/YTch0AJxEQ392ARxEQv/0AJxEQv/YTch0AIbEg390AIbEgv/2AQbEgv/YTch0AIbEg392AQbEgv/2AQbEg39YTch0AJxEQ390AIbEg392AQbEg39YTch0AJxEQ392AQbEg392ARxEQ39YTch0AJxEQv/2ARxEQv/2AQbEgv/YTch0AJxEQv/2AQbEgv/0AIbEgv/",house3:"/+KtJPpw/pv7JPpw/mUEJPrmBWUE/+KtJPpw/pv7JPrmBWUEJPrmBZv7/+Kt3AVw/pv73AXmBZv73AXmBWUE/+Kt3AVw/pv73AXmBWUE3AVw/mUE/+KtJPpw/pv73AVw/pv73AVw/mUE/+KtJPpw/pv73AVw/mUEJPpw/mUE/+KtJPrmBZv7JPrmBWUE3AXmBWUE/+KtJPrmBZv73AXmBWUE3AXmBZv7/+KtJPpw/pv7JPrmBZv73AXmBZv7/+KtJPpw/pv73AXmBZv73AVw/pv7/+KtJPpw/mUE3AVw/mUE3AXmBWUE/+KtJPpw/mUE3AXmBWUEJPrmBWUEoYtyp/k//VD7p/k//bAEp/nhALAEoYtyp/k//VD7p/nhALAEp/nhAFD7oYtyWQY//VD7WQbhAFD7WQbhALAEoYtyWQY//VD7WQbhALAEWQY//bAEoYtyp/k//VD7WQY//VD7WQY//bAEoYtyp/k//VD7WQY//bAEp/k//bAEoYtyp/nhAFD7p/nhALAEWQbhALAEoYtyp/nhAFD7WQbhALAEWQbhAFD7oYtyp/k//VD7p/nhAFD7WQbhAFD7oYtyp/k//VD7WQbhAFD7WQY//VD7oYtyp/k//bAEWQY//bAEWQbhALAEoYtyp/k//bAEWQbhALAEp/nhALAEYTch9/m5AGT79/m5AJwE9/k7AZwEYTch9/m5AGT79/k7AZwE9/k7AWT7YTchCQa5AGT7CQY7AWT7CQY7AZwEYTchCQa5AGT7CQY7AZwECQa5AJwEYTch9/m5AGT7CQa5AGT7CQa5AJwEYTch9/m5AGT7CQa5AJwE9/m5AJwEYTch9/k7AWT79/k7AZwECQY7AZwEYTch9/k7AWT7CQY7AZwECQY7AWT7YTch9/m5AGT79/k7AWT7CQY7AWT7YTch9/m5AGT7CQY7AWT7CQa5AGT7YTch9/m5AJwECQa5AJwECQY7AZwEYTch9/m5AJwECQY7AZwE9/k7AZwEYTchJvr6AFr7Jvr6AL77JvoOBr77YTchJvr6AFr7JvoOBr77JvoOBlr7YTchhfr6AFr7hfoOBlr7hfoOBr77YTchhfr6AFr7hfoOBr77hfr6AL77YTchJvr6AFr7hfr6AFr7hfr6AL77YTchJvr6AFr7hfr6AL77Jvr6AL77YTchJvoOBlr7JvoOBr77hfoOBr77YTchJvoOBlr7hfoOBr77hfoOBlr7YTchJvr6AFr7JvoOBlr7hfoOBlr7YTchJvr6AFr7hfoOBlr7hfr6AFr7YTchJvr6AL77hfr6AL77hfoOBr77YTchJvr6AL77hfoOBr77JvoOBr77YTch5v36AFr75v36AL775v0OBr77YTch5v36AFr75v0OBr775v0OBlr7YTchRv76AFr7Rv4OBlr7Rv4OBr77YTchRv76AFr7Rv4OBr77Rv76AL77YTch5v36AFr7Rv76AFr7Rv76AL77YTch5v36AFr7Rv76AL775v36AL77YTch5v0OBlr75v0OBr77Rv4OBr77YTch5v0OBlr7Rv4OBr77Rv4OBlr7YTch5v36AFr75v0OBlr7Rv4OBlr7YTch5v36AFr7Rv4OBlr7Rv76AFr7YTch5v36AL77Rv76AL77Rv4OBr77YTch5v36AL77Rv4OBr775v0OBr77YTchugH6AFr7ugH6AL77ugEOBr77YTchugH6AFr7ugEOBr77ugEOBlr7YTchGgL6AFr7GgIOBlr7GgIOBr77YTchGgL6AFr7GgIOBr77GgL6AL77YTchugH6AFr7GgL6AFr7GgL6AL77YTchugH6AFr7GgL6AL77ugH6AL77YTchugEOBlr7ugEOBr77GgIOBr77YTchugEOBlr7GgIOBr77GgIOBlr7YTchugH6AFr7ugEOBlr7GgIOBlr7YTchugH6AFr7GgIOBlr7GgL6AFr7YTchugH6AL77GgL6AL77GgIOBr77YTchugH6AL77GgIOBr77ugEOBr77YTchewX6AFr7ewX6AL77ewUOBr77YTchewX6AFr7ewUOBr77ewUOBlr7YTch2gX6AFr72gUOBlr72gUOBr77YTch2gX6AFr72gUOBr772gX6AL77YTchewX6AFr72gX6AFr72gX6AL77YTchewX6AFr72gX6AL77ewX6AL77YTchewUOBlr7ewUOBr772gUOBr77YTchewUOBlr72gUOBr772gUOBlr7YTchewX6AFr7ewUOBlr72gUOBlr7YTchewX6AFr72gUOBlr72gX6AFr7YTchewX6AL772gX6AL772gUOBr77YTchewX6AL772gUOBr77ewUOBr77YTchFPtOAlD7FPtOAqD7FPv2BKD7YTchFPtOAlD7FPv2BKD7FPv2BFD7YTchRP1OAlD7RP32BFD7RP32BKD7YTchRP1OAlD7RP32BKD7RP1OAqD7YTchFPtOAlD7RP1OAlD7RP1OAqD7YTchFPtOAlD7RP1OAqD7FPtOAqD7YTchFPv2BFD7FPv2BKD7RP32BKD7YTchFPv2BFD7RP32BKD7RP32BFD7YTchFPtOAlD7FPv2BFD7RP32BFD7YTchFPtOAlD7RP32BFD7RP1OAlD7YTchFPtOAqD7RP1OAqD7RP32BKD7YTchFPtOAqD7RP32BKD7FPv2BKD7KENUVfuKAjL7VfuKAlr7Vfu6BFr7KENUVfuKAjL7Vfu6BFr7Vfu6BDL7KENUA/2KAjL7A/26BDL7A/26BFr7KENUA/2KAjL7A/26BFr7A/2KAlr7KENUVfuKAjL7A/2KAjL7A/2KAlr7KENUVfuKAjL7A/2KAlr7VfuKAlr7KENUVfu6BDL7Vfu6BFr7A/26BFr7KENUVfu6BDL7A/26BFr7A/26BDL7KENUVfuKAjL7Vfu6BDL7A/26BDL7KENUVfuKAjL7A/26BDL7A/2KAjL7KENUVfuKAlr7A/2KAlr7A/26BFr7KENUVfuKAlr7A/26BFr7Vfu6BFr7o2Y1FfyAAhT7FfyAAjz7FfzEBDz7o2Y1FfyAAhT7FfzEBDz7FfzEBBT7o2Y1QvyAAhT7QvzEBBT7QvzEBDz7o2Y1QvyAAhT7QvzEBDz7QvyAAjz7o2Y1FfyAAhT7QvyAAhT7QvyAAjz7o2Y1FfyAAhT7QvyAAjz7FfyAAjz7o2Y1FfzEBBT7FfzEBDz7QvzEBDz7o2Y1FfzEBBT7QvzEBDz7QvzEBBT7o2Y1FfyAAhT7FfzEBBT7QvzEBBT7o2Y1FfyAAhT7QvzEBBT7QvyAAhT7o2Y1FfyAAjz7QvyAAjz7QvzEBDz7o2Y1FfyAAjz7QvzEBDz7FfzEBDz7o2Y1UPu7AxT7UPu7Azz7UPvtAzz7o2Y1UPu7AxT7UPvtAzz7UPvtAxT7o2Y1CP27AxT7CP3tAxT7CP3tAzz7o2Y1CP27AxT7CP3tAzz7CP27Azz7o2Y1UPu7AxT7CP27AxT7CP27Azz7o2Y1UPu7AxT7CP27Azz7UPu7Azz7o2Y1UPvtAxT7UPvtAzz7CP3tAzz7o2Y1UPvtAxT7CP3tAzz7CP3tAxT7o2Y1UPu7AxT7UPvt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z/lEAhICH/pEAjoCz/lEAjoCo2Y1z/nYBBICz/nYBDoCH/rYBDoCo2Y1z/nYBBICH/rYBDoCH/rYBBICo2Y1z/lEAhICz/nYBBICH/rYBBICo2Y1z/lEAhICH/rYBBICH/pEAhICo2Y1z/lEAjoCH/pEAjoCH/rYBDoCo2Y1z/lEAjoCH/rYBDoCz/nYBDoCYTchJvr6AEIEJvr6AKYEJvoOBqYEYTchJvr6AEIEJvoOBqYEJvoOBkIEYTchhfr6AEIEhfoOBkIEhfoOBqYEYTchhfr6AEIEhfoOBqYEhfr6AKYEYTchJvr6AEIEhfr6AEIEhfr6AKYEYTchJvr6AEIEhfr6AKYEJvr6AKYEYTchJvoOBkIEJvoOBqYEhfoOBqYEYTchJvoOBkIEhfoOBqYEhfoOBkIEYTchJvr6AEIEJvoOBkIEhfoOBkIEYTchJvr6AEIEhfoOBkIEhfr6AEIEYTchJvr6AKYEhfr6AKYEhfoOBqYEYTchJvr6AKYEhfoOBqYEJvoOBqYEYTch5v36AEIE5v36AKYE5v0OBqYEYTch5v36AEIE5v0OBqYE5v0OBkIEYTchRv76AEIERv4OBkIERv4OBqYEYTchRv76AEIERv4OBqYERv76AKYEYTch5v36AEIERv76AEIERv76AKYEYTch5v36AEIERv76AKYE5v36AKYEYTch5v0OBkIE5v0OBqYERv4OBqYEYTch5v0OBkIERv4OBqYERv4OBkIEYTch5v36AEIE5v0OBkIERv4OBkIEYTch5v36AEIERv4OBkIERv76AEIEYTch5v36AKYERv76AKYERv4OBqYEYTch5v36AKYERv4OBqYE5v0OBqYEYTchugH6AEIEugH6AKYEugEOBqYEYTchugH6AEIEugEOBqYEugEOBkIEYTchGgL6AEIEGgIOBkIEGgIOBqYEYTchGgL6AEIEGgIOBqYEGgL6AKYEYTchugH6AEIEGgL6AEIEGgL6AKYEYTchugH6AEIEGgL6AKYEugH6AKYEYTchugEOBkIEugEOBqYEGgIOBqYEYTchugEOBkIEGgIOBqYEGgIOBkIEYTchugH6AEIEugEOBkIEGgIOBkIEYTchugH6AEIEGgIOBkIEGgL6AEIEYTchugH6AKYEGgL6AKYEGgIOBqYEYTchugH6AKYEGgIOBqYEugEOBqYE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vAL2BGAEYTch7AROAmAE7AT2BGAE7AT2BLAEYTch7AROAmAE7AT2BLAE7AROArAEYTchvAJOAmAE7AROAmAE7AROArAEYTchvAJOAmAE7AROArAEvAJOArAEYTchvAL2BGAEvAL2BLAE7AT2BLAEYTchvAL2BGAE7AT2BLAE7AT2BGAEYTchvAJOAmAEvAL2BGAE7AT2BGAEYTchvAJOAmAE7AT2BGAE7AROAmAEYTchvAJOArAE7AROArAE7AT2BLAEYTchvAJOArAE7AT2BLAEvAL2BLAEKENU/QKKAqYE/QKKAs4E/QK6BM4EKENU/QKKAqYE/QK6BM4E/QK6BKYEKENUqwSKAqYEqwS6BKYEqwS6BM4EKENUqwSKAqYEqwS6BM4EqwSKAs4EKENU/QKKAqYEqwSKAqYEqwSKAs4EKENU/QKKAqYEqwSKAs4E/QKKAs4EKENU/QK6BKYE/QK6BM4EqwS6BM4EKENU/QK6BKYEqwS6BM4EqwS6BKYEKENU/QKKAqYE/QK6BKYEqwS6BKYEKENU/QKKAqYEqwS6BKYEqwSKAqYEKENU/QKKAs4EqwSKAs4EqwS6BM4EKENU/QKKAs4EqwS6BM4E/QK6BM4Eo2Y1vgOAAsQEvgOAAuwEvgPEBOwEo2Y1vgOAAsQEvgPEBOwEvgPEBMQEo2Y16wOAAsQE6wPEBMQE6wPEBOwEo2Y16wOAAsQE6wPEBOwE6wOAAuwEo2Y1vgOAAsQE6wOAAsQE6wOAAuwEo2Y1vgOAAsQE6wOAAuwEvgOAAuwEo2Y1vgPEBMQEvgPEBOwE6wPEBOwEo2Y1vgPEBMQE6wPEBOwE6wPEBMQEo2Y1vgOAAsQEvgPEBMQE6wPEBMQEo2Y1vgOAAsQE6wPEBMQE6wOAAsQEo2Y1vgOAAuwE6wOAAuwE6wPEBOwEo2Y1vgOAAuwE6wPEBOwEvgPEBOwEo2Y1+AK7A8QE+AK7A+wE+ALtA+wEo2Y1+AK7A8QE+ALtA+wE+ALtA8QEo2Y1sAS7A8QEsATtA8QEsATtA+wEo2Y1sAS7A8QEsATtA+wEsAS7A+wEo2Y1+AK7A8QEsAS7A8QEsAS7A+wEo2Y1+AK7A8QEsAS7A+wE+AK7A+wEo2Y1+ALtA8QE+ALtA+wEsATtA+wEo2Y1+ALtA8QEsATtA+wEsATtA8QEo2Y1+AK7A8QE+ALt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/fhXCUr+AwdXCUr+AwdXCYL+fTMg/fhXCUr+AwdXCYL+/fhXCYL+fTMg/fh9CUr+/fh9CYL+Awd9CYL+fTMg/fh9CUr+Awd9CYL+Awd9CUr+fTMg/fhXCUr+/fh9CUr+Awd9CUr+fTMg/fhXCUr+Awd9CUr+AwdXCUr+fTMg/fhXCYL+AwdXCYL+Awd9CYL+fTMg/fhXCYL+Awd9CYL+/fh9CYL+fTMg/fijCHz9/fijCLb9/fjJCLb9fTMg/fijCHz9/fjJCLb9/fjJCHz9fTMgAwejCHz9AwfJCHz9AwfJCLb9fTMgAwejCHz9AwfJCLb9AwejCLb9fTMg/fijCHz9AwejCHz9AwejCLb9fTMg/fijCHz9AwejCLb9/fijCLb9fTMg/fjJCHz9/fjJCLb9AwfJCLb9fTMg/fjJCHz9AwfJCLb9AwfJCHz9fTMg/fijCHz9/fjJCHz9AwfJCHz9fTMg/fijCHz9AwfJCHz9AwejCHz9fTMg/fijCLb9AwejCLb9AwfJCLb9fTMg/fijCLb9AwfJCLb9/fjJCLb9fTMg/fjvB6/8/fjvB+n8/fgVCOn8fTMg/fjvB6/8/fgVCOn8/fgVCK/8fTMgAwfvB6/8AwcVCK/8AwcVCOn8fTMgAwfvB6/8AwcVCOn8AwfvB+n8fTMg/fjvB6/8AwfvB6/8AwfvB+n8fTMg/fjvB6/8AwfvB+n8/fjvB+n8fTMg/fgVCK/8/fgVCOn8AwcVCOn8fTMg/fgVCK/8AwcVCOn8AwcVCK/8fTMg/fjvB6/8/fgVCK/8AwcVCK/8fTMg/fjvB6/8AwcVCK/8AwfvB6/8fTMg/fjvB+n8AwfvB+n8AwcVCOn8fTMg/fjvB+n8AwcVCOn8/fgVCOn8fTMg/fg7B+P7/fg7Bxz8/fhhBxz8fTMg/fg7B+P7/fhhBxz8/fhhB+P7fTMgAwc7B+P7AwdhB+P7AwdhBxz8fTMgAwc7B+P7AwdhBxz8Awc7Bxz8fTMg/fg7B+P7Awc7B+P7Awc7Bxz8fTMg/fg7B+P7Awc7Bxz8/fg7Bxz8fTMg/fhhB+P7/fhhBxz8AwdhBxz8fTMg/fhhB+P7AwdhBxz8AwdhB+P7fTMg/fg7B+P7/fhhB+P7AwdhB+P7fTMg/fg7B+P7AwdhB+P7Awc7B+P7fTMg/fg7Bxz8Awc7Bxz8AwdhBxz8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/fgxCuoAfTMg/fhXCX4B/fhXCbYB/fh9CbYBfTMg/fhXCX4B/fh9CbYB/fh9CX4BfTMgAwdXCX4BAwd9CX4BAwd9CbYBfTMgAwdXCX4BAwd9CbYBAwdXCbYBfTMg/fhXCX4BAwdXCX4BAwdXCbYBfTMg/fhXCX4BAwdXCbYB/fhXCbYBfTMg/fh9CX4B/fh9CbYBAwd9CbYBfTMg/fh9CX4BAwd9CbYBAwd9CX4BfTMg/fhXCX4B/fh9CX4BAwd9CX4BfTMg/fhXCX4BAwd9CX4BAwdXCX4BfTMg/fhXCbYBAwdXCbYBAwd9CbYBfTMg/fhXCbYBAwd9CbYB/fh9CbYBfTMg/fijCEoC/fijCIQC/fjJCIQCfTMg/fijCEoC/fjJCIQC/fjJCEoCfTMgAwejCEoCAwfJCEoCAwfJCIQCfTMgAwejCEoCAwfJCIQCAwejCIQCfTMg/fijCEoCAwejCEoCAwejCIQCfTMg/fijCEoCAwejCIQC/fijCIQCfTMg/fjJCEoC/fjJCIQCAwfJCIQCfTMg/fjJCEoCAwfJCIQCAwfJCEoCfTMg/fijCEoC/fjJCEoCAwfJCEoCfTMg/fijCEoCAwfJCEoCAwejCEoCfTMg/fijCIQCAwejCIQCAwfJCIQCfTMg/fijCIQCAwfJCIQC/fjJCIQCfTMg/fjvBxcD/fjvB1ED/fgVCFEDfTMg/fjvBxcD/fgVCFED/fgVCBcDfTMgAwfvBxcDAwcVCBcDAwcVCFEDfTMgAwfvBxcDAwcVCFEDAwfvB1EDfTMg/fjvBxcDAwfvBxcDAwfvB1EDfTMg/fjvBxcDAwfvB1ED/fjvB1EDfTMg/fgVCBcD/fgVCFEDAwcVCFEDfTMg/fgVCBcDAwcVCFEDAwcVCBcDfTMg/fjvBxcD/fgVCBcDAwcVCBcDfTMg/fjvBxcDAwcVCBcDAwfvBxcDfTMg/fjvB1EDAwfvB1EDAwcVCFEDfTMg/fjvB1EDAwcVCFED/fgVCFEDfTMg/fg7B+QD/fg7Bx0E/fhhBx0EfTMg/fg7B+QD/fhhBx0E/fhhB+QDfTMgAwc7B+QDAwdhB+QDAwdhBx0EfTMgAwc7B+QDAwdhBx0EAwc7Bx0EfTMg/fg7B+QDAwc7B+QDAwc7Bx0EfTMg/fg7B+QDAwc7Bx0E/fg7Bx0EfTMg/fhhB+QD/fhhBx0EAwdhBx0EfTMg/fhhB+QDAwdhBx0EAwdhB+QDfTMg/fg7B+QD/fhhB+QDAwdhB+QDfTMg/fg7B+QDAwdhB+QDAwc7B+QDfTMg/fg7Bx0EAwc7Bx0EAwdhBx0EfTMg/fg7Bx0EAwdhBx0E/fhhBx0EfTMg/fiHBrIE/fiHBuoE/fitBuoEfTMg/fiHBrIE/fitBuoE/fitBrIEfTMgAweHBrIEAwetBrIEAwetBuoEfTMgAweHBrIEAwetBuoEAweHBuoEfTMg/fiHBrIEAweHBrIEAweHBuoEfTMg/fiHBrIEAweHBuoE/fiHBuoEfTMg/fitBrIE/fitBuoEAwetBuoEfTMg/fitBrIEAwetBuoEAwetBrIEfTMg/fiHBrIE/fitBrIEAwetBrIEfTMg/fiHBrIEAwetBrIEAweHBrIEfTMg/fiHBuoEAweHBuoEAwetBuoEfTMg/fiHBuoEAwetBuoE/fitBuoEYTchB/mgBVoFB/mgBb4FB/ksBr4FYTchB/mgBVoFB/ksBr4FB/ksBloFYTch+QagBVoF+QYsBloF+QYsBr4FYTch+QagBVoF+QYsBr4F+QagBb4FYTchB/mgBVoF+QagBVoF+QagBb4FYTchB/mgBVoF+QagBb4FB/mgBb4FYTchB/ksBloFB/ksBr4F+QYsBr4FYTchB/ksBloF+QYsBr4F+QYsBloFYTchB/mgBVoFB/ksBloF+QYsBloFYTchB/mgBVoF+QYsBloF+QagBVoFYTchB/mgBb4F+QagBb4F+QYsBr4FYTchB/mgBb4F+QYsBr4FB/ksBr4FFnV5DP64B5ADDP5jCEwGDP7ECDQGFnV5DP64B5ADDP7ECDQGDP4ZCHgDFnV59AG4B5AD9AEZCHgD9AHECDQGFnV59AG4B5AD9AHECDQG9AFjCEwGFnV5DP64B5AD9AG4B5AD9AFjCEwGFnV5DP64B5AD9AFjCEwGDP5jCEwGFnV5DP4ZCHgDDP7ECDQG9AHECDQGFnV5DP4ZCHgD9AHECDQG9AEZCHgDFnV5DP64B5ADDP4ZCHgD9AEZCHgDFnV5DP64B5AD9AEZCHgD9AG4B5ADFnV5DP5jCEwG9AFjCEwG9AHECDQGFnV5DP5jCEwG9AHECDQGDP7ECDQGkkAo3/h4CqH/3/h4Cl8A3/gEC18AkkAo3/h4CqH/3/gEC18A3/gEC6H/kkAoIQd4CqH/IQcEC6H/IQcEC18AkkAoIQd4CqH/IQcEC18AIQd4Cl8AkkAo3/h4CqH/IQd4CqH/IQd4Cl8AkkAo3/h4CqH/IQd4Cl8A3/h4Cl8AkkAo3/gEC6H/3/gEC18AIQcEC18AkkAo3/gEC6H/IQcEC18AIQcEC6H/kkAo3/h4CqH/3/gEC6H/IQcEC6H/kkAo3/h4CqH/IQcEC6H/IQd4CqH/kkAo3/h4Cl8AIQd4Cl8AIQcEC18AkkAo3/h4Cl8AIQcEC18A3/gEC18AoYtyDANDCD/9DANDCNn+DAOtDNn+oYtyDANDCD/9DAOtDNn+DAOtDD/9oYtynARDCD/9nAStDD/9nAStDNn+oYtynARDCD/9nAStDNn+nARDCNn+oYtyDANDCD/9nARDCD/9nARDCNn+oYtyDANDCD/9nARDCNn+DANDCNn+oYtyDAOtDD/9DAOtDNn+nAStDNn+oYtyDAOtDD/9nAStDNn+nAStDD/9oYtyDANDCD/9DAOtDD/9nAStDD/9oYtyDANDCD/9nAStDD/9nARDCD/9oYtyDANDCNn+nARDCNn+nAStDNn+oYtyDANDCNn+nAStDNn+DAOtDNn+YTch0AJdDA390AJdDAv/0AIHDQv/YTch0AJdDA390AIHDQv/0AIHDQ39YTch2ARdDA392AQHDQ392AQHDQv/YTch2ARdDA392AQHDQv/2ARdDAv/YTch0AJdDA392ARdDA392ARdDAv/YTch0AJdDA392ARdDAv/0AJdDAv/YTch0AIHDQ390AIHDQv/2AQHDQv/YTch0AIHDQ392AQHDQv/2AQHDQ39YTch0AJdDA390AIHDQ392AQHDQ39YTch0AJdDA392AQHDQ392ARdDA39YTch0AJdDAv/2ARdDAv/2AQHDQv/YTch0AJdDAv/2AQHDQv/0AIHDQv/",mill:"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JvqqAGEDYTchJvqqAGEDAACqAMIG2gWqAGEDYTchAACqAD75JvqqAGED2gWqAGEDYTchewXCAdb8ewVsAtb8VAZsAgAAYTchewXCAdb8VAZsAgAAVAbCAQAAYTchVAbCAQAAVAZsAgAAewVsAioDYTchVAbCAQAAewVsAioDewXCASoDYTchewXCASoDewVsAioDKgNsAnsFYTchewXCASoDKgNsAnsFKgPCAXsFYTchKgPCAXsFKgNsAnsFAABsAlQGYTchKgPCAXsFAABsAlQGAADCAVQGYTchAADCAVQGAABsAlQG1vxsAnsFYTchAADCAVQG1vxsAnsF1vzCAXsFYTch1vzCAXsF1vxsAnsFhfpsAioDYTch1vzCAXsFhfpsAioDhfrCASoDYTchhfrCASoDhfpsAioDrPlsAgAAYTchhfrCASoDrPlsAgAArPnCAQAAYTchrPnCAQAArPlsAgAAhfpsAtb8YTchrPnCAQAAhfpsAtb8hfrCAdb8YTchhfrCAdb8hfpsAtb81vxsAoX6YTchhfrCAdb81vxsAoX61vzCAYX6YTch1vzCAYX61vxsAoX6AABsAqz5YTch1vzCAYX6AABsAqz5AADCAaz5YTchAADCAaz5AABsAqz5KgNsAoX6YTchAADCAaz5KgNsAoX6KgPCAYX6YTchKgPCAYX6KgNsAoX6ewVsAtb8YTchKgPCAYX6ewVsAtb8ewXCAdb8YTchewXCAdb8VAbCAQAAewXCASoDYTchewXCASoDKgPCAXsFAADCAVQGYTchAADCAVQG1vzCAXsFhfrCASoDYTchhfrCASoDrPnCAQAAhfrCAdb8YTchhfrCAdb81vzCAYX6AADCAaz5YTchAADCAaz5KgPCAYX6ewXCAdb8YTchewXCAdb8ewXCASoDAADCAVQGYTchAADCAVQGhfrCASoDhfrCAdb8YTchhfrCAdb8AADCAaz5ewXCAdb8YTchAADCAVQGhfrCAdb8ewXCAdb8YTchewVsAioDVAZsAgAAewVsAtb8YTchewVsAtb8KgNsAoX6AABsAqz5YTchAABsAqz51vxsAoX6hfpsAtb8YTchhfpsAtb8rPlsAgAAhfpsAioDYTchhfpsAioD1vxsAnsFAABsAlQGYTchAABsAlQGKgNsAnsFewVsAioDYTchewVsAioDewVsAtb8AABsAqz5YTchAABsAqz5hfpsAtb8hfpsAioDYTchhfpsAioDAABsAlQGewVsAioDYTchAABsAqz5hfpsAioDewVsAioDYTchAgWMChz9AgU2Cxz9yAU2CwAAYTchAgWMChz9yAU2CwAAyAWMCgAAYTchyAWMCgAAyAU2CwAAAgU2C+QCYTchyAWMCgAAAgU2C+QCAgWMCuQCYTchAgWMCuQCAgU2C+QC5AI2CwIFYTchAgWMCuQC5AI2CwIF5AKMCgIFYTch5AKMCgIF5AI2CwIFAAA2C8gFYTch5AKMCgIFAAA2C8gFAACMCsgFYTchAACMCsgFAAA2C8gFHP02CwIFYTchAACMCsgFHP02CwIFHP2MCgIFYTchHP2MCgIFHP02CwIF/vo2C+QCYTchHP2MCgIF/vo2C+QC/vqMCuQCYTch/vqMCuQC/vo2C+QCOPo2CwAAYTch/vqMCuQCOPo2CwAAOPqMCgAAYTchOPqMCgAAOPo2CwAA/vo2Cxz9YTchOPqMCgAA/vo2Cxz9/vqMChz9YTch/vqMChz9/vo2Cxz9HP02C/76YTch/vqMChz9HP02C/76HP2MCv76YTchHP2MCv76HP02C/76AAA2Czj6YTchHP2MCv76AAA2Czj6AACMCjj6YTchAACMCjj6AAA2Czj65AI2C/76YTchAACMCjj65AI2C/765AKMCv76YTch5AKMCv765AI2C/76AgU2Cxz9YTch5AKMCv76AgU2Cxz9AgWMChz9YTchAgWMChz9yAWMCgAAAgWMCuQCYTchAgWMCuQC5AKMCgIFAACMCsgFYTchAACMCsgFHP2MCgIF/vqMCuQCYTch/vqMCuQCOPqMCgAA/vqMChz9YTch/vqMChz9HP2MCv76AACMCjj6YTchAACMCjj65AKMCv76AgWMChz9YTchAgWMChz9AgWMCuQCAACMCsgFYTchAACMCsgF/vqMCuQC/vqMChz9YTch/vqMChz9AACMCjj6AgWMChz9YTchAACMCsgF/vqMChz9AgWMChz9YTchAgU2C+QCyAU2CwAAAgU2Cxz9YTchAgU2Cxz95AI2C/76AAA2Czj6YTchAAA2Czj6HP02C/76/vo2Cxz9YTch/vo2Cxz9OPo2CwAA/vo2C+QCYTch/vo2C+QCHP02CwIFAAA2C8gFYTchAAA2C8gF5AI2CwIFAgU2C+QCYTchAgU2C+QCAgU2Cxz9AAA2Czj6YTchAAA2Czj6/vo2Cxz9/vo2C+QCYTch/vo2C+QCAAA2C8gFAgU2C+QCYTchAAA2Czj6/vo2C+QCAgU2C+QCYTchTATAEoX9TARqE4X99gRqEwAAYTchTATAEoX99gRqEwAA9gTAEgAAYTch9gTAEgAA9gRqEwAATARqE3sCYTch9gTAEgAATARqE3sCTATAEnsCYTchTATAEnsCTARqE3sCewJqE0wEYTchTATAEnsCewJqE0wEewLAEkwEYTchewLAEkwEewJqE0wEAABqE/YEYTchewLAEkwEAABqE/YEAADAEvYEYTchAADAEvYEAABqE/YEhf1qE0wEYTchAADAEvYEhf1qE0wEhf3AEkwEYTchhf3AEkwEhf1qE0wEtPtqE3sCYTchhf3AEkwEtPtqE3sCtPvAEnsCYTchtPvAEnsCtPtqE3sCCvtqEwAAYTchtPvAEnsCCvtqEwAACvvAEgAAYTchCvvAEgAACvtqEwAAtPtqE4X9YTchCvvAEgAAtPtqE4X9tPvAEoX9YTchtPvAEoX9tPtqE4X9hf1qE7T7YTchtPvAEoX9hf1qE7T7hf3AErT7YTchhf3AErT7hf1qE7T7AABqEwr7YTchhf3AErT7AABqEwr7AADAEgr7YTchAADAEgr7AABqEwr7ewJqE7T7YTchAADAEgr7ewJqE7T7ewLAErT7YTchewLAErT7ewJqE7T7TARqE4X9YTchewLAErT7TARqE4X9TATAEoX9YTchTATAEoX99gTAEgAATATAEnsCYTchTATAEnsCewLAEkwEAADAEvYEYTchAADAEvYEhf3AEkwEtPvAEnsCYTchtPvAEnsCCvvAEgAAtPvAEoX9YTchtPvAEoX9hf3AErT7AADAEgr7YTchAADAEgr7ewLAErT7TATAEoX9YTchTATAEoX9TATAEnsCAADAEvYEYTchAADAEvYEtPvAEnsCtPvAEoX9YTchtPvAEoX9AADAEgr7TATAEoX9YTchAADAEvYEtPvAEoX9TATAEoX9YTchTARqE3sC9gRqEwAATARqE4X9YTchTARqE4X9ewJqE7T7AABqEwr7YTchAABqEwr7hf1qE7T7tPtqE4X9YTchtPtqE4X9CvtqEwAAtPtqE3sCYTchtPtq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",sails:"YTch2v+D/6v/2v+D/1UA2v9JDFUAYTch2v+D/6v/2v9JDFUA2v9JDKv/YTchTgCD/6v/TgBJDKv/TgBJDFUAYTchTgCD/6v/TgBJDFUATgCD/1UAYTch2v+D/6v/TgCD/6v/TgCD/1UAYTch2v+D/6v/TgCD/1UA2v+D/1UAYTch2v9JDKv/2v9JDFUATgBJDFUAYTch2v9JDKv/TgBJDFUATgBJDKv/YTch2v+D/6v/2v9JDKv/TgBJDKv/YTch2v+D/6v/TgBJDKv/TgCD/6v/YTch2v+D/1UATgCD/1UATgBJDFUAYTch2v+D/1UATgBJDFUA2v9JDFUA/+7JQQApBN3/QQApBCMAQQAXDCMA/+7JQQApBN3/QQAXDCMAQQAXDN3//+7JQwMpBN3/QwMXDN3/QwMXDCMA/+7JQwMpBN3/QwMXDCMAQwMpBCMA/+7JQQApBN3/QwMpBN3/QwMpBCMA/+7JQQApBN3/QwMpBCMAQQApBCMA/+7JQQAXDN3/QQAXDCMAQwMXDCMA/+7JQQAXDN3/QwMXDCMAQwMXDN3//+7JQQApBN3/QQAXDN3/QwMXDN3//+7JQQApBN3/QwMXDN3/QwMpBN3//+7JQQApBCMAQwMpBCMAQwMXDCMA/+7JQQApBCMAQwMXDCMAQQAXDCMAYTchKwMGBMT/KwMGBDwAKwM6DDwAYTchKwMGBMT/KwM6DDwAKwM6DMT/YTchZAMGBMT/ZAM6DMT/ZAM6DDwAYTchZAMGBMT/ZAM6DDwAZAMGBDwAYTchKwMGBMT/ZAMGBMT/ZAMGBDwAYTchKwMGBMT/ZAMGBDwAKwMGBDwAYTchKwM6DMT/KwM6DDwAZAM6DDwAYTchKwM6DMT/ZAM6DDwAZAM6DMT/YTchKwMGBMT/KwM6DMT/ZAM6DMT/YTchKwMGBMT/ZAM6DMT/ZAMGBMT/YTchKwMGBDwAZAMGBDwAZAM6DDwAYTchKwMGBDwAZAM6DDwAKwM6DDwAo2Y1+/8GBPb/+/8GBG4A+/9CBG4Ao2Y1+/8GBPb/+/9CBG4A+/9CBPb/o2Y1dQMGBPb/dQNCBPb/dQNCBG4Ao2Y1dQMGBPb/dQNCBG4AdQMGBG4Ao2Y1+/8GBPb/dQMGBPb/dQMGBG4Ao2Y1+/8GBPb/dQMGBG4A+/8GBG4Ao2Y1+/9CBPb/+/9CBG4AdQNCBG4Ao2Y1+/9CBPb/dQNCBG4AdQNCBPb/o2Y1+/8GBPb/+/9CBPb/dQNCBPb/o2Y1+/8GBPb/dQNCBPb/dQMGBPb/o2Y1+/8GBG4AdQMGBG4AdQNCBG4Ao2Y1+/8GBG4AdQNCBG4A+/9CBG4Ao2Y1+/+gBfb/+/+gBW4A+//cBW4Ao2Y1+/+gBfb/+//cBW4A+//cBfb/o2Y1dQOgBfb/dQPcBfb/dQPcBW4Ao2Y1dQOgBfb/dQPcBW4AdQOgBW4Ao2Y1+/+gBfb/dQOgBfb/dQOgBW4Ao2Y1+/+gBfb/dQOgBW4A+/+gBW4Ao2Y1+//cBfb/+//cBW4AdQPcBW4Ao2Y1+//cBfb/dQPcBW4AdQPcBfb/o2Y1+/+gBfb/+//cBfb/dQPcBfb/o2Y1+/+gBfb/dQPcBfb/dQOgBfb/o2Y1+/+gBW4AdQOgBW4AdQPcBW4Ao2Y1+/+gBW4AdQPcBW4A+//cBW4Ao2Y1+/86B/b/+/86B24A+/92B24Ao2Y1+/86B/b/+/92B24A+/92B/b/o2Y1dQM6B/b/dQN2B/b/dQN2B24Ao2Y1dQM6B/b/dQN2B24AdQM6B24Ao2Y1+/86B/b/dQM6B/b/dQM6B24Ao2Y1+/86B/b/dQM6B24A+/86B24Ao2Y1+/92B/b/+/92B24AdQN2B24Ao2Y1+/92B/b/dQN2B24AdQN2B/b/o2Y1+/86B/b/+/92B/b/dQN2B/b/o2Y1+/86B/b/dQN2B/b/dQM6B/b/o2Y1+/86B24AdQM6B24AdQN2B24Ao2Y1+/86B24AdQN2B24A+/92B24Ao2Y1+//UCPb/+//UCG4A+/8QCW4Ao2Y1+//UCPb/+/8QCW4A+/8QCfb/o2Y1dQPUCPb/dQMQCfb/dQMQCW4Ao2Y1dQPUCPb/dQMQCW4AdQPUCG4Ao2Y1+//UCPb/dQPUCPb/dQPUCG4Ao2Y1+//UCPb/dQPUCG4A+//UCG4Ao2Y1+/8QCfb/+/8QCW4AdQMQCW4Ao2Y1+/8QCfb/dQMQCW4AdQMQCfb/o2Y1+//UCPb/+/8QCfb/dQMQCfb/o2Y1+//UCPb/dQMQCfb/dQPUCPb/o2Y1+//UCG4AdQPUCG4AdQMQCW4Ao2Y1+//UCG4AdQMQCW4A+/8QCW4Ao2Y1+/9uCvb/+/9uCm4A+/+qCm4Ao2Y1+/9uCvb/+/+qCm4A+/+qCvb/o2Y1dQNuCvb/dQOqCvb/dQOqCm4Ao2Y1dQNuCvb/dQOqCm4AdQNuCm4Ao2Y1+/9uCvb/dQNuCvb/dQNuCm4Ao2Y1+/9uCvb/dQNuCm4A+/9uCm4Ao2Y1+/+qCvb/+/+qCm4AdQOqCm4Ao2Y1+/+qCvb/dQOqCm4AdQOqCvb/o2Y1+/9uCvb/+/+qCvb/dQOqCvb/o2Y1+/9uCvb/dQOqCvb/dQNuCvb/o2Y1+/9uCm4AdQNuCm4AdQOqCm4Ao2Y1+/9uCm4AdQOqCm4A+/+qCm4Ao2Y1+/8IDPb/+/8IDG4A+/9EDG4Ao2Y1+/8IDPb/+/9EDG4A+/9EDPb/o2Y1dQMIDPb/dQNEDPb/dQNEDG4Ao2Y1dQMIDPb/dQNEDG4AdQMIDG4Ao2Y1+/8IDPb/dQMIDPb/dQMIDG4Ao2Y1+/8IDPb/dQMIDG4A+/8IDG4Ao2Y1+/9EDPb/+/9EDG4AdQNEDG4Ao2Y1+/9EDPb/dQNEDG4AdQNEDPb/o2Y1+/8IDPb/+/9EDPb/dQNEDPb/o2Y1+/8IDPb/dQNEDPb/dQMIDPb/o2Y1+/8IDG4AdQMIDG4AdQNEDG4Ao2Y1+/8IDG4AdQNEDG4A+/9EDG4AYTchfQDa/6v/fQDa/1UAt/Pb/1UAYTchfQDa/6v/t/Pb/1UAt/Pb/6v/YTchfQBNAKv/t/NOAKv/t/NOAFUAYTchfQBNAKv/t/NOAFUAfQBNAFUAYTchfQDa/6v/fQBNAKv/fQBNAFUAYTchfQDa/6v/fQBNAFUAfQDa/1UAYTcht/Pb/6v/t/Pb/1UAt/NOAFUAYTcht/Pb/6v/t/NOAFUAt/NOAKv/YTchfQDa/6v/t/Pb/6v/t/NOAKv/YTchfQDa/6v/t/NOAKv/fQBNAKv/YTchfQDa/1UAfQBNAFUAt/NOAFUAYTchfQDa/1UAt/NOAFUAt/Pb/1UA/+7J1/tBAN3/1/tBACMA6fNBACMA/+7J1/tBAN3/6fNBACMA6fNBAN3//+7J1/tDA93/6fNDA93/6fNDAyMA/+7J1/tDA93/6fNDAyMA1/tDAyMA/+7J1/tBAN3/1/tDA93/1/tDAyMA/+7J1/tBAN3/1/tDAyMA1/tBACMA/+7J6fNBAN3/6fNBACMA6fNDAyMA/+7J6fNBAN3/6fNDAyMA6fNDA93//+7J1/tBAN3/6fNBAN3/6fNDA93//+7J1/tBAN3/6fNDA93/1/tDA93//+7J1/tBACMA1/tDAyMA6fNDAyMA/+7J1/tBACMA6fNDAyMA6fNBACMAYTch+vsrA8T/+vsrAzwAxvMsAzwAYTch+vsrA8T/xvMsAzwAxvMsA8T/YTch+vtkA8T/xvNlA8T/xvNlAzwAYTch+vtkA8T/xvNlAzwA+vtkAzwAYTch+vsrA8T/+vtkA8T/+vtkAzwAYTch+vsrA8T/+vtkAzwA+vsrAzwAYTchxvMsA8T/xvMsAzwAxvNlAzwAYTchxvMsA8T/xvNlAzwAxvNlA8T/YTch+vsrA8T/xvMsA8T/xvNlA8T/YTch+vsrA8T/xvNlA8T/+vtkA8T/YTch+vsrAzwA+vtkAzwAxvNlAzwAYTch+vsrAzwAxvNlAzwAxvMsAzwAo2Y1+vv7//b/+vv7/24Avvv7/24Ao2Y1+vv7//b/vvv7/24Avvv7//b/o2Y1+vt1A/b/vvt1A/b/vvt1A24Ao2Y1+vt1A/b/vvt1A24A+vt1A24Ao2Y1+vv7//b/+vt1A/b/+vt1A24Ao2Y1+vv7//b/+vt1A24A+vv7/24Ao2Y1vvv7//b/vvv7/24Avvt1A24Ao2Y1vvv7//b/vvt1A24Avvt1A/b/o2Y1+vv7//b/vvv7//b/vvt1A/b/o2Y1+vv7//b/vvt1A/b/+vt1A/b/o2Y1+vv7/24A+vt1A24Avvt1A24Ao2Y1+vv7/24Avvt1A24Avvv7/24Ao2Y1YPr7//b/YPr7/24AJPr7/24Ao2Y1YPr7//b/JPr7/24AJPr7//b/o2Y1YPp1A/b/JPp1A/b/JPp1A24Ao2Y1YPp1A/b/JPp1A24AYPp1A24Ao2Y1YPr7//b/YPp1A/b/YPp1A24Ao2Y1YPr7//b/YPp1A24AYPr7/24Ao2Y1JPr7//b/JPr7/24AJPp1A24Ao2Y1JPr7//b/JPp1A24AJPp1A/b/o2Y1YPr7//b/JPr7//b/JPp1A/b/o2Y1YPr7//b/JPp1A/b/YPp1A/b/o2Y1YPr7/24AYPp1A24AJPp1A24Ao2Y1YPr7/24AJPp1A24AJPr7/24Ao2Y1xvj7//b/xvj7/24Aivj7/24Ao2Y1xvj7//b/ivj7/24Aivj7//b/o2Y1xvh1A/b/ivh1A/b/ivh1A24Ao2Y1xvh1A/b/ivh1A24Axvh1A24Ao2Y1xvj7//b/xvh1A/b/xvh1A24Ao2Y1xvj7//b/xvh1A24Axvj7/24Ao2Y1ivj7//b/ivj7/24Aivh1A24Ao2Y1ivj7//b/ivh1A24Aivh1A/b/o2Y1xvj7//b/ivj7//b/ivh1A/b/o2Y1xvj7//b/ivh1A/b/xvh1A/b/o2Y1xvj7/24Axvh1A24Aivh1A24Ao2Y1xvj7/24Aivh1A24Aivj7/24Ao2Y1LPf7//b/LPf7/24A8Pb7/24Ao2Y1LPf7//b/8Pb7/24A8Pb7//b/o2Y1LPd1A/b/8PZ1A/b/8PZ1A24Ao2Y1LPd1A/b/8PZ1A24ALPd1A24Ao2Y1LPf7//b/LPd1A/b/LPd1A24Ao2Y1LPf7//b/LPd1A24ALPf7/24Ao2Y18Pb7//b/8Pb7/24A8PZ1A24Ao2Y18Pb7//b/8PZ1A24A8PZ1A/b/o2Y1LPf7//b/8Pb7//b/8PZ1A/b/o2Y1LPf7//b/8PZ1A/b/LPd1A/b/o2Y1LPf7/24ALPd1A24A8PZ1A24Ao2Y1LPf7/24A8PZ1A24A8Pb7/24Ao2Y1kvX7//b/kvX7/24AVvX7/24Ao2Y1kvX7//b/VvX7/24AVvX7//b/o2Y1kvV1A/b/VvV1A/b/VvV1A24Ao2Y1kvV1A/b/VvV1A24AkvV1A24Ao2Y1kvX7//b/kvV1A/b/kvV1A24Ao2Y1kvX7//b/kvV1A24AkvX7/24Ao2Y1VvX7//b/VvX7/24AVvV1A24Ao2Y1VvX7//b/VvV1A24AVvV1A/b/o2Y1kvX7//b/VvX7//b/VvV1A/b/o2Y1kvX7//b/VvV1A/b/kvV1A/b/o2Y1kvX7/24AkvV1A24AVvV1A24Ao2Y1kvX7/24AVvV1A24AVvX7/24Ao2Y1+PP7//b/+PP7/24AvPP7/24Ao2Y1+PP7//b/vPP7/24AvPP7//b/o2Y1+PN1A/b/vPN1A/b/vPN1A24Ao2Y1+PN1A/b/vPN1A24A+PN1A24Ao2Y1+PP7//b/+PN1A/b/+PN1A24Ao2Y1+PP7//b/+PN1A24A+PP7/24Ao2Y1vPP7//b/vPP7/24AvPN1A24Ao2Y1vPP7//b/vPN1A24AvPN1A/b/o2Y1+PP7//b/vPP7//b/vPN1A/b/o2Y1+PP7//b/vPN1A/b/+PN1A/b/o2Y1+PP7/24A+PN1A24AvPN1A24Ao2Y1+PP7/24AvPN1A24AvPP7/24AYTchJgB9AKv/JgB9AFUAJQC381UAYTchJgB9AKv/JQC381UAJQC386v/YTchs/99AKv/sv+386v/sv+381UAYTchs/99AKv/sv+381UAs/99AFUAYTchJgB9AKv/s/99AKv/s/99AFUAYTchJgB9AKv/s/99AFUAJgB9AFUAYTchJQC386v/JQC381UAsv+381UAYTchJQC386v/sv+381UAsv+386v/YTchJgB9AKv/JQC386v/sv+386v/YTchJgB9AKv/sv+386v/s/99AKv/YTchJgB9AFUAs/99AFUAsv+381UAYTchJgB9AFUAsv+381UAJQC381UA/+7Jv//X+93/v//X+yMAv//p8yMA/+7Jv//X+93/v//p8yMAv//p893//+7JvfzX+93/vfzp893/vfzp8yMA/+7JvfzX+93/vfzp8yMAvfzX+yMA/+7Jv//X+93/vfzX+93/vfzX+yMA/+7Jv//X+93/vfzX+yMAv//X+yMA/+7Jv//p893/v//p8yMAvfzp8yMA/+7Jv//p893/vfzp8yMAvfzp893//+7Jv//X+93/v//p893/vfzp893//+7Jv//X+93/vfzp893/vfzX+93//+7Jv//X+yMAvfzX+yMAvfzp8yMA/+7Jv//X+yMAvfzp8yMAv//p8yMAYTch1fz6+8T/1fz6+zwA1PzG8zwAYTch1fz6+8T/1PzG8zwA1PzG88T/YTchnPz6+8T/m/zG88T/m/zG8zwAYTchnPz6+8T/m/zG8zwAnPz6+zwAYTch1fz6+8T/nPz6+8T/nPz6+zwAYTch1fz6+8T/nPz6+zwA1fz6+zwAYTch1PzG88T/1PzG8zwAm/zG8zwAYTch1PzG88T/m/zG8zwAm/zG88T/YTch1fz6+8T/1PzG88T/m/zG88T/YTch1fz6+8T/m/zG88T/nPz6+8T/YTch1fz6+zwAnPz6+zwAm/zG8zwAYTch1fz6+zwAm/zG8zwA1PzG8zwAo2Y1BQD6+/b/BQD6+24ABQC++24Ao2Y1BQD6+/b/BQC++24ABQC++/b/o2Y1i/z6+/b/i/y++/b/i/y++24Ao2Y1i/z6+/b/i/y++24Ai/z6+24Ao2Y1BQD6+/b/i/z6+/b/i/z6+24Ao2Y1BQD6+/b/i/z6+24ABQD6+24Ao2Y1BQC++/b/BQC++24Ai/y++24Ao2Y1BQC++/b/i/y++24Ai/y++/b/o2Y1BQD6+/b/BQC++/b/i/y++/b/o2Y1BQD6+/b/i/y++/b/i/z6+/b/o2Y1BQD6+24Ai/z6+24Ai/y++24Ao2Y1BQD6+24Ai/y++24ABQC++24Ao2Y1BQBg+vb/BQBg+m4ABQAk+m4Ao2Y1BQBg+vb/BQAk+m4ABQAk+vb/o2Y1i/xg+vb/i/wk+vb/i/wk+m4Ao2Y1i/xg+vb/i/wk+m4Ai/xg+m4Ao2Y1BQBg+vb/i/xg+vb/i/xg+m4Ao2Y1BQBg+vb/i/xg+m4ABQBg+m4Ao2Y1BQAk+vb/BQAk+m4Ai/wk+m4Ao2Y1BQAk+vb/i/wk+m4Ai/wk+vb/o2Y1BQBg+vb/BQAk+vb/i/wk+vb/o2Y1BQBg+vb/i/wk+vb/i/xg+vb/o2Y1BQBg+m4Ai/xg+m4Ai/wk+m4Ao2Y1BQBg+m4Ai/wk+m4ABQAk+m4Ao2Y1BQDG+Pb/BQDG+G4ABQCK+G4Ao2Y1BQDG+Pb/BQCK+G4ABQCK+Pb/o2Y1i/zG+Pb/i/yK+Pb/i/yK+G4Ao2Y1i/zG+Pb/i/yK+G4Ai/zG+G4Ao2Y1BQDG+Pb/i/zG+Pb/i/zG+G4Ao2Y1BQDG+Pb/i/zG+G4ABQDG+G4Ao2Y1BQCK+Pb/BQCK+G4Ai/yK+G4Ao2Y1BQCK+Pb/i/yK+G4Ai/yK+Pb/o2Y1BQDG+Pb/BQCK+Pb/i/yK+Pb/o2Y1BQDG+Pb/i/yK+Pb/i/zG+Pb/o2Y1BQDG+G4Ai/zG+G4Ai/yK+G4Ao2Y1BQDG+G4Ai/yK+G4ABQCK+G4Ao2Y1BQAs9/b/BQAs924ABQDw9m4Ao2Y1BQAs9/b/BQDw9m4ABQDw9vb/o2Y1i/ws9/b/i/zw9vb/i/zw9m4Ao2Y1i/ws9/b/i/zw9m4Ai/ws924Ao2Y1BQAs9/b/i/ws9/b/i/ws924Ao2Y1BQAs9/b/i/ws924ABQAs924Ao2Y1BQDw9vb/BQDw9m4Ai/zw9m4Ao2Y1BQDw9vb/i/zw9m4Ai/zw9vb/o2Y1BQAs9/b/BQDw9vb/i/zw9vb/o2Y1BQAs9/b/i/zw9vb/i/ws9/b/o2Y1BQAs924Ai/ws924Ai/zw9m4Ao2Y1BQAs924Ai/zw9m4ABQDw9m4Ao2Y1BQCS9fb/BQCS9W4ABQBW9W4Ao2Y1BQCS9fb/BQBW9W4ABQBW9fb/o2Y1i/yS9fb/i/xW9fb/i/xW9W4Ao2Y1i/yS9fb/i/xW9W4Ai/yS9W4Ao2Y1BQCS9fb/i/yS9fb/i/yS9W4Ao2Y1BQCS9fb/i/yS9W4ABQCS9W4Ao2Y1BQBW9fb/BQBW9W4Ai/xW9W4Ao2Y1BQBW9fb/i/xW9W4Ai/xW9fb/o2Y1BQCS9fb/BQBW9fb/i/xW9fb/o2Y1BQCS9fb/i/xW9fb/i/yS9fb/o2Y1BQCS9W4Ai/yS9W4Ai/xW9W4Ao2Y1BQCS9W4Ai/xW9W4ABQBW9W4Ao2Y1BQD48/b/BQD4824ABQC8824Ao2Y1BQD48/b/BQC8824ABQC88/b/o2Y1i/z48/b/i/y88/b/i/y8824Ao2Y1i/z48/b/i/y8824Ai/z4824Ao2Y1BQD48/b/i/z48/b/i/z4824Ao2Y1BQD48/b/i/z4824ABQD4824Ao2Y1BQC88/b/BQC8824Ai/y8824Ao2Y1BQC88/b/i/y8824Ai/y88/b/o2Y1BQD48/b/BQC88/b/i/y88/b/o2Y1BQD48/b/i/y88/b/i/z48/b/o2Y1BQD4824Ai/z4824Ai/y8824Ao2Y1BQD4824Ai/y8824ABQC8824AYTchg/8lAKv/g/8lAFUASQwmAFUAYTchg/8lAKv/SQwmAFUASQwmAKv/YTchg/+y/6v/SQyz/6v/SQyz/1UAYTchg/+y/6v/SQyz/1UAg/+y/1UAYTchg/8lAKv/g/+y/6v/g/+y/1UAYTchg/8lAKv/g/+y/1UAg/8lAFUAYTchSQwmAKv/SQwmAFUASQyz/1UAYTchSQwmAKv/SQyz/1UASQyz/6v/YTchg/8lAKv/SQwmAKv/SQyz/6v/YTchg/8lAKv/SQyz/6v/g/+y/6v/YTchg/8lAFUAg/+y/1UASQyz/1UAYTchg/8lAFUASQyz/1UASQwmAFUA/+7JKQS//93/KQS//yMAFwy//yMA/+7JKQS//93/Fwy//yMAFwy//93//+7JKQS9/N3/Fwy9/N3/Fwy9/CMA/+7JKQS9/N3/Fwy9/CMAKQS9/CMA/+7JKQS//93/KQS9/N3/KQS9/CMA/+7JKQS//93/KQS9/CMAKQS//yMA/+7JFwy//93/Fwy//yMAFwy9/CMA/+7JFwy//93/Fwy9/CMAFwy9/N3//+7JKQS//93/Fwy//93/Fwy9/N3//+7JKQS//93/Fwy9/N3/KQS9/N3//+7JKQS//yMAKQS9/CMAFwy9/CMA/+7JKQS//yMAFwy9/CMAFwy//yMAYTchBgTU/MT/BgTU/DwAOgzV/DwAYTchBgTU/MT/OgzV/DwAOgzV/MT/YTchBgSb/MT/Ogyc/MT/Ogyc/DwAYTchBgSb/MT/Ogyc/DwABgSb/DwAYTchBgTU/MT/BgSb/MT/BgSb/DwAYTchBgTU/MT/BgSb/DwABgTU/DwAYTchOgzV/MT/OgzV/DwAOgyc/DwAYTchOgzV/MT/Ogyc/DwAOgyc/MT/YTchBgTU/MT/OgzV/MT/Ogyc/MT/YTchBgTU/MT/Ogyc/MT/BgSb/MT/YTchBgTU/DwABgSb/DwAOgyc/DwAYTchBgTU/DwAOgyc/DwAOgzV/DwAo2Y1BgQFAPb/BgQFAG4AQgQFAG4Ao2Y1BgQFAPb/QgQFAG4AQgQFAPb/o2Y1BgSL/Pb/QgSL/Pb/QgSL/G4Ao2Y1BgSL/Pb/QgSL/G4ABgSL/G4Ao2Y1BgQFAPb/BgSL/Pb/BgSL/G4Ao2Y1BgQFAPb/BgSL/G4ABgQFAG4Ao2Y1QgQFAPb/QgQFAG4AQgSL/G4Ao2Y1QgQFAPb/QgSL/G4AQgSL/Pb/o2Y1BgQFAPb/QgQFAPb/QgSL/Pb/o2Y1BgQFAPb/QgSL/Pb/BgSL/Pb/o2Y1BgQFAG4ABgSL/G4AQgSL/G4Ao2Y1BgQFAG4AQgSL/G4AQgQFAG4Ao2Y1oAUFAPb/oAUFAG4A3AUFAG4Ao2Y1oAUFAPb/3AUFAG4A3AUFAPb/o2Y1oAWL/Pb/3AWL/Pb/3AWL/G4Ao2Y1oAWL/Pb/3AWL/G4AoAWL/G4Ao2Y1oAUFAPb/oAWL/Pb/oAWL/G4Ao2Y1oAUFAPb/oAWL/G4AoAUFAG4Ao2Y13AUFAPb/3AUFAG4A3AWL/G4Ao2Y13AUFAPb/3AWL/G4A3AWL/Pb/o2Y1oAUFAPb/3AUFAPb/3AWL/Pb/o2Y1oAUFAPb/3AWL/Pb/oAWL/Pb/o2Y1oAUFAG4AoAWL/G4A3AWL/G4Ao2Y1oAUFAG4A3AWL/G4A3AUFAG4Ao2Y1OgcFAPb/OgcFAG4AdgcFAG4Ao2Y1OgcFAPb/dgcFAG4AdgcFAPb/o2Y1OgeL/Pb/dgeL/Pb/dgeL/G4Ao2Y1OgeL/Pb/dgeL/G4AOgeL/G4Ao2Y1OgcFAPb/OgeL/Pb/OgeL/G4Ao2Y1OgcFAPb/OgeL/G4AOgcFAG4Ao2Y1dgcFAPb/dgcFAG4AdgeL/G4Ao2Y1dgcFAPb/dgeL/G4AdgeL/Pb/o2Y1OgcFAPb/dgcFAPb/dgeL/Pb/o2Y1OgcFAPb/dgeL/Pb/OgeL/Pb/o2Y1OgcFAG4AOgeL/G4AdgeL/G4Ao2Y1OgcFAG4AdgeL/G4AdgcFAG4Ao2Y11AgFAPb/1AgFAG4AEAkFAG4Ao2Y11AgFAPb/EAkFAG4AEAkFAPb/o2Y11AiL/Pb/EAmL/Pb/EAmL/G4Ao2Y11AiL/Pb/EAmL/G4A1AiL/G4Ao2Y11AgFAPb/1AiL/Pb/1AiL/G4Ao2Y11AgFAPb/1AiL/G4A1AgFAG4Ao2Y1EAkFAPb/EAkFAG4AEAmL/G4Ao2Y1EAkFAPb/EAmL/G4AEAmL/Pb/o2Y11AgFAPb/EAkFAPb/EAmL/Pb/o2Y11AgFAPb/EAmL/Pb/1AiL/Pb/o2Y11AgFAG4A1AiL/G4AEAmL/G4Ao2Y11AgFAG4AEAmL/G4AEAkFAG4Ao2Y1bgoFAPb/bgoFAG4AqgoFAG4Ao2Y1bgoFAPb/qgoFAG4AqgoFAPb/o2Y1bgqL/Pb/qgqL/Pb/qgqL/G4Ao2Y1bgqL/Pb/qgqL/G4AbgqL/G4Ao2Y1bgoFAPb/bgqL/Pb/bgqL/G4Ao2Y1bgoFAPb/bgqL/G4AbgoFAG4Ao2Y1qgoFAPb/qgoFAG4AqgqL/G4Ao2Y1qgoFAPb/qgqL/G4AqgqL/Pb/o2Y1bgoFAPb/qgoFAPb/qgqL/Pb/o2Y1bgoFAPb/qgqL/Pb/bgqL/Pb/o2Y1bgoFAG4AbgqL/G4AqgqL/G4Ao2Y1bgoFAG4AqgqL/G4AqgoFAG4Ao2Y1CAwFAPb/CAwFAG4ARAwFAG4Ao2Y1CAwFAPb/RAwFAG4ARAwFAPb/o2Y1CAyL/Pb/RAyL/Pb/RAyL/G4Ao2Y1CAyL/Pb/RAyL/G4ACAyL/G4Ao2Y1CAwFAPb/CAyL/Pb/CAyL/G4Ao2Y1CAwFAPb/CAyL/G4ACAwFAG4Ao2Y1RAwFAPb/RAwFAG4ARAyL/G4Ao2Y1RAwFAPb/RAyL/G4ARAyL/Pb/o2Y1CAwFAPb/RAwFAPb/RAyL/Pb/o2Y1CAwFAPb/RAyL/Pb/CAyL/Pb/o2Y1CAwFAG4ACAyL/G4ARAyL/G4Ao2Y1CAwFAG4ARAyL/G4ARAwFAG4AYTch8v7o/hr/8v7o/jYB8v4YATYBYTch8v7o/hr/8v4YATYB8v4YARr/YTchDgHo/hr/DgEYARr/DgEYATYBYTchDgHo/hr/DgEYATYBDgHo/jYBYTch8v7o/hr/DgHo/hr/DgHo/jYBYTch8v7o/hr/DgHo/jYB8v7o/jYBYTch8v4YARr/8v4YATYBDgEYATYBYTch8v4YARr/DgEYATYBDgEYARr/YTch8v7o/hr/8v4YARr/DgEYARr/YTch8v7o/hr/DgEYARr/DgHo/hr/YTch8v7o/jYBDgHo/jYBDgEYATYBYTch8v7o/jYBDgEYATYB8v4YATYB",belfry:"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PPvxGJ79ND1HjPuzFZ79jPvxGJ79jPvxGAb/ND1HjPuzFZ79jPvxGAb/jPuzFQb/ND1HPPuzFZ79jPuzFZ79jPuzFQb/ND1HPPuzFZ79jPuzFQb/PPuzFQb/ND1HPPvxGJ79PPvxGAb/jPvxGAb/ND1HPPvxGJ79jPvxGAb/jPvxGJ79ND1HPPuzFZ79PPvxGJ79jPvxGJ79ND1HPPuzFZ79jPvxGJ79jPuzFZ79ND1HPPuzFQb/jPuzFQb/jPvxGAb/ND1HPPuzFQb/jPvxGAb/PPvxGAb/oYtyQfvIAD0EQfvIAL8EQfvIGb8EoYtyQfvIAD0EQfvIGb8EQfvIGT0EoYtyw/vIAD0Ew/vIGT0Ew/vIGb8EoYtyw/vIAD0Ew/vIGb8Ew/vIAL8EoYtyQfvIAD0Ew/vIAD0Ew/vIAL8EoYtyQfvIAD0Ew/vIAL8EQfvIAL8EoYtyQfvIGT0EQfvIGb8Ew/vIGb8EoYtyQfvIGT0Ew/vIGb8Ew/vIGT0EoYtyQfvIAD0EQfvIGT0Ew/vIGT0EoYtyQfvIAD0Ew/vIGT0Ew/vIAD0EoYtyQfvIAL8Ew/vIAL8Ew/vIGb8EoYtyQfvIAL8Ew/vIGb8EQfvIGb8END1H+gCzFTz7+gCzFYz7+gDxGIz7ND1H+gCzFTz7+gDxGIz7+gDxGDz7ND1HYgKzFTz7YgLxGDz7YgLxGIz7ND1HYgKzFTz7YgLxGIz7YgKzFYz7ND1H+gCzFTz7YgKzFTz7YgKzFYz7ND1H+gCzFTz7YgKzFYz7+gCzFYz7ND1H+gDxGDz7+gDxGIz7YgLxGIz7ND1H+gDxGDz7YgLxGIz7YgLxGDz7ND1H+gCzFTz7+gDxGDz7YgLxGDz7ND1H+gCzFTz7YgLxGDz7YgKzFTz7ND1H+gCzFYz7YgKzFYz7YgLxGIz7ND1H+gCzFYz7YgLxGIz7+gDxGIz7ND1HPPuzFfoAPPuzFWICPPvxGGICND1HPPuzFfoAPPvxGGICPPvxGPoAND1HjPuzFfoAjPvxGPoAjPvxGGICND1HjPuzFfoAjPvxGGICjPuzFWICND1HPPuzFfoAjPuzFfoAjPuzFWICND1HPPuzFfoAjPuzFWICPPuzFWICND1HPPvxGPoAPPvxGGICjPvxGGICND1HPPvxGPoAjPvxGGICjPvxGPoAND1HPPuzFfoAPPvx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",wheel:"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",guard:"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eALUEngCo2Y1DgNsDHgCDgPUEngCDgPUEg4Do2Y1DgNsDHgCDgPUEg4DDgNsDA4Do2Y1eAJsDHgCDgNsDHgCDgNsDA4Do2Y1eAJsDHgCDgNsDA4DeAJsDA4Do2Y1eALUEngCeALUEg4DDgPUEg4Do2Y1eALUEngCDgPUEg4DDgPUEngCo2Y1eAJsDHgCeALUEngCDgPUEngCo2Y1eAJsDHgCDgPUEngCDgNsDHgCo2Y1eAJsDA4DDgNsDA4DDgPUEg4Do2Y1eAJsDA4DDgPUEg4DeALUEg4Do2Y1tf9sDJ0Dtf9sDDMEtf/UEjMEo2Y1tf9sDJ0Dtf/UEjMEtf/UEp0Do2Y1SwBsDJ0DSwDUEp0DSwDUEjMEo2Y1SwBsDJ0DSwDUEjMESwBsDDMEo2Y1tf9sDJ0DSwBsDJ0DSwBsDDMEo2Y1tf9sDJ0DSwBsDDMEtf9sDDMEo2Y1tf/UEp0Dtf/UEjMESwDUEjMEo2Y1tf/UEp0DSwDUEjMESwDUEp0Do2Y1tf9sDJ0Dtf/UEp0DSwDUEp0Do2Y1tf9sDJ0DSwDUEp0DSwBsDJ0Do2Y1tf9sDDMESwBsDDMESwDUEjMEo2Y1tf9sDDMESwDUEjMEtf/UEjMEo2Y18vxsDHgC8vxsDA4D8vzUEg4Do2Y18vxsDHgC8vzUEg4D8vzUEngCo2Y1iP1sDHgCiP3UEngCiP3UEg4Do2Y1iP1sDHgCiP3UEg4DiP1sDA4Do2Y18vxsDHgCiP1sDHgCiP1sDA4Do2Y18vxsDHgCiP1sDA4D8vxsDA4Do2Y18vzUEngC8vzUEg4DiP3UEg4Do2Y18vzUEngCiP3UEg4DiP3UEngCo2Y18vxsDHgC8vzUEngCiP3UEngCo2Y18vxsDHgCiP3UEngCiP1sDHgCo2Y18vxsDA4DiP1sDA4DiP3UEg4Do2Y18vxsDA4DiP3UEg4D8vzUEg4Do2Y1zftsDLX/zftsDEsAzfvUEksAo2Y1zftsDLX/zfvUEksAzfvUErX/o2Y1Y/xsDLX/Y/zUErX/Y/zUEksAo2Y1Y/xsDLX/Y/zUEksAY/xsDEsAo2Y1zftsDLX/Y/xsDLX/Y/xsDEsAo2Y1zftsDLX/Y/xsDEsAzftsDEsAo2Y1zfvUErX/zfvUEksAY/zUEksAo2Y1zfvUErX/Y/zUEksAY/zUErX/o2Y1zftsDLX/zfvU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",arch:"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zPvrBxgGlYZ0hv20CdwFhv3cCtwFK/vcCtwFlYZ0hv20CdwFK/vcCtwFK/sDCdwFY1VI2P2FCOj52P2FCBgGzPvrBxgGY1VI2P2FCOj5zPvrBxgGzPvrB+j5vKmLzPvrB+j59vnzBuj58PgHCOj5vKmLzPvrB+j58PgHCOj5FvspCej5lYZ0K/sDCST6D/nmByT6D/ncCiT6lYZ0K/sDCST6D/ncCiT6K/vcCiT6vKmLzPvrBxgGFvspCRgG8PgHCBgGvKmLzPvrBxgG8PgHCBgG9vnzBhgGlYZ0K/sDCdwFK/vcCtwFD/ncCtwFlYZ0K/sDCdwFD/ncCtwFD/nmB9wFY1VIzPvrB+j5zPvrBxgG9vnzBhgGY1VIzPvrB+j59vnzBhgG9vnzBuj5mYV19vnzBuj5bfipBej5JfeFBuj5mYV19vnzBuj5JfeFBuj58PgHCOj5lYZ0D/nmByT6TPdrBiT6TPfcCiT6lYZ0D/nmByT6TPfcCiT6D/ncCiT6mYV19vnzBhgG8PgHCBgGJfeFBhgGmYV19vnzBhgGJfeFBhgGbfipBRgGlYZ0D/nmB9wFD/ncCtwFTPfcCtwFlYZ0D/nmB9wFTPfcCtwFTPdrBtwFY1VI9vnzBuj59vnzBhgGbfipBRgGY1VI9vnzBuj5bfipBRgGbfipBej51MOqbfipBej5RvceBOj5y/W3BOj51MOqbfipBej5y/W3BOj5JfeFBuj5lYZ0TPdrBiT6+PWlBCT6+PXcCiT6lYZ0TPdrBiT6+PXcCiT6TPfcCiT61MOqbfipBRgGJfeFBhgGy/W3BBgG1MOqbfipBRgGy/W3BBgGRvceBBgGlYZ0TPdrBtwFTPfcCtwF+PXcCtwFlYZ0TPdrBtwF+PXcCtwF+PWlBNwFY1VIbfipBej5bfipBRgGRvceBBgGY1VIbfipBej5RvceBBgGRvceBOj5vKmLRvceBOj5jvZmAuj59fS0Auj5vKmLRvceBOj59fS0Auj5y/W3BOj5lYZ0+PWlBCT6JfWrAiT6JfXcCiT6lYZ0+PWlBCT6JfXcCiT6+PXcCiT6vKmLRvceBBgGy/W3BBgG9fS0AhgGvKmLRvceBBgG9fS0AhgGjvZmAhgGlYZ0+PWlBNwF+PXcCtwFJfXcCtwFlYZ0+PWlBNwFJfXcCtwFJfWrAtwFY1VIRvceBOj5RvceBBgGjvZmAhgGY1VIRvceBOj5jvZmAhgGjvZmAuj5mYV1jvZmAuj5UPaWAOj5rPSWAOj5mYV1jvZmAuj5rPSWAOj59fS0Auj5lYZ0JfWrAiT63vSWACT63vTcCiT6lYZ0JfWrAiT63vTcCiT6JfXcCiT6mYV1jvZmAhgG9fS0AhgGrPSWABgGmYV1jvZmAhgGrPSWABgGUPaWABgGlYZ0JfWrAtwFJfXcCtwF3vTcCtwFlYZ0JfWrAtwF3vTcCtwF3vSWANwFY1VIjvZmAuj5jvZmAhgGUPaWABgGY1VIjvZmAuj5UPaWABgGUPaWAOj5oYtyG/SD+hr6G/SD+uYFG/SJA+YFoYtyG/SD+hr6G/SJA+YFG/SJAxr6oYtyBfaD+hr6BfaJAxr6BfaJA+YFoYtyBfaD+hr6BfaJA+YFBfaD+uYFoYtyG/SD+hr6BfaD+hr6BfaD+uYFoYtyG/SD+hr6BfaD+uYFG/SD+uYFoYtyG/SJAxr6G/SJA+YFBfaJA+YFoYtyG/SJAxr6BfaJA+YFBfaJAxr6oYtyG/SD+hr6G/SJAxr6BfaJAxr6oYtyG/SD+hr6BfaJAxr6BfaD+hr6oYtyG/SD+uYFBfaD+uYFBfaJA+YFoYtyG/SD+uYFBfaJA+YFG/SJA+YFoYtySPRaCrv5SPRaCrX6SPQ6DLX6oYtySPRaCrv5SPQ6DLX6SPQ6DLv5oYtyuAtaCrv5uAs6DLv5uAs6DLX6oYtyuAtaCrv5uAs6DLX6uAtaCrX6oYtySPRaCrv5uAtaCrv5uAtaCrX6oYtySPRaCrv5uAtaCrX6SPRaCrX6oYtySPQ6DLv5SPQ6DLX6uAs6DLX6oYtySPQ6DLv5uAs6DLX6uAs6DLv5oYtySPRaCrv5SPQ6DLv5uAs6DLv5oYtySPRaCrv5uAs6DLv5uAtaCrv5oYtySPRaCrX6uAtaCrX6uAs6DLX6oYtySPRaCrX6uAs6DLX6SPQ6DLX6yrKUUvQ1DJj5UvQ1DNj6UvS3DNj6yrKUUvQ1DJj5UvS3DNj6UvS3DJj5yrKULPc1DJj5LPe3DJj5LPe3DNj6yrKULPc1DJj5LPe3DNj6LPc1DNj6yrKUUvQ1DJj5LPc1DJj5LPc1DNj6yrKUUvQ1DJj5LPc1DNj6UvQ1DNj6yrKUUvS3DJj5UvS3DNj6LPe3DNj6yrKUUvS3DJj5LPe3DNj6LPe3DJj5yrKUUvQ1DJj5UvS3DJj5LPe3DJj5yrKUUvQ1DJj5LPe3DJj5LPc1DJj5yrKUUvQ1DNj6LPc1DNj6LPe3DNj6yrKUUvQ1DNj6LPe3DNj6UvS3DNj6yrKUQPc1DJj5QPc1DNj6QPe3DNj6yrKUQPc1DJj5QPe3DNj6QPe3DJj5yrKUGvo1DJj5Gvq3DJj5Gvq3DNj6yrKUGvo1DJj5Gvq3DNj6Gvo1DNj6yrKUQPc1DJj5Gvo1DJj5Gvo1DNj6yrKUQPc1DJj5Gvo1DNj6QPc1DNj6yrKUQPe3DJj5QPe3DNj6Gvq3DNj6yrKUQPe3DJj5Gvq3DNj6Gvq3DJj5yrKUQPc1DJj5QPe3DJj5Gvq3DJj5yrKUQPc1DJj5Gvq3DJj5Gvo1DJj5yrKUQPc1DNj6Gvo1DNj6Gvq3DNj6yrKUQPc1DNj6Gvq3DNj6QPe3DNj6yrKULvo1DJj5Lvo1DNj6Lvq3DNj6yrKULvo1DJj5Lvq3DNj6Lvq3DJj5yrKUCP01DJj5CP23DJj5CP23DNj6yrKUCP01DJj5CP23DNj6CP01DNj6yrKULvo1DJj5CP01DJj5CP01DNj6yrKULvo1DJj5CP01DNj6Lvo1DNj6yrKULvq3DJj5Lvq3DNj6CP23DNj6yrKULvq3DJj5CP23DNj6CP23DJj5yrKULvo1DJj5Lvq3DJj5CP23DJj5yrKULvo1DJj5CP23DJj5CP01DJj5yrKULvo1DNj6CP01DNj6CP23DNj6yrKULvo1DNj6CP23DNj6Lvq3DNj6yrKUHP01DJj5HP01DNj6HP23DNj6yrKUHP01DJj5HP23DNj6HP23DJj5yrKU9v81DJj59v+3DJj59v+3DNj6yrKU9v81DJj59v+3DNj69v81DNj6yrKUHP01DJj59v81DJj59v81DNj6yrKUHP01DJj59v81DNj6HP01DNj6yrKUHP23DJj5HP23DNj69v+3DNj6yrKUHP23DJj59v+3DNj69v+3DJj5yrKUHP01DJj5HP23DJj59v+3DJj5yrKUHP01DJj59v+3DJj59v81DJj5yrKUHP01DNj69v81DNj69v+3DNj6yrKUHP01DNj69v+3DNj6HP23DNj6yrKUCgA1DJj5CgA1DNj6CgC3DNj6yrKUCgA1DJj5CgC3DNj6CgC3DJj5yrKU5AI1DJj55AK3DJj55AK3DNj6yrKU5AI1DJj55AK3DNj65AI1DNj6yrKUCgA1DJj55AI1DJj55AI1DNj6yrKUCgA1DJj55AI1DNj6CgA1DNj6yrKUCgC3DJj5CgC3DNj65AK3DNj6yrKUCgC3DJj55AK3DNj65AK3DJj5yrKUCgA1DJj5CgC3DJj55AK3DJj5yrKUCgA1DJj55AK3DJj55AI1DJj5yrKUCgA1DNj65AI1DNj65AK3DNj6yrKUCgA1DNj65AK3DNj6CgC3DNj6yrKU+AI1DJj5+AI1DNj6+AK3DNj6yrKU+AI1DJj5+AK3DNj6+AK3DJj5yrKU0gU1DJj50gW3DJj50gW3DNj6yrKU0gU1DJj50gW3DNj60gU1DNj6yrKU+AI1DJj50gU1DJj50gU1DNj6yrKU+AI1DJj50gU1DNj6+AI1DNj6yrKU+AK3DJj5+AK3DNj60gW3DNj6yrKU+AK3DJj50gW3DNj60gW3DJj5yrKU+AI1DJj5+AK3DJj50gW3DJj5yrKU+AI1DJj50gW3DJj50gU1DJj5yrKU+AI1DNj60gU1DNj60gW3DNj6yrKU+AI1DNj60gW3DNj6+AK3DNj6yrKU5gU1DJj55gU1DNj65gW3DNj6yrKU5gU1DJj55gW3DNj65gW3DJj5yrKUwAg1DJj5wAi3DJj5wAi3DNj6yrKUwAg1DJj5wAi3DNj6wAg1DNj6yrKU5gU1DJj5wAg1DJj5wAg1DNj6yrKU5gU1DJj5wAg1DNj65gU1DNj6yrKU5gW3DJj55gW3DNj6wAi3DNj6yrKU5gW3DJj5wAi3DNj6wAi3DJj5yrKU5gU1DJj55gW3DJj5wAi3DJj5yrKU5gU1DJj5wAi3DJj5wAg1DJj5yrKU5gU1DNj6wAg1DNj6wAi3DNj6yrKU5gU1DNj6wAi3DNj65gW3DNj6yrKU1Ag1DJj51Ag1DNj61Ai3DNj6yrKU1Ag1DJj51Ai3DNj61Ai3DJj5yrKUrgs1DJj5rgu3DJj5rgu3DNj6yrKUrgs1DJj5rgu3DNj6rgs1DNj6yrKU1Ag1DJj5rgs1DJj5rgs1DNj6yrKU1Ag1DJj5rgs1DNj61Ag1DNj6yrKU1Ai3DJj51Ai3DNj6rgu3DNj6yrKU1Ai3DJj5rgu3DNj6rgu3DJj5yrKU1Ag1DJj51Ai3DJj5rgu3DJj5yrKU1Ag1DJj5rgu3DJj5rgs1DJj5yrKU1Ag1DNj6rgs1DNj6rgu3DNj6yrKU1Ag1DNj6rgu3DNj61Ai3DNj6oYty0PPEBCD50PPEBBT70PM0DRT7oYty0PPEBCD50PM0DRT70PM0DSD5oYtynPXEBCD5nPU0DSD5nPU0DRT7oYtynPXEBCD5nPU0DRT7nPXEBBT7oYty0PPEBCD5nPXEBCD5nPXEBBT7oYty0PPEBCD5nPXEBBT70PPEBBT7oYty0PM0DSD50PM0DRT7nPU0DRT7oYty0PM0DSD5nPU0DRT7nPU0DSD5oYty0PPEBCD50PM0DSD5nPU0DSD5oYty0PPEBCD5nPU0DSD5nPXEBCD5oYty0PPEBBT7nPXEBBT7nPU0DRT7oYty0PPEBBT7nPU0DRT70PM0DRT7/+Kto/MgDQf5o/MgDS37o/PADS37/+Kto/MgDQf5o/PADS37o/PADQf5/+KtyfUgDQf5yfXADQf5yfXADS37/+KtyfUgDQf5yfXADS37yfUgDS37/+Kto/MgDQf5yfUgDQf5yfUgDS37/+Kto/MgDQf5yfUgDS37o/MgDS37/+Kto/PADQf5o/PADS37yfXADS37/+Kto/PADQf5yfXADS37yfXADQf5/+Kto/MgDQf5o/PADQf5yfXADQf5/+Kto/MgDQf5yfXADQf5yfUgDQf5/+Kto/MgDS37yfUgDS37yfXADS37/+Kto/MgDS37yfXADS37o/PADS37oYty+wmD+hr6+wmD+uYF+wmJA+YFoYty+wmD+hr6+wmJA+YF+wmJAxr6oYty5QuD+hr65QuJAxr65QuJA+YFoYty5QuD+hr65QuJA+YF5QuD+uYFoYty+wmD+hr65QuD+hr65QuD+uYFoYty+wmD+hr65QuD+uYF+wmD+uYFoYty+wmJAxr6+wmJA+YF5QuJA+YFoYty+wmJAxr65QuJA+YF5QuJAxr6oYty+wmD+hr6+wmJAxr65QuJAxr6oYty+wmD+hr65QuJAxr65QuD+hr6oYty+wmD+uYF5QuD+uYF5QuJA+YFoYty+wmD+uYF5QuJA+YF+wmJA+YFoYtySPRaCksFSPRaCkUGSPQ6DEUGoYtySPRaCksFSPQ6DEUGSPQ6DEsFoYtyuAtaCksFuAs6DEsFuAs6DEUGoYtyuAtaCksFuAs6DEUGuAtaCkUGoYtySPRaCksFuAtaCksFuAtaCkUGoYtySPRaCksFuAtaCkUGSPRaCkUGoYtySPQ6DEsFSPQ6DEUGuAs6DEUGoYtySPQ6DEsFuAs6DEUGuAs6DEsFoYtySPRaCksFSPQ6DEsFuAs6DEsFoYtySPRaCksFuAs6DEsFuAtaCksFoYtySPRaCkUGuAtaCkUGuAs6DEUGoYtySPRaCkUGuAs6DEUGSPQ6DEUGyrKUUvQ1DCgFUvQ1DGgGUvS3DGgGyrKUUvQ1DCgFUvS3DGgGUvS3DCgFyrKULPc1DCgFLPe3DCgFLPe3DGgGyrKULPc1DCgFLPe3DGgGLPc1DGgGyrKUUvQ1DCgFLPc1DCgFLPc1DGgGyrKUUvQ1DCgFLPc1DGgGUvQ1DGgGyrKUUvS3DCgFUvS3DGgGLPe3DGgGyrKUUvS3DCgFLPe3DGgGLPe3DCgFyrKUUvQ1DCgFUvS3DCgFLPe3DCgFyrKUUvQ1DCgFLPe3DCgFLPc1DCgFyrKUUvQ1DGgGLPc1DGgGLPe3DGgGyrKUUvQ1DGgGLPe3DGgGUvS3DGgGyrKUQPc1DCgFQPc1DGgGQPe3DGgGyrKUQPc1DCgFQPe3DGgGQPe3DCgFyrKUGvo1DCgFGvq3DCgFGvq3DGgGyrKUGvo1DCgFGvq3DGgGGvo1DGgGyrKUQPc1DCgFGvo1DCgFGvo1DGgGyrKUQPc1DCgFGvo1DGgGQPc1DGgGyrKUQPe3DCgFQPe3DGgGGvq3DGgGyrKUQPe3DCgFGvq3DGgGGvq3DCgFyrKUQPc1DCgFQPe3DCgFGvq3DCgFyrKUQPc1DCgFGvq3DCgFGvo1DCgFyrKUQPc1DGgGGvo1DGgGGvq3DGgGyrKUQPc1DGgGGvq3DGgGQPe3DGgGyrKULvo1DCgFLvo1DGgGLvq3DGgGyrKULvo1DCgFLvq3DGgGLvq3DCgFyrKUCP01DCgFCP23DCgFCP23DGgGyrKUCP01DCgFCP23DGgGCP01DGgGyrKULvo1DCgFCP01DCgFCP01DGgGyrKULvo1DCgFCP01DGgGLvo1DGgGyrKULvq3DCgFLvq3DGgGCP23DGgGyrKULvq3DCgFCP23DGgGCP23DCgFyrKULvo1DCgFLvq3DCgFCP23DCgFyrKULvo1DCgFCP23DCgFCP01DCgFyrKULvo1DGgGCP01DGgGCP23DGgGyrKULvo1DGgGCP23DGgGLvq3DGgGyrKUHP01DCgFHP01DGgGHP23DGgGyrKUHP01DCgFHP23DGgGHP23DCgFyrKU9v81DCgF9v+3DCgF9v+3DGgGyrKU9v81DCgF9v+3DGgG9v81DGgGyrKUHP01DCgF9v81DCgF9v81DGgGyrKUHP01DCgF9v81DGgGHP01DGgGyrKUHP23DCgFHP23DGgG9v+3DGgGyrKUHP23DCgF9v+3DGgG9v+3DCgFyrKUHP01DCgFHP23DCgF9v+3DCgFyrKUHP01DCgF9v+3DCgF9v81DCgFyrKUHP01DGgG9v81DGgG9v+3DGgGyrKUHP01DGgG9v+3DGgGHP23DGgGyrKUCgA1DCgFCgA1DGgGCgC3DGgGyrKUCgA1DCgFCgC3DGgGCgC3DCgFyrKU5AI1DCgF5AK3DCgF5AK3DGgGyrKU5AI1DCgF5AK3DGgG5AI1DGgGyrKUCgA1DCgF5AI1DCgF5AI1DGgGyrKUCgA1DCgF5AI1DGgGCgA1DGgGyrKUCgC3DCgFCgC3DGgG5AK3DGgGyrKUCgC3DCgF5AK3DGgG5AK3DCgFyrKUCgA1DCgFCgC3DCgF5AK3DCgFyrKUCgA1DCgF5AK3DCgF5AI1DCgFyrKUCgA1DGgG5AI1DGgG5AK3DGgGyrKUCgA1DGgG5AK3DGgGCgC3DGgGyrKU+AI1DCgF+AI1DGgG+AK3DGgGyrKU+AI1DCgF+AK3DGgG+AK3DCgFyrKU0gU1DCgF0gW3DCgF0gW3DGgGyrKU0gU1DCgF0gW3DGgG0gU1DGgGyrKU+AI1DCgF0gU1DCgF0gU1DGgGyrKU+AI1DCgF0gU1DGgG+AI1DGgGyrKU+AK3DCgF+AK3DGgG0gW3DGgGyrKU+AK3DCgF0gW3DGgG0gW3DCgFyrKU+AI1DCgF+AK3DCgF0gW3DCgFyrKU+AI1DCgF0gW3DCgF0gU1DCgFyrKU+AI1DGgG0gU1DGgG0gW3DGgGyrKU+AI1DGgG0gW3DGgG+AK3DGgGyrKU5gU1DCgF5gU1DGgG5gW3DGgGyrKU5gU1DCgF5gW3DGgG5gW3DCgFyrKUwAg1DCgFwAi3DCgFwAi3DGgGyrKUwAg1DCgFwAi3DGgGwAg1DGgGyrKU5gU1DCgFwAg1DCgFwAg1DGgGyrKU5gU1DCgFwAg1DGgG5gU1DGgGyrKU5gW3DCgF5gW3DGgGwAi3DGgGyrKU5gW3DCgFwAi3DGgGwAi3DCgFyrKU5gU1DCgF5gW3DCgFwAi3DCgFyrKU5gU1DCgFwAi3DCgFwAg1DCgFyrKU5gU1DGgGwAg1DGgGwAi3DGgGyrKU5gU1DGgGwAi3DGgG5gW3DGgGyrKU1Ag1DCgF1Ag1DGgG1Ai3DGgGyrKU1Ag1DCgF1Ai3DGgG1Ai3DCgFyrKUrgs1DCgFrgu3DCgFrgu3DGgGyrKUrgs1DCgFrgu3DGgGrgs1DGgGyrKU1Ag1DCgFrgs1DCgFrgs1DGgGyrKU1Ag1DCgFrgs1DGgG1Ag1DGgGyrKU1Ai3DCgF1Ai3DGgGrgu3DGgGyrKU1Ai3DCgFrgu3DGgGrgu3DCgFyrKU1Ag1DCgF1Ai3DCgFrgu3DCgFyrKU1Ag1DCgFrgu3DCgFrgs1DCgFyrKU1Ag1DGgGrgs1DGgGrgu3DGgGyrKU1Ag1DGgGrgu3DGgG1Ai3DGgGoYty0PPEBOwE0PPEBOAG0PM0DeAGoYty0PPEBOwE0PM0DeAG0PM0DewEoYtynPXEBOwEnPU0DewEnPU0DeAGoYtynPXEBOwEnPU0DeAGnPXEBOAGoYty0PPEBOwEnPXEBOwEnPXEBOAGoYty0PPEBOwEnPXEBOAG0PPEBOAGoYty0PM0DewE0PM0DeAGnPU0DeAGoYty0PM0DewEnPU0DeAGnPU0DewEoYty0PPEBOwE0PM0DewEnPU0DewEoYty0PPEBOwEnPU0DewEnPXEBOwEoYty0PPEBOAGnPXEBOAGnPU0DeAGoYty0PPEBOAGnPU0DeAG0PM0DeAG/+Kto/MgDdMEo/MgDfkGo/PADfkG/+Kto/MgDdMEo/PADfkGo/PADdME/+KtyfUgDdMEyfXADdMEyfXADfkG/+KtyfUgDdMEyfXADfkGyfUgDfkG/+Kto/MgDdMEyfUgDdMEyfUgDfkG/+Kto/MgDdMEyfUgDfkGo/MgDfkG/+Kto/PADdMEo/PADfkGyfXADfkG/+Kto/PADdMEyfXADfkGyfXADdME/+Kto/MgDdMEo/PADdMEyfXADdME/+Kto/MgDdMEyfXADdMEyfUgDdME/+Kto/MgDfkGyfUgDfkGyfXADfkG/+Kto/MgDfkGyfXADfkGo/PADfkGuqOESPQyCvL5SPQyCg4GSPT6Cg4GuqOESPQyCvL5SPT6Cg4GSPT6CvL5uqOEuAsyCvL5uAv6CvL5uAv6Cg4GuqOEuAsyCvL5uAv6Cg4GuAsyCg4GuqOESPQyCvL5uAsyCvL5uAsyCg4GuqOESPQyCvL5uAsyCg4GSPQyCg4GuqOESPT6CvL5SPT6Cg4GuAv6Cg4GuqOESPT6CvL5uAv6Cg4GuAv6CvL5uqOESPQyCvL5SPT6CvL5uAv6CvL5uqOESPQyCvL5uAv6CvL5uAsyCvL5uqOESPQyCg4GuAsyCg4GuAv6Cg4GuqOESPQyCg4GuAv6Cg4GSPT6Cg4G"};var{sin:Yf,cos:xf,PI:mg,hypot:sh,abs:Cg}=Math,Ua={};function Bg(i){let t=atob(Sa[i]),e=new DataView(Uint8Array.from(t,o=>o.charCodeAt(0)).buffer),n=[],r=[];for(let o=0;o<t.length;o+=21){let a=new yt((e.getUint8(o)<<16)+(e.getUint8(o+1)<<8)+e.getUint8(o+2));for(let c=0;c<9;c++)n.push(e.getInt16(o+3+c*2,!0)*.001);for(let c=0;c<3;c++)r.push(...a)}let s=new $e;return s.setAttribute("position",new ue(n,3)),s.setAttribute("color",new ue(r,3)),s.computeVertexNormals(),s}function bf(i,t){let e=new as(1,i),n=e.attributes.position;for(let r=0;r<n.count;r++){let s=new R().fromBufferAttribute(n,r);s.multiplyScalar(1+(be(s.x*6+s.y*3,s.z*4)-.5)*t),n.setXYZ(r,...s)}return e.computeVertexNormals(),e}var Pf=16777215;function Mf(i,t){for(let v of Object.keys(Sa))Ua[v]=Bg(v);Object.assign(Ua,{box:new ui,rock:bf(1,.55),leaf:bf(0,.77),branch:new Tr(.76,1,1,6),fir:new Dr(1,1,7),wedge:new Dr(1,1,4),cap:new cs(1,8,6)});let e={},n=[],r=[],s=new pi,o=new pi({vertexColors:!0,side:Je});function a(v,w,E,g,P,S,F,O=Pf,z=0,H=0,$=0){let V=e[v]??(e[v]=[]),st=new Ze().setFromEuler(new Ne($,z,H,"YXZ"));V.push([new qt().compose(new R(w,E,g),st,new R(P,S,F)),new yt(O)])}function c(v,w,E,g=1,P=0,S=ge(w,E)){a(v,w,S,E,g,g,g,Pf,P),r.push([w,E,g*2.2]),t(w,E,g*3,.62),Ur(w,E,g*1.95)}function h(v,w,E,g,P,S,F){let O=new Hn,z=new me(Ua[v],o);O.add(z),i.add(O),O.position.set(w,E,g),O.rotation.y=P,z.scale.setScalar(S),z.rotation.z=.52,z.receiveShadow=!0,n.push(H=>z.rotation.z=.55+H*F)}let l=(...v)=>a("box",...v),f=6504236,u=7950393,d=11565382,C=16772540;function B(v,w,E,g){let P=Math.ceil(sh(E-v,g-w)/1.65),S;for(let F=0;F<=P;F++){let O=v+(E-v)*F/P,z=w+(g-w)*F/P,H=ge(O,z);if(l(O,H+.38,z,.135,.96,.135,u),S)for(let $ of[.27,.62]){let V=sh(O-S[0],z-S[1]);l((O+S[0])/2,$+(H+S[2])/2,(z+S[1])/2,V+.07,.085,.09,d,-Math.atan2(z-S[1],O-S[0]),Math.atan2(H-S[2],V))}S=[O,z,H]}}let p=[[-39,6,0],[-35,6,1],[-31,6,3],[-27.5,6,1],[-40,10,3],[-36,10,2],[-29,10,0],[-39,14,0],[-35,14,3],[-31,14,1],[-27,14,2],[-36,2,3],[-31.5,2,0],[-27,2,3],[-43,8,1],[-23,-8,3],[-36,-9,1],[20,8,3],[46,-14,3],[42,-18,0]];for(let[v,w,E]of p){let g=kt(-.22,.22);if(ge(v,w)<.9||Xi(v,w)>.8)continue;let P=kt(.73,1.02);c("house"+E,v,w,P,g),l(v,ge(v,w)-.73,w,3.5*P,1.82,2.6*P,9798773,g)}c("belfry",-33,10,1.07),c("mill",-43,2,1.08,.32),h("sails",-42.47,ge(-43,2)+4.53,3.59,.32,1.08,-.51),c("guard",-25.5,10.5,.73),c("guard",-24.5,4.5,.77),c("guard",41,-14,1.06),c("guard",37,-17,.72);for(let v=0;v<10;v++){let w=36+v*.88,E=-17.6+v*.45;l(w,ge(w,E)+.56,E,.66,1.9,.48,f,.14),a("wedge",w,ge(w,E)+1.72,E,.48,.49,.38,d,.14),Ur(w,E,.48)}c("house1",-27,21,1.04),h("wheel",-26.96,ge(-27,21)+.8,22.82,0,1.2,.8);for(let v=-1;v<=1;v++)a("arch",6*v,0,0,1,1,1);r.push([0,0,10]);for(let v=-18;v<18;v++)for(let w=-2;w<=2;w++){let E=[12429704,13744274,13349514,12297097,13941919][Math.abs(v*7+w*3)%5];l(v*.5+.25,2.815,w*.52,.49,.04,.5,E)}for(let v of[-1,1])for(let w of[-8.8,-3,3,8.8])l(w,3.21,v*1.47,.43,.9,.51,8745047),l(w,3.7,v*1.47,.62,.13,.56,15059349),!(Math.abs(w)<5)&&(l(w,4.23,v*1.47,.12,1,.12,f),l(w,4.98,v*1.47,.36,.59,.36,16765559),a("wedge",w,5.42,v*1.47,.5,.39,.52,2774107,.8));let A=_a[1][0];for(let v=-20;v<20;v++){let w=A+.4*v+.2;if(l(w,2.69,-23,.385,.25,2.54,v%2?d:13013590),v%5===0)for(let E of[-1,1])l(w,1.44,-23+E*1.22,.18,4.05,.19,f)}for(let v of[-1,1])l(A,3.24,-23+v*1.22,16,.13,.135,u);function Y(v,w,E){for(let g=0;g<E;g++)if(l(v,.59,w+g*.42,1.55,.22,.39,g%2?d:12488020),g%4===0)for(let P of[-1,1])a("branch",v+P*.83,-.09,w+g*.42,.12,2.36,.12,f);r.push([v,w,3])}Y(-31,20,25),Y(-23,20,22),Y(12,21,25);function x(v,w,E,g){function P(S,F,O,z,H,$,V,st,lt=0){a(S,v+(F*xf(g)+z*Yf(g))*E,O*E,w+(z*xf(g)-F*Yf(g))*E,H*E,$*E,V*E,st,g,lt)}P("rock",0,.13,0,2.46,.6,.93,f),P("cap",0,.55,0,2.08,.12,.76,d),P("branch",.22,2.42,0,.07,4.79,.07,u),P("box",.16,3.96,0,3.11,.08,.09,f);for(let S=0;S<10;S++){let F=S/9,O=1.38+F*2.5;P("box",.1,O,Math.sin(F*mg)*.56,2.77-F*.61,.32,.075,S===1?12534053:C)}P("box",.77,4.62,0,1.14,.4,.04,12136487)}x(-26,30,.85,-.4),x(-38,34,.72,.37),x(24,35,1.15,-.5);let D=[[-28,-10,7,5],[-39,-5,6,4],[-15,11,7,5],[15,9,6,5],[-47,12,7,5],[29,-14,6,6]];for(let[v,w,E,g]of D){r.push([v,w,E*.76]),B(v-E/2,w-g/2,v+E/2,w-g/2);let P=Ye()<.63?[14658112,15385950,12816946]:[8033835,11187507,7833135];for(let S=-E/2;S<E/2;S+=.46)for(let F=-g/2;F<g/2;F+=.54){let O=ge(v+S,w+F);O<.5||Sn(v+S,w+F)<1.25||l(v+S,O+.12,w+F,.37,kt(.32,.62),.65,P[Math.floor(Ye()*3)],0,.06)}}B(-24,6,-18,3),B(-19,8.4,-15,5.5),B(10,2.1,15,1.4),B(20,-7,25,-8),B(-44,17,-38,17);let y=[];function M(v,w,E,g,P){a("branch",v,w+.74*g,E,.127*g,1.56*g,.127*g,u),y.push([v,w,E,g,P?5+Math.floor(Ye()*3):Ye()<.027?4:Ye()<.11?3:Math.floor(Ye()*3)]),t(v,E,g*2.05,.54)}for(let v=0;v<13500;v++){let w=kt(-91,89),E=kt(-58,34),g=ge(w,E),P=Xi(w,E);if(g<.6||g>9||P>1.28||Sn(w,E)<2.18||Un(w,E))continue;let S=be(w*.092,E*.093);if(Cg(w)<48&&E>-23&&S<.55||r.some(([O,z,H])=>sh(w-O,E-z)<H+1.25)||w>-44&&w<-22&&E>-2&&E<20)continue;let F=kt(.48,1.15)*(g>7?.77:1);M(w,g,E,F,w>26||E<-18||Ye()<.28),Ur(w,E,.45*F)}for(let v=0;v<2950;v++){let w=kt(-87,85),E=kt(-63,49),g=ge(w,E),P=Xi(w,E);if(g<-1||Un(w,E)||Sn(w,E)<1.3)continue;let S=P>.68||g>5;if(!S&&g>1&&Ye()<.81)continue;let F=S?kt(.34,1.28):kt(.14,.69),O=new yt(g>12?14539467:Ye()<.5?10065027:8290424).multiplyScalar(kt(.65,1.27));a("rock",w,g-(S?.48:.15),E,F,F*(S?1.04:.7),F*.88,O,kt(0,6)),t(w,E,F*1.75,.49),F>.64&&Ur(w,E,F*.78)}for(let v=0;v<10080;v++){let w=kt(-59,59),E=kt(-33,28),g=ge(w,E);if(g<.49||Sn(w,E)<.91||Xi(w,E)>.85||Un(w,E))continue;let P=kt(.039,.28),S=Ye()<.1?Ye()<.6?16773821:15379748:Ye()<.5?7900978:10005832;a("leaf",w,g+.065,E,P,P*.95,P*.8,S,w+E)}for(let[v,w]of[[-45,9],[-44,11],[-41,17],[-38,18],[-33,17],[-29,16],[-26,1],[-34,-1],[-39,1],[-24,13],[-36,16],[-32,4],[-27,11],[-29,9],[-43,6],[-26,17],[-47,8],[-46,6]])ge(v,w)<.52||Sn(v,w)<1.4||(M(v,ge(v,w),w,kt(.54,.99),!1),Ur(v,w,.5));wf(i,y);for(let[v,w]of Object.entries(e)){let E=new Ri(Ua[v],Sa[v]?o:s,w.length);w.forEach(([g,P],S)=>{E.setMatrixAt(S,g),E.setColorAt(S,P)}),E.castShadow=E.receiveShadow=!0,i.add(E)}return v=>n.forEach(w=>w(v))}var ji=i=>new yt(i),Qa=["#657f37","#a5ae55","#a4be61","#659856","#9cab4b"].map(ji),vg=ji("#ead6a0"),wg=ji("#b2a271"),Yg=ji("#807667"),xg=ji("#f3f6f6"),bg=ji("#e6c892");function _f(i,t){let e=new Pn(480*.5,352*.5,480,352),n=e.attributes.position,r=new Float32Array(n.count*3),s=new Uint8Array(n.count),o=ji(0);for(let p=0;p<n.count;p++){let[A,Y]=Ys(p),x=ge(A,Y),D=Xi(A,Y),y=be(A*.087,Y*.087),M=be(A*.28,Y*.28),v=be(A*1.7,Y*1.7);s[p]=Math.round(Pe(.5+x/13)*255),n.setXYZ(p,A,x,Y),o.copy(Qa[0]).lerp(Qa[2],y*.84).lerp(Qa[3],be(A*.043,Y*.05)*.65),o.lerp(Qa[4],xe(.4,.95,M)*.54),o.lerp(wg,xe(.45,.88,D)),o.lerp(Yg,xe(.67,1.32,D)+.1*y),o.lerp(xg,xe(11,17,x+M*2+D*.5)*.92),o.lerp(vg,1-xe(.32,1.5,x+M*.35)),x>.3&&o.lerp(bg,1-xe(.42,1.17+v*.35,Sn(A,Y))),o.multiplyScalar(.72+M*.33+v*.24),o.toArray(r,p*3)}e.computeVertexNormals(),e.setAttribute("color",new Fe(r,3));let a=1536,c=new Uint8Array(a*a).fill(255);function h(p,A,Y,x){let D=(p+96)*8,y=(A+96)*8,M=Math.ceil(8*Y);for(let v=-M;v<=M;v++)for(let w=-M;w<=M;w++){let E=Math.round(y+v)*a+Math.round(D+w),g=Math.max(0,1-(w*w+v*v)/(M*M));c[E]=Math.max(56,Math.round(c[E]*(1-x*g*g)))}}let l=new di(c,a,a,Ni);l.minFilter=l.magFilter=Le,l.needsUpdate=!0;let f=new pi({vertexColors:!0});f.onBeforeCompile=p=>{p.uniforms.grain={value:t},p.uniforms.ao={value:l},p.vertexShader=`varying vec3 vLand;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vLand=position;`),p.fragmentShader=`varying vec3 vLand;uniform sampler2D grain,ao;
`+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec2 g = vLand.xz + vec2(vLand.y*.2,vLand.y*.65);
    float lit=texture2D(grain,g*.009).r*.36+texture2D(grain,g*.051).r*.35+texture2D(grain,g*.28).r*.38;
    float detail=texture2D(grain,g*.19).g;
    diffuseColor.rgb *= (0.19 + lit*1.22 + detail*.31);
    float shadow=texture2D(ao,vLand.xz/192.+.5).r;
    diffuseColor.rgb*=vec3(shadow*.92,shadow*.98,.22+shadow*.88);
    diffuseColor.rgb *= 1.-smoothstep(.54,.9,texture2D(grain,g*.003).r)*.18;`)};let u=new me(e,f);u.receiveShadow=!0,u.castShadow=!0,i.add(u);let d=new di(s,481,353,Ni);d.minFilter=d.magFilter=Le,d.needsUpdate=!0;let C={grain:{value:t},field:{value:d},time:{value:0}},B=new me(new Pn(400,290),new tn({uniforms:C,vertexShader:`varying vec3 pt;
  void main(){vec4 world=modelMatrix*vec4(position,1.);pt=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}`,fragmentShader:`varying vec3 pt;
  uniform sampler2D grain,field;
  uniform float time;
  void main(){
    vec2 xy=pt.xz;
    vec2 uv=(xy*2.+vec2(${240}.5,${184}.5))/vec2(${481}.,${353}.);
    float d=max(0.,(.5-texture2D(field,uv).r)*13.);
    vec2 t=vec2(time*.007,time*.012);
    vec2 g=xy*vec2(.043,.146);
    float a=texture2D(grain,g*.16+t).r;
    float b=texture2D(grain,g*.58-t).r;
    float c=texture2D(grain,g*1.52+t*2.).r;
    float w=a*.2+b*.5+c*.3;
    float wave=.5+.5*sin(xy.y*4.+time*1.5+b*14.);
    float shelf=smoothstep(0.,2.2,d+.55*(w-.5));
    vec3 sea=mix(vec3(.23,.68,.57),vec3(.015,.255,.304),shelf);
    sea=mix(sea,vec3(.007,.058,.148),smoothstep(2.,6.,d+a));
    sea*=.68+w*.65;
    sea+=vec3(.052,.142,.152)*max(0.,wave*b-.25);
    float breakline=d+.32*(c-.4);
    float foam=1.-smoothstep(.03,.21,breakline);
    foam+=.53*(1.-smoothstep(.012,.078,abs(breakline-.27-.17*sin(time*1.58+a*10.))));
    sea=mix(sea,vec3(.87,.96,.86),foam*(.4+.55*wave));
    float flash=smoothstep(.62,.74,w+.1*wave)*smoothstep(.38,.85,c)*smoothstep(.32,.66,a);
    sea+=vec3(1.,.94,.75)*flash;
    gl_FragColor=vec4(sea,1.);
    #include <colorspace_fragment>
  }`}));return B.rotation.x=-Math.PI*.5,i.add(B),{land:u,water:B,uniforms:C,shade:h}}function Sf(){let t=new Uint8Array(262144);for(let n=0;n<256;n++)for(let r=0;r<256;r++){let s=(n*256+r)*4,o=0;for(let a of[8,16,32,64,128]){let c=r/256,h=n/256,l=be(c*a,h*a)*(1-c)+be((c-1)*a,h*a)*c,f=be(c*a,(h-1)*a)*(1-c)+be((c-1)*a,(h-1)*a)*c;o+=l*(1-h)+f*h}t[s]=Pe((o-2.5)*.38+.5)*255,t[s+1]=be(r*1.5,n*1.5)*255,t[s+3]=255}let e=new di(t,256,256);return e.generateMipmaps=!0,e.magFilter=Le,e.minFilter=Yc,e.wrapS=e.wrapT=dr,e.needsUpdate=!0,e}function Uf(i){let t=new wa({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance"}),e=t.getContext(),n=e.getExtension("WEBGL_debug_renderer_info"),r=n&&/swiftshader|llvmpipe|software/i.test(e.getParameter(n.UNMASKED_RENDERER_WEBGL)),s=new ns;s.background=new yt("#cee7ea"),s.fog=new es("#ccdfe1",123,203);let o=new Ue(31,1,1,320),a=new us("#ffedc8",2.36);a.position.set(-51,79,36),a.castShadow=!0,Object.assign(a.shadow.camera,{left:-77,right:77,top:68,bottom:-68,near:1,far:240}),a.shadow.mapSize.set(2048,2048),a.shadow.normalBias=.048,a.shadow.bias=-25e-5,a.shadow.camera.updateProjectionMatrix(),t.shadowMap.enabled=!r,t.shadowMap.type=ps,t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0,s.add(new fs("#fff9f2","#aba3b6",1.65),a);let{land:c,water:h,uniforms:l,shade:f}=_f(s,Sf()),u=Mf(s,f),d=[-10,4],C=new ds,B=new Ot,p=1,A,Y,x;function D(){x=Pe(111/Math.min(2,Math.max(1,A/Y)),46,71)/p;let P=x/2/Math.tan(o.fov*Math.PI/360),S=(37+p*3)*Math.PI/180,F=P*Math.cos(S),O=d[0],z=d[1];o.position.set(O,2+P*Math.sin(S),z+F),o.lookAt(O,2,z),o.updateMatrixWorld(),s.fog.near=P+9,s.fog.far=P+78}function y(){A=i.clientWidth,Y=i.clientHeight,t.setPixelRatio(Math.min(devicePixelRatio,1.7,1920/A)),t.setSize(A,Y,!1),o.aspect=A/Y,o.updateProjectionMatrix(),D()}function M(P,S){d[0]=Pe(P,-46,49),d[1]=Pe(S,-21,20),D()}let v=(P,S,F=Tf(P,S))=>{let O=new R(P,F,S).project(o);return[(O.x+1)*A/2,(1-O.y)*Y/2]};function w(P,S){B.set(P/A*2-1,1-S/Y*2),C.setFromCamera(B,o);let F=C.ray,O=new R;if(F.at((2.82-F.origin.y)/F.direction.y,O),Un(O.x,O.z))return[O.x,O.z];let z=C.intersectObjects([c,h],!1)[0];return!z||z.object!==c?null:[z.point.x,z.point.z]}function E(P,S=A/2,F=Y/2){let O=w(S,F);p=Pe(p*P,.82,2.55),D();let z=w(S,F);O&&z&&M(d[0]+O[0]-z[0],d[1]+O[1]-z[1])}function g(P){l.time.value=P,u(P),t.render(s,o)}return y(),{software:r,project:v,pick:w,resize:y,render:g,pan:M,center:d,changeZoom:E,get scale(){return Y/x},drag(P,S){M(d[0]-P*x/Y,d[1]-S*x/Y*1.53)}}}var Wn={eve:{name:"\u4F0A\u8299",job:"\u4F1A\u957F",signature:"\u9886\u822A",gear:"\u6298\u5203",item:27},ron:{name:"\u7F57\u6069",job:"\u76FE\u536B",signature:"\u62A4\u9001",gear:"\u9E22\u76FE",item:24},mia:{name:"\u7C73\u5A05",job:"\u730E\u624B",signature:"\u8BC6\u9014",gear:"\u730E\u5F13",item:21}},xs={\u9886\u822A:[96,"\u884C\u8FDB\u901F\u5EA6 +15%"],\u62A4\u9001:[97,"\u884C\u8FDB\u6D88\u8017 \u221225%"],\u8BC6\u9014:[98,"\u63A5\u89E6\u8DDD\u79BB +2"],\u75BE\u884C:[78,"\u884C\u8FDB\u901F\u5EA6 +10%"],\u8FDC\u671B:[20,"\u63A5\u89E6\u8DDD\u79BB +1"],\u8F7B\u88C5:[43,"\u884C\u8FDB\u6D88\u8017 \u221215%"],\u91CE\u708A:[77,"\u4F11\u606F\u6062\u590D +20"],\u5206\u98DF:[57,"\u53E3\u7CAE\u6062\u590D +10"]},Ff={\u53E3\u7CAE:[57,"\u8865\u5145 20 \u70B9\u4F53\u529B",20],\u8349\u836F:[67,"\u8865\u5145 12 \u70B9\u4F53\u529B",12]},Z={lead:"eve",slots:{eve:["\u9886\u822A","\u8FDC\u671B",null],ron:["\u62A4\u9001","\u8F7B\u88C5",null],mia:["\u8BC6\u9014","\u75BE\u884C",null]},bag:{eve:[2,1],ron:[1,2],mia:[2,1]},energy:82,time:480,pace:1,hold:!1,tracker:!0,gold:542,clue:!1,done:!1,visits:["mill"],view:"eve"},Ti=i=>Z.slots[Z.lead].includes(i),Di={get speed(){return 1+Number(Ti("\u9886\u822A"))*.15+Number(Ti("\u75BE\u884C"))*.1},get drain(){return 1-Number(Ti("\u62A4\u9001"))*.25-Number(Ti("\u8F7B\u88C5"))*.15},get range(){return Number(Ti("\u8BC6\u9014"))*2+Number(Ti("\u8FDC\u671B"))},get rest(){return Ti("\u91CE\u708A")?55:35},get meal(){return Ti("\u5206\u98DF")?30:20}};function If(i,t,e){let n=Z.slots[i],r=n.indexOf(t);r>=0&&(n[r]=n[e]),n[e]=t}var Qf=()=>String(Math.floor(Z.time/60)%24).padStart(2,"0")+":"+String(Math.floor(Z.time%60)).padStart(2,"0"),Rf=()=>[Z.lead,...Object.keys(Wn).filter(i=>i!==Z.lead)];var Gt=i=>document.querySelector(i),Qr=Gt("#field"),oh=Gt("#actors"),$t=oh.getContext("2d"),fe=Gt("#sheet"),Ir=Gt("#street"),bs=Gt("aside"),ah=Gt("#context"),Fs=(i,t="daily")=>`<img draggable="false" src="cast/${i}/${t}.webp" alt="">`,nn=i=>`<i class="badge" style="background-position:${i%10*100/9}% ${Math.floor(i/10)*10}%" aria-hidden="true"></i>`,te=(i,t,e="",n="")=>`<button data-do="${i}" class="${e}" ${n}>${t}</button>`,Fn=i=>i?"chosen":"",In=([i,t],[e,n])=>Math.hypot(i-e,t-n),ln=[...rh],vi=[.34,.84],Vf={},ti=new Map,de,Tn,Dn,Wi=0,Ps=0,Qn=[],Cn=!1,Bn=!0,Ra=0,Is=!0,Me="",gn="",Of,mn="",Ms=0,ys="bag",fh="rooms",Zi=!1,He,Us=[],$n=!1,vn=[{name:"\u516C\u4F1A\u5927\u5385",id:"lina",npc:"\u8389\u5A1C",icon:41,x:.18,src:"hall/hearth.webp"},{name:"\u8865\u7ED9\u94FA",id:"driver",npc:"\u5C0F\u6E21",icon:35,x:.5,src:"valley/rooms.webp"},{name:"\u6CBB\u7597\u5BA4",id:"sera",npc:"\u585E\u62C9",icon:62,x:.82,src:"valley/rooms.webp"}],wi=()=>vn.find(i=>i.id===Me),Kf=()=>wi()?[wi()]:vn,Pg=[["person",39,"\u4EBA\u7269"],["map",20,"\u5730\u56FE"],["march",73,"\u884C\u519B"],["journal",48,"\u624B\u8BB0"]];function ei(i){let t=Gt("#toast");clearTimeout(Of),t.textContent=i,t.classList.add("on"),Of=setTimeout(()=>t.classList.remove("on"),2100)}function Mg(i){return i.map(t=>te("hero:"+t,Fs(t),"head "+Fn(t===Z.view),`aria-label="${Wn[t].name}"`)).join("")}function _s(){Gt("#leader").innerHTML=te("person",Fs(Z.lead),"head",`aria-label="${Wn[Z.lead].name}\u7684\u4EBA\u7269\u9875"`),Gt("#vitals strong").innerHTML=Wn[Z.lead].name+" <small></small>",Gt("nav").innerHTML=Pg.filter(([i])=>!Me||!["march","map"].includes(i)).map(([i,t,e])=>te(i,nn(t)+`<span>${e}</span>`,"orb")).join(""),Gt("#labels").innerHTML=Me?"":_n.map((i,t)=>te("go:"+t,`<span>${i.title}</span>${nn([41,14,87][t])}`,"marker "+(t===2&&Z.tracker?"tracked":""))).join(""),Gt("#sky").hidden=!!Me,Gt("#exit").hidden=!Me,Gt("#exit").textContent=wi()?"\u2039  \u56DE\u8857\u4E0A":"\u2039  \u51FA\u9547",Ss(),Ah()}function Ss(){Gt("#energy").style.setProperty("--amount",Z.energy+"%"),Gt("#vitals small").textContent="\u4F53\u529B "+Math.ceil(Z.energy),Gt("time").textContent="\u7B2C"+(1+Math.floor(Z.time/1440))+"\u5929\u3000"+Qf()}function Ah(){Me||!de||_n.forEach(({anchor:i},t)=>{let[e,n]=de.project(...i),r=Gt("#labels").children[t];r&&(n-=de.scale*(t===1?1:3.2),r.style.transform=`translate(${e}px,${n}px) translate(-50%,-100%)`,r.hidden=e<32||e>Tn-32||n<54||n>Dn||n<130&&(e<188||e>Tn-110))})}function ch(){Tn=Qr.clientWidth,Dn=Qr.clientHeight;let i=Math.min(1.5,devicePixelRatio);oh.width=Tn*i,oh.height=Dn*i,$t.setTransform(i,0,0,i,0,0),Wi=Math.max(Tn,Dn*1.42),Ir.style.width=Wi+"px",de&&(de.resize(),Is&&Tn<680&&de.pan(...ln),Bn=!0,Ah())}var yg=[...Object.keys(Wn),...vn.map(i=>i.id)];function _g(){for(let i of yg){let t=new Image;t.src="cast/"+i+"/motion.webp",Vf[i]=t}}function hh(i,t,e,n,r,s,o=0,a=!1){let c=Vf[i],h=r?o*16+Math.floor(s*12)%16:128+o*8+Math.floor(s*5)%8;$t.beginPath(),$t.ellipse(t,e,n*.25,n*.069,0,0,7),$t.fillStyle="#321c1559",$t.fill(),a&&($t.strokeStyle="#fff0a8",$t.lineWidth=2,$t.stroke()),c.naturalWidth&&$t.drawImage(c,h%16*128,Math.floor(h/16)*128,128,128,t-n/2,e-n*.89,n,n)}function uh(i){if(!i)return ei("\u6C34\u9762\u65E0\u6CD5\u901A\u884C");In(i,_n[0].anchor)<9&&(i=_n[0].at);let t=vf(ln,i);if(!t)return ei("\u8FD9\u91CC\u65E0\u6CD5\u843D\u811A");if(!Z.energy)return ei("\u4F53\u529B\u8017\u5C3D\uFF0C\u5148\u4F11\u606F\u6216\u8865\u7ED9");Qn=t,Z.hold=!1,Is=!0,fe.open&&fe.close()}function Lf(i,t,e){let[n,r]=t[0],s=In(i,t[0]),o=n-i[0],a=r-i[1];Ra=Math.abs(o)>Math.abs(a)?o>0?5:1:a>0?0:3;let c=s?Math.min(1,e/s):1;return i[0]+=o*c,i[1]+=a*c,c===1&&t.shift(),s*c}function Sg(i){if(Cn=!!(Me?Us.length:Qn.length&&!Z.hold),!Cn)return;if(Me)return Lf(vi,Us,i*.27);let t=Lf(ln,Qn,i*4.7*Z.pace*Di.speed);Z.time+=t*1.9,Z.energy=Math.max(0,Z.energy-t*.43*Di.drain),Z.energy||(Qn=[],ei("\u4F53\u529B\u8017\u5C3D\uFF0C\u8BF7\u4F11\u606F"));let[e,n]=de.project(...ln);Is&&(e>Tn*.78||e<Tn*.22||n<Dn*.25||n>Dn*.8)&&(de.pan(...ln),Bn=!0);for(let r of _n)In(ln,r.at)<r.range&&!Z.visits.includes(r.key)&&Z.visits.push(r.key);Ss()}function Ug(i){if(!Qn.length)return;$t.save(),$t.beginPath(),$t.moveTo(...de.project(...ln));let t=ln;for(let e of Qn){let n=Math.ceil(In(t,e));for(let r=1;r<=n;r++)$t.lineTo(...de.project(we(t[0],e[0],r/n),we(t[1],e[1],r/n)));t=e}$t.strokeStyle="#5335129e",$t.lineWidth=4,$t.stroke(),$t.setLineDash([6,5]),$t.lineDashOffset=-i*16,$t.strokeStyle="#fff8aa",$t.lineWidth=2.6,$t.stroke(),$t.setLineDash([]),$t.beginPath(),$t.ellipse(...de.project(...t),12,6,0,0,7),$t.stroke(),$t.restore()}function Fg(i){Ug(i);let[t,e]=de.project(...ln),n=Pe(de.scale*4.4,44,86),r=Rf();for(let o=1;o<=2;o++)hh(r[o],t+(o===1?-1:1)*n*.43,e+n*.13,n*.86,Cn,i+o*.17,Cn?Ra:0);hh(r[0],t,e,n,Cn,i,Cn?Ra:0,!0);let s=_n.find(o=>In(ln,o.at)<=o.range+Di.range);dh(!Cn&&s?.key)}function dh(i){(i||"")!==gn&&(gn=i||"",ah.hidden=!gn,gn&&(ah.textContent={mill:"\u8FDB\u5165\u6C34\u78E8\u9547",bridge:"\u67E5\u770B\u6865\u5934",pass:"\u4E0E\u7C73\u5A05\u4EA4\u8C08"}[gn]||(gn.startsWith("talk:")?"\u4EA4\u8C08 \xB7 "+vn[+gn.slice(-1)].npc:"\u8FDB\u5165"+vn[+gn.slice(-1)].name)))}function lh(){if(bs.hidden=Me!=="street",bs.hidden)return;let i=fh==="rooms";bs.className=Zi?"folded":"",bs.innerHTML=te("fold",Zi?"\u2039":"\u203A","grip",`aria-label="${Zi?"\u5C55\u5F00":"\u6536\u8D77"}\u57CE\u9547\u5217\u8868" aria-expanded="${!Zi}"`)+`<div class="tabs">${te("list:rooms","\u5EFA\u7B51",Fn(i))}${te("list:people","\u4EBA\u7269",Fn(!i))}</div>
 <div class="rows">${vn.map((t,e)=>te((i?"enter:":"talk:")+e,(i?nn(t.icon):Fs(t.id,"portrait"))+(i?t.name:t.npc)+"<b>\u203A</b>")).join("")}</div>`}function Oa(i){if($n)return;$n=!0,dh(""),Qn=[],Us=[];let t=vn.find(s=>s.id===i),e=new Image,n=t?.src||"valley/mill.webp",r=()=>{if(!i&&!de)try{jf()}catch{$n=!1,ei("\u8BF7\u542F\u7528 WebGL 2 \u67E5\u770B\u6CB3\u8C37");return}if(Me=i,$n=!1,Ir.hidden=!Me,Ir.className=i,vi[0]=t?.426:.32,vi[1]=.84,Me){Ir.style.backgroundImage=`url("${n}")`,Gt("#doors").innerHTML=t?"":vn.map((s,o)=>te("enter:"+o,s.name,"door",`style="left:${s.x*100}%"`)).join("");for(let s of Kf())s.pos=null;t||(Zi=!1,fh="rooms")}Gt("#world").classList.toggle("indoor",!!Me),lh(),_s(),Bn=!0,Gt("#loading").hidden=!0};if(!i){r();return}Gt("#loading h1").textContent=t?.name||"\u6C34\u78E8\u9547",Gt("#loading p").textContent="\u6B63\u5728\u8FDB\u5165\u2026",Gt("#loading").hidden=!1,e.onload=r,e.onerror=()=>{$n=!1,Gt("#loading").hidden=!0,ei("\u573A\u666F\u8F7D\u5165\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")},e.src=n}function Ig(i){let t=Pe(Dn*.208,70,215);Ps=Pe(Wi*vi[0]-Tn/2,0,Wi-Tn),Ir.style.left=-Ps+"px";let e="",n=1/0,r=[];for(let s of Kf()){let o=vn.indexOf(s),a=wi()?.52:s.x;s.pos||(s.pos=[a,.77]);let c=i*.85+o*2,h=a+(wi()?.028:.058)*Math.sin(c),l=.77+.026*Math.cos(c),f=In(s.pos,vi),u=f>.105&&Math.abs(Math.cos(c))>.16;u&&(s.pos[0]=we(s.pos[0],h,.09),s.pos[1]=we(s.pos[1],l,.09));let[d,C]=s.pos;if(r.push([s.id,d*Wi-Ps,C*Dn,t,u,i+o,u?Math.cos(c)>0?5:1:0]),f<(wi()?.163:.126)&&f<n&&(n=f,e="talk:"+o),!wi()){let B=In([a,.67],vi);B<.1&&B<n&&(n=B,e="enter:"+o)}}r.push([Z.lead,vi[0]*Wi-Ps,vi[1]*Dn,t,Cn,i,Cn?Ra:0,!0]);for(let s of r.sort((o,a)=>o[2]-a[2]))hh(...s);dh(!Cn&&e)}function kf(){Me&&Oa(wi()?"street":"")}function Qs(i,t,e){let n=document.activeElement?.dataset?.do;fe.className=i,fe.innerHTML=`<header><h2 id="title">${t}</h2>${te("close","\xD7","close",'aria-label="\u5173\u95ED"')}</header>${e}`,fe.open?(Array.from(fe.querySelectorAll("button")).find(r=>r.dataset.do===n)||Gt(".close")).focus({preventScroll:!0}):fe.showModal()}function Zn(){let i=Z.view,t=Wn[i],e=Z.slots[i],n=Object.entries(Ff).map(([c,[h,l]],f)=>{let u=Z.bag[i][f];return`<div class="item">${nn(f===0?35:82)}<div>${c} \xD7 ${u}<small>${f?l:"\u8865\u5145 "+Di.meal+" \u70B9\u4F53\u529B"}</small></div>
  ${te("use:"+f,"\u4F7F\u7528","solid",!u||Z.energy>=100?"disabled":"")}</div>`}).join(""),r=(Ms?["\u8F7B\u88C5","\u91CE\u708A","\u5206\u98DF"]:[t.signature,"\u75BE\u884C","\u8FDC\u671B"]).map(c=>te("skill:"+c,nn(xs[c][0])+`<div>${c} <small>${xs[c][1]}</small></div><b>${e.includes(c)?"\u5DF2\u88C5\u914D":""}</b>`,"spell "+Fn(c===mn),`data-skill="${c}"`)).join(""),s=e.map((c,h)=>`<div class="slot" data-slot="${h}">${te("slot:"+h,c?nn(xs[c][0])+c:"\uFF0B","",`aria-label="\u680F\u4F4D ${h+1} ${c||"\u7A7A"}"`)}
 ${c?te("remove:"+h,"\xD7","remove",`aria-label="\u5378\u4E0B${c}"`):""}</div>`).join(""),o=`<h3>\u968F\u8EAB\u7269\u54C1 <small>\u961F\u4F0D\u4F53\u529B\u3000${Math.ceil(Z.energy)} / 100</small></h3>${n}<h3>\u6B66\u5668</h3><div class="item">${nn(t.item)}${t.gear}<small>\u5DF2\u88C5\u5907</small></div>`,a=`<div class="groups">${te("group:0","\u884C\u65C5",Fn(!Ms))}${te("group:1","\u8865\u7ED9",Fn(Ms))}</div>
 ${r}<h3>\u9886\u961F\u6280\u80FD <small>${mn?"\u70B9\u9009\u680F\u4F4D":"\u62D6\u81F3\u680F\u4F4D\u6FC0\u6D3B"}</small></h3><div class="slots">${s}</div>`;Qs("person","\u4EBA\u7269",`<div class="profile"><section class="portrait">
 <div class="faces">${Mg(Object.keys(Wn))}</div>${Fs(i,"body")}
 <div class="identity"><strong>${t.name}</strong>${t.job}${i===Z.lead?"<b>\u9886\u961F</b>":te("lead","\u8BBE\u4E3A\u9886\u961F","solid")}</div></section>
 <section class="pack"><div class="tabs">${te("tab:bag",nn(35)+"\u80CC\u5305",Fn(ys==="bag"))}${te("tab:skills",nn(48)+"\u6280\u80FD",Fn(ys==="skills"))}</div>
 <div class="pane">${ys==="bag"?o:a}</div></section></div>`)}function Jf(i,t){i&&(If(Z.view,i,+t),mn="",Zn())}fe.addEventListener("pointerdown",i=>{let t=i.target.closest("[data-skill]");!t||i.button!==0||(He={name:t.dataset.skill,x:i.clientX,y:i.clientY,id:i.pointerId,cell:t},t.setPointerCapture(i.pointerId))});fe.addEventListener("pointermove",i=>{if(!He||He.id!==i.pointerId)return;let{clientX:t,clientY:e}=i;if(!He.ghost&&Math.hypot(He.x-t,He.y-e)>5){let r=document.createElement("span");r.className="ghost",r.innerHTML=nn(xs[He.name][0]),He.ghost=r,fe.append(r)}if(!He.ghost)return;He.ghost.style.transform=`translate(${t}px,${e}px)`;let n=document.elementFromPoint(t,e)?.closest(".slot");for(let r of fe.querySelectorAll(".slot"))r.classList.toggle("chosen",r===n)});function ph(){He?.ghost?.remove(),He=null,fe.querySelectorAll(".slot.chosen").forEach(i=>i.classList.remove("chosen"))}fe.onpointercancel=ph;fe.onclose=ph;fe.addEventListener("pointerup",i=>{if(!He||He.id!==i.pointerId)return;let t=He;ph();let e=document.elementFromPoint(i.clientX,i.clientY)?.closest(".slot");t.ghost&&e&&Jf(t.name,e.dataset.slot)});function zf(){Qs("march","\u884C\u519B",`<section class="pane">
 <h3>\u884C\u8FDB\u901F\u5EA6 <small>${Z.hold?"\u9A7B\u7559":Qn.length?"\u884C\u8FDB\u4E2D":"\u5F85\u547D"}</small></h3>
 <div class="speeds">${[1,2,4].map(i=>te("pace:"+i,i+"\xD7",Fn(Z.pace===i&&!Z.hold))).join("")}${te("pause",Z.hold?"\u7EE7\u7EED":"\u6682\u505C",Fn(Z.hold))}</div>
 <h3>\u539F\u5730\u4F11\u606F <small>\u4F53\u529B ${Math.ceil(Z.energy)} / 100</small></h3>
 <div class="item">${nn(77)}<div>\u4F11\u606F\u4E00\u5C0F\u65F6<small>\u4F53\u529B +${Di.rest}</small></div>${te("rest","\u4F11\u606F","solid",Z.energy>=100?"disabled":"")}</div>
 ${te("stop","\u53D6\u6D88\u8DEF\u7EBF","wide",Qn.length?"":"disabled")}</section>`)}function Nf(){Qs("journal","\u624B\u8BB0",`<section class="pane"><h3>${nn(79)} \u6797\u5730\u9A71\u517D <small>${Z.done?"\u5DF2\u5B8C\u6210":"\u59D4\u6258\u4E2D"}</small></h3>
 <p>${Z.done?"\u96FE\u89D2\u517D\u7ED5\u5F00\u4E86\u7CAE\u9053\uFF0C\u5C0F\u6E21\u7684\u8F66\u961F\u5E73\u5B89\u901A\u8FC7\u3002":"\u5E26\u7C73\u5A05\u524D\u5F80\u96FE\u677E\u53E3\uFF0C\u66FF\u8FD0\u7CAE\u7684\u8F66\u961F\u5F00\u8DEF\u3002"}</p>
 <p>${Z.clue?"\u6865\u8FB9\u7684\u8E44\u5370\u901A\u5F80\u5C71\u53E3\uFF0C\u517D\u7FA4\u6015\u54CD\u94C3\u3002":""}</p>
 <div class="item">${nn(30)}${Z.done?"\u5DF2\u83B7":"\u62A5\u916C"} 90 \u91D1 <small>\u6301\u6709 ${Z.gold} \u91D1</small></div>
 ${Z.done?"":te("track",Z.tracker?"\u53D6\u6D88\u8FFD\u8E2A":"\u8FFD\u8E2A\u96FE\u677E\u53E3","solid wide")}</section>`)}function Yi(i,t,e,n){Qs("conversation",t,Fs(i,"body")+`<div class="words"><p>${e}</p><div>${n.map(([r,s])=>te(r,s)).join("")}</div></div>`)}function Qg(i){Us=[];let{id:t,npc:e}=vn[i],[n,r,s]=[[Z.done?"\u7CAE\u8F66\u8FDB\u9547\u4E86\uFF01\u5927\u5BB6\u90FD\u5728\u7B49\u4F60\u4EEC\u56DE\u6765\u3002":"\u5C0F\u6E21\u7684\u7CAE\u8F66\u5728\u96FE\u677E\u53E3\u9047\u5230\u4E86\u517D\u7FA4\u3002\u4F1A\u957F\uFF0C\u5E2E\u4ED6\u63A2\u63A2\u8DEF\u5427\u3002","journal","\u7FFB\u5F00\u624B\u8BB0"],["\u521A\u51FA\u7089\u7684\u9762\u5305\uFF0C\u5E26\u4E00\u4EFD\u5728\u8DEF\u4E0A\u5403\u5427\u3002","buy","\u4E70\u53E3\u7CAE \xB7 8 \u91D1"],["\u6B47\u4E00\u6B47\u5427\uFF0C\u8BA9\u6211\u770B\u770B\u4F60\u4EEC\u7684\u4F24\u3002","heal","\u63A5\u53D7\u6CBB\u7597"]][i];Yi(t,e,n,[[r,s],["close","\u518D\u4F1A"]])}function Rg(i){i==="mill"?Oa("street"):i==="bridge"?(Z.clue=!0,Yi("mia","\u7C73\u5A05","\u5FEB\u770B\uFF0C\u8E44\u5370\u5728\u8F66\u94C3\u65C1\u7ED5\u4E86\u4E2A\u5F2F\u3002\u5B83\u4EEC\u6015\u94C3\u58F0\u3002",[["close","\u8BB0\u4F4F\u4E86"]])):i==="pass"&&(Z.done?Yi("mia","\u7C73\u5A05","\u4F60\u542C\uFF0C\u7CAE\u8F66\u7684\u94C3\u58F0\u3002\u54B1\u4EEC\u53EF\u4EE5\u56DE\u5BB6\u4E86\u3002",[["close","\u597D"]]):Yi("mia","\u7C73\u5A05",Z.clue?"\u811A\u5370\u5C31\u5230\u8FD9\u91CC\u3002\u628A\u94C3\u94DB\u7ED9\u6211\uFF0C\u6211\u6765\u5F15\u5F00\u5B83\u4EEC\u3002":"\u4E24\u5934\u96FE\u89D2\u517D\u5728\u8DEF\u8FB9\u5403\u8349\u3002\u8D81\u5B83\u4EEC\u6CA1\u7559\u610F\uFF0C\u4ECE\u6797\u5B50\u90A3\u8FB9\u5F15\u8D70\u5427\uFF1F",[["finish",Z.clue?"\u6447\u54CD\u8F66\u94C3":"\u63A9\u62A4\u7C73\u5A05"],["close","\u7B49\u7B49"]]))}function Eh(i){if(!i||$n)return;let[t,e]=i.split(":");switch(t){case"close":fe.close();break;case"go":uh(_n[+e].at);break;case"person":Z.view=Z.lead,ys="bag",Ms=0,mn="",Zn();break;case"hero":Z.view=e,mn="",Zn();break;case"tab":ys=e,mn="",Zn();break;case"group":Ms=+e,mn="",Zn();break;case"skill":mn=mn===e?"":e,Zn();break;case"slot":Jf(mn,+e);break;case"remove":Z.slots[Z.view][+e]=null,mn="",Zn();break;case"lead":Z.lead=Z.view,_s(),Zn();break;case"use":Z.bag[Z.view][e]>0&&Z.energy<100&&(Z.bag[Z.view][e]--,Z.energy=Math.min(100,Z.energy+(+e?12:Di.meal)),Ss(),Zn());break;case"map":Lg();break;case"center":de.pan(...ln),Bn=Is=!0,fe.close();break;case"march":zf();break;case"pace":Z.pace=+e,Z.hold=!1,fe.close(),ei("\u884C\u519B \xD7"+e);break;case"pause":Z.hold=!Z.hold,fe.close(),ei(Z.hold?"\u5DF2\u9A7B\u7559":"\u7EE7\u7EED\u884C\u8FDB");break;case"stop":Qn=[],Z.hold=!1,fe.close();break;case"rest":Z.energy=Math.min(100,Z.energy+Di.rest),Z.time+=60,Ss(),zf();break;case"journal":Nf();break;case"track":Z.tracker=!Z.tracker,_s(),Nf();break;case"fold":Zi=!Zi,lh(),Gt(".grip").focus();break;case"list":fh=e,lh(),bs.querySelector(".chosen").focus();break;case"enter":Oa(vn[+e].id);break;case"talk":Qg(+e);break;case"buy":if(Z.gold<8)return Yi("driver","\u5C0F\u6E21","\u94B1\u4E0D\u591F\u4E86\uFF0C\u7B49\u4E0B\u6B21\u518D\u6765\u5427\u3002",[["close","\u597D"]]);Z.gold-=8,Z.bag[Z.lead][0]++,Yi("driver","\u5C0F\u6E21","\u7ED9\uFF01\u5DF2\u7ECF\u653E\u8FDB"+Wn[Z.lead].name+"\u7684\u80CC\u5305\u4E86\u3002\u8FD8\u5269 "+Z.gold+" \u91D1\u3002",[["buy","\u518D\u4E70\u4E00\u4EFD \xB7 8 \u91D1"],["close","\u8C22\u8C22"]]);break;case"heal":Z.energy=100,Ss(),Yi("sera","\u585E\u62C9","\u597D\u4E86\uFF0C\u5927\u5BB6\u90FD\u6062\u590D\u7CBE\u795E\u4E86\u3002",[["close","\u8C22\u8C22"]]);break;case"finish":Z.done||(Z.done=!0,Z.tracker=!1,Z.gold+=90,_s()),Yi("mia","\u7C73\u5A05","\u5B83\u4EEC\u8FDB\u6797\u5B50\u4E86\uFF01\u7CAE\u8F66\u901A\u8FC7\u4E86\u3002\u62A5\u916C\u662F\u4E5D\u5341\u679A\u91D1\u5E01\u3002",[["close","\u6536\u4E0B"]]);break;default:Rg(i)}}document.addEventListener("click",i=>{let t=i.target.closest("[data-do]");t&&Eh(t.dataset.do)});ah.onclick=()=>Eh(gn);Gt("#exit").onclick=kf;document.addEventListener("keydown",i=>{fe.open||$n||(i.key==="Escape"&&kf(),i.code==="Space"&&gn&&!i.target.closest("button")&&(i.preventDefault(),Eh(gn)))});var Fr=document.createElement("canvas");function Og(){Fr.width=768,Fr.height=400;let i=Fr.getContext("2d",{willReadFrequently:!0});for(let t=0;t<Fr.width;t+=2)for(let e=0;e<Fr.height;e+=2){let n=t/6-63,r=e/6-34,s=ge(n,r);i.fillStyle=Un(n,r)?"#e8bd75":s<0?s<-1?"#367d90":"#76c1bc":Sn(n,r)<.81?"#fff4c1":s<.8?"#ddc498":s>8?"#ebe2ca":s>5?"#aa9e7c":s>3?"#629471":"#92af76",i.fillRect(t,e,2,2)}}function gh(i,t=!1){let e=i.getContext("2d"),n=i.width,r=i.height;e.drawImage(Fr,0,0,n,r);let s=([o,a],c,h)=>{e.beginPath(),e.arc((o+63)*n/128,(a+34)*r/66.67,c,0,7),e.fillStyle=h,e.fill(),e.strokeStyle="#fff8d4",e.lineWidth=t?3:4,e.stroke()};_n.forEach((o,a)=>s(o.at,Z.tracker&&a===2?12:7,a===2&&Z.tracker?"#c8681c":"#633820")),s(ln,t?11:9,"#1363a1")}function Lg(){Qs("atlas","\u6CB3\u8C37\u5730\u56FE",`<div class="pane"><div class="chart"><canvas aria-label="\u70B9\u9009\u76EE\u7684\u5730" id="map" width="768" height="400"></canvas>${_n.map((t,e)=>te("go:"+e,t.title,"",`style="left:${(t.at[0]+63)/1.28}%;top:${(t.at[1]+34)*1.5}%"`)).join("")}</div>
 ${te("center","\u56DE\u5230\u961F\u4F0D","solid wide")}</div>`);let i=Gt("#map");gh(i),i.onclick=t=>{let e=t.offsetX/i.clientWidth*128-63,n=t.offsetY/i.clientHeight*66.67-34;fe.close(),uh([e,n])}}function zg(i){let t=[i.clientX,i.clientY];Me?Us=[[Pe((t[0]+Ps)/Wi,.05,.95),Pe(t[1]/Dn,.67,.93)]]:uh(de.pick(...t))}function Ng(i){if(i.button!==0||$n)return;i.currentTarget.setPointerCapture(i.pointerId);let t={x:i.clientX,y:i.clientY,start:[i.clientX,i.clientY],held:!1};if(ti.set(i.pointerId,t),ti.size>1)for(let e of ti.values())e.held=!0}function Gg(i){let t=ti.get(i.pointerId);if(!t||Me)return;let e=i.clientX,n=i.clientY;if(!(!t.held&&In([e,n],t.start)<6)){if(t.held=!0,ti.size===2){let r=[...ti.values()].find(o=>o!==t),s=[r.x,r.y];de.changeZoom(In([e,n],s)/Math.max(1,In([t.x,t.y],s)))}else de.drag(e-t.x,n-t.y);t.x=e,t.y=n,Bn=!0,Is=!1}}for(let i of[Qr,Ir])i.onpointerdown=t=>{t.target.closest("button")||Ng(t)},i.onpointermove=Gg,i.onpointercancel=t=>ti.delete(t.pointerId),i.onpointerup=t=>{let e=ti.get(t.pointerId);ti.delete(t.pointerId),e&&!e.held&&zg(t)};Qr.onwheel=i=>{i.preventDefault(),de.changeZoom(Math.exp(-i.deltaY*.001),i.clientX,i.clientY),Bn=!0};var Gf=0,Hf=-1,qi=0;function Xf(i){requestAnimationFrame(Xf);let t=Math.min(.15,(i-Gf)/1e3);t<1/36&&!Bn||(Gf=i,!(fe.open||$n||document.hidden)&&(qi+=t,Sg(t),$t.clearRect(0,0,Tn,Dn),Me?Ig(qi):((Bn||!de.software&&qi-Hf>1/25)&&(de.render(qi),Hf=qi,Bn&&Ah()),Fg(qi),(Bn||Cn||qi%1<t)&&gh(Gt("#mini"),!0)),Bn=!1))}function jf(){de=Uf(Qr),Og(),ch(),gh(Gt("#mini"),!0),Qr.addEventListener("webglcontextlost",i=>{i.preventDefault(),Gt("#loading p").textContent="\u753B\u9762\u5DF2\u6682\u505C\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5",Gt("#loading").hidden=!1})}try{_g(),ch(),window.addEventListener("resize",ch),location.hash==="#town"?Oa("street"):(jf(),_s(),Gt("#loading").hidden=!0,ei("\u70B9\u5730\u9762\u884C\u8D70\u3000\u62D6\u52A8\u770B\u5730\u56FE")),Xf(performance.now())}catch(i){Gt("#loading p").textContent="\u8F7D\u5165\u5931\u8D25\uFF0C\u8BF7\u542F\u7528 WebGL 2 \u540E\u91CD\u8BD5",console.error(i)}})();
