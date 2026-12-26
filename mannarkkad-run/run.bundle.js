(()=>{var um=(e,t)=>()=>(e&&(t=e(e=0)),t);function wi(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Kt[e&255]+Kt[e>>8&255]+Kt[e>>16&255]+Kt[e>>24&255]+"-"+Kt[t&255]+Kt[t>>8&255]+"-"+Kt[t>>16&15|64]+Kt[t>>24&255]+"-"+Kt[i&63|128]+Kt[i>>8&255]+"-"+Kt[i>>16&255]+Kt[i>>24&255]+Kt[r&255]+Kt[r>>8&255]+Kt[r>>16&255]+Kt[r>>24&255]).toLowerCase()}function $e(e,t,i){return Math.max(t,Math.min(i,e))}function eh(e,t){return(e%t+t)%t}function eg(e,t,i,r,n){return r+(e-t)*(n-r)/(i-t)}function tg(e,t,i){return e!==t?(i-e)/(t-e):0}function za(e,t,i){return(1-i)*e+i*t}function ig(e,t,i,r){return za(e,t,1-Math.exp(-i*r))}function rg(e,t=1){return t-Math.abs(eh(e,t*2)-t)}function ng(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*(3-2*e))}function ag(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*e*(e*(e*6-15)+10))}function sg(e,t){return e+Math.floor(Math.random()*(t-e+1))}function og(e,t){return e+Math.random()*(t-e)}function lg(e){return e*(.5-Math.random())}function cg(e){e!==void 0&&(Yu=e);let t=Yu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function hg(e){return e*Kn}function ug(e){return e*na}function dg(e){return(e&e-1)===0&&e!==0}function pg(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function fg(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function mg(e,t,i,r,n){let a=Math.cos,s=Math.sin,o=a(i/2),l=s(i/2),c=a((t+r)/2),h=s((t+r)/2),u=a((t-r)/2),d=s((t-r)/2),p=a((r-t)/2),v=s((r-t)/2);switch(n){case"XYX":e.set(o*h,l*u,l*d,o*c);break;case"YZY":e.set(l*d,o*h,l*u,o*c);break;case"ZXZ":e.set(l*u,l*d,o*h,o*c);break;case"XZX":e.set(o*h,l*v,l*p,o*c);break;case"YXY":e.set(l*p,o*h,l*v,o*c);break;case"ZYZ":e.set(l*v,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Bi(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function mt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}function bp(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Za(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function gg(){let e=Za("canvas");return e.style.display="block",e}function Ja(e){e in Ju||(Ju[e]=!0,console.warn(e))}function vg(e,t,i){return new Promise(function(r,n){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:n();break;case e.TIMEOUT_EXPIRED:setTimeout(a,i);break;default:r()}}setTimeout(a,i)})}function xg(){let e={enabled:!0,workingColorSpace:ei,spaces:{},convert:function(n,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===vt&&(n.r=br(n.r),n.g=br(n.g),n.b=br(n.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===vt&&(n.r=$n(n.r),n.g=$n(n.g),n.b=$n(n.b))),n},workingToColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},colorSpaceToWorking:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===kr?yo:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,s){return n.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,a){return Ja("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(n,a)},toWorkingColorSpace:function(n,a){return Ja("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(n,a)}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ei]:{primaries:t,whitePoint:r,transfer:yo,toXYZ:Ku,fromXYZ:$u,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:t,whitePoint:r,transfer:vt,toXYZ:Ku,fromXYZ:$u,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),e}function br(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function $n(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}function vl(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?yg.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function yl(e,t,i,r,n){for(let a=0,s=e.length-3;a<=s;a+=3){$r.fromArray(e,a);let o=n.x*Math.abs($r.x)+n.y*Math.abs($r.y)+n.z*Math.abs($r.z),l=t.dot($r),c=i.dot($r),h=r.dot($r);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function Ll(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}function Lg(){let e=new ArrayBuffer(4),t=new Float32Array(e),i=new Uint32Array(e),r=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(r[l]=0,r[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(r[l]=1024>>-c-14,r[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(r[l]=c+15<<10,r[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(r[l]=31744,r[l|256]=64512,n[l]=24,n[l|256]=24):(r[l]=31744,r[l|256]=64512,n[l]=13,n[l|256]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(c&8388608);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:i,baseTable:r,shiftTable:n,mantissaTable:a,exponentTable:s,offsetTable:o}}function Ug(e,t,i,r,n,a,s,o){let l;if(t.side===Ft?l=r.intersectTriangle(s,a,n,!0,o):l=r.intersectTriangle(n,a,s,t.side===er,o),l===null)return null;js.copy(o),js.applyMatrix4(e.matrixWorld);let c=i.ray.origin.distanceTo(js);return c<i.near||c>i.far?null:{distance:c,point:js.clone(),object:e}}function qs(e,t,i,r,n,a,s,o,l,c){e.getVertexPosition(o,Gs),e.getVertexPosition(l,Vs),e.getVertexPosition(c,Ws);let h=Ug(e,t,i,r,Gs,Vs,Ws,cd);if(h){let u=new E;Xn.getBarycoord(cd,Gs,Vs,Ws,u),n&&(h.uv=Xn.getInterpolatedAttribute(n,o,l,c,u,new ee)),a&&(h.uv1=Xn.getInterpolatedAttribute(a,o,l,c,u,new ee)),s&&(h.normal=Xn.getInterpolatedAttribute(s,o,l,c,u,new E),h.normal.dot(r.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new E,materialIndex:0};Xn.getNormal(Gs,Vs,Ws,d.normal),h.face=d,h.barycoord=u}return h}function aa(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let n=e[i][r];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=n.clone():Array.isArray(n)?t[i][r]=n.slice():t[i][r]=n}}return t}function si(e){let t={};for(let i=0;i<e.length;i++){let r=aa(e[i]);for(let n in r)t[n]=r[n]}return t}function Og(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function Ip(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:lt.workingColorSpace}function $s(e,t,i,r,n,a,s){let o=e.geometry.attributes.position;if(bo.fromBufferAttribute(o,n),Mo.fromBufferAttribute(o,a),i.distanceSqToSegment(bo,Mo,Bl,bd)>r)return;Bl.applyMatrix4(e.matrixWorld);let l=t.ray.origin.distanceTo(Bl);if(!(l<t.near||l>t.far))return{distance:l,point:bd.clone().applyMatrix4(e.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:e}}function Ed(e,t,i,r,n,a,s){let o=Hc.distanceSqToPoint(e);if(o<i){let l=new E;Hc.closestPointToPoint(e,l),l.applyMatrix4(r);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}function uh(){let e=0,t=0,i=0,r=0;function n(a,s,o,l){e=a,t=o,i=-3*a+3*s-2*o-l,r=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){n(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,u){let d=(s-a)/c-(o-a)/(c+h)+(o-s)/h,p=(o-s)/h-(l-s)/(h+u)+(l-o)/u;d*=h,p*=h,n(s,o,d,p)},calc:function(a){let s=a*a,o=s*a;return e+t*a+i*s+r*o}}}function wd(e,t,i,r,n){let a=(r-t)*.5,s=(n-i)*.5,o=e*e,l=e*o;return(2*i-2*r+a+s)*l+(-3*i+3*r-2*a-s)*o+a*e+i}function tv(e,t){let i=1-e;return i*i*t}function iv(e,t){return 2*(1-e)*e*t}function rv(e,t){return e*e*t}function Ga(e,t,i,r){return tv(e,t)+iv(e,i)+rv(e,r)}function nv(e,t){let i=1-e;return i*i*i*t}function av(e,t){let i=1-e;return 3*i*i*e*t}function sv(e,t){return 3*(1-e)*e*e*t}function ov(e,t){return e*e*e*t}function Va(e,t,i,r,n){return nv(e,t)+av(e,i)+sv(e,r)+ov(e,n)}function uv(e,t,i=2){let r=t&&t.length,n=r?t[0]*i:e.length,a=Qp(e,0,n,i,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c;if(r&&(a=gv(e,t,a,i)),e.length>80*i){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=i;d<n;d+=i){let p=e[d],v=e[d+1];p<o&&(o=p),v<l&&(l=v),p>h&&(h=p),v>u&&(u=v)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return $a(a,s,i,o,l,c,0),s}function Qp(e,t,i,r,n){let a;if(n===Av(e,t,i,r)>0)for(let s=t;s<i;s+=r)a=Rd(s/r|0,e[s],e[s+1],a);else for(let s=i-r;s>=t;s-=r)a=Rd(s/r|0,e[s],e[s+1],a);return a&&sa(a,a.next)&&(es(a),a=a.next),a}function hn(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(sa(i,i.next)||Dt(i.prev,i,i.next)===0)){if(es(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function $a(e,t,i,r,n,a,s){if(!e)return;!s&&a&&bv(e,r,n,a);let o=e;for(;e.prev!==e.next;){let l=e.prev,c=e.next;if(a?pv(e,r,n,a):dv(e)){t.push(l.i,e.i,c.i),es(e),e=c.next,o=c.next;continue}if(e=c,e===o){s?s===1?(e=fv(hn(e),t),$a(e,t,i,r,n,a,2)):s===2&&mv(e,t,i,r,n,a):$a(hn(e),t,i,r,n,a,1);break}}}function dv(e){let t=e.prev,i=e,r=e.next;if(Dt(t,i,r)>=0)return!1;let n=t.x,a=i.x,s=r.x,o=t.y,l=i.y,c=r.y,h=Math.min(n,a,s),u=Math.min(o,l,c),d=Math.max(n,a,s),p=Math.max(o,l,c),v=r.next;for(;v!==t;){if(v.x>=h&&v.x<=d&&v.y>=u&&v.y<=p&&ka(n,o,a,l,s,c,v.x,v.y)&&Dt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function pv(e,t,i,r){let n=e.prev,a=e,s=e.next;if(Dt(n,a,s)>=0)return!1;let o=n.x,l=a.x,c=s.x,h=n.y,u=a.y,d=s.y,p=Math.min(o,l,c),v=Math.min(h,u,d),g=Math.max(o,l,c),m=Math.max(h,u,d),f=zc(p,v,t,i,r),y=zc(g,m,t,i,r),x=e.prevZ,_=e.nextZ;for(;x&&x.z>=f&&_&&_.z<=y;){if(x.x>=p&&x.x<=g&&x.y>=v&&x.y<=m&&x!==n&&x!==s&&ka(o,h,l,u,c,d,x.x,x.y)&&Dt(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=p&&_.x<=g&&_.y>=v&&_.y<=m&&_!==n&&_!==s&&ka(o,h,l,u,c,d,_.x,_.y)&&Dt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=f;){if(x.x>=p&&x.x<=g&&x.y>=v&&x.y<=m&&x!==n&&x!==s&&ka(o,h,l,u,c,d,x.x,x.y)&&Dt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=y;){if(_.x>=p&&_.x<=g&&_.y>=v&&_.y<=m&&_!==n&&_!==s&&ka(o,h,l,u,c,d,_.x,_.y)&&Dt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function fv(e,t){let i=e;do{let r=i.prev,n=i.next.next;!sa(r,n)&&tf(r,i,i.next,n)&&Qa(r,n)&&Qa(n,r)&&(t.push(r.i,i.i,n.i),es(i),es(i.next),i=e=n),i=i.next}while(i!==e);return hn(i)}function mv(e,t,i,r,n,a){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Tv(s,o)){let l=rf(s,o);s=hn(s,s.next),l=hn(l,l.next),$a(s,t,i,r,n,a,0),$a(l,t,i,r,n,a,0);return}o=o.next}s=s.next}while(s!==e)}function gv(e,t,i,r){let n=[];for(let a=0,s=t.length;a<s;a++){let o=t[a]*r,l=a<s-1?t[a+1]*r:e.length,c=Qp(e,o,l,r,!1);c===c.next&&(c.steiner=!0),n.push(Sv(c))}n.sort(vv);for(let a=0;a<n.length;a++)i=xv(n[a],i);return i}function vv(e,t){let i=e.x-t.x;if(i===0&&(i=e.y-t.y,i===0)){let r=(e.next.y-e.y)/(e.next.x-e.x),n=(t.next.y-t.y)/(t.next.x-t.x);i=r-n}return i}function xv(e,t){let i=yv(e,t);if(!i)return t;let r=rf(i,e);return hn(r,r.next),hn(i,i.next)}function yv(e,t){let i=t,r=e.x,n=e.y,a=-1/0,s;if(sa(e,i))return i;do{if(sa(e,i.next))return i.next;if(n<=i.y&&n>=i.next.y&&i.next.y!==i.y){let u=i.x+(n-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(u<=r&&u>a&&(a=u,s=i.x<i.next.x?i:i.next,u===r))return s}i=i.next}while(i!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0;i=s;do{if(r>=i.x&&i.x>=l&&r!==i.x&&ef(n<c?r:a,n,l,c,n<c?a:r,n,i.x,i.y)){let u=Math.abs(n-i.y)/(r-i.x);Qa(i,e)&&(u<h||u===h&&(i.x>s.x||i.x===s.x&&_v(s,i)))&&(s=i,h=u)}i=i.next}while(i!==o);return s}function _v(e,t){return Dt(e.prev,e,t.prev)<0&&Dt(t.next,e,e.next)<0}function bv(e,t,i,r){let n=e;do n.z===0&&(n.z=zc(n.x,n.y,t,i,r)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==e);n.prevZ.nextZ=null,n.prevZ=null,Mv(n)}function Mv(e){let t,i=1;do{let r=e,n;e=null;let a=null;for(t=0;r;){t++;let s=r,o=0;for(let c=0;c<i&&(o++,s=s.nextZ,!!s);c++);let l=i;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||r.z<=s.z)?(n=r,r=r.nextZ,o--):(n=s,s=s.nextZ,l--),a?a.nextZ=n:e=n,n.prevZ=a,a=n;r=s}a.nextZ=null,i*=2}while(t>1);return e}function zc(e,t,i,r,n){return e=(e-i)*n|0,t=(t-r)*n|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Sv(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function ef(e,t,i,r,n,a,s,o){return(n-s)*(t-o)>=(e-s)*(a-o)&&(e-s)*(r-o)>=(i-s)*(t-o)&&(i-s)*(a-o)>=(n-s)*(r-o)}function ka(e,t,i,r,n,a,s,o){return!(e===s&&t===o)&&ef(e,t,i,r,n,a,s,o)}function Tv(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Ev(e,t)&&(Qa(e,t)&&Qa(t,e)&&wv(e,t)&&(Dt(e.prev,e,t.prev)||Dt(e,t.prev,t))||sa(e,t)&&Dt(e.prev,e,e.next)>0&&Dt(t.prev,t,t.next)>0)}function Dt(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function sa(e,t){return e.x===t.x&&e.y===t.y}function tf(e,t,i,r){let n=so(Dt(e,t,i)),a=so(Dt(e,t,r)),s=so(Dt(i,r,e)),o=so(Dt(i,r,t));return!!(n!==a&&s!==o||n===0&&ao(e,i,t)||a===0&&ao(e,r,t)||s===0&&ao(i,e,r)||o===0&&ao(i,t,r))}function ao(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function so(e){return e>0?1:e<0?-1:0}function Ev(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&tf(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function Qa(e,t){return Dt(e.prev,e,e.next)<0?Dt(e,t,e.next)>=0&&Dt(e,e.prev,t)>=0:Dt(e,t,e.prev)<0||Dt(e,e.next,t)<0}function wv(e,t){let i=e,r=!1,n=(e.x+t.x)/2,a=(e.y+t.y)/2;do i.y>a!=i.next.y>a&&i.next.y!==i.y&&n<(i.next.x-i.x)*(a-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function rf(e,t){let i=Gc(e.i,e.x,e.y),r=Gc(t.i,t.x,t.y),n=e.next,a=t.prev;return e.next=t,t.prev=e,i.next=n,n.prev=i,r.next=i,i.prev=r,a.next=r,r.prev=a,r}function Rd(e,t,i,r){let n=Gc(e,t,i);return r?(n.next=r.next,n.prev=r,r.next.prev=n,r.next=n):(n.prev=n,n.next=n),n}function es(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Gc(e,t,i){return{i:e,x:t,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Av(e,t,i,r){let n=0;for(let a=t,s=i-r;a<i;a+=r)n+=(e[s]-e[a])*(e[a+1]+e[s+1]),s=a;return n}function Cd(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Id(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}function Iv(e,t,i){if(i.shapes=[],Array.isArray(e))for(let r=0,n=e.length;r<n;r++){let a=e[r];i.shapes.push(a.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}function Nv(e,t){if(t.shapes=[],Array.isArray(e))for(let i=0,r=e.length;i<r;i++){let n=e[i];t.shapes.push(n.uuid)}else t.shapes.push(e.uuid);return t}function Pd(e,t,i){let r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,n=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return i.has(r)===!0||i.has(n)===!0?!1:(i.add(r),i.add(n),!0)}function oo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function zv(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Gv(e){function t(n,a){return e[n]-e[a]}let i=e.length,r=new Array(i);for(let n=0;n!==i;++n)r[n]=n;return r.sort(t),r}function Ld(e,t,i){let r=e.length,n=new e.constructor(r);for(let a=0,s=0;s!==r;++a){let o=i[a]*t;for(let l=0;l!==t;++l)n[s++]=e[o+l]}return n}function yf(e,t,i,r){let n=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[n++];if(a===void 0)return;let s=a[r];if(s!==void 0)if(Array.isArray(s))do s=a[r],s!==void 0&&(t.push(a.time),i.push(...s)),a=e[n++];while(a!==void 0);else if(s.toArray!==void 0)do s=a[r],s!==void 0&&(t.push(a.time),s.toArray(i,i.length)),a=e[n++];while(a!==void 0);else do s=a[r],s!==void 0&&(t.push(a.time),i.push(s)),a=e[n++];while(a!==void 0)}function qv(e){switch(e.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return un;case"vector":case"vector2":case"vector3":case"vector4":return Sr;case"color":return _f;case"quaternion":return sr;case"bool":case"boolean":return da;case"string":return pa}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+e)}function Yv(e){if(e.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=qv(e.type);if(e.times===void 0){let i=[],r=[];yf(e.keys,i,r,"value"),e.times=i,e.values=r}return t.parse!==void 0?t.parse(e):new t(e.name,e.times,e.values,e.interpolation)}function Od(e,t,i,r){let n=dx(r);switch(i){case up:return e*t;case Jc:return e*t/n.components*n.byteLength;case Kc:return e*t/n.components*n.byteLength;case pp:return e*t*2/n.components*n.byteLength;case $c:return e*t*2/n.components*n.byteLength;case dp:return e*t*3/n.components*n.byteLength;case pi:return e*t*4/n.components*n.byteLength;case Qc:return e*t*4/n.components*n.byteLength;case uo:case po:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fo:case mo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case uc:case pc:return Math.max(e,16)*Math.max(t,8)/4;case hc:case dc:return Math.max(e,8)*Math.max(t,8)/2;case fc:case mc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case gc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case vc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case xc:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case yc:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _c:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case bc:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ec:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case wc:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Rc:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Cc:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ic:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Pc:case Lc:case Dc:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Nc:case Uc:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Oc:case Fc:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function dx(e){switch(e){case tr:case op:return{byteLength:1,components:1};case Xa:case lp:case oa:return{byteLength:2,components:1};case Yc:case Zc:return{byteLength:2,components:4};case cn:case qc:case Hi:return{byteLength:4,components:1};case cp:case hp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}function wf(){let e=null,t=!1,i=null,r=null;function n(a,s){i(a,s),r=e.requestAnimationFrame(n)}return{start:function(){t!==!0&&i!==null&&(r=e.requestAnimationFrame(n),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(a){i=a},setContext:function(a){e=a}}}function px(e){let t=new WeakMap;function i(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=e.SHORT;else if(c instanceof Uint32Array)p=e.UNSIGNED_INT;else if(c instanceof Int32Array)p=e.INT;else if(c instanceof Int8Array)p=e.BYTE;else if(c instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function r(o,l,c){let h=l.array,u=l.updateRanges;if(e.bindBuffer(c,o),u.length===0)e.bufferSubData(c,0,h);else{u.sort((p,v)=>p.start-v.start);let d=0;for(let p=1;p<u.length;p++){let v=u[d],g=u[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,v=u.length;p<v;p++){let g=u[p];e.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,i(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,o,l),c.version=o.version}}return{get:n,remove:a,update:s}}function Y1(e,t,i,r,n,a,s){let o=new Se(0),l=a===!0?0:1,c,h,u=null,d=0,p=null;function v(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?i:t).get(_)),_}function g(x){let _=!1,A=v(x);A===null?f(o,l):A&&A.isColor&&(f(A,1),_=!0);let w=e.xr.getEnvironmentBlendMode();w==="additive"?r.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,s),(e.autoClear||_)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(x,_){let A=v(_);A&&(A.isCubeTexture||A.mapping===Eo)?(h===void 0&&(h=new ut(new dn(1,1,1),new rr({name:"BackgroundCubeMaterial",uniforms:aa($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),tn.copy(_.backgroundRotation),tn.x*=-1,tn.y*=-1,tn.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(tn.y*=-1,tn.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(q1.makeRotationFromEuler(tn)),h.material.toneMapped=lt.getTransfer(A.colorSpace)!==vt,(u!==A||d!==A.version||p!==e.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,p=e.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new ut(new Er(2,2),new rr({name:"BackgroundMaterial",uniforms:aa($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=lt.getTransfer(A.colorSpace)!==vt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,p=e.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function f(x,_){x.getRGB(lo,Ip(e)),r.buffers.color.setClear(lo.r,lo.g,lo.b,_,s)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),l=_,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,f(o,l)},render:g,addToRenderList:m,dispose:y}}function Z1(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},n=d(null),a=n,s=!1;function o(M,I,F,z,k){let Y=!1,V=u(z,F,I);a!==V&&(a=V,c(a.object)),Y=p(M,z,F,k),Y&&v(M,z,F,k),k!==null&&t.update(k,e.ELEMENT_ARRAY_BUFFER),(Y||s)&&(s=!1,_(M,I,F,z),k!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return e.createVertexArray()}function c(M){return e.bindVertexArray(M)}function h(M){return e.deleteVertexArray(M)}function u(M,I,F){let z=F.wireframe===!0,k=r[M.id];k===void 0&&(k={},r[M.id]=k);let Y=k[I.id];Y===void 0&&(Y={},k[I.id]=Y);let V=Y[z];return V===void 0&&(V=d(l()),Y[z]=V),V}function d(M){let I=[],F=[],z=[];for(let k=0;k<i;k++)I[k]=0,F[k]=0,z[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:z,object:M,attributes:{},index:null}}function p(M,I,F,z){let k=a.attributes,Y=I.attributes,V=0,re=F.getAttributes();for(let W in re)if(re[W].location>=0){let ce=k[W],xe=Y[W];if(xe===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(xe=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(xe=M.instanceColor)),ce===void 0||ce.attribute!==xe||xe&&ce.data!==xe.data)return!0;V++}return a.attributesNum!==V||a.index!==z}function v(M,I,F,z){let k={},Y=I.attributes,V=0,re=F.getAttributes();for(let W in re)if(re[W].location>=0){let ce=Y[W];ce===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(ce=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(ce=M.instanceColor));let xe={};xe.attribute=ce,ce&&ce.data&&(xe.data=ce.data),k[W]=xe,V++}a.attributes=k,a.attributesNum=V,a.index=z}function g(){let M=a.newAttributes;for(let I=0,F=M.length;I<F;I++)M[I]=0}function m(M){f(M,0)}function f(M,I){let F=a.newAttributes,z=a.enabledAttributes,k=a.attributeDivisors;F[M]=1,z[M]===0&&(e.enableVertexAttribArray(M),z[M]=1),k[M]!==I&&(e.vertexAttribDivisor(M,I),k[M]=I)}function y(){let M=a.newAttributes,I=a.enabledAttributes;for(let F=0,z=I.length;F<z;F++)I[F]!==M[F]&&(e.disableVertexAttribArray(F),I[F]=0)}function x(M,I,F,z,k,Y,V){V===!0?e.vertexAttribIPointer(M,I,F,k,Y):e.vertexAttribPointer(M,I,F,z,k,Y)}function _(M,I,F,z){g();let k=z.attributes,Y=F.getAttributes(),V=I.defaultAttributeValues;for(let re in Y){let W=Y[re];if(W.location>=0){let ce=k[re];if(ce===void 0&&(re==="instanceMatrix"&&M.instanceMatrix&&(ce=M.instanceMatrix),re==="instanceColor"&&M.instanceColor&&(ce=M.instanceColor)),ce!==void 0){let xe=ce.normalized,ze=ce.itemSize,Xe=t.get(ce);if(Xe===void 0)continue;let ft=Xe.buffer,ct=Xe.type,q=Xe.bytesPerElement,pe=ct===e.INT||ct===e.UNSIGNED_INT||ce.gpuType===qc;if(ce.isInterleavedBufferAttribute){let me=ce.data,Te=me.stride,Fe=ce.offset;if(me.isInstancedInterleavedBuffer){for(let Re=0;Re<W.locationSize;Re++)f(W.location+Re,me.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Re=0;Re<W.locationSize;Re++)m(W.location+Re);e.bindBuffer(e.ARRAY_BUFFER,ft);for(let Re=0;Re<W.locationSize;Re++)x(W.location+Re,ze/W.locationSize,ct,xe,Te*q,(Fe+ze/W.locationSize*Re)*q,pe)}else{if(ce.isInstancedBufferAttribute){for(let me=0;me<W.locationSize;me++)f(W.location+me,ce.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let me=0;me<W.locationSize;me++)m(W.location+me);e.bindBuffer(e.ARRAY_BUFFER,ft);for(let me=0;me<W.locationSize;me++)x(W.location+me,ze/W.locationSize,ct,xe,ze*q,ze/W.locationSize*me*q,pe)}}else if(V!==void 0){let xe=V[re];if(xe!==void 0)switch(xe.length){case 2:e.vertexAttrib2fv(W.location,xe);break;case 3:e.vertexAttrib3fv(W.location,xe);break;case 4:e.vertexAttrib4fv(W.location,xe);break;default:e.vertexAttrib1fv(W.location,xe)}}}}y()}function A(){L();for(let M in r){let I=r[M];for(let F in I){let z=I[F];for(let k in z)h(z[k].object),delete z[k];delete I[F]}delete r[M]}}function w(M){if(r[M.id]===void 0)return;let I=r[M.id];for(let F in I){let z=I[F];for(let k in z)h(z[k].object),delete z[k];delete I[F]}delete r[M.id]}function R(M){for(let I in r){let F=r[I];if(F[M.id]===void 0)continue;let z=F[M.id];for(let k in z)h(z[k].object),delete z[k];delete F[M.id]}}function L(){S(),s=!0,a!==n&&(a=n,c(a.object))}function S(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:L,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function J1(e,t,i){let r;function n(c){r=c}function a(c,h){e.drawArrays(r,c,h),i.update(h,r,1)}function s(c,h,u){u!==0&&(e.drawArraysInstanced(r,c,h,u),i.update(h,r,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];i.update(d,r,1)}function l(c,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<c.length;v++)s(c[v],h[v],d[v]);else{p.multiDrawArraysInstancedWEBGL(r,c,0,h,0,d,0,u);let v=0;for(let g=0;g<u;g++)v+=h[g]*d[g];i.update(v,r,1)}}this.setMode=n,this.render=a,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function K1(e,t,i,r){let n;function a(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");n=e.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(R){return!(R!==pi&&r.convert(R)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let L=R===oa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==tr&&r.convert(R)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Hi&&!L)}function l(R){if(R==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=i.precision!==void 0?i.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=i.logarithmicDepthBuffer===!0,d=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),x=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),A=v>0,w=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:A,maxSamples:w}}function $1(e){let t=this,i=null,r=0,n=!1,a=!1,s=new nn,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||r!==0||n;return n=d,r=u.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){i=h(u,d,0)},this.setState=function(u,d,p){let v=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,f=e.get(u);if(!n||v===null||v.length===0||a&&!m)a?h(null):c();else{let y=a?0:r,x=y*4,_=f.clippingState||null;l.value=_,_=h(v,d,x,p);for(let A=0;A!==x;++A)_[A]=i[A];f.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function h(u,d,p,v){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,v!==!0||m===null){let f=p+g*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let x=0,_=p;x!==g;++x,_+=4)s.copy(u[x]).applyMatrix4(y,o),s.normal.toArray(m,_),m[_+3]=s.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Q1(e){let t=new WeakMap;function i(s,o){return o===lc?s.mapping=ea:o===cc&&(s.mapping=ta),s}function r(s){if(s&&s.isTexture){let o=s.mapping;if(o===lc||o===cc)if(t.has(s)){let l=t.get(s).texture;return i(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let c=new zg(l.height);return c.fromEquirectangularTexture(e,s),t.set(s,c),s.addEventListener("dispose",n),i(c.texture,s.mapping)}else return null}}return s}function n(s){let o=s.target;o.removeEventListener("dispose",n);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}function t_(e){let t=[],i=[],r=[],n=e,a=e-Zn+1+Fd.length;for(let s=0;s<a;s++){let o=Math.pow(2,n);i.push(o);let l=1/o;s>e-Zn?l=Fd[s-e+Zn-1]:s===0&&(l=0),r.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,v=6,g=3,m=2,f=1,y=new Float32Array(g*v*p),x=new Float32Array(m*v*p),_=new Float32Array(f*v*p);for(let w=0;w<p;w++){let R=w%3*2/3-1,L=w>2?0:-1,S=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];y.set(S,g*v*w),x.set(d,m*v*w);let M=[w,w,w,w,w,w];_.set(M,f*v*w)}let A=new xt;A.setAttribute("position",new wt(y,g)),A.setAttribute("uv",new wt(x,m)),A.setAttribute("faceIndex",new wt(_,f)),t.push(A),n>Zn&&n--}return{lodPlanes:t,sizeLods:i,sigmas:r}}function Hd(e,t,i){let r=new zr(e,t,i);return r.texture.mapping=Eo,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function co(e,t,i,r,n){e.viewport.set(t,i,r,n),e.scissor.set(t,i,r,n)}function i_(e,t,i){let r=new Float32Array(on),n=new E(0,1,0);return new rr({name:"SphericalGaussianBlur",defines:{n:on,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:gh(),fragmentShader:`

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
		`,blending:Br,depthTest:!1,depthWrite:!1})}function zd(){return new rr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gh(),fragmentShader:`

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
		`,blending:Br,depthTest:!1,depthWrite:!1})}function Gd(){return new rr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Br,depthTest:!1,depthWrite:!1})}function gh(){return`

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
	`}function r_(e){let t=new WeakMap,i=null;function r(o){if(o&&o.isTexture){let l=o.mapping,c=l===lc||l===cc,h=l===ea||l===ta;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return i===null&&(i=new Vc(e)),u=c?i.fromEquirectangular(o,u):i.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&n(p)?(i===null&&(i=new Vc(e)),u=c?i.fromEquirectangular(o):i.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",a),u.texture):null}}}return o}function n(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function s(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:s}}function n_(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let n;switch(r){case"WEBGL_depth_texture":n=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=e.getExtension(r)}return t[r]=n,n}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let n=i(r);return n===null&&Ja("THREE.WebGLRenderer: "+r+" extension not supported."),n}}}function a_(e,t,i,r){let n={},a=new WeakMap;function s(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let v in d.attributes)t.remove(d.attributes[v]);d.removeEventListener("dispose",s),delete n[d.id];let p=a.get(d);p&&(t.remove(p),a.delete(d)),r.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,i.memory.geometries--}function o(u,d){return n[d.id]===!0||(d.addEventListener("dispose",s),n[d.id]=!0,i.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)t.update(d[p],e.ARRAY_BUFFER)}function c(u){let d=[],p=u.index,v=u.attributes.position,g=0;if(p!==null){let y=p.array;g=p.version;for(let x=0,_=y.length;x<_;x+=3){let A=y[x+0],w=y[x+1],R=y[x+2];d.push(A,w,w,R,R,A)}}else if(v!==void 0){let y=v.array;g=v.version;for(let x=0,_=y.length/3-1;x<_;x+=3){let A=x+0,w=x+1,R=x+2;d.push(A,w,w,R,R,A)}}else return;let m=new(bp(d)?Ap:ih)(d,1);m.version=g;let f=a.get(u);f&&t.remove(f),a.set(u,m)}function h(u){let d=a.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return a.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function s_(e,t,i){let r;function n(d){r=d}let a,s;function o(d){a=d.type,s=d.bytesPerElement}function l(d,p){e.drawElements(r,p,a,d*s),i.update(p,r,1)}function c(d,p,v){v!==0&&(e.drawElementsInstanced(r,p,a,d*s,v),i.update(p,r,v))}function h(d,p,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,p,0,a,d,0,v);let g=0;for(let m=0;m<v;m++)g+=p[m];i.update(g,r,1)}function u(d,p,v,g){if(v===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/s,p[f],g[f]);else{m.multiDrawElementsInstancedWEBGL(r,p,0,a,d,0,g,0,v);let f=0;for(let y=0;y<v;y++)f+=p[y]*g[y];i.update(f,r,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function o_(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(a,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(a/3);break;case e.LINES:i.lines+=o*(a/2);break;case e.LINE_STRIP:i.lines+=o*(a-1);break;case e.LINE_LOOP:i.lines+=o*a;break;case e.POINTS:i.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function n(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:n,update:r}}function l_(e,t,i){let r=new WeakMap,n=new dt;function a(s,o,l){let c=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=r.get(o);if(d===void 0||d.count!==u){let p=function(){L.dispose(),r.delete(o),o.removeEventListener("dispose",p)};d!==void 0&&d.texture.dispose();let v=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;v===!0&&(_=1),g===!0&&(_=2),m===!0&&(_=3);let A=o.attributes.position.count*_,w=1;A>t.maxTextureSize&&(w=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let R=new Float32Array(A*w*4*u),L=new Sp(R,A,w,u);L.type=Hi,L.needsUpdate=!0;let S=_*4;for(let M=0;M<u;M++){let I=f[M],F=y[M],z=x[M],k=A*w*4*M;for(let Y=0;Y<I.count;Y++){let V=Y*S;v===!0&&(n.fromBufferAttribute(I,Y),R[k+V+0]=n.x,R[k+V+1]=n.y,R[k+V+2]=n.z,R[k+V+3]=0),g===!0&&(n.fromBufferAttribute(F,Y),R[k+V+4]=n.x,R[k+V+5]=n.y,R[k+V+6]=n.z,R[k+V+7]=0),m===!0&&(n.fromBufferAttribute(z,Y),R[k+V+8]=n.x,R[k+V+9]=n.y,R[k+V+10]=n.z,R[k+V+11]=z.itemSize===4?n.w:1)}}d={count:u,texture:L,size:new ee(A,w)},r.set(o,d),o.addEventListener("dispose",p)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];let v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:a}}function c_(e,t,i,r){let n=new WeakMap;function a(l){let c=r.render.frame,h=l.geometry,u=t.get(l,h);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(i.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&i.update(l.instanceColor,e.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return u}function s(){n=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),i.remove(c.instanceMatrix),c.instanceColor!==null&&i.remove(c.instanceColor)}return{update:a,dispose:s}}function ma(e,t,i){let r=e[0];if(r<=0||r>0)return e;let n=t*i,a=Wd[n];if(a===void 0&&(a=new Float32Array(n),Wd[n]=a),t!==0){r.toArray(a,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(a,o)}return a}function zt(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function Gt(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function Go(e,t){let i=Xd[t];i===void 0&&(i=new Int32Array(t),Xd[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function h_(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function u_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(zt(i,t))return;e.uniform2fv(this.addr,t),Gt(i,t)}}function d_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(zt(i,t))return;e.uniform3fv(this.addr,t),Gt(i,t)}}function p_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(zt(i,t))return;e.uniform4fv(this.addr,t),Gt(i,t)}}function f_(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(zt(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),Gt(i,t)}else{if(zt(i,r))return;Yd.set(r),e.uniformMatrix2fv(this.addr,!1,Yd),Gt(i,r)}}function m_(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(zt(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),Gt(i,t)}else{if(zt(i,r))return;qd.set(r),e.uniformMatrix3fv(this.addr,!1,qd),Gt(i,r)}}function g_(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(zt(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),Gt(i,t)}else{if(zt(i,r))return;jd.set(r),e.uniformMatrix4fv(this.addr,!1,jd),Gt(i,r)}}function v_(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function x_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(zt(i,t))return;e.uniform2iv(this.addr,t),Gt(i,t)}}function y_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(zt(i,t))return;e.uniform3iv(this.addr,t),Gt(i,t)}}function __(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(zt(i,t))return;e.uniform4iv(this.addr,t),Gt(i,t)}}function b_(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function M_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(zt(i,t))return;e.uniform2uiv(this.addr,t),Gt(i,t)}}function S_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(zt(i,t))return;e.uniform3uiv(this.addr,t),Gt(i,t)}}function T_(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(zt(i,t))return;e.uniform4uiv(this.addr,t),Gt(i,t)}}function E_(e,t,i){let r=this.cache,n=i.allocateTextureUnit();r[0]!==n&&(e.uniform1i(this.addr,n),r[0]=n);let a;this.type===e.SAMPLER_2D_SHADOW?(Vd.compareFunction=mp,a=Vd):a=Af,i.setTexture2D(t||a,n)}function w_(e,t,i){let r=this.cache,n=i.allocateTextureUnit();r[0]!==n&&(e.uniform1i(this.addr,n),r[0]=n),i.setTexture3D(t||Cf,n)}function A_(e,t,i){let r=this.cache,n=i.allocateTextureUnit();r[0]!==n&&(e.uniform1i(this.addr,n),r[0]=n),i.setTextureCube(t||If,n)}function R_(e,t,i){let r=this.cache,n=i.allocateTextureUnit();r[0]!==n&&(e.uniform1i(this.addr,n),r[0]=n),i.setTexture2DArray(t||Rf,n)}function C_(e){switch(e){case 5126:return h_;case 35664:return u_;case 35665:return d_;case 35666:return p_;case 35674:return f_;case 35675:return m_;case 35676:return g_;case 5124:case 35670:return v_;case 35667:case 35671:return x_;case 35668:case 35672:return y_;case 35669:case 35673:return __;case 5125:return b_;case 36294:return M_;case 36295:return S_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return E_;case 35679:case 36299:case 36307:return w_;case 35680:case 36300:case 36308:case 36293:return A_;case 36289:case 36303:case 36311:case 36292:return R_}}function I_(e,t){e.uniform1fv(this.addr,t)}function P_(e,t){let i=ma(t,this.size,2);e.uniform2fv(this.addr,i)}function L_(e,t){let i=ma(t,this.size,3);e.uniform3fv(this.addr,i)}function D_(e,t){let i=ma(t,this.size,4);e.uniform4fv(this.addr,i)}function N_(e,t){let i=ma(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function U_(e,t){let i=ma(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function O_(e,t){let i=ma(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function F_(e,t){e.uniform1iv(this.addr,t)}function k_(e,t){e.uniform2iv(this.addr,t)}function B_(e,t){e.uniform3iv(this.addr,t)}function H_(e,t){e.uniform4iv(this.addr,t)}function z_(e,t){e.uniform1uiv(this.addr,t)}function G_(e,t){e.uniform2uiv(this.addr,t)}function V_(e,t){e.uniform3uiv(this.addr,t)}function W_(e,t){e.uniform4uiv(this.addr,t)}function X_(e,t,i){let r=this.cache,n=t.length,a=Go(i,n);zt(r,a)||(e.uniform1iv(this.addr,a),Gt(r,a));for(let s=0;s!==n;++s)i.setTexture2D(t[s]||Af,a[s])}function j_(e,t,i){let r=this.cache,n=t.length,a=Go(i,n);zt(r,a)||(e.uniform1iv(this.addr,a),Gt(r,a));for(let s=0;s!==n;++s)i.setTexture3D(t[s]||Cf,a[s])}function q_(e,t,i){let r=this.cache,n=t.length,a=Go(i,n);zt(r,a)||(e.uniform1iv(this.addr,a),Gt(r,a));for(let s=0;s!==n;++s)i.setTextureCube(t[s]||If,a[s])}function Y_(e,t,i){let r=this.cache,n=t.length,a=Go(i,n);zt(r,a)||(e.uniform1iv(this.addr,a),Gt(r,a));for(let s=0;s!==n;++s)i.setTexture2DArray(t[s]||Rf,a[s])}function Z_(e){switch(e){case 5126:return I_;case 35664:return P_;case 35665:return L_;case 35666:return D_;case 35674:return N_;case 35675:return U_;case 35676:return O_;case 5124:case 35670:return F_;case 35667:case 35671:return k_;case 35668:case 35672:return B_;case 35669:case 35673:return H_;case 5125:return z_;case 36294:return G_;case 36295:return V_;case 36296:return W_;case 35678:case 36198:case 36298:case 36306:case 35682:return X_;case 35679:case 36299:case 36307:return j_;case 35680:case 36300:case 36308:case 36293:return q_;case 36289:case 36303:case 36311:case 36292:return Y_}}function Zd(e,t){e.seq.push(t),e.map[t.id]=t}function Q_(e,t,i){let r=e.name,n=r.length;for($l.lastIndex=0;;){let a=$l.exec(r),s=$l.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===n){Zd(i,c===void 0?new J_(o,e,t):new K_(o,e,t));break}else{let h=i.map[o];h===void 0&&(h=new $_(o),Zd(i,h)),i=h}}}function Jd(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}function ib(e,t){let i=e.split(`
`),r=[],n=Math.max(t-6,0),a=Math.min(t+6,i.length);for(let s=n;s<a;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}function rb(e){lt._getMatrix(Kd,lt.workingColorSpace,e);let t=`mat3( ${Kd.elements.map(i=>i.toFixed(4))} )`;switch(lt.getTransfer(e)){case yo:return[t,"LinearTransferOETF"];case vt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function $d(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),n=(e.getShaderInfoLog(t)||"").trim();if(r&&n==="")return"";let a=/ERROR: 0:(\d+)/.exec(n);if(a){let s=parseInt(a[1]);return i.toUpperCase()+`

`+n+`

`+ib(e.getShaderSource(t),s)}else return n}function nb(e,t){let i=rb(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function ab(e,t){let i;switch(t){case Um:i="Linear";break;case Om:i="Reinhard";break;case Fm:i="Cineon";break;case km:i="ACESFilmic";break;case Hm:i="AgX";break;case zm:i="Neutral";break;case Bm:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}function sb(){lt.getLuminanceCoefficients(ho);let e=ho.x.toFixed(4),t=ho.y.toFixed(4),i=ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ob(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ba).join(`
`)}function lb(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function cb(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let n=0;n<r;n++){let a=e.getActiveAttrib(t,n),s=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),i[s]={type:a.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function Ba(e){return e!==""}function Qd(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ep(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Wc(e){return e.replace(hb,db)}function db(e,t){let i=Ke[t];if(i===void 0){let r=ub.get(t);if(r!==void 0)i=Ke[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return Wc(i)}function tp(e){return e.replace(pb,fb)}function fb(e,t,i,r){let n="";for(let a=parseInt(t);a<parseInt(i);a++)n+=r.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function ip(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function mb(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===To?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===fm?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===xr&&(t="SHADOWMAP_TYPE_VSM"),t}function gb(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case ea:case ta:t="ENVMAP_TYPE_CUBE";break;case Eo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function vb(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===ta&&(t="ENVMAP_MODE_REFRACTION"),t}function xb(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Xc:t="ENVMAP_BLENDING_MULTIPLY";break;case Dm:t="ENVMAP_BLENDING_MIX";break;case Nm:t="ENVMAP_BLENDING_ADD";break}return t}function yb(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function _b(e,t,i,r){let n=e.getContext(),a=i.defines,s=i.vertexShader,o=i.fragmentShader,l=mb(i),c=gb(i),h=vb(i),u=xb(i),d=yb(i),p=ob(i),v=lb(a),g=n.createProgram(),m,f,y=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(m=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v].filter(Ba).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v].filter(Ba).join(`
`),f.length>0&&(f+=`
`)):(m=[ip(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ba).join(`
`),f=[ip(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.envMap?"#define "+h:"",i.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Hr?"#define TONE_MAPPING":"",i.toneMapping!==Hr?Ke.tonemapping_pars_fragment:"",i.toneMapping!==Hr?ab("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,nb("linearToOutputTexel",i.outputColorSpace),sb(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Ba).join(`
`)),s=Wc(s),s=Qd(s,i),s=ep(s,i),o=Wc(o),o=Qd(o,i),o=ep(o,i),s=tp(s),o=tp(o),i.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",i.glslVersion===qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=y+m+s,_=y+f+o,A=Jd(n,n.VERTEX_SHADER,x),w=Jd(n,n.FRAGMENT_SHADER,_);n.attachShader(g,A),n.attachShader(g,w),i.index0AttributeName!==void 0?n.bindAttribLocation(g,0,i.index0AttributeName):i.morphTargets===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function R(I){if(e.debug.checkShaderErrors){let F=n.getProgramInfoLog(g)||"",z=n.getShaderInfoLog(A)||"",k=n.getShaderInfoLog(w)||"",Y=F.trim(),V=z.trim(),re=k.trim(),W=!0,ce=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(W=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(n,g,A,w);else{let xe=$d(n,A,"vertex"),ze=$d(n,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+Y+`
`+xe+`
`+ze)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(V===""||re==="")&&(ce=!1);ce&&(I.diagnostics={runnable:W,programLog:Y,vertexShader:{log:V,prefix:m},fragmentShader:{log:re,prefix:f}})}n.deleteShader(A),n.deleteShader(w),L=new xo(n,g),S=cb(n,g)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let M=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=n.getProgramParameter(g,eb)),M},this.destroy=function(){r.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=tb++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=w,this}function Tb(e,t,i,r,n,a,s){let o=new Ep,l=new Mb,c=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,p=n.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,I,F,z){let k=F.fog,Y=z.geometry,V=S.isMeshStandardMaterial?F.environment:null,re=(S.isMeshStandardMaterial?i:t).get(S.envMap||V),W=re&&re.mapping===Eo?re.image.height:null,ce=v[S.type];S.precision!==null&&(p=n.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let xe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ze=xe!==void 0?xe.length:0,Xe=0;Y.morphAttributes.position!==void 0&&(Xe=1),Y.morphAttributes.normal!==void 0&&(Xe=2),Y.morphAttributes.color!==void 0&&(Xe=3);let ft,ct,q,pe;if(ce){let gt=$i[ce];ft=gt.vertexShader,ct=gt.fragmentShader}else ft=S.vertexShader,ct=S.fragmentShader,l.update(S),q=l.getVertexShaderID(S),pe=l.getFragmentShaderID(S);let me=e.getRenderTarget(),Te=e.state.buffers.depth.getReversed(),Fe=z.isInstancedMesh===!0,Re=z.isBatchedMesh===!0,rt=!!S.map,P=!!S.matcap,Z=!!re,Q=!!S.aoMap,te=!!S.lightMap,J=!!S.bumpMap,ge=!!S.normalMap,oe=!!S.displacementMap,he=!!S.emissiveMap,Ye=!!S.metalnessMap,Je=!!S.roughnessMap,Ze=S.anisotropy>0,C=S.clearcoat>0,b=S.dispersion>0,U=S.iridescence>0,j=S.sheen>0,K=S.transmission>0,X=Ze&&!!S.anisotropyMap,Ee=C&&!!S.clearcoatMap,de=C&&!!S.clearcoatNormalMap,Ce=C&&!!S.clearcoatRoughnessMap,Le=U&&!!S.iridescenceMap,le=U&&!!S.iridescenceThicknessMap,ye=j&&!!S.sheenColorMap,ke=j&&!!S.sheenRoughnessMap,Ne=!!S.specularMap,be=!!S.specularColorMap,nt=!!S.specularIntensityMap,D=K&&!!S.transmissionMap,_e=K&&!!S.thicknessMap,fe=!!S.gradientMap,Pe=!!S.alphaMap,ne=S.alphaTest>0,$=!!S.alphaHash,Ie=!!S.extensions,Oe=Hr;S.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(Oe=e.toneMapping);let kt={shaderID:ce,shaderType:S.type,shaderName:S.name,vertexShader:ft,fragmentShader:ct,defines:S.defines,customVertexShaderID:q,customFragmentShaderID:pe,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Re,batchingColor:Re&&z._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&z.instanceColor!==null,instancingMorph:Fe&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:me===null?e.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:ei,alphaToCoverage:!!S.alphaToCoverage,map:rt,matcap:P,envMap:Z,envMapMode:Z&&re.mapping,envMapCubeUVHeight:W,aoMap:Q,lightMap:te,bumpMap:J,normalMap:ge,displacementMap:d&&oe,emissiveMap:he,normalMapObjectSpace:ge&&S.normalMapType===jm,normalMapTangentSpace:ge&&S.normalMapType===Ao,metalnessMap:Ye,roughnessMap:Je,anisotropy:Ze,anisotropyMap:X,clearcoat:C,clearcoatMap:Ee,clearcoatNormalMap:de,clearcoatRoughnessMap:Ce,dispersion:b,iridescence:U,iridescenceMap:Le,iridescenceThicknessMap:le,sheen:j,sheenColorMap:ye,sheenRoughnessMap:ke,specularMap:Ne,specularColorMap:be,specularIntensityMap:nt,transmission:K,transmissionMap:D,thicknessMap:_e,gradientMap:fe,opaque:S.transparent===!1&&S.blending===Jn&&S.alphaToCoverage===!1,alphaMap:Pe,alphaTest:ne,alphaHash:$,combine:S.combine,mapUv:rt&&g(S.map.channel),aoMapUv:Q&&g(S.aoMap.channel),lightMapUv:te&&g(S.lightMap.channel),bumpMapUv:J&&g(S.bumpMap.channel),normalMapUv:ge&&g(S.normalMap.channel),displacementMapUv:oe&&g(S.displacementMap.channel),emissiveMapUv:he&&g(S.emissiveMap.channel),metalnessMapUv:Ye&&g(S.metalnessMap.channel),roughnessMapUv:Je&&g(S.roughnessMap.channel),anisotropyMapUv:X&&g(S.anisotropyMap.channel),clearcoatMapUv:Ee&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:de&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:le&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:ke&&g(S.sheenRoughnessMap.channel),specularMapUv:Ne&&g(S.specularMap.channel),specularColorMapUv:be&&g(S.specularColorMap.channel),specularIntensityMapUv:nt&&g(S.specularIntensityMap.channel),transmissionMapUv:D&&g(S.transmissionMap.channel),thicknessMapUv:_e&&g(S.thicknessMap.channel),alphaMapUv:Pe&&g(S.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(ge||Ze),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Y.attributes.uv&&(rt||Pe),fog:!!k,useFog:S.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Te,skinning:z.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:ze,morphTextureStride:Xe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:S.dithering,shadowMapEnabled:e.shadowMap.enabled&&I.length>0,shadowMapType:e.shadowMap.type,toneMapping:Oe,decodeVideoTexture:rt&&S.map.isVideoTexture===!0&&lt.getTransfer(S.map.colorSpace)===vt,decodeVideoTextureEmissive:he&&S.emissiveMap.isVideoTexture===!0&&lt.getTransfer(S.emissiveMap.colorSpace)===vt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Qt,flipSided:S.side===Ft,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ie&&S.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&S.extensions.multiDraw===!0||Re)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return kt.vertexUv1s=c.has(1),kt.vertexUv2s=c.has(2),kt.vertexUv3s=c.has(3),c.clear(),kt}function f(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)M.push(I),M.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(y(M,S),x(M,S),M.push(e.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function x(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){let M=v[S.type],I;if(M){let F=$i[M];I=Fg.clone(F.uniforms)}else I=S.uniforms;return I}function A(S,M){let I;for(let F=0,z=h.length;F<z;F++){let k=h[F];if(k.cacheKey===M){I=k,++I.usedTimes;break}}return I===void 0&&(I=new _b(e,M,S,a),h.push(I)),I}function w(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function R(S){l.remove(S)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:A,releaseProgram:w,releaseShaderCache:R,programs:h,dispose:L}}function Eb(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function n(s,o,l){e.get(s)[o]=l}function a(){e=new WeakMap}return{has:t,get:i,remove:r,update:n,dispose:a}}function wb(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function rp(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function np(){let e=[],t=0,i=[],r=[],n=[];function a(){t=0,i.length=0,r.length=0,n.length=0}function s(u,d,p,v,g,m){let f=e[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},e[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=v,f.renderOrder=u.renderOrder,f.z=g,f.group=m),t++,f}function o(u,d,p,v,g,m){let f=s(u,d,p,v,g,m);p.transmission>0?r.push(f):p.transparent===!0?n.push(f):i.push(f)}function l(u,d,p,v,g,m){let f=s(u,d,p,v,g,m);p.transmission>0?r.unshift(f):p.transparent===!0?n.unshift(f):i.unshift(f)}function c(u,d){i.length>1&&i.sort(u||wb),r.length>1&&r.sort(d||rp),n.length>1&&n.sort(d||rp)}function h(){for(let u=t,d=e.length;u<d;u++){let p=e[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:i,transmissive:r,transparent:n,init:a,push:o,unshift:l,finish:h,sort:c}}function Ab(){let e=new WeakMap;function t(r,n){let a=e.get(r),s;return a===void 0?(s=new np,e.set(r,[s])):n>=a.length?(s=new np,a.push(s)):s=a[n],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function Rb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new E,color:new Se};break;case"SpotLight":i={position:new E,direction:new E,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new E,color:new Se,distance:0,decay:0};break;case"HemisphereLight":i={direction:new E,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":i={color:new Se,position:new E,halfWidth:new E,halfHeight:new E};break}return e[t.id]=i,i}}}function Cb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}function Pb(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Lb(e){let t=new Rb,i=Cb(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)r.probe.push(new E);let n=new E,a=new Ue,s=new Ue;function o(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)r.probe[S].set(0,0,0);let p=0,v=0,g=0,m=0,f=0,y=0,x=0,_=0,A=0,w=0,R=0;c.sort(Pb);for(let S=0,M=c.length;S<M;S++){let I=c[S],F=I.color,z=I.intensity,k=I.distance,Y=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=F.r*z,u+=F.g*z,d+=F.b*z;else if(I.isLightProbe){for(let V=0;V<9;V++)r.probe[V].addScaledVector(I.sh.coefficients[V],z);R++}else if(I.isDirectionalLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let re=I.shadow,W=i.get(I);W.shadowIntensity=re.intensity,W.shadowBias=re.bias,W.shadowNormalBias=re.normalBias,W.shadowRadius=re.radius,W.shadowMapSize=re.mapSize,r.directionalShadow[p]=W,r.directionalShadowMap[p]=Y,r.directionalShadowMatrix[p]=I.shadow.matrix,y++}r.directional[p]=V,p++}else if(I.isSpotLight){let V=t.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(F).multiplyScalar(z),V.distance=k,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,r.spot[g]=V;let re=I.shadow;if(I.map&&(r.spotLightMap[A]=I.map,A++,re.updateMatrices(I),I.castShadow&&w++),r.spotLightMatrix[g]=re.matrix,I.castShadow){let W=i.get(I);W.shadowIntensity=re.intensity,W.shadowBias=re.bias,W.shadowNormalBias=re.normalBias,W.shadowRadius=re.radius,W.shadowMapSize=re.mapSize,r.spotShadow[g]=W,r.spotShadowMap[g]=Y,_++}g++}else if(I.isRectAreaLight){let V=t.get(I);V.color.copy(F).multiplyScalar(z),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),r.rectArea[m]=V,m++}else if(I.isPointLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){let re=I.shadow,W=i.get(I);W.shadowIntensity=re.intensity,W.shadowBias=re.bias,W.shadowNormalBias=re.normalBias,W.shadowRadius=re.radius,W.shadowMapSize=re.mapSize,W.shadowCameraNear=re.camera.near,W.shadowCameraFar=re.camera.far,r.pointShadow[v]=W,r.pointShadowMap[v]=Y,r.pointShadowMatrix[v]=I.shadow.matrix,x++}r.point[v]=V,v++}else if(I.isHemisphereLight){let V=t.get(I);V.skyColor.copy(I.color).multiplyScalar(z),V.groundColor.copy(I.groundColor).multiplyScalar(z),r.hemi[f]=V,f++}}m>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ve.LTC_FLOAT_1,r.rectAreaLTC2=ve.LTC_FLOAT_2):(r.rectAreaLTC1=ve.LTC_HALF_1,r.rectAreaLTC2=ve.LTC_HALF_2)),r.ambient[0]=h,r.ambient[1]=u,r.ambient[2]=d;let L=r.hash;(L.directionalLength!==p||L.pointLength!==v||L.spotLength!==g||L.rectAreaLength!==m||L.hemiLength!==f||L.numDirectionalShadows!==y||L.numPointShadows!==x||L.numSpotShadows!==_||L.numSpotMaps!==A||L.numLightProbes!==R)&&(r.directional.length=p,r.spot.length=g,r.rectArea.length=m,r.point.length=v,r.hemi.length=f,r.directionalShadow.length=y,r.directionalShadowMap.length=y,r.pointShadow.length=x,r.pointShadowMap.length=x,r.spotShadow.length=_,r.spotShadowMap.length=_,r.directionalShadowMatrix.length=y,r.pointShadowMatrix.length=x,r.spotLightMatrix.length=_+A-w,r.spotLightMap.length=A,r.numSpotLightShadowsWithMaps=w,r.numLightProbes=R,L.directionalLength=p,L.pointLength=v,L.spotLength=g,L.rectAreaLength=m,L.hemiLength=f,L.numDirectionalShadows=y,L.numPointShadows=x,L.numSpotShadows=_,L.numSpotMaps=A,L.numLightProbes=R,r.version=Ib++)}function l(c,h){let u=0,d=0,p=0,v=0,g=0,m=h.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){let x=c[f];if(x.isDirectionalLight){let _=r.directional[u];_.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),u++}else if(x.isSpotLight){let _=r.spot[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),p++}else if(x.isRectAreaLight){let _=r.rectArea[v];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),s.identity(),a.copy(x.matrixWorld),a.premultiply(m),s.extractRotation(a),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(s),_.halfHeight.applyMatrix4(s),v++}else if(x.isPointLight){let _=r.point[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){let _=r.hemi[g];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:r}}function ap(e){let t=new Lb(e),i=[],r=[];function n(h){c.camera=h,i.length=0,r.length=0}function a(h){i.push(h)}function s(h){r.push(h)}function o(){t.setup(i)}function l(h){t.setupView(i,h)}let c={lightsArray:i,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:s}}function Db(e){let t=new WeakMap;function i(n,a=0){let s=t.get(n),o;return s===void 0?(o=new ap(e),t.set(n,[o])):a>=s.length?(o=new ap(e),s.push(o)):o=s[a],o}function r(){t=new WeakMap}return{get:i,dispose:r}}function Ob(e,t,i){let r=new is,n=new ee,a=new ee,s=new dt,o=new Bv({depthPacking:Xm}),l=new Hv,c={},h=i.maxTextureSize,u={[er]:Ft,[Ft]:er,[Qt]:Qt},d=new rr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:Nb,fragmentShader:Ub}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let v=new xt;v.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ut(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=To;let f=this.type;this.render=function(w,R,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let S=e.getRenderTarget(),M=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),F=e.state;F.setBlending(Br),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let z=f!==xr&&this.type===xr,k=f===xr&&this.type!==xr;for(let Y=0,V=w.length;Y<V;Y++){let re=w[Y],W=re.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;n.copy(W.mapSize);let ce=W.getFrameExtents();if(n.multiply(ce),a.copy(W.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(a.x=Math.floor(h/ce.x),n.x=a.x*ce.x,W.mapSize.x=a.x),n.y>h&&(a.y=Math.floor(h/ce.y),n.y=a.y*ce.y,W.mapSize.y=a.y)),W.map===null||z===!0||k===!0){let ze=this.type!==xr?{minFilter:Wt,magFilter:Wt}:{};W.map!==null&&W.map.dispose(),W.map=new zr(n.x,n.y,ze),W.map.texture.name=re.name+".shadowMap",W.camera.updateProjectionMatrix()}e.setRenderTarget(W.map),e.clear();let xe=W.getViewportCount();for(let ze=0;ze<xe;ze++){let Xe=W.getViewport(ze);s.set(a.x*Xe.x,a.y*Xe.y,a.x*Xe.z,a.y*Xe.w),F.viewport(s),W.updateMatrices(re,ze),r=W.getFrustum(),_(R,L,W.camera,re,this.type)}W.isPointLightShadow!==!0&&this.type===xr&&y(W,L),W.needsUpdate=!1}f=this.type,m.needsUpdate=!1,e.setRenderTarget(S,M,I)};function y(w,R){let L=t.update(g);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new zr(n.x,n.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(R,null,L,d,g,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(R,null,L,p,g,null)}function x(w,R,L,S){let M=null,I=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)M=I;else if(M=L.isPointLight===!0?l:o,e.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let F=M.uuid,z=R.uuid,k=c[F];k===void 0&&(k={},c[F]=k);let Y=k[z];Y===void 0&&(Y=M.clone(),k[z]=Y,R.addEventListener("dispose",A)),M=Y}if(M.visible=R.visible,M.wireframe=R.wireframe,S===xr?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=e.properties.get(M);F.light=L}return M}function _(w,R,L,S,M){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===xr)&&(!w.frustumCulled||r.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);let F=t.update(w),z=w.material;if(Array.isArray(z)){let k=F.groups;for(let Y=0,V=k.length;Y<V;Y++){let re=k[Y],W=z[re.materialIndex];if(W&&W.visible){let ce=x(w,W,S,M);w.onBeforeShadow(e,w,R,L,F,ce,re),e.renderBufferDirect(L,null,F,ce,w,re),w.onAfterShadow(e,w,R,L,F,ce,re)}}}else if(z.visible){let k=x(w,z,S,M);w.onBeforeShadow(e,w,R,L,F,k,null),e.renderBufferDirect(L,null,F,k,w,null),w.onAfterShadow(e,w,R,L,F,k,null)}}let I=w.children;for(let F=0,z=I.length;F<z;F++)_(I[F],R,L,S,M)}function A(w){w.target.removeEventListener("dispose",A);for(let R in c){let L=c[R],S=w.target.uuid;S in L&&(L[S].dispose(),delete L[S])}}}function kb(e,t){function i(){let D=!1,_e=new dt,fe=null,Pe=new dt(0,0,0,0);return{setMask:function(ne){fe!==ne&&!D&&(e.colorMask(ne,ne,ne,ne),fe=ne)},setLocked:function(ne){D=ne},setClear:function(ne,$,Ie,Oe,kt){kt===!0&&(ne*=Oe,$*=Oe,Ie*=Oe),_e.set(ne,$,Ie,Oe),Pe.equals(_e)===!1&&(e.clearColor(ne,$,Ie,Oe),Pe.copy(_e))},reset:function(){D=!1,fe=null,Pe.set(-1,0,0,0)}}}function r(){let D=!1,_e=!1,fe=null,Pe=null,ne=null;return{setReversed:function($){if(_e!==$){let Ie=t.get("EXT_clip_control");$?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),_e=$;let Oe=ne;ne=null,this.setClear(Oe)}},getReversed:function(){return _e},setTest:function($){$?me(e.DEPTH_TEST):Te(e.DEPTH_TEST)},setMask:function($){fe!==$&&!D&&(e.depthMask($),fe=$)},setFunc:function($){if(_e&&($=Fb[$]),Pe!==$){switch($){case tc:e.depthFunc(e.NEVER);break;case ic:e.depthFunc(e.ALWAYS);break;case rc:e.depthFunc(e.LESS);break;case Qn:e.depthFunc(e.LEQUAL);break;case nc:e.depthFunc(e.EQUAL);break;case ac:e.depthFunc(e.GEQUAL);break;case sc:e.depthFunc(e.GREATER);break;case oc:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Pe=$}},setLocked:function($){D=$},setClear:function($){ne!==$&&(_e&&($=1-$),e.clearDepth($),ne=$)},reset:function(){D=!1,fe=null,Pe=null,ne=null,_e=!1}}}function n(){let D=!1,_e=null,fe=null,Pe=null,ne=null,$=null,Ie=null,Oe=null,kt=null;return{setTest:function(gt){D||(gt?me(e.STENCIL_TEST):Te(e.STENCIL_TEST))},setMask:function(gt){_e!==gt&&!D&&(e.stencilMask(gt),_e=gt)},setFunc:function(gt,Yi,Zi){(fe!==gt||Pe!==Yi||ne!==Zi)&&(e.stencilFunc(gt,Yi,Zi),fe=gt,Pe=Yi,ne=Zi)},setOp:function(gt,Yi,Zi){($!==gt||Ie!==Yi||Oe!==Zi)&&(e.stencilOp(gt,Yi,Zi),$=gt,Ie=Yi,Oe=Zi)},setLocked:function(gt){D=gt},setClear:function(gt){kt!==gt&&(e.clearStencil(gt),kt=gt)},reset:function(){D=!1,_e=null,fe=null,Pe=null,ne=null,$=null,Ie=null,Oe=null,kt=null}}}let a=new i,s=new r,o=new n,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],v=null,g=!1,m=null,f=null,y=null,x=null,_=null,A=null,w=null,R=new Se(0,0,0),L=0,S=!1,M=null,I=null,F=null,z=null,k=null,Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,re=0,W=e.getParameter(e.VERSION);W.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=re>=1):W.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=re>=2);let ce=null,xe={},ze=e.getParameter(e.SCISSOR_BOX),Xe=e.getParameter(e.VIEWPORT),ft=new dt().fromArray(ze),ct=new dt().fromArray(Xe);function q(D,_e,fe,Pe){let ne=new Uint8Array(4),$=e.createTexture();e.bindTexture(D,$),e.texParameteri(D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(D,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ie=0;Ie<fe;Ie++)D===e.TEXTURE_3D||D===e.TEXTURE_2D_ARRAY?e.texImage3D(_e,0,e.RGBA,1,1,Pe,0,e.RGBA,e.UNSIGNED_BYTE,ne):e.texImage2D(_e+Ie,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ne);return $}let pe={};pe[e.TEXTURE_2D]=q(e.TEXTURE_2D,e.TEXTURE_2D,1),pe[e.TEXTURE_CUBE_MAP]=q(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[e.TEXTURE_2D_ARRAY]=q(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),pe[e.TEXTURE_3D]=q(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),me(e.DEPTH_TEST),s.setFunc(Qn),J(!1),ge(ku),me(e.CULL_FACE),Q(Br);function me(D){h[D]!==!0&&(e.enable(D),h[D]=!0)}function Te(D){h[D]!==!1&&(e.disable(D),h[D]=!1)}function Fe(D,_e){return u[D]!==_e?(e.bindFramebuffer(D,_e),u[D]=_e,D===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=_e),D===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=_e),!0):!1}function Re(D,_e){let fe=p,Pe=!1;if(D){fe=d.get(_e),fe===void 0&&(fe=[],d.set(_e,fe));let ne=D.textures;if(fe.length!==ne.length||fe[0]!==e.COLOR_ATTACHMENT0){for(let $=0,Ie=ne.length;$<Ie;$++)fe[$]=e.COLOR_ATTACHMENT0+$;fe.length=ne.length,Pe=!0}}else fe[0]!==e.BACK&&(fe[0]=e.BACK,Pe=!0);Pe&&e.drawBuffers(fe)}function rt(D){return v!==D?(e.useProgram(D),v=D,!0):!1}let P={[sn]:e.FUNC_ADD,[gm]:e.FUNC_SUBTRACT,[vm]:e.FUNC_REVERSE_SUBTRACT};P[xm]=e.MIN,P[ym]=e.MAX;let Z={[_m]:e.ZERO,[bm]:e.ONE,[Mm]:e.SRC_COLOR,[Ql]:e.SRC_ALPHA,[Rm]:e.SRC_ALPHA_SATURATE,[wm]:e.DST_COLOR,[Tm]:e.DST_ALPHA,[Sm]:e.ONE_MINUS_SRC_COLOR,[ec]:e.ONE_MINUS_SRC_ALPHA,[Am]:e.ONE_MINUS_DST_COLOR,[Em]:e.ONE_MINUS_DST_ALPHA,[Cm]:e.CONSTANT_COLOR,[Im]:e.ONE_MINUS_CONSTANT_COLOR,[Pm]:e.CONSTANT_ALPHA,[Lm]:e.ONE_MINUS_CONSTANT_ALPHA};function Q(D,_e,fe,Pe,ne,$,Ie,Oe,kt,gt){if(D===Br){g===!0&&(Te(e.BLEND),g=!1);return}if(g===!1&&(me(e.BLEND),g=!0),D!==mm){if(D!==m||gt!==S){if((f!==sn||_!==sn)&&(e.blendEquation(e.FUNC_ADD),f=sn,_=sn),gt)switch(D){case Jn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Bu:e.blendFunc(e.ONE,e.ONE);break;case Hu:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case zu:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Jn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Bu:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Hu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}y=null,x=null,A=null,w=null,R.set(0,0,0),L=0,m=D,S=gt}return}ne=ne||_e,$=$||fe,Ie=Ie||Pe,(_e!==f||ne!==_)&&(e.blendEquationSeparate(P[_e],P[ne]),f=_e,_=ne),(fe!==y||Pe!==x||$!==A||Ie!==w)&&(e.blendFuncSeparate(Z[fe],Z[Pe],Z[$],Z[Ie]),y=fe,x=Pe,A=$,w=Ie),(Oe.equals(R)===!1||kt!==L)&&(e.blendColor(Oe.r,Oe.g,Oe.b,kt),R.copy(Oe),L=kt),m=D,S=!1}function te(D,_e){D.side===Qt?Te(e.CULL_FACE):me(e.CULL_FACE);let fe=D.side===Ft;_e&&(fe=!fe),J(fe),D.blending===Jn&&D.transparent===!1?Q(Br):Q(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),s.setFunc(D.depthFunc),s.setTest(D.depthTest),s.setMask(D.depthWrite),a.setMask(D.colorWrite);let Pe=D.stencilWrite;o.setTest(Pe),Pe&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),he(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?me(e.SAMPLE_ALPHA_TO_COVERAGE):Te(e.SAMPLE_ALPHA_TO_COVERAGE)}function J(D){M!==D&&(D?e.frontFace(e.CW):e.frontFace(e.CCW),M=D)}function ge(D){D!==dm?(me(e.CULL_FACE),D!==I&&(D===ku?e.cullFace(e.BACK):D===pm?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Te(e.CULL_FACE),I=D}function oe(D){D!==F&&(V&&e.lineWidth(D),F=D)}function he(D,_e,fe){D?(me(e.POLYGON_OFFSET_FILL),(z!==_e||k!==fe)&&(e.polygonOffset(_e,fe),z=_e,k=fe)):Te(e.POLYGON_OFFSET_FILL)}function Ye(D){D?me(e.SCISSOR_TEST):Te(e.SCISSOR_TEST)}function Je(D){D===void 0&&(D=e.TEXTURE0+Y-1),ce!==D&&(e.activeTexture(D),ce=D)}function Ze(D,_e,fe){fe===void 0&&(ce===null?fe=e.TEXTURE0+Y-1:fe=ce);let Pe=xe[fe];Pe===void 0&&(Pe={type:void 0,texture:void 0},xe[fe]=Pe),(Pe.type!==D||Pe.texture!==_e)&&(ce!==fe&&(e.activeTexture(fe),ce=fe),e.bindTexture(D,_e||pe[D]),Pe.type=D,Pe.texture=_e)}function C(){let D=xe[ce];D!==void 0&&D.type!==void 0&&(e.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function b(){try{e.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function U(){try{e.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{e.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{e.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function X(){try{e.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ee(){try{e.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function de(){try{e.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ce(){try{e.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Le(){try{e.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function le(){try{e.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ye(D){ft.equals(D)===!1&&(e.scissor(D.x,D.y,D.z,D.w),ft.copy(D))}function ke(D){ct.equals(D)===!1&&(e.viewport(D.x,D.y,D.z,D.w),ct.copy(D))}function Ne(D,_e){let fe=c.get(_e);fe===void 0&&(fe=new WeakMap,c.set(_e,fe));let Pe=fe.get(D);Pe===void 0&&(Pe=e.getUniformBlockIndex(_e,D.name),fe.set(D,Pe))}function be(D,_e){let fe=c.get(_e).get(D);l.get(_e)!==fe&&(e.uniformBlockBinding(_e,fe,D.__bindingPointIndex),l.set(_e,fe))}function nt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},ce=null,xe={},u={},d=new WeakMap,p=[],v=null,g=!1,m=null,f=null,y=null,x=null,_=null,A=null,w=null,R=new Se(0,0,0),L=0,S=!1,M=null,I=null,F=null,z=null,k=null,ft.set(0,0,e.canvas.width,e.canvas.height),ct.set(0,0,e.canvas.width,e.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:me,disable:Te,bindFramebuffer:Fe,drawBuffers:Re,useProgram:rt,setBlending:Q,setMaterial:te,setFlipSided:J,setCullFace:ge,setLineWidth:oe,setPolygonOffset:he,setScissorTest:Ye,activeTexture:Je,bindTexture:Ze,unbindTexture:C,compressedTexImage2D:b,compressedTexImage3D:U,texImage2D:Le,texImage3D:le,updateUBOMapping:Ne,uniformBlockBinding:be,texStorage2D:de,texStorage3D:Ce,texSubImage2D:j,texSubImage3D:K,compressedTexSubImage2D:X,compressedTexSubImage3D:Ee,scissor:ye,viewport:ke,reset:nt}}function Bb(e,t,i,r,n,a,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,b){return p?new OffscreenCanvas(C,b):Za("canvas")}function g(C,b,U){let j=1,K=Ze(C);if((K.width>U||K.height>U)&&(j=U/Math.max(K.width,K.height)),j<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let X=Math.floor(j*K.width),Ee=Math.floor(j*K.height);u===void 0&&(u=v(X,Ee));let de=b?v(X,Ee):u;return de.width=X,de.height=Ee,de.getContext("2d").drawImage(C,0,0,X,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+X+"x"+Ee+")."),de}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),C;return C}function m(C){return C.generateMipmaps}function f(C){e.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?e.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function x(C,b,U,j,K=!1){if(C!==null){if(e[C]!==void 0)return e[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let X=b;if(b===e.RED&&(U===e.FLOAT&&(X=e.R32F),U===e.HALF_FLOAT&&(X=e.R16F),U===e.UNSIGNED_BYTE&&(X=e.R8)),b===e.RED_INTEGER&&(U===e.UNSIGNED_BYTE&&(X=e.R8UI),U===e.UNSIGNED_SHORT&&(X=e.R16UI),U===e.UNSIGNED_INT&&(X=e.R32UI),U===e.BYTE&&(X=e.R8I),U===e.SHORT&&(X=e.R16I),U===e.INT&&(X=e.R32I)),b===e.RG&&(U===e.FLOAT&&(X=e.RG32F),U===e.HALF_FLOAT&&(X=e.RG16F),U===e.UNSIGNED_BYTE&&(X=e.RG8)),b===e.RG_INTEGER&&(U===e.UNSIGNED_BYTE&&(X=e.RG8UI),U===e.UNSIGNED_SHORT&&(X=e.RG16UI),U===e.UNSIGNED_INT&&(X=e.RG32UI),U===e.BYTE&&(X=e.RG8I),U===e.SHORT&&(X=e.RG16I),U===e.INT&&(X=e.RG32I)),b===e.RGB_INTEGER&&(U===e.UNSIGNED_BYTE&&(X=e.RGB8UI),U===e.UNSIGNED_SHORT&&(X=e.RGB16UI),U===e.UNSIGNED_INT&&(X=e.RGB32UI),U===e.BYTE&&(X=e.RGB8I),U===e.SHORT&&(X=e.RGB16I),U===e.INT&&(X=e.RGB32I)),b===e.RGBA_INTEGER&&(U===e.UNSIGNED_BYTE&&(X=e.RGBA8UI),U===e.UNSIGNED_SHORT&&(X=e.RGBA16UI),U===e.UNSIGNED_INT&&(X=e.RGBA32UI),U===e.BYTE&&(X=e.RGBA8I),U===e.SHORT&&(X=e.RGBA16I),U===e.INT&&(X=e.RGBA32I)),b===e.RGB&&(U===e.UNSIGNED_INT_5_9_9_9_REV&&(X=e.RGB9_E5),U===e.UNSIGNED_INT_10F_11F_11F_REV&&(X=e.R11F_G11F_B10F)),b===e.RGBA){let Ee=K?yo:lt.getTransfer(j);U===e.FLOAT&&(X=e.RGBA32F),U===e.HALF_FLOAT&&(X=e.RGBA16F),U===e.UNSIGNED_BYTE&&(X=Ee===vt?e.SRGB8_ALPHA8:e.RGBA8),U===e.UNSIGNED_SHORT_4_4_4_4&&(X=e.RGBA4),U===e.UNSIGNED_SHORT_5_5_5_1&&(X=e.RGB5_A1)}return(X===e.R16F||X===e.R32F||X===e.RG16F||X===e.RG32F||X===e.RGBA16F||X===e.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function _(C,b){let U;return C?b===null||b===cn||b===ja?U=e.DEPTH24_STENCIL8:b===Hi?U=e.DEPTH32F_STENCIL8:b===Xa&&(U=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===cn||b===ja?U=e.DEPTH_COMPONENT24:b===Hi?U=e.DEPTH_COMPONENT32F:b===Xa&&(U=e.DEPTH_COMPONENT16),U}function A(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Wt&&C.minFilter!==di?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function w(C){let b=C.target;b.removeEventListener("dispose",w),L(b),b.isVideoTexture&&h.delete(b)}function R(C){let b=C.target;b.removeEventListener("dispose",R),M(b)}function L(C){let b=r.get(C);if(b.__webglInit===void 0)return;let U=C.source,j=d.get(U);if(j){let K=j[b.__cacheKey];K.usedTimes--,K.usedTimes===0&&S(C),Object.keys(j).length===0&&d.delete(U)}r.remove(C)}function S(C){let b=r.get(C);e.deleteTexture(b.__webglTexture);let U=C.source,j=d.get(U);delete j[b.__cacheKey],s.memory.textures--}function M(C){let b=r.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),r.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let K=0;K<b.__webglFramebuffer[j].length;K++)e.deleteFramebuffer(b.__webglFramebuffer[j][K]);else e.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)e.deleteFramebuffer(b.__webglFramebuffer[j]);else e.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&e.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&e.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&e.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let U=C.textures;for(let j=0,K=U.length;j<K;j++){let X=r.get(U[j]);X.__webglTexture&&(e.deleteTexture(X.__webglTexture),s.memory.textures--),r.remove(U[j])}r.remove(C)}let I=0;function F(){I=0}function z(){let C=I;return C>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+n.maxTextures),I+=1,C}function k(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function Y(C,b){let U=r.get(C);if(C.isVideoTexture&&Ye(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&U.__version!==C.version){let j=C.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{pe(U,C,b);return}}else C.isExternalTexture&&(U.__webglTexture=C.sourceTexture?C.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,U.__webglTexture,e.TEXTURE0+b)}function V(C,b){let U=r.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&U.__version!==C.version){pe(U,C,b);return}i.bindTexture(e.TEXTURE_2D_ARRAY,U.__webglTexture,e.TEXTURE0+b)}function re(C,b){let U=r.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&U.__version!==C.version){pe(U,C,b);return}i.bindTexture(e.TEXTURE_3D,U.__webglTexture,e.TEXTURE0+b)}function W(C,b){let U=r.get(C);if(C.version>0&&U.__version!==C.version){me(U,C,b);return}i.bindTexture(e.TEXTURE_CUBE_MAP,U.__webglTexture,e.TEXTURE0+b)}let ce={[Mr]:e.REPEAT,[yr]:e.CLAMP_TO_EDGE,[Wa]:e.MIRRORED_REPEAT},xe={[Wt]:e.NEAREST,[jc]:e.NEAREST_MIPMAP_NEAREST,[Yn]:e.NEAREST_MIPMAP_LINEAR,[di]:e.LINEAR,[Ha]:e.LINEAR_MIPMAP_NEAREST,[Qi]:e.LINEAR_MIPMAP_LINEAR},ze={[qm]:e.NEVER,[Qm]:e.ALWAYS,[Ym]:e.LESS,[mp]:e.LEQUAL,[Zm]:e.EQUAL,[$m]:e.GEQUAL,[Jm]:e.GREATER,[Km]:e.NOTEQUAL};function Xe(C,b){if(b.type===Hi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===di||b.magFilter===Ha||b.magFilter===Yn||b.magFilter===Qi||b.minFilter===di||b.minFilter===Ha||b.minFilter===Yn||b.minFilter===Qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(C,e.TEXTURE_WRAP_S,ce[b.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,ce[b.wrapT]),(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)&&e.texParameteri(C,e.TEXTURE_WRAP_R,ce[b.wrapR]),e.texParameteri(C,e.TEXTURE_MAG_FILTER,xe[b.magFilter]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,xe[b.minFilter]),b.compareFunction&&(e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,ze[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Wt||b.minFilter!==Yn&&b.minFilter!==Qi||b.type===Hi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||r.get(b).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");e.texParameterf(C,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,n.getMaxAnisotropy())),r.get(b).__currentAnisotropy=b.anisotropy}}}function ft(C,b){let U=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",w));let j=b.source,K=d.get(j);K===void 0&&(K={},d.set(j,K));let X=k(b);if(X!==C.__cacheKey){K[X]===void 0&&(K[X]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,U=!0),K[X].usedTimes++;let Ee=K[C.__cacheKey];Ee!==void 0&&(K[C.__cacheKey].usedTimes--,Ee.usedTimes===0&&S(b)),C.__cacheKey=X,C.__webglTexture=K[X].texture}return U}function ct(C,b,U){return Math.floor(Math.floor(C/U)/b)}function q(C,b,U,j){let K=C.updateRanges;if(K.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,b.width,b.height,U,j,b.data);else{K.sort((Le,le)=>Le.start-le.start);let X=0;for(let Le=1;Le<K.length;Le++){let le=K[X],ye=K[Le],ke=le.start+le.count,Ne=ct(ye.start,b.width,4),be=ct(le.start,b.width,4);ye.start<=ke+1&&Ne===be&&ct(ye.start+ye.count-1,b.width,4)===Ne?le.count=Math.max(le.count,ye.start+ye.count-le.start):(++X,K[X]=ye)}K.length=X+1;let Ee=e.getParameter(e.UNPACK_ROW_LENGTH),de=e.getParameter(e.UNPACK_SKIP_PIXELS),Ce=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,b.width);for(let Le=0,le=K.length;Le<le;Le++){let ye=K[Le],ke=Math.floor(ye.start/4),Ne=Math.ceil(ye.count/4),be=ke%b.width,nt=Math.floor(ke/b.width),D=Ne;e.pixelStorei(e.UNPACK_SKIP_PIXELS,be),e.pixelStorei(e.UNPACK_SKIP_ROWS,nt),i.texSubImage2D(e.TEXTURE_2D,0,be,nt,D,1,U,j,b.data)}C.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,Ee),e.pixelStorei(e.UNPACK_SKIP_PIXELS,de),e.pixelStorei(e.UNPACK_SKIP_ROWS,Ce)}}function pe(C,b,U){let j=e.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=e.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=e.TEXTURE_3D);let K=ft(C,b),X=b.source;i.bindTexture(j,C.__webglTexture,e.TEXTURE0+U);let Ee=r.get(X);if(X.version!==Ee.__version||K===!0){i.activeTexture(e.TEXTURE0+U);let de=lt.getPrimaries(lt.workingColorSpace),Ce=b.colorSpace===kr?null:lt.getPrimaries(b.colorSpace),Le=b.colorSpace===kr||de===Ce?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let le=g(b.image,!1,n.maxTextureSize);le=Je(b,le);let ye=a.convert(b.format,b.colorSpace),ke=a.convert(b.type),Ne=x(b.internalFormat,ye,ke,b.colorSpace,b.isVideoTexture);Xe(j,b);let be,nt=b.mipmaps,D=b.isVideoTexture!==!0,_e=Ee.__version===void 0||K===!0,fe=X.dataReady,Pe=A(b,le);if(b.isDepthTexture)Ne=_(b.format===Ya,b.type),_e&&(D?i.texStorage2D(e.TEXTURE_2D,1,Ne,le.width,le.height):i.texImage2D(e.TEXTURE_2D,0,Ne,le.width,le.height,0,ye,ke,null));else if(b.isDataTexture)if(nt.length>0){D&&_e&&i.texStorage2D(e.TEXTURE_2D,Pe,Ne,nt[0].width,nt[0].height);for(let ne=0,$=nt.length;ne<$;ne++)be=nt[ne],D?fe&&i.texSubImage2D(e.TEXTURE_2D,ne,0,0,be.width,be.height,ye,ke,be.data):i.texImage2D(e.TEXTURE_2D,ne,Ne,be.width,be.height,0,ye,ke,be.data);b.generateMipmaps=!1}else D?(_e&&i.texStorage2D(e.TEXTURE_2D,Pe,Ne,le.width,le.height),fe&&q(b,le,ye,ke)):i.texImage2D(e.TEXTURE_2D,0,Ne,le.width,le.height,0,ye,ke,le.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){D&&_e&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Pe,Ne,nt[0].width,nt[0].height,le.depth);for(let ne=0,$=nt.length;ne<$;ne++)if(be=nt[ne],b.format!==pi)if(ye!==null)if(D){if(fe)if(b.layerUpdates.size>0){let Ie=Od(be.width,be.height,b.format,b.type);for(let Oe of b.layerUpdates){let kt=be.data.subarray(Oe*Ie/be.data.BYTES_PER_ELEMENT,(Oe+1)*Ie/be.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,Oe,be.width,be.height,1,ye,kt)}b.clearLayerUpdates()}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,0,be.width,be.height,le.depth,ye,be.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ne,Ne,be.width,be.height,le.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?fe&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,0,be.width,be.height,le.depth,ye,ke,be.data):i.texImage3D(e.TEXTURE_2D_ARRAY,ne,Ne,be.width,be.height,le.depth,0,ye,ke,be.data)}else{D&&_e&&i.texStorage2D(e.TEXTURE_2D,Pe,Ne,nt[0].width,nt[0].height);for(let ne=0,$=nt.length;ne<$;ne++)be=nt[ne],b.format!==pi?ye!==null?D?fe&&i.compressedTexSubImage2D(e.TEXTURE_2D,ne,0,0,be.width,be.height,ye,be.data):i.compressedTexImage2D(e.TEXTURE_2D,ne,Ne,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?fe&&i.texSubImage2D(e.TEXTURE_2D,ne,0,0,be.width,be.height,ye,ke,be.data):i.texImage2D(e.TEXTURE_2D,ne,Ne,be.width,be.height,0,ye,ke,be.data)}else if(b.isDataArrayTexture)if(D){if(_e&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Pe,Ne,le.width,le.height,le.depth),fe)if(b.layerUpdates.size>0){let ne=Od(le.width,le.height,b.format,b.type);for(let $ of b.layerUpdates){let Ie=le.data.subarray($*ne/le.data.BYTES_PER_ELEMENT,($+1)*ne/le.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,$,le.width,le.height,1,ye,ke,Ie)}b.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,ye,ke,le.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,Ne,le.width,le.height,le.depth,0,ye,ke,le.data);else if(b.isData3DTexture)D?(_e&&i.texStorage3D(e.TEXTURE_3D,Pe,Ne,le.width,le.height,le.depth),fe&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,ye,ke,le.data)):i.texImage3D(e.TEXTURE_3D,0,Ne,le.width,le.height,le.depth,0,ye,ke,le.data);else if(b.isFramebufferTexture){if(_e)if(D)i.texStorage2D(e.TEXTURE_2D,Pe,Ne,le.width,le.height);else{let ne=le.width,$=le.height;for(let Ie=0;Ie<Pe;Ie++)i.texImage2D(e.TEXTURE_2D,Ie,Ne,ne,$,0,ye,ke,null),ne>>=1,$>>=1}}else if(nt.length>0){if(D&&_e){let ne=Ze(nt[0]);i.texStorage2D(e.TEXTURE_2D,Pe,Ne,ne.width,ne.height)}for(let ne=0,$=nt.length;ne<$;ne++)be=nt[ne],D?fe&&i.texSubImage2D(e.TEXTURE_2D,ne,0,0,ye,ke,be):i.texImage2D(e.TEXTURE_2D,ne,Ne,ye,ke,be);b.generateMipmaps=!1}else if(D){if(_e){let ne=Ze(le);i.texStorage2D(e.TEXTURE_2D,Pe,Ne,ne.width,ne.height)}fe&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,ye,ke,le)}else i.texImage2D(e.TEXTURE_2D,0,Ne,ye,ke,le);m(b)&&f(j),Ee.__version=X.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function me(C,b,U){if(b.image.length!==6)return;let j=ft(C,b),K=b.source;i.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+U);let X=r.get(K);if(K.version!==X.__version||j===!0){i.activeTexture(e.TEXTURE0+U);let Ee=lt.getPrimaries(lt.workingColorSpace),de=b.colorSpace===kr?null:lt.getPrimaries(b.colorSpace),Ce=b.colorSpace===kr||Ee===de?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Le=b.isCompressedTexture||b.image[0].isCompressedTexture,le=b.image[0]&&b.image[0].isDataTexture,ye=[];for(let $=0;$<6;$++)!Le&&!le?ye[$]=g(b.image[$],!0,n.maxCubemapSize):ye[$]=le?b.image[$].image:b.image[$],ye[$]=Je(b,ye[$]);let ke=ye[0],Ne=a.convert(b.format,b.colorSpace),be=a.convert(b.type),nt=x(b.internalFormat,Ne,be,b.colorSpace),D=b.isVideoTexture!==!0,_e=X.__version===void 0||j===!0,fe=K.dataReady,Pe=A(b,ke);Xe(e.TEXTURE_CUBE_MAP,b);let ne;if(Le){D&&_e&&i.texStorage2D(e.TEXTURE_CUBE_MAP,Pe,nt,ke.width,ke.height);for(let $=0;$<6;$++){ne=ye[$].mipmaps;for(let Ie=0;Ie<ne.length;Ie++){let Oe=ne[Ie];b.format!==pi?Ne!==null?D?fe&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ie,0,0,Oe.width,Oe.height,Ne,Oe.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ie,nt,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?fe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ie,0,0,Oe.width,Oe.height,Ne,be,Oe.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ie,nt,Oe.width,Oe.height,0,Ne,be,Oe.data)}}}else{if(ne=b.mipmaps,D&&_e){ne.length>0&&Pe++;let $=Ze(ye[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,Pe,nt,$.width,$.height)}for(let $=0;$<6;$++)if(le){D?fe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ye[$].width,ye[$].height,Ne,be,ye[$].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,nt,ye[$].width,ye[$].height,0,Ne,be,ye[$].data);for(let Ie=0;Ie<ne.length;Ie++){let Oe=ne[Ie].image[$].image;D?fe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ie+1,0,0,Oe.width,Oe.height,Ne,be,Oe.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ie+1,nt,Oe.width,Oe.height,0,Ne,be,Oe.data)}}else{D?fe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ne,be,ye[$]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,nt,Ne,be,ye[$]);for(let Ie=0;Ie<ne.length;Ie++){let Oe=ne[Ie];D?fe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ie+1,0,0,Ne,be,Oe.image[$]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ie+1,nt,Ne,be,Oe.image[$])}}}m(b)&&f(e.TEXTURE_CUBE_MAP),X.__version=K.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Te(C,b,U,j,K,X){let Ee=a.convert(U.format,U.colorSpace),de=a.convert(U.type),Ce=x(U.internalFormat,Ee,de,U.colorSpace),Le=r.get(b),le=r.get(U);if(le.__renderTarget=b,!Le.__hasExternalTextures){let ye=Math.max(1,b.width>>X),ke=Math.max(1,b.height>>X);K===e.TEXTURE_3D||K===e.TEXTURE_2D_ARRAY?i.texImage3D(K,X,Ce,ye,ke,b.depth,0,Ee,de,null):i.texImage2D(K,X,Ce,ye,ke,0,Ee,de,null)}i.bindFramebuffer(e.FRAMEBUFFER,C),he(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,j,K,le.__webglTexture,0,oe(b)):(K===e.TEXTURE_2D||K>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,j,K,le.__webglTexture,X),i.bindFramebuffer(e.FRAMEBUFFER,null)}function Fe(C,b,U){if(e.bindRenderbuffer(e.RENDERBUFFER,C),b.depthBuffer){let j=b.depthTexture,K=j&&j.isDepthTexture?j.type:null,X=_(b.stencilBuffer,K),Ee=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,de=oe(b);he(b)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de,X,b.width,b.height):U?e.renderbufferStorageMultisample(e.RENDERBUFFER,de,X,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,X,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Ee,e.RENDERBUFFER,C)}else{let j=b.textures;for(let K=0;K<j.length;K++){let X=j[K],Ee=a.convert(X.format,X.colorSpace),de=a.convert(X.type),Ce=x(X.internalFormat,Ee,de,X.colorSpace),Le=oe(b);U&&he(b)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Le,Ce,b.width,b.height):he(b)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Le,Ce,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,Ce,b.width,b.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Re(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(e.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let U=r.get(b.depthTexture);U.__renderTarget=b,(!U.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Y(b.depthTexture,0);let j=U.__webglTexture,K=oe(b);if(b.depthTexture.format===qa)he(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0,K):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0);else if(b.depthTexture.format===Ya)he(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0,K):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function rt(C){let b=r.get(C),U=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let j=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){let K=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",K)};j.addEventListener("dispose",K),b.__depthDisposeCallback=K}b.__boundDepthTexture=j}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");let j=C.texture.mipmaps;j&&j.length>0?Re(b.__webglFramebuffer[0],C):Re(b.__webglFramebuffer,C)}else if(U){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(i.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=e.createRenderbuffer(),Fe(b.__webglDepthbuffer[j],C,!1);else{let K=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer[j];e.bindRenderbuffer(e.RENDERBUFFER,X),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,X)}}else{let j=C.texture.mipmaps;if(j&&j.length>0?i.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=e.createRenderbuffer(),Fe(b.__webglDepthbuffer,C,!1);else{let K=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,X),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,X)}}i.bindFramebuffer(e.FRAMEBUFFER,null)}function P(C,b,U){let j=r.get(C);b!==void 0&&Te(j.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),U!==void 0&&rt(C)}function Z(C){let b=C.texture,U=r.get(C),j=r.get(b);C.addEventListener("dispose",R);let K=C.textures,X=C.isWebGLCubeRenderTarget===!0,Ee=K.length>1;if(Ee||(j.__webglTexture===void 0&&(j.__webglTexture=e.createTexture()),j.__version=b.version,s.memory.textures++),X){U.__webglFramebuffer=[];for(let de=0;de<6;de++)if(b.mipmaps&&b.mipmaps.length>0){U.__webglFramebuffer[de]=[];for(let Ce=0;Ce<b.mipmaps.length;Ce++)U.__webglFramebuffer[de][Ce]=e.createFramebuffer()}else U.__webglFramebuffer[de]=e.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){U.__webglFramebuffer=[];for(let de=0;de<b.mipmaps.length;de++)U.__webglFramebuffer[de]=e.createFramebuffer()}else U.__webglFramebuffer=e.createFramebuffer();if(Ee)for(let de=0,Ce=K.length;de<Ce;de++){let Le=r.get(K[de]);Le.__webglTexture===void 0&&(Le.__webglTexture=e.createTexture(),s.memory.textures++)}if(C.samples>0&&he(C)===!1){U.__webglMultisampledFramebuffer=e.createFramebuffer(),U.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let de=0;de<K.length;de++){let Ce=K[de];U.__webglColorRenderbuffer[de]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,U.__webglColorRenderbuffer[de]);let Le=a.convert(Ce.format,Ce.colorSpace),le=a.convert(Ce.type),ye=x(Ce.internalFormat,Le,le,Ce.colorSpace,C.isXRRenderTarget===!0),ke=oe(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,ke,ye,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.RENDERBUFFER,U.__webglColorRenderbuffer[de])}e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer&&(U.__webglDepthRenderbuffer=e.createRenderbuffer(),Fe(U.__webglDepthRenderbuffer,C,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(X){i.bindTexture(e.TEXTURE_CUBE_MAP,j.__webglTexture),Xe(e.TEXTURE_CUBE_MAP,b);for(let de=0;de<6;de++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ce=0;Ce<b.mipmaps.length;Ce++)Te(U.__webglFramebuffer[de][Ce],C,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ce);else Te(U.__webglFramebuffer[de],C,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(b)&&f(e.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Ee){for(let de=0,Ce=K.length;de<Ce;de++){let Le=K[de],le=r.get(Le),ye=e.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ye=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(ye,le.__webglTexture),Xe(ye,Le),Te(U.__webglFramebuffer,C,Le,e.COLOR_ATTACHMENT0+de,ye,0),m(Le)&&f(ye)}i.unbindTexture()}else{let de=e.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(de=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(de,j.__webglTexture),Xe(de,b),b.mipmaps&&b.mipmaps.length>0)for(let Ce=0;Ce<b.mipmaps.length;Ce++)Te(U.__webglFramebuffer[Ce],C,b,e.COLOR_ATTACHMENT0,de,Ce);else Te(U.__webglFramebuffer,C,b,e.COLOR_ATTACHMENT0,de,0);m(b)&&f(de),i.unbindTexture()}C.depthBuffer&&rt(C)}function Q(C){let b=C.textures;for(let U=0,j=b.length;U<j;U++){let K=b[U];if(m(K)){let X=y(C),Ee=r.get(K).__webglTexture;i.bindTexture(X,Ee),f(X),i.unbindTexture()}}}let te=[],J=[];function ge(C){if(C.samples>0){if(he(C)===!1){let b=C.textures,U=C.width,j=C.height,K=e.COLOR_BUFFER_BIT,X=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ee=r.get(C),de=b.length>1;if(de)for(let Le=0;Le<b.length;Le++)i.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Le,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Le,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let Ce=C.texture.mipmaps;Ce&&Ce.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Le=0;Le<b.length;Le++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(K|=e.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(K|=e.STENCIL_BUFFER_BIT)),de){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ee.__webglColorRenderbuffer[Le]);let le=r.get(b[Le]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,le,0)}e.blitFramebuffer(0,0,U,j,0,0,U,j,K,e.NEAREST),l===!0&&(te.length=0,J.length=0,te.push(e.COLOR_ATTACHMENT0+Le),C.depthBuffer&&C.resolveDepthBuffer===!1&&(te.push(X),J.push(X),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,J)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,te))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),de)for(let Le=0;Le<b.length;Le++){i.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Le,e.RENDERBUFFER,Ee.__webglColorRenderbuffer[Le]);let le=r.get(b[Le]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Le,e.TEXTURE_2D,le,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let b=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[b])}}}function oe(C){return Math.min(n.maxSamples,C.samples)}function he(C){let b=r.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ye(C){let b=s.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Je(C,b){let U=C.colorSpace,j=C.format,K=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||U!==ei&&U!==kr&&(lt.getTransfer(U)===vt?(j!==pi||K!==tr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),b}function Ze(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=F,this.setTexture2D=Y,this.setTexture2DArray=V,this.setTexture3D=re,this.setTextureCube=W,this.rebindTextures=P,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=he}function Hb(e,t){function i(r,n=kr){let a,s=lt.getTransfer(n);if(r===tr)return e.UNSIGNED_BYTE;if(r===Yc)return e.UNSIGNED_SHORT_4_4_4_4;if(r===Zc)return e.UNSIGNED_SHORT_5_5_5_1;if(r===cp)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===hp)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===op)return e.BYTE;if(r===lp)return e.SHORT;if(r===Xa)return e.UNSIGNED_SHORT;if(r===qc)return e.INT;if(r===cn)return e.UNSIGNED_INT;if(r===Hi)return e.FLOAT;if(r===oa)return e.HALF_FLOAT;if(r===up)return e.ALPHA;if(r===dp)return e.RGB;if(r===pi)return e.RGBA;if(r===qa)return e.DEPTH_COMPONENT;if(r===Ya)return e.DEPTH_STENCIL;if(r===Jc)return e.RED;if(r===Kc)return e.RED_INTEGER;if(r===pp)return e.RG;if(r===$c)return e.RG_INTEGER;if(r===Qc)return e.RGBA_INTEGER;if(r===uo||r===po||r===fo||r===mo)if(s===vt)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===uo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===po)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===fo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===mo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===uo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===po)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===fo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===mo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===hc||r===uc||r===dc||r===pc)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===hc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===uc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===dc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===pc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===fc||r===mc||r===gc)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===fc||r===mc)return s===vt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===gc)return s===vt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===vc||r===xc||r===yc||r===_c||r===bc||r===Mc||r===Sc||r===Tc||r===Ec||r===wc||r===Ac||r===Rc||r===Cc||r===Ic)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===vc)return s===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===xc)return s===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===yc)return s===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===_c)return s===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===bc)return s===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Mc)return s===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Sc)return s===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Tc)return s===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ec)return s===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===wc)return s===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ac)return s===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Rc)return s===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Cc)return s===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ic)return s===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Pc||r===Lc||r===Dc)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Pc)return s===vt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Lc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Dc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Nc||r===Uc||r===Oc||r===Fc)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Nc)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Uc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Oc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Fc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ja?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}function jb(e,t){function i(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function r(m,f){f.color.getRGB(m.fogColor.value,Ip(e)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function n(m,f,y,x,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?a(m,f):f.isMeshToonMaterial?(a(m,f),u(m,f)):f.isMeshPhongMaterial?(a(m,f),h(m,f)):f.isMeshStandardMaterial?(a(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(a(m,f),v(m,f)):f.isMeshDepthMaterial?a(m,f):f.isMeshDistanceMaterial?(a(m,f),g(m,f)):f.isMeshNormalMaterial?a(m,f):f.isLineBasicMaterial?(s(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,y,x):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,i(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,i(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ft&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,i(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ft&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,i(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,i(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,i(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let y=t.get(f),x=y.envMap,_=y.envMapRotation;x&&(m.envMap.value=x,rn.copy(_),rn.x*=-1,rn.y*=-1,rn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(rn.y*=-1,rn.z*=-1),m.envMapRotation.value.setFromMatrix4(Xb.makeRotationFromEuler(rn)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,i(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,i(f.aoMap,m.aoMapTransform))}function s(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,i(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,x){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=x*.5,f.map&&(m.map.value=f.map,i(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,i(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,i(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,i(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,i(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,i(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,i(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,i(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,i(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ft&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,i(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,i(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,i(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,i(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,i(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,i(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,i(f.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){let y=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:n}}function qb(e,t,i,r){let n={},a={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){let _=x.program;r.uniformBlockBinding(y,_)}function c(y,x){let _=n[y.id];_===void 0&&(v(y),_=h(y),n[y.id]=_,y.addEventListener("dispose",m));let A=x.program;r.updateUBOMapping(y,A);let w=t.render.frame;a[y.id]!==w&&(d(y),a[y.id]=w)}function h(y){let x=u();y.__bindingPointIndex=x;let _=e.createBuffer(),A=y.__size,w=y.usage;return e.bindBuffer(e.UNIFORM_BUFFER,_),e.bufferData(e.UNIFORM_BUFFER,A,w),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,x,_),_}function u(){for(let y=0;y<o;y++)if(s.indexOf(y)===-1)return s.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let x=n[y.id],_=y.uniforms,A=y.__cache;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let w=0,R=_.length;w<R;w++){let L=Array.isArray(_[w])?_[w]:[_[w]];for(let S=0,M=L.length;S<M;S++){let I=L[S];if(p(I,w,S,A)===!0){let F=I.__offset,z=Array.isArray(I.value)?I.value:[I.value],k=0;for(let Y=0;Y<z.length;Y++){let V=z[Y],re=g(V);typeof V=="number"||typeof V=="boolean"?(I.__data[0]=V,e.bufferSubData(e.UNIFORM_BUFFER,F+k,I.__data)):V.isMatrix3?(I.__data[0]=V.elements[0],I.__data[1]=V.elements[1],I.__data[2]=V.elements[2],I.__data[3]=0,I.__data[4]=V.elements[3],I.__data[5]=V.elements[4],I.__data[6]=V.elements[5],I.__data[7]=0,I.__data[8]=V.elements[6],I.__data[9]=V.elements[7],I.__data[10]=V.elements[8],I.__data[11]=0):(V.toArray(I.__data,k),k+=re.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,F,I.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(y,x,_,A){let w=y.value,R=x+"_"+_;if(A[R]===void 0)return typeof w=="number"||typeof w=="boolean"?A[R]=w:A[R]=w.clone(),!0;{let L=A[R];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return A[R]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function v(y){let x=y.uniforms,_=0,A=16;for(let R=0,L=x.length;R<L;R++){let S=Array.isArray(x[R])?x[R]:[x[R]];for(let M=0,I=S.length;M<I;M++){let F=S[M],z=Array.isArray(F.value)?F.value:[F.value];for(let k=0,Y=z.length;k<Y;k++){let V=z[k],re=g(V),W=_%A,ce=W%re.boundary,xe=W+ce;_+=ce,xe!==0&&A-xe<re.storage&&(_+=A-xe),F.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=re.storage}}}let w=_%A;return w>0&&(_+=A-w),y.__size=_,y.__cache={},this}function g(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){let x=y.target;x.removeEventListener("dispose",m);let _=s.indexOf(x.__bindingPointIndex);s.splice(_,1),e.deleteBuffer(n[x.id]),delete n[x.id],delete a[x.id]}function f(){for(let y in n)e.deleteBuffer(n[y]);s=[],n={},a={}}return{bind:l,update:c,dispose:f}}var dm,ku,pm,To,fm,xr,er,Ft,Qt,Br,Jn,Bu,Hu,zu,mm,sn,gm,vm,xm,ym,_m,bm,Mm,Sm,Ql,ec,Tm,Em,wm,Am,Rm,Cm,Im,Pm,Lm,tc,ic,rc,Qn,nc,ac,sc,oc,Xc,Dm,Nm,Hr,Um,Om,Fm,km,Bm,Hm,zm,Gu,Gm,sp,ea,ta,lc,cc,Eo,Mr,yr,Wa,Wt,jc,Yn,di,Ha,Qi,tr,op,lp,Xa,qc,cn,Hi,oa,Yc,Zc,ja,cp,hp,up,dp,pi,qa,Ya,Jc,Kc,pp,$c,Qc,uo,po,fo,mo,hc,uc,dc,pc,fc,mc,gc,vc,xc,yc,_c,bc,Mc,Sc,Tc,Ec,wc,Ac,Rc,Cc,Ic,Pc,Lc,Dc,Nc,Uc,Oc,Fc,ia,ra,fl,Vu,Wu,Xu,Vm,fp,wo,ts,Wm,Xm,Ao,jm,kr,Ut,ei,yo,vt,Cn,ju,qm,Ym,Zm,mp,Jm,Km,$m,Qm,kc,gp,qu,zi,_o,la,Kt,Yu,Kn,na,vp,ee,oi,E,ml,Zu,et,gl,Ju,Ku,$u,lt,In,yg,_g,th,bg,xl,ti,dt,Mg,zr,Sp,Sg,Xt,dr,Oi,Ls,Pn,Ln,Dn,Lr,Dr,Kr,Ia,Ds,Ns,$r,Tg,Pa,_l,Ai,pr,bl,Us,Nr,Ml,Os,Sl,Ro,Ue,Nn,Fi,Eg,wg,Ur,Fs,gi,Qu,ed,ir,Ep,Ag,td,Un,fr,ks,La,Rg,Cg,id,rd,nd,ad,Ig,On,Tl,Ot,ki,mr,El,gr,Fn,kn,sd,wl,Al,Rl,Cl,Il,Pl,Xn,wp,Or,Bs,Se,$t,Pg,xi,At,dS,Bt,Hs,Dg,wt,ih,Ap,Be,Ng,Ei,Dl,Bn,vi,Da,Vt,xt,od,Qr,zs,ld,Gs,Vs,Ws,Nl,Xs,cd,js,ut,dn,Fg,kg,Bg,rr,rh,Fr,hd,ud,Yt,Hn,zn,Hg,Pp,zg,je,Gg,Ul,Lp,nh,ah,ai,sh,pS,fS,mS,gS,vS,xS,yS,_S,bS,MS,SS,TS,ES,wS,dd,pd,fd,Vg,md,Ys,Ol,gd,Fl,oh,lh,Co,vd,Wg,Up,Ka,Gn,xd,Zs,yd,Xg,Na,Ua,Io,kl,jg,qg,nn,en,Yg,Js,is,Ji,Ki,Zg,Jg,AS,RS,CS,IS,PS,LS,DS,NS,US,OS,FS,rs,bo,Mo,_d,Oa,Ks,Bl,bd,Po,Md,Sd,Lo,kp,ch,Td,Hc,Qs,eo,Bp,Do,Hp,zp,ca,No,Tr,pn,ns,Kg,to,io,Hl,ro,$g,nr,hh,Qg,no,zl,Gl,Vl,ev,Yp,lv,Zp,cv,Jp,Kp,$p,So,hv,Ad,as,Rv,ln,Uo,Cv,Pv,of,Lv,Er,Oo,Dv,Gi,Uv,ar,Ov,Fv,kv,kS,ha,Vi,xf,Fo,Bv,Hv,ua,Vv,Wv,Xv,Wi,da,_f,un,jv,sr,pa,Sr,ko,_r,Zv,Jv,fn,vr,Kv,dh,Vn,$v,bf,Bo,Mf,Wl,Dd,Nd,ph,Qv,Sf,Ud,Fa,Xl,ex,Tf,Ho,tx,zo,fa,jl,Ef,BS,HS,zS,ix,GS,VS,WS,XS,jS,qS,YS,ZS,JS,fh,rx,mh,nx,ax,sx,ox,lx,cx,hx,ux,Et,KS,$S,QS,eT,tT,iT,rT,nT,aT,sT,oT,lT,cT,hT,uT,dT,pT,fT,mT,gT,vT,xT,yT,_T,fx,mx,gx,vx,xx,yx,_x,bx,Mx,Sx,Tx,Ex,wx,Ax,Rx,Cx,Ix,Px,Lx,Dx,Nx,Ux,Ox,Fx,kx,Bx,Hx,zx,Gx,Vx,Wx,Xx,jx,qx,Yx,Zx,Jx,Kx,$x,Qx,ey,ty,iy,ry,ny,ay,sy,oy,ly,cy,hy,uy,dy,py,fy,my,gy,vy,xy,yy,_y,by,My,Sy,Ty,Ey,wy,Ay,Ry,Cy,Iy,Py,Ly,Dy,Ny,Uy,Oy,Fy,ky,By,Hy,zy,Gy,Vy,Wy,Xy,jy,qy,Yy,Zy,Jy,Ky,$y,Qy,e1,t1,i1,r1,n1,a1,s1,o1,l1,c1,h1,u1,d1,p1,f1,m1,g1,v1,x1,y1,_1,b1,M1,S1,T1,E1,w1,A1,R1,C1,I1,P1,L1,D1,N1,U1,O1,F1,k1,B1,H1,z1,G1,V1,W1,X1,j1,Ke,ve,$i,lo,tn,q1,Zn,Fd,on,ql,kd,Yl,Zl,Jl,Kl,an,Wn,Bd,e_,Vc,Af,Vd,Rf,Cf,If,Wd,Xd,jd,qd,Yd,J_,K_,$_,$l,xo,eb,tb,Kd,ho,hb,ub,pb,bb,Mb,Sb,Ib,Nb,Ub,Fb,zb,Gb,Vb,Wb,rn,Xb,Pf,wr=um(()=>{dm=0,ku=1,pm=2,To=1,fm=2,xr=3,er=0,Ft=1,Qt=2,Br=0,Jn=1,Bu=2,Hu=3,zu=4,mm=5,sn=100,gm=101,vm=102,xm=103,ym=104,_m=200,bm=201,Mm=202,Sm=203,Ql=204,ec=205,Tm=206,Em=207,wm=208,Am=209,Rm=210,Cm=211,Im=212,Pm=213,Lm=214,tc=0,ic=1,rc=2,Qn=3,nc=4,ac=5,sc=6,oc=7,Xc=0,Dm=1,Nm=2,Hr=0,Um=1,Om=2,Fm=3,km=4,Bm=5,Hm=6,zm=7,Gu="attached",Gm="detached",sp=300,ea=301,ta=302,lc=303,cc=304,Eo=306,Mr=1e3,yr=1001,Wa=1002,Wt=1003,jc=1004,Yn=1005,di=1006,Ha=1007,Qi=1008,tr=1009,op=1010,lp=1011,Xa=1012,qc=1013,cn=1014,Hi=1015,oa=1016,Yc=1017,Zc=1018,ja=1020,cp=35902,hp=35899,up=1021,dp=1022,pi=1023,qa=1026,Ya=1027,Jc=1028,Kc=1029,pp=1030,$c=1031,Qc=1033,uo=33776,po=33777,fo=33778,mo=33779,hc=35840,uc=35841,dc=35842,pc=35843,fc=36196,mc=37492,gc=37496,vc=37808,xc=37809,yc=37810,_c=37811,bc=37812,Mc=37813,Sc=37814,Tc=37815,Ec=37816,wc=37817,Ac=37818,Rc=37819,Cc=37820,Ic=37821,Pc=36492,Lc=36494,Dc=36495,Nc=36283,Uc=36284,Oc=36285,Fc=36286,ia=2300,ra=2301,fl=2302,Vu=2400,Wu=2401,Xu=2402,Vm=2500,fp=0,wo=1,ts=2,Wm=3200,Xm=3201,Ao=0,jm=1,kr="",Ut="srgb",ei="srgb-linear",yo="linear",vt="srgb",Cn=7680,ju=519,qm=512,Ym=513,Zm=514,mp=515,Jm=516,Km=517,$m=518,Qm=519,kc=35044,gp=35048,qu="300 es",zi=2e3,_o=2001,la=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let n=r.indexOf(t);n!==-1&&r.splice(n,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let n=0,a=r.length;n<a;n++)r[n].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yu=1234567,Kn=Math.PI/180,na=180/Math.PI;vp={DEG2RAD:Kn,RAD2DEG:na,generateUUID:wi,clamp:$e,euclideanModulo:eh,mapLinear:eg,inverseLerp:tg,lerp:za,damp:ig,pingpong:rg,smoothstep:ng,smootherstep:ag,randInt:sg,randFloat:og,randFloatSpread:lg,seededRandom:cg,degToRad:hg,radToDeg:ug,isPowerOfTwo:dg,ceilPowerOfTwo:pg,floorPowerOfTwo:fg,setQuaternionFromProperEuler:mg,normalize:mt,denormalize:Bi},ee=class xp{constructor(t=0,i=0){xp.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6],this.y=n[1]*i+n[4]*r+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=$e(this.x,t.x,i.x),this.y=$e(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=$e(this.x,t,i),this.y=$e(this.y,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar($e(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos($e(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),n=Math.sin(i),a=this.x-t.x,s=this.y-t.y;return this.x=a*r-s*n+t.x,this.y=a*n+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},oi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,n,a,s){let o=i[r+0],l=i[r+1],c=i[r+2],h=i[r+3],u=n[a+0],d=n[a+1],p=n[a+2],v=n[a+3];if(s===0){e[t+0]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h;return}if(s===1){e[t+0]=u,e[t+1]=d,e[t+2]=p,e[t+3]=v;return}if(h!==v||o!==u||l!==d||c!==p){let g=1-s,m=o*u+l*d+c*p+h*v,f=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let _=Math.sqrt(y),A=Math.atan2(_,m*f);g=Math.sin(g*A)/_,s=Math.sin(s*A)/_}let x=s*f;if(o=o*g+u*x,l=l*g+d*x,c=c*g+p*x,h=h*g+v*x,g===1-s){let _=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=_,l*=_,c*=_,h*=_}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,n,a){let s=i[r],o=i[r+1],l=i[r+2],c=i[r+3],h=n[a],u=n[a+1],d=n[a+2],p=n[a+3];return e[t]=s*p+c*h+o*d-l*u,e[t+1]=o*p+c*u+l*h-s*d,e[t+2]=l*p+c*d+s*u-o*h,e[t+3]=c*p-s*h-o*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,n=e._z,a=e._order,s=Math.cos,o=Math.sin,l=s(i/2),c=s(r/2),h=s(n/2),u=o(i/2),d=o(r/2),p=o(n/2);switch(a){case"XYZ":this._x=u*c*h+l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h-u*d*p;break;case"YXZ":this._x=u*c*h+l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h+u*d*p;break;case"ZXY":this._x=u*c*h-l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h-u*d*p;break;case"ZYX":this._x=u*c*h-l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h+u*d*p;break;case"YZX":this._x=u*c*h+l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h-u*d*p;break;case"XZY":this._x=u*c*h-l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],n=t[8],a=t[1],s=t[5],o=t[9],l=t[2],c=t[6],h=t[10],u=i+s+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-o)*d,this._y=(n-l)*d,this._z=(a-r)*d}else if(i>s&&i>h){let d=2*Math.sqrt(1+i-s-h);this._w=(c-o)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(n+l)/d}else if(s>h){let d=2*Math.sqrt(1+s-i-h);this._w=(n-l)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(o+c)/d}else{let d=2*Math.sqrt(1+h-i-s);this._w=(a-r)/d,this._x=(n+l)/d,this._y=(o+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,n=e._z,a=e._w,s=t._x,o=t._y,l=t._z,c=t._w;return this._x=i*c+a*s+r*l-n*o,this._y=r*c+a*o+n*s-i*l,this._z=n*c+a*l+i*o-r*s,this._w=a*c-i*s-r*o-n*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,n=this._z,a=this._w,s=a*e._w+i*e._x+r*e._y+n*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=a,this._x=i,this._y=r,this._z=n,this;let o=1-s*s;if(o<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*n+t*this._z,this.normalize(),this}let l=Math.sqrt(o),c=Math.atan2(l,s),h=Math.sin((1-t)*c)/l,u=Math.sin(t*c)/l;return this._w=a*h+this._w*u,this._x=i*h+this._x*u,this._y=r*h+this._y*u,this._z=n*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),n=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),n*Math.sin(t),n*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},E=class yp{constructor(t=0,i=0,r=0){yp.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Zu.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Zu.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,n=this.z,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6]*n,this.y=a[1]*i+a[4]*r+a[7]*n,this.z=a[2]*i+a[5]*r+a[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,n=this.z,a=t.elements,s=1/(a[3]*i+a[7]*r+a[11]*n+a[15]);return this.x=(a[0]*i+a[4]*r+a[8]*n+a[12])*s,this.y=(a[1]*i+a[5]*r+a[9]*n+a[13])*s,this.z=(a[2]*i+a[6]*r+a[10]*n+a[14])*s,this}applyQuaternion(t){let i=this.x,r=this.y,n=this.z,a=t.x,s=t.y,o=t.z,l=t.w,c=2*(s*n-o*r),h=2*(o*i-a*n),u=2*(a*r-s*i);return this.x=i+l*c+s*u-o*h,this.y=r+l*h+o*c-a*u,this.z=n+l*u+a*h-s*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,n=this.z,a=t.elements;return this.x=a[0]*i+a[4]*r+a[8]*n,this.y=a[1]*i+a[5]*r+a[9]*n,this.z=a[2]*i+a[6]*r+a[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=$e(this.x,t.x,i.x),this.y=$e(this.y,t.y,i.y),this.z=$e(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=$e(this.x,t,i),this.y=$e(this.y,t,i),this.z=$e(this.z,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar($e(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,n=t.y,a=t.z,s=i.x,o=i.y,l=i.z;return this.x=n*l-a*o,this.y=a*s-r*l,this.z=r*o-n*s,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return ml.copy(this).projectOnVector(t),this.sub(ml)}reflect(t){return this.sub(ml.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos($e(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,n=this.z-t.z;return i*i+r*r+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let n=Math.sin(i)*t;return this.x=n*Math.sin(r),this.y=Math.cos(i)*t,this.z=n*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=n,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ml=new E,Zu=new oi,et=class _p{constructor(t,i,r,n,a,s,o,l,c){_p.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,n,a,s,o,l,c)}set(t,i,r,n,a,s,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=i,h[4]=a,h[5]=l,h[6]=r,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,n=i.elements,a=this.elements,s=r[0],o=r[3],l=r[6],c=r[1],h=r[4],u=r[7],d=r[2],p=r[5],v=r[8],g=n[0],m=n[3],f=n[6],y=n[1],x=n[4],_=n[7],A=n[2],w=n[5],R=n[8];return a[0]=s*g+o*y+l*A,a[3]=s*m+o*x+l*w,a[6]=s*f+o*_+l*R,a[1]=c*g+h*y+u*A,a[4]=c*m+h*x+u*w,a[7]=c*f+h*_+u*R,a[2]=d*g+p*y+v*A,a[5]=d*m+p*x+v*w,a[8]=d*f+p*_+v*R,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return i*s*h-i*o*c-r*a*h+r*o*l+n*a*c-n*s*l}invert(){let t=this.elements,i=t[0],r=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*s-o*c,d=o*l-h*a,p=c*a-s*l,v=i*u+r*d+n*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/v;return t[0]=u*g,t[1]=(n*c-h*r)*g,t[2]=(o*r-n*s)*g,t[3]=d*g,t[4]=(h*i-n*l)*g,t[5]=(n*a-o*i)*g,t[6]=p*g,t[7]=(r*l-c*i)*g,t[8]=(s*i-r*a)*g,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,n,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(r*l,r*c,-r*(l*s+c*o)+s+t,-n*c,n*l,-n*(-c*s+l*o)+o+i,0,0,1),this}scale(t,i){return this.premultiply(gl.makeScale(t,i)),this}rotate(t){return this.premultiply(gl.makeRotation(-t)),this}translate(t,i){return this.premultiply(gl.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let n=0;n<9;n++)if(i[n]!==r[n])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gl=new et;Ju={};Ku=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$u=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);lt=xg();yg=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{In===void 0&&(In=Za("canvas")),In.width=e.width,In.height=e.height;let r=In.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=In}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Za("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),n=r.data;for(let a=0;a<n.length;a++)n[a]=br(n[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(br(t[i]/255)*255):t[i]=br(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_g=0,th=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=wi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let n;if(Array.isArray(r)){n=[];for(let a=0,s=r.length;a<s;a++)r[a].isDataTexture?n.push(vl(r[a].image)):n.push(vl(r[a]))}else n=vl(r);i.url=n}return t||(e.images[this.uuid]=i),i}};bg=0,xl=new E,ti=class go extends la{constructor(t=go.DEFAULT_IMAGE,i=go.DEFAULT_MAPPING,r=yr,n=yr,a=di,s=Qi,o=pi,l=tr,c=go.DEFAULT_ANISOTROPY,h=kr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=wi(),this.name="",this.source=new th(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=n,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(xl).x}get height(){return this.source.getSize(xl).y}get depth(){return this.source.getSize(xl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let n=this[i];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}n&&r&&n.isVector2&&r.isVector2||n&&r&&n.isVector3&&r.isVector3||n&&r&&n.isMatrix3&&r.isMatrix3?n.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mr:t.x=t.x-Math.floor(t.x);break;case yr:t.x=t.x<0?0:1;break;case Wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mr:t.y=t.y-Math.floor(t.y);break;case yr:t.y=t.y<0?0:1;break;case Wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ti.DEFAULT_IMAGE=null;ti.DEFAULT_MAPPING=sp;ti.DEFAULT_ANISOTROPY=1;dt=class Mp{constructor(t=0,i=0,r=0,n=1){Mp.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,n){return this.x=t,this.y=i,this.z=r,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,n=this.z,a=this.w,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*n+s[12]*a,this.y=s[1]*i+s[5]*r+s[9]*n+s[13]*a,this.z=s[2]*i+s[6]*r+s[10]*n+s[14]*a,this.w=s[3]*i+s[7]*r+s[11]*n+s[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,n,a,s=t.elements,o=s[0],l=s[4],c=s[8],h=s[1],u=s[5],d=s[9],p=s[2],v=s[6],g=s[10];if(Math.abs(l-h)<.01&&Math.abs(c-p)<.01&&Math.abs(d-v)<.01){if(Math.abs(l+h)<.1&&Math.abs(c+p)<.1&&Math.abs(d+v)<.1&&Math.abs(o+u+g-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let f=(o+1)/2,y=(u+1)/2,x=(g+1)/2,_=(l+h)/4,A=(c+p)/4,w=(d+v)/4;return f>y&&f>x?f<.01?(r=0,n=.707106781,a=.707106781):(r=Math.sqrt(f),n=_/r,a=A/r):y>x?y<.01?(r=.707106781,n=0,a=.707106781):(n=Math.sqrt(y),r=_/n,a=w/n):x<.01?(r=.707106781,n=.707106781,a=0):(a=Math.sqrt(x),r=A/a,n=w/a),this.set(r,n,a,i),this}let m=Math.sqrt((v-d)*(v-d)+(c-p)*(c-p)+(h-l)*(h-l));return Math.abs(m)<.001&&(m=1),this.x=(v-d)/m,this.y=(c-p)/m,this.z=(h-l)/m,this.w=Math.acos((o+u+g-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=$e(this.x,t.x,i.x),this.y=$e(this.y,t.y,i.y),this.z=$e(this.z,t.z,i.z),this.w=$e(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=$e(this.x,t,i),this.y=$e(this.y,t,i),this.z=$e(this.z,t,i),this.w=$e(this.w,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar($e(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mg=class extends la{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let r={width:e,height:t,depth:i.depth},n=new ti(r);this.textures=[];let a=i.count;for(let s=0;s<a;s++)this.textures[s]=n.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:di,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,n=this.textures.length;r<n;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new th(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zr=class extends Mg{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Sp=class extends ti{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Sg=class extends ti{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xt=class{constructor(e=new E(1/0,1/0,1/0),t=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let n=i.getAttribute("position");if(t===!0&&n!==void 0&&e.isInstancedMesh!==!0)for(let a=0,s=n.count;a<s;a++)e.isMesh===!0?e.getVertexPosition(a,Oi):Oi.fromBufferAttribute(n,a),Oi.applyMatrix4(e.matrixWorld),this.expandByPoint(Oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ls.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ls.copy(i.boundingBox)),Ls.applyMatrix4(e.matrixWorld),this.union(Ls)}let r=e.children;for(let n=0,a=r.length;n<a;n++)this.expandByObject(r[n],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Oi),Oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ia),Ds.subVectors(this.max,Ia),Pn.subVectors(e.a,Ia),Ln.subVectors(e.b,Ia),Dn.subVectors(e.c,Ia),Lr.subVectors(Ln,Pn),Dr.subVectors(Dn,Ln),Kr.subVectors(Pn,Dn);let t=[0,-Lr.z,Lr.y,0,-Dr.z,Dr.y,0,-Kr.z,Kr.y,Lr.z,0,-Lr.x,Dr.z,0,-Dr.x,Kr.z,0,-Kr.x,-Lr.y,Lr.x,0,-Dr.y,Dr.x,0,-Kr.y,Kr.x,0];return!yl(t,Pn,Ln,Dn,Ds)||(t=[1,0,0,0,1,0,0,0,1],!yl(t,Pn,Ln,Dn,Ds))?!1:(Ns.crossVectors(Lr,Dr),t=[Ns.x,Ns.y,Ns.z],yl(t,Pn,Ln,Dn,Ds))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(dr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),dr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),dr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),dr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),dr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),dr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),dr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),dr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(dr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},dr=[new E,new E,new E,new E,new E,new E,new E,new E],Oi=new E,Ls=new Xt,Pn=new E,Ln=new E,Dn=new E,Lr=new E,Dr=new E,Kr=new E,Ia=new E,Ds=new E,Ns=new E,$r=new E;Tg=new Xt,Pa=new E,_l=new E,Ai=class{constructor(e=new E,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Tg.setFromPoints(e).getCenter(i);let r=0;for(let n=0,a=e.length;n<a;n++)r=Math.max(r,i.distanceToSquared(e[n]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pa.subVectors(e,this.center);let t=Pa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Pa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_l.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pa.copy(e.center).add(_l)),this.expandByPoint(Pa.copy(e.center).sub(_l))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pr=new E,bl=new E,Us=new E,Nr=new E,Ml=new E,Os=new E,Sl=new E,Ro=class{constructor(e=new E,t=new E(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pr.copy(this.origin).addScaledVector(this.direction,t),pr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){bl.copy(e).add(t).multiplyScalar(.5),Us.copy(t).sub(e).normalize(),Nr.copy(this.origin).sub(bl);let n=e.distanceTo(t)*.5,a=-this.direction.dot(Us),s=Nr.dot(this.direction),o=-Nr.dot(Us),l=Nr.lengthSq(),c=Math.abs(1-a*a),h,u,d,p;if(c>0)if(h=a*o-s,u=a*s-o,p=n*c,h>=0)if(u>=-p)if(u<=p){let v=1/c;h*=v,u*=v,d=h*(h+a*u+2*s)+u*(a*h+u+2*o)+l}else u=n,h=Math.max(0,-(a*u+s)),d=-h*h+u*(u+2*o)+l;else u=-n,h=Math.max(0,-(a*u+s)),d=-h*h+u*(u+2*o)+l;else u<=-p?(h=Math.max(0,-(-a*n+s)),u=h>0?-n:Math.min(Math.max(-n,-o),n),d=-h*h+u*(u+2*o)+l):u<=p?(h=0,u=Math.min(Math.max(-n,-o),n),d=u*(u+2*o)+l):(h=Math.max(0,-(a*n+s)),u=h>0?n:Math.min(Math.max(-n,-o),n),d=-h*h+u*(u+2*o)+l);else u=a>0?-n:n,h=Math.max(0,-(a*u+s)),d=-h*h+u*(u+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(bl).addScaledVector(Us,u),d}intersectSphere(e,t){pr.subVectors(e.center,this.origin);let i=pr.dot(this.direction),r=pr.dot(pr)-i*i,n=e.radius*e.radius;if(r>n)return null;let a=Math.sqrt(n-r),s=i-a,o=i+a;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,n,a,s,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),c>=0?(n=(e.min.y-u.y)*c,a=(e.max.y-u.y)*c):(n=(e.max.y-u.y)*c,a=(e.min.y-u.y)*c),i>a||n>r||((n>i||isNaN(i))&&(i=n),(a<r||isNaN(r))&&(r=a),h>=0?(s=(e.min.z-u.z)*h,o=(e.max.z-u.z)*h):(s=(e.max.z-u.z)*h,o=(e.min.z-u.z)*h),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,pr)!==null}intersectTriangle(e,t,i,r,n){Ml.subVectors(t,e),Os.subVectors(i,e),Sl.crossVectors(Ml,Os);let a=this.direction.dot(Sl),s;if(a>0){if(r)return null;s=1}else if(a<0)s=-1,a=-a;else return null;Nr.subVectors(this.origin,e);let o=s*this.direction.dot(Os.crossVectors(Nr,Os));if(o<0)return null;let l=s*this.direction.dot(Ml.cross(Nr));if(l<0||o+l>a)return null;let c=-s*Nr.dot(Sl);return c<0?null:this.at(c/a,n)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class Bc{constructor(t,i,r,n,a,s,o,l,c,h,u,d,p,v,g,m){Bc.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,n,a,s,o,l,c,h,u,d,p,v,g,m)}set(t,i,r,n,a,s,o,l,c,h,u,d,p,v,g,m){let f=this.elements;return f[0]=t,f[4]=i,f[8]=r,f[12]=n,f[1]=a,f[5]=s,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=v,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bc().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){let i=this.elements,r=t.elements,n=1/Nn.setFromMatrixColumn(t,0).length(),a=1/Nn.setFromMatrixColumn(t,1).length(),s=1/Nn.setFromMatrixColumn(t,2).length();return i[0]=r[0]*n,i[1]=r[1]*n,i[2]=r[2]*n,i[3]=0,i[4]=r[4]*a,i[5]=r[5]*a,i[6]=r[6]*a,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,n=t.y,a=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(n),c=Math.sin(n),h=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){let d=s*h,p=s*u,v=o*h,g=o*u;i[0]=l*h,i[4]=-l*u,i[8]=c,i[1]=p+v*c,i[5]=d-g*c,i[9]=-o*l,i[2]=g-d*c,i[6]=v+p*c,i[10]=s*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,v=c*h,g=c*u;i[0]=d+g*o,i[4]=v*o-p,i[8]=s*c,i[1]=s*u,i[5]=s*h,i[9]=-o,i[2]=p*o-v,i[6]=g+d*o,i[10]=s*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,v=c*h,g=c*u;i[0]=d-g*o,i[4]=-s*u,i[8]=v+p*o,i[1]=p+v*o,i[5]=s*h,i[9]=g-d*o,i[2]=-s*c,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let d=s*h,p=s*u,v=o*h,g=o*u;i[0]=l*h,i[4]=v*c-p,i[8]=d*c+g,i[1]=l*u,i[5]=g*c+d,i[9]=p*c-v,i[2]=-c,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let d=s*l,p=s*c,v=o*l,g=o*c;i[0]=l*h,i[4]=g-d*u,i[8]=v*u+p,i[1]=u,i[5]=s*h,i[9]=-o*h,i[2]=-c*h,i[6]=p*u+v,i[10]=d-g*u}else if(t.order==="XZY"){let d=s*l,p=s*c,v=o*l,g=o*c;i[0]=l*h,i[4]=-u,i[8]=c*h,i[1]=d*u+g,i[5]=s*h,i[9]=p*u-v,i[2]=v*u-p,i[6]=o*h,i[10]=g*u+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Eg,t,wg)}lookAt(t,i,r){let n=this.elements;return gi.subVectors(t,i),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),Ur.crossVectors(r,gi),Ur.lengthSq()===0&&(Math.abs(r.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),Ur.crossVectors(r,gi)),Ur.normalize(),Fs.crossVectors(gi,Ur),n[0]=Ur.x,n[4]=Fs.x,n[8]=gi.x,n[1]=Ur.y,n[5]=Fs.y,n[9]=gi.y,n[2]=Ur.z,n[6]=Fs.z,n[10]=gi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,n=i.elements,a=this.elements,s=r[0],o=r[4],l=r[8],c=r[12],h=r[1],u=r[5],d=r[9],p=r[13],v=r[2],g=r[6],m=r[10],f=r[14],y=r[3],x=r[7],_=r[11],A=r[15],w=n[0],R=n[4],L=n[8],S=n[12],M=n[1],I=n[5],F=n[9],z=n[13],k=n[2],Y=n[6],V=n[10],re=n[14],W=n[3],ce=n[7],xe=n[11],ze=n[15];return a[0]=s*w+o*M+l*k+c*W,a[4]=s*R+o*I+l*Y+c*ce,a[8]=s*L+o*F+l*V+c*xe,a[12]=s*S+o*z+l*re+c*ze,a[1]=h*w+u*M+d*k+p*W,a[5]=h*R+u*I+d*Y+p*ce,a[9]=h*L+u*F+d*V+p*xe,a[13]=h*S+u*z+d*re+p*ze,a[2]=v*w+g*M+m*k+f*W,a[6]=v*R+g*I+m*Y+f*ce,a[10]=v*L+g*F+m*V+f*xe,a[14]=v*S+g*z+m*re+f*ze,a[3]=y*w+x*M+_*k+A*W,a[7]=y*R+x*I+_*Y+A*ce,a[11]=y*L+x*F+_*V+A*xe,a[15]=y*S+x*z+_*re+A*ze,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],n=t[8],a=t[12],s=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],v=t[3],g=t[7],m=t[11],f=t[15];return v*(+a*l*u-n*c*u-a*o*d+r*c*d+n*o*p-r*l*p)+g*(+i*l*p-i*c*d+a*s*d-n*s*p+n*c*h-a*l*h)+m*(+i*c*u-i*o*p-a*s*u+r*s*p+a*o*h-r*c*h)+f*(-n*o*h-i*l*u+i*o*d+n*s*u-r*s*d+r*l*h)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=i,n[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],v=t[12],g=t[13],m=t[14],f=t[15],y=u*m*c-g*d*c+g*l*p-o*m*p-u*l*f+o*d*f,x=v*d*c-h*m*c-v*l*p+s*m*p+h*l*f-s*d*f,_=h*g*c-v*u*c+v*o*p-s*g*p-h*o*f+s*u*f,A=v*u*l-h*g*l-v*o*d+s*g*d+h*o*m-s*u*m,w=i*y+r*x+n*_+a*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return t[0]=y*R,t[1]=(g*d*a-u*m*a-g*n*p+r*m*p+u*n*f-r*d*f)*R,t[2]=(o*m*a-g*l*a+g*n*c-r*m*c-o*n*f+r*l*f)*R,t[3]=(u*l*a-o*d*a-u*n*c+r*d*c+o*n*p-r*l*p)*R,t[4]=x*R,t[5]=(h*m*a-v*d*a+v*n*p-i*m*p-h*n*f+i*d*f)*R,t[6]=(v*l*a-s*m*a-v*n*c+i*m*c+s*n*f-i*l*f)*R,t[7]=(s*d*a-h*l*a+h*n*c-i*d*c-s*n*p+i*l*p)*R,t[8]=_*R,t[9]=(v*u*a-h*g*a-v*r*p+i*g*p+h*r*f-i*u*f)*R,t[10]=(s*g*a-v*o*a+v*r*c-i*g*c-s*r*f+i*o*f)*R,t[11]=(h*o*a-s*u*a-h*r*c+i*u*c+s*r*p-i*o*p)*R,t[12]=A*R,t[13]=(h*g*n-v*u*n+v*r*d-i*g*d-h*r*m+i*u*m)*R,t[14]=(v*o*n-s*g*n-v*r*l+i*g*l+s*r*m-i*o*m)*R,t[15]=(s*u*n-h*o*n+h*r*l-i*u*l-s*r*d+i*o*d)*R,this}scale(t){let i=this.elements,r=t.x,n=t.y,a=t.z;return i[0]*=r,i[4]*=n,i[8]*=a,i[1]*=r,i[5]*=n,i[9]*=a,i[2]*=r,i[6]*=n,i[10]*=a,i[3]*=r,i[7]*=n,i[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,n))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),n=Math.sin(i),a=1-r,s=t.x,o=t.y,l=t.z,c=a*s,h=a*o;return this.set(c*s+r,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+r,h*l-n*s,0,c*l-n*o,h*l+n*s,a*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,n,a,s){return this.set(1,r,a,0,t,1,s,0,i,n,1,0,0,0,0,1),this}compose(t,i,r){let n=this.elements,a=i._x,s=i._y,o=i._z,l=i._w,c=a+a,h=s+s,u=o+o,d=a*c,p=a*h,v=a*u,g=s*h,m=s*u,f=o*u,y=l*c,x=l*h,_=l*u,A=r.x,w=r.y,R=r.z;return n[0]=(1-(g+f))*A,n[1]=(p+_)*A,n[2]=(v-x)*A,n[3]=0,n[4]=(p-_)*w,n[5]=(1-(d+f))*w,n[6]=(m+y)*w,n[7]=0,n[8]=(v+x)*R,n[9]=(m-y)*R,n[10]=(1-(d+g))*R,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,i,r){let n=this.elements,a=Nn.set(n[0],n[1],n[2]).length(),s=Nn.set(n[4],n[5],n[6]).length(),o=Nn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(a=-a),t.x=n[12],t.y=n[13],t.z=n[14],Fi.copy(this);let l=1/a,c=1/s,h=1/o;return Fi.elements[0]*=l,Fi.elements[1]*=l,Fi.elements[2]*=l,Fi.elements[4]*=c,Fi.elements[5]*=c,Fi.elements[6]*=c,Fi.elements[8]*=h,Fi.elements[9]*=h,Fi.elements[10]*=h,i.setFromRotationMatrix(Fi),r.x=a,r.y=s,r.z=o,this}makePerspective(t,i,r,n,a,s,o=zi,l=!1){let c=this.elements,h=2*a/(i-t),u=2*a/(r-n),d=(i+t)/(i-t),p=(r+n)/(r-n),v,g;if(l)v=a/(s-a),g=s*a/(s-a);else if(o===zi)v=-(s+a)/(s-a),g=-2*s*a/(s-a);else if(o===_o)v=-s/(s-a),g=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,i,r,n,a,s,o=zi,l=!1){let c=this.elements,h=2/(i-t),u=2/(r-n),d=-(i+t)/(i-t),p=-(r+n)/(r-n),v,g;if(l)v=1/(s-a),g=s/(s-a);else if(o===zi)v=-2/(s-a),g=-(s+a)/(s-a);else if(o===_o)v=-1/(s-a),g=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let n=0;n<16;n++)if(i[n]!==r[n])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},Nn=new E,Fi=new Ue,Eg=new E(0,0,0),wg=new E(1,1,1),Ur=new E,Fs=new E,gi=new E,Qu=new Ue,ed=new oi,ir=class Tp{constructor(t=0,i=0,r=0,n=Tp.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,n=this._order){return this._x=t,this._y=i,this._z=r,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let n=t.elements,a=n[0],s=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],p=n[10];switch(i){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-$e(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Qu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qu,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return ed.setFromEuler(this),this.setFromQuaternion(ed,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ir.DEFAULT_ORDER="XYZ";Ep=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ag=0,td=new E,Un=new oi,fr=new Ue,ks=new E,La=new E,Rg=new E,Cg=new oi,id=new E(1,0,0),rd=new E(0,1,0),nd=new E(0,0,1),ad={type:"added"},Ig={type:"removed"},On={type:"childadded",child:null},Tl={type:"childremoved",child:null},Ot=class vo extends la{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vo.DEFAULT_UP.clone();let t=new E,i=new ir,r=new oi,n=new E(1,1,1);function a(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(a),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ue},normalMatrix:{value:new et}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=vo.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vo.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ep,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Un.setFromAxisAngle(t,i),this.quaternion.multiply(Un),this}rotateOnWorldAxis(t,i){return Un.setFromAxisAngle(t,i),this.quaternion.premultiply(Un),this}rotateX(t){return this.rotateOnAxis(id,t)}rotateY(t){return this.rotateOnAxis(rd,t)}rotateZ(t){return this.rotateOnAxis(nd,t)}translateOnAxis(t,i){return td.copy(t).applyQuaternion(this.quaternion),this.position.add(td.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(id,t)}translateY(t){return this.translateOnAxis(rd,t)}translateZ(t){return this.translateOnAxis(nd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fr.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?ks.copy(t):ks.set(t,i,r);let n=this.parent;this.updateWorldMatrix(!0,!1),La.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fr.lookAt(La,ks,this.up):fr.lookAt(ks,La,this.up),this.quaternion.setFromRotationMatrix(fr),n&&(fr.extractRotation(n.matrixWorld),Un.setFromRotationMatrix(fr),this.quaternion.premultiply(Un.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ad),On.child=t,this.dispatchEvent(On),On.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Ig),Tl.child=t,this.dispatchEvent(Tl),Tl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fr.multiply(t.parent.matrixWorld)),t.applyMatrix4(fr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ad),On.child=t,this.dispatchEvent(On),On.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,n=this.children.length;r<n;r++){let a=this.children[r].getObjectByProperty(t,i);if(a!==void 0)return a}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,t,Rg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,Cg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let r=0,n=i.length;r<n;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,n=i.length;r<n;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,n=i.length;r<n;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){let n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].updateWorldMatrix(!1,!0)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];a(t.shapes,u)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));n.material=o}else n.material=a(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(a(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),c=s(t.textures),h=s(t.images),u=s(t.shapes),d=s(t.skeletons),p=s(t.animations),v=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),c.length>0&&(r.textures=c),h.length>0&&(r.images=h),u.length>0&&(r.shapes=u),d.length>0&&(r.skeletons=d),p.length>0&&(r.animations=p),v.length>0&&(r.nodes=v)}return r.object=n,r;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let n=t.children[r];this.add(n.clone())}return this}};Ot.DEFAULT_UP=new E(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;ki=new E,mr=new E,El=new E,gr=new E,Fn=new E,kn=new E,sd=new E,wl=new E,Al=new E,Rl=new E,Cl=new dt,Il=new dt,Pl=new dt,Xn=class jn{constructor(t=new E,i=new E,r=new E){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,n){n.subVectors(r,i),ki.subVectors(t,i),n.cross(ki);let a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(t,i,r,n,a){ki.subVectors(n,i),mr.subVectors(r,i),El.subVectors(t,i);let s=ki.dot(ki),o=ki.dot(mr),l=ki.dot(El),c=mr.dot(mr),h=mr.dot(El),u=s*c-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,v=(s*h-o*l)*d;return a.set(1-p-v,v,p)}static containsPoint(t,i,r,n){return this.getBarycoord(t,i,r,n,gr)===null?!1:gr.x>=0&&gr.y>=0&&gr.x+gr.y<=1}static getInterpolation(t,i,r,n,a,s,o,l){return this.getBarycoord(t,i,r,n,gr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,gr.x),l.addScaledVector(s,gr.y),l.addScaledVector(o,gr.z),l)}static getInterpolatedAttribute(t,i,r,n,a,s){return Cl.setScalar(0),Il.setScalar(0),Pl.setScalar(0),Cl.fromBufferAttribute(t,i),Il.fromBufferAttribute(t,r),Pl.fromBufferAttribute(t,n),s.setScalar(0),s.addScaledVector(Cl,a.x),s.addScaledVector(Il,a.y),s.addScaledVector(Pl,a.z),s}static isFrontFacing(t,i,r,n){return ki.subVectors(r,i),mr.subVectors(t,i),ki.cross(mr).dot(n)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,n){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,i,r,n){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ki.subVectors(this.c,this.b),mr.subVectors(this.a,this.b),ki.cross(mr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return jn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return jn.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,n,a){return jn.getInterpolation(t,this.a,this.b,this.c,i,r,n,a)}containsPoint(t){return jn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return jn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,n=this.b,a=this.c,s,o;Fn.subVectors(n,r),kn.subVectors(a,r),wl.subVectors(t,r);let l=Fn.dot(wl),c=kn.dot(wl);if(l<=0&&c<=0)return i.copy(r);Al.subVectors(t,n);let h=Fn.dot(Al),u=kn.dot(Al);if(h>=0&&u<=h)return i.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return s=l/(l-h),i.copy(r).addScaledVector(Fn,s);Rl.subVectors(t,a);let p=Fn.dot(Rl),v=kn.dot(Rl);if(v>=0&&p<=v)return i.copy(a);let g=p*c-l*v;if(g<=0&&c>=0&&v<=0)return o=c/(c-v),i.copy(r).addScaledVector(kn,o);let m=h*v-p*u;if(m<=0&&u-h>=0&&p-v>=0)return sd.subVectors(a,n),o=(u-h)/(u-h+(p-v)),i.copy(n).addScaledVector(sd,o);let f=1/(m+g+d);return s=g*f,o=d*f,i.copy(r).addScaledVector(Fn,s).addScaledVector(kn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Or={h:0,s:0,l:0},Bs={h:0,s:0,l:0};Se=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=lt.workingColorSpace){if(e=eh(e,1),t=$e(t,0,1),i=$e(i,0,1),t===0)this.r=this.g=this.b=i;else{let n=i<=.5?i*(1+t):i+t-i*t,a=2*i-n;this.r=Ll(a,n,e+1/3),this.g=Ll(a,n,e),this.b=Ll(a,n,e-1/3)}return lt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ut){function i(n){n!==void 0&&parseFloat(n)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let n,a=r[1],s=r[2];switch(a){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,t);if(n=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,t);break;case"hsl":case"hsla":if(n=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],a=n.length;if(a===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(n,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let i=wp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=br(e.r),this.g=br(e.g),this.b=br(e.b),this}copyLinearToSRGB(e){return this.r=$n(e.r),this.g=$n(e.g),this.b=$n(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return lt.workingToColorSpace($t.copy(this),e),Math.round($e($t.r*255,0,255))*65536+Math.round($e($t.g*255,0,255))*256+Math.round($e($t.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace($t.copy(this),t);let i=$t.r,r=$t.g,n=$t.b,a=Math.max(i,r,n),s=Math.min(i,r,n),o,l,c=(s+a)/2;if(s===a)o=0,l=0;else{let h=a-s;switch(l=c<=.5?h/(a+s):h/(2-a-s),a){case i:o=(r-n)/h+(r<n?6:0);break;case r:o=(n-i)/h+2;break;case n:o=(i-r)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=Ut){lt.workingToColorSpace($t.copy(this),e);let t=$t.r,i=$t.g,r=$t.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Or),this.setHSL(Or.h+e,Or.s+t,Or.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Or),e.getHSL(Bs);let i=za(Or.h,Bs.h,t),r=za(Or.s,Bs.s,t),n=za(Or.l,Bs.l,t);return this.setHSL(i,r,n),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,n=e.elements;return this.r=n[0]*t+n[3]*i+n[6]*r,this.g=n[1]*t+n[4]*i+n[7]*r,this.b=n[2]*t+n[5]*i+n[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new Se;Se.NAMES=wp;Pg=0,xi=class extends la{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=wi(),this.name="",this.type="Material",this.blending=Jn,this.side=er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ql,this.blendDst=ec,this.blendEquation=sn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=Qn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cn,this.stencilZFail=Cn,this.stencilZPass=Cn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Jn&&(i.blending=this.blending),this.side!==er&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ql&&(i.blendSrc=this.blendSrc),this.blendDst!==ec&&(i.blendDst=this.blendDst),this.blendEquation!==sn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Qn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ju&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Cn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Cn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(n){let a=[];for(let s in n){let o=n[s];delete o.metadata,a.push(o)}return a}if(t){let n=r(e.textures),a=r(e.images);n.length>0&&(i.textures=n),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let n=0;n!==r;++n)i[n]=t[n].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},At=class extends xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ir,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},dS=Lg();Bt=new E,Hs=new ee,Dg=0,wt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=kc,this.updateRanges=[],this.gpuType=Hi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,n=this.itemSize;r<n;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Hs.fromBufferAttribute(this,t),Hs.applyMatrix3(e),this.setXY(t,Hs.x,Hs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Bi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=mt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bi(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bi(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bi(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),r=mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,n){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),r=mt(r,this.array),n=mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=n,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==kc&&(e.usage=this.usage),e}},ih=class extends wt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Ap=class extends wt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Be=class extends wt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ng=0,Ei=new Ue,Dl=new Ot,Bn=new E,vi=new Xt,Da=new Xt,Vt=new E,xt=class Rp extends la{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bp(t)?Ap:ih)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let a=new et().getNormalMatrix(t);r.applyNormalMatrix(a),r.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ei.makeRotationFromQuaternion(t),this.applyMatrix4(Ei),this}rotateX(t){return Ei.makeRotationX(t),this.applyMatrix4(Ei),this}rotateY(t){return Ei.makeRotationY(t),this.applyMatrix4(Ei),this}rotateZ(t){return Ei.makeRotationZ(t),this.applyMatrix4(Ei),this}translate(t,i,r){return Ei.makeTranslation(t,i,r),this.applyMatrix4(Ei),this}scale(t,i,r){return Ei.makeScale(t,i,r),this.applyMatrix4(Ei),this}lookAt(t){return Dl.lookAt(t),Dl.updateMatrix(),this.applyMatrix4(Dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bn).negate(),this.translate(Bn.x,Bn.y,Bn.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let n=0,a=t.length;n<a;n++){let s=t[n];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Be(r,3))}else{let r=Math.min(t.length,i.count);for(let n=0;n<r;n++){let a=t[n];i.setXYZ(n,a.x,a.y,a.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xt);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,n=i.length;r<n;r++){let a=i[r];vi.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(t){let r=this.boundingSphere.center;if(vi.setFromBufferAttribute(t),i)for(let a=0,s=i.length;a<s;a++){let o=i[a];Da.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(vi.min,Da.min),vi.expandByPoint(Vt),Vt.addVectors(vi.max,Da.max),vi.expandByPoint(Vt)):(vi.expandByPoint(Da.min),vi.expandByPoint(Da.max))}vi.getCenter(r);let n=0;for(let a=0,s=t.count;a<s;a++)Vt.fromBufferAttribute(t,a),n=Math.max(n,r.distanceToSquared(Vt));if(i)for(let a=0,s=i.length;a<s;a++){let o=i[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Vt.fromBufferAttribute(o,c),l&&(Bn.fromBufferAttribute(t,c),Vt.add(Bn)),n=Math.max(n,r.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,n=i.normal,a=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*r.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<r.count;L++)o[L]=new E,l[L]=new E;let c=new E,h=new E,u=new E,d=new ee,p=new ee,v=new ee,g=new E,m=new E;function f(L,S,M){c.fromBufferAttribute(r,L),h.fromBufferAttribute(r,S),u.fromBufferAttribute(r,M),d.fromBufferAttribute(a,L),p.fromBufferAttribute(a,S),v.fromBufferAttribute(a,M),h.sub(c),u.sub(c),p.sub(d),v.sub(d);let I=1/(p.x*v.y-v.x*p.y);isFinite(I)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(I),o[L].add(g),o[S].add(g),o[M].add(g),l[L].add(m),l[S].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,S=y.length;L<S;++L){let M=y[L],I=M.start,F=M.count;for(let z=I,k=I+F;z<k;z+=3)f(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let x=new E,_=new E,A=new E,w=new E;function R(L){A.fromBufferAttribute(n,L),w.copy(A);let S=o[L];x.copy(S),x.sub(A.multiplyScalar(A.dot(S))).normalize(),_.crossVectors(w,S);let M=_.dot(l[L])<0?-1:1;s.setXYZW(L,x.x,x.y,x.z,M)}for(let L=0,S=y.length;L<S;++L){let M=y[L],I=M.start,F=M.count;for(let z=I,k=I+F;z<k;z+=3)R(t.getX(z+0)),R(t.getX(z+1)),R(t.getX(z+2))}}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new wt(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let d=0,p=r.count;d<p;d++)r.setXYZ(d,0,0,0);let n=new E,a=new E,s=new E,o=new E,l=new E,c=new E,h=new E,u=new E;if(t)for(let d=0,p=t.count;d<p;d+=3){let v=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(i,v),a.fromBufferAttribute(i,g),s.fromBufferAttribute(i,m),h.subVectors(s,a),u.subVectors(n,a),h.cross(u),o.fromBufferAttribute(r,v),l.fromBufferAttribute(r,g),c.fromBufferAttribute(r,m),o.add(h),l.add(h),c.add(h),r.setXYZ(v,o.x,o.y,o.z),r.setXYZ(g,l.x,l.y,l.z),r.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=i.count;d<p;d+=3)n.fromBufferAttribute(i,d+0),a.fromBufferAttribute(i,d+1),s.fromBufferAttribute(i,d+2),h.subVectors(s,a),u.subVectors(n,a),h.cross(u),r.setXYZ(d+0,h.x,h.y,h.z),r.setXYZ(d+1,h.x,h.y,h.z),r.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)Vt.fromBufferAttribute(t,i),Vt.normalize(),t.setXYZ(i,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,v=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?p=l[g]*o.data.stride+o.offset:p=l[g]*h;for(let f=0;f<h;f++)d[v++]=c[p++]}return new wt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Rp,r=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,r);i.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,r);l.push(p)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];i.addGroup(c.start,c.count,c.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let c=r[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(n[l]=h,a=!0)}a&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(i))}let a=t.morphAttributes;for(let c in a){let h=[],u=a[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(i));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let c=0,h=s.length;c<h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},od=new Ue,Qr=new Ro,zs=new Ai,ld=new E,Gs=new E,Vs=new E,Ws=new E,Nl=new E,Xs=new E,cd=new E,js=new E,ut=class extends Ot{constructor(e=new xt,t=new At){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,n=i.length;r<n;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,n=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(n&&s){Xs.set(0,0,0);for(let o=0,l=n.length;o<l;o++){let c=s[o],h=n[o];c!==0&&(Nl.fromBufferAttribute(h,e),a?Xs.addScaledVector(Nl,c):Xs.addScaledVector(Nl.sub(t),c))}t.add(Xs)}return t}raycast(e,t){let i=this.geometry,r=this.material,n=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zs.copy(i.boundingSphere),zs.applyMatrix4(n),Qr.copy(e.ray).recast(e.near),!(zs.containsPoint(Qr.origin)===!1&&(Qr.intersectSphere(zs,ld)===null||Qr.origin.distanceToSquared(ld)>(e.far-e.near)**2))&&(od.copy(n).invert(),Qr.copy(e.ray).applyMatrix4(od),!(i.boundingBox!==null&&Qr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Qr)))}_computeIntersections(e,t,i){let r,n=this.geometry,a=this.material,s=n.index,o=n.attributes.position,l=n.attributes.uv,c=n.attributes.uv1,h=n.attributes.normal,u=n.groups,d=n.drawRange;if(s!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=a[g.materialIndex],f=Math.max(g.start,d.start),y=Math.min(s.count,Math.min(g.start+g.count,d.start+d.count));for(let x=f,_=y;x<_;x+=3){let A=s.getX(x),w=s.getX(x+1),R=s.getX(x+2);r=qs(this,m,e,i,l,c,h,A,w,R),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),v=Math.min(s.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let f=s.getX(g),y=s.getX(g+1),x=s.getX(g+2);r=qs(this,a,e,i,l,c,h,f,y,x),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=a[g.materialIndex],f=Math.max(g.start,d.start),y=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let x=f,_=y;x<_;x+=3){let A=x,w=x+1,R=x+2;r=qs(this,m,e,i,l,c,h,A,w,R),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let f=g,y=g+1,x=g+2;r=qs(this,a,e,i,l,c,h,f,y,x),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};dn=class Cp extends xt{constructor(t=1,i=1,r=1,n=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:n,heightSegments:a,depthSegments:s};let o=this;n=Math.floor(n),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=0,p=0;v("z","y","x",-1,-1,r,i,t,s,a,0),v("z","y","x",1,-1,r,i,-t,s,a,1),v("x","z","y",1,1,t,r,i,n,s,2),v("x","z","y",1,-1,t,r,-i,n,s,3),v("x","y","z",1,-1,t,i,r,n,a,4),v("x","y","z",-1,-1,t,i,-r,n,a,5),this.setIndex(l),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(u,2));function v(g,m,f,y,x,_,A,w,R,L,S){let M=_/R,I=A/L,F=_/2,z=A/2,k=w/2,Y=R+1,V=L+1,re=0,W=0,ce=new E;for(let xe=0;xe<V;xe++){let ze=xe*I-z;for(let Xe=0;Xe<Y;Xe++){let ft=Xe*M-F;ce[g]=ft*y,ce[m]=ze*x,ce[f]=k,c.push(ce.x,ce.y,ce.z),ce[g]=0,ce[m]=0,ce[f]=w>0?1:-1,h.push(ce.x,ce.y,ce.z),u.push(Xe/R),u.push(1-xe/L),re+=1}}for(let xe=0;xe<L;xe++)for(let ze=0;ze<R;ze++){let Xe=d+ze+Y*xe,ft=d+ze+Y*(xe+1),ct=d+(ze+1)+Y*(xe+1),q=d+(ze+1)+Y*xe;l.push(Xe,ft,q),l.push(ft,ct,q),W+=6}o.addGroup(p,W,S),p+=W,d+=re}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cp(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};Fg={clone:aa,merge:si},kg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rr=class extends xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kg,this.fragmentShader=Bg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=aa(e.uniforms),this.uniformsGroups=Og(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let n=this.uniforms[r].value;n&&n.isTexture?t.uniforms[r]={type:"t",value:n.toJSON(e).uuid}:n&&n.isColor?t.uniforms[r]={type:"c",value:n.getHex()}:n&&n.isVector2?t.uniforms[r]={type:"v2",value:n.toArray()}:n&&n.isVector3?t.uniforms[r]={type:"v3",value:n.toArray()}:n&&n.isVector4?t.uniforms[r]={type:"v4",value:n.toArray()}:n&&n.isMatrix3?t.uniforms[r]={type:"m3",value:n.toArray()}:n&&n.isMatrix4?t.uniforms[r]={type:"m4",value:n.toArray()}:t.uniforms[r]={value:n}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},rh=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fr=new E,hd=new ee,ud=new ee,Yt=class extends rh{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=na*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Kn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return na*2*Math.atan(Math.tan(Kn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Fr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fr.x,Fr.y).multiplyScalar(-e/Fr.z),Fr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fr.x,Fr.y).multiplyScalar(-e/Fr.z)}getViewSize(e,t){return this.getViewBounds(e,hd,ud),t.subVectors(ud,hd)}setViewOffset(e,t,i,r,n,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Kn*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,n=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,l=a.fullHeight;n+=a.offsetX*r/o,t-=a.offsetY*i/l,r*=a.width/o,i*=a.height/l}let s=this.filmOffset;s!==0&&(n+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hn=-90,zn=1,Hg=class extends Ot{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Yt(Hn,zn,e,t);r.layers=this.layers,this.add(r);let n=new Yt(Hn,zn,e,t);n.layers=this.layers,this.add(n);let a=new Yt(Hn,zn,e,t);a.layers=this.layers,this.add(a);let s=new Yt(Hn,zn,e,t);s.layers=this.layers,this.add(s);let o=new Yt(Hn,zn,e,t);o.layers=this.layers,this.add(o);let l=new Yt(Hn,zn,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,n,a,s,o]=t;for(let l of t)this.remove(l);if(e===zi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===_o)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[n,a,s,o,l,c]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,n),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,s),e.setRenderTarget(i,3,r),e.render(t,o),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,c),e.setRenderTarget(h,u,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Pp=class extends ti{constructor(e=[],t=ea,i,r,n,a,s,o,l,c){super(e,t,i,r,n,a,s,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zg=class extends zr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Pp(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new dn(5,5,5),n=new rr({name:"CubemapFromEquirect",uniforms:aa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ft,blending:Br});n.uniforms.tEquirect.value=t;let a=new ut(r,n),s=t.minFilter;return t.minFilter===Qi&&(t.minFilter=di),new Hg(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let n=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(n)}},je=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gg={type:"move"},Ul=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,n=null,a=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=c.position.distanceTo(h.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(n=t.getPose(e.gripSpace,i),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&n!==null&&(r=n),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Gg)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=n!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new je;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Lp=class Dp{constructor(t,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new Se(t),this.near=i,this.far=r}clone(){return new Dp(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},nh=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ir,this.environmentIntensity=1,this.environmentRotation=new ir,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ah=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=kc,this.updateRanges=[],this.version=0,this.uuid=wi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,n=this.stride;r<n;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ai=new E,sh=class Np{constructor(t,i,r,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=r,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,r=this.data.count;i<r;i++)ai.fromBufferAttribute(this,i),ai.applyMatrix4(t),this.setXYZ(i,ai.x,ai.y,ai.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)ai.fromBufferAttribute(this,i),ai.applyNormalMatrix(t),this.setXYZ(i,ai.x,ai.y,ai.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)ai.fromBufferAttribute(this,i),ai.transformDirection(t),this.setXYZ(i,ai.x,ai.y,ai.z);return this}getComponent(t,i){let r=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(r=Bi(r,this.array)),r}setComponent(t,i,r){return this.normalized&&(r=mt(r,this.array)),this.data.array[t*this.data.stride+this.offset+i]=r,this}setX(t,i){return this.normalized&&(i=mt(i,this.array)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=mt(i,this.array)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=mt(i,this.array)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=mt(i,this.array)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=Bi(i,this.array)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=Bi(i,this.array)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=Bi(i,this.array)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=Bi(i,this.array)),i}setXY(t,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=mt(i,this.array),r=mt(r,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this}setXYZ(t,i,r,n){return t=t*this.data.stride+this.offset,this.normalized&&(i=mt(i,this.array),r=mt(r,this.array),n=mt(n,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=n,this}setXYZW(t,i,r,n,a){return t=t*this.data.stride+this.offset,this.normalized&&(i=mt(i,this.array),r=mt(r,this.array),n=mt(n,this.array),a=mt(a,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=n,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let n=r*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)i.push(this.data.array[n+a])}return new wt(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Np(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let n=r*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)i.push(this.data.array[n+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},pS=new E,fS=new E,mS=new E,gS=new ee,vS=new ee,xS=new Ue,yS=new E,_S=new E,bS=new E,MS=new ee,SS=new ee,TS=new ee,ES=new E,wS=new E,dd=new E,pd=new dt,fd=new dt,Vg=new E,md=new Ue,Ys=new E,Ol=new Ai,gd=new Ue,Fl=new Ro,oh=class extends ut{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Gu,this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ys),this.boundingBox.expandByPoint(Ys)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ai),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ys),this.boundingSphere.expandByPoint(Ys)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ol.copy(this.boundingSphere),Ol.applyMatrix4(r),e.ray.intersectsSphere(Ol)!==!1&&(gd.copy(r).invert(),Fl.copy(e.ray).applyMatrix4(gd),!(this.boundingBox!==null&&Fl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Fl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let n=1/e.manhattanLength();n!==1/0?e.multiplyScalar(n):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Gu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Gm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;pd.fromBufferAttribute(r.attributes.skinIndex,e),fd.fromBufferAttribute(r.attributes.skinWeight,e),dd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let n=0;n<4;n++){let a=fd.getComponent(n);if(a!==0){let s=pd.getComponent(n);md.multiplyMatrices(i.bones[s].matrixWorld,i.boneInverses[s]),t.addScaledVector(Vg.copy(dd).applyMatrix4(md),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},lh=class extends Ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},Co=class extends ti{constructor(e=null,t=1,i=1,r,n,a,s,o,l=Wt,c=Wt,h,u){super(null,a,s,o,l,c,r,n,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vd=new Ue,Wg=new Ue,Up=class Op{constructor(t=[],i=[]){this.uuid=wi(),this.bones=t.slice(0),this.boneInverses=i,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,i=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),i.length===0)this.calculateInverses();else if(t.length!==i.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let r=0,n=this.bones.length;r<n;r++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,i=this.bones.length;t<i;t++){let r=new Ue;this.bones[t]&&r.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(r)}}pose(){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];r&&r.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];r&&(r.parent&&r.parent.isBone?(r.matrix.copy(r.parent.matrixWorld).invert(),r.matrix.multiply(r.matrixWorld)):r.matrix.copy(r.matrixWorld),r.matrix.decompose(r.position,r.quaternion,r.scale))}}update(){let t=this.bones,i=this.boneInverses,r=this.boneMatrices,n=this.boneTexture;for(let a=0,s=t.length;a<s;a++){let o=t[a]?t[a].matrixWorld:Wg;vd.multiplyMatrices(o,i[a]),vd.toArray(r,a*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new Op(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let i=new Float32Array(t*t*4);i.set(this.boneMatrices);let r=new Co(i,t,t,pi,Hi);return r.needsUpdate=!0,this.boneMatrices=i,this.boneTexture=r,this}getBoneByName(t){for(let i=0,r=this.bones.length;i<r;i++){let n=this.bones[i];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,i){this.uuid=t.uuid;for(let r=0,n=t.bones.length;r<n;r++){let a=t.bones[r],s=i[a];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),s=new lh),this.bones.push(s),this.boneInverses.push(new Ue().fromArray(t.boneInverses[r]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let i=this.bones,r=this.boneInverses;for(let n=0,a=i.length;n<a;n++){let s=i[n];t.bones.push(s.uuid);let o=r[n];t.boneInverses.push(o.toArray())}return t}},Ka=class extends wt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Gn=new Ue,xd=new Ue,Zs=[],yd=new Xt,Xg=new Ue,Na=new ut,Ua=new Ai,Io=class extends ut{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ka(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Xg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Gn),yd.copy(e.boundingBox).applyMatrix4(Gn),this.boundingBox.union(yd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Gn),Ua.copy(e.boundingSphere).applyMatrix4(Gn),this.boundingSphere.union(Ua)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,n=i.length+1,a=e*n+1;for(let s=0;s<i.length;s++)i[s]=r[a+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Na.geometry=this.geometry,Na.material=this.material,Na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ua.copy(this.boundingSphere),Ua.applyMatrix4(i),e.ray.intersectsSphere(Ua)!==!1))for(let n=0;n<r;n++){this.getMatrixAt(n,Gn),xd.multiplyMatrices(i,Gn),Na.matrixWorld=xd,Na.raycast(e,Zs);for(let a=0,s=Zs.length;a<s;a++){let o=Zs[a];o.instanceId=n,o.object=this,t.push(o)}Zs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ka(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Co(new Float32Array(r*this.count),r,this.count,Jc,Hi));let n=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let s=this.geometry.morphTargetsRelative?1:1-a,o=r*e;n[o]=s,n.set(i,o+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},kl=new E,jg=new E,qg=new et,nn=class{constructor(e=new E(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=kl.subVectors(i,t).cross(jg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(kl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/r;return n<0||n>1?null:t.copy(e.start).addScaledVector(i,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||qg.getNormalMatrix(e),r=this.coplanarPoint(kl).applyMatrix4(e),n=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(n),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},en=new Ai,Yg=new ee(.5,.5),Js=new E,is=class{constructor(e=new nn,t=new nn,i=new nn,r=new nn,n=new nn,a=new nn){this.planes=[e,t,i,r,n,a]}set(e,t,i,r,n,a){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(n),s[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=zi,i=!1){let r=this.planes,n=e.elements,a=n[0],s=n[1],o=n[2],l=n[3],c=n[4],h=n[5],u=n[6],d=n[7],p=n[8],v=n[9],g=n[10],m=n[11],f=n[12],y=n[13],x=n[14],_=n[15];if(r[0].setComponents(l-a,d-c,m-p,_-f).normalize(),r[1].setComponents(l+a,d+c,m+p,_+f).normalize(),r[2].setComponents(l+s,d+h,m+v,_+y).normalize(),r[3].setComponents(l-s,d-h,m-v,_-y).normalize(),i)r[4].setComponents(o,u,g,x).normalize(),r[5].setComponents(l-o,d-u,m-g,_-x).normalize();else if(r[4].setComponents(l-o,d-u,m-g,_-x).normalize(),t===zi)r[5].setComponents(l+o,d+u,m+g,_+x).normalize();else if(t===_o)r[5].setComponents(o,u,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),en.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),en.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(en)}intersectsSprite(e){en.center.set(0,0,0);let t=Yg.distanceTo(e.center);return en.radius=.7071067811865476+t,en.applyMatrix4(e.matrixWorld),this.intersectsSphere(en)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let n=0;n<6;n++)if(t[n].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Js.x=r.normal.x>0?e.max.x:e.min.x,Js.y=r.normal.y>0?e.max.y:e.min.y,Js.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Js)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ji=new Ue,Ki=new is,Zg=class Fp{constructor(){this.coordinateSystem=zi}intersectsObject(t,i){if(!i.isArrayCamera||i.cameras.length===0)return!1;for(let r=0;r<i.cameras.length;r++){let n=i.cameras[r];if(Ji.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ki.setFromProjectionMatrix(Ji,n.coordinateSystem,n.reversedDepth),Ki.intersectsObject(t))return!0}return!1}intersectsSprite(t,i){if(!i||!i.cameras||i.cameras.length===0)return!1;for(let r=0;r<i.cameras.length;r++){let n=i.cameras[r];if(Ji.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ki.setFromProjectionMatrix(Ji,n.coordinateSystem,n.reversedDepth),Ki.intersectsSprite(t))return!0}return!1}intersectsSphere(t,i){if(!i||!i.cameras||i.cameras.length===0)return!1;for(let r=0;r<i.cameras.length;r++){let n=i.cameras[r];if(Ji.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ki.setFromProjectionMatrix(Ji,n.coordinateSystem,n.reversedDepth),Ki.intersectsSphere(t))return!0}return!1}intersectsBox(t,i){if(!i||!i.cameras||i.cameras.length===0)return!1;for(let r=0;r<i.cameras.length;r++){let n=i.cameras[r];if(Ji.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ki.setFromProjectionMatrix(Ji,n.coordinateSystem,n.reversedDepth),Ki.intersectsBox(t))return!0}return!1}containsPoint(t,i){if(!i||!i.cameras||i.cameras.length===0)return!1;for(let r=0;r<i.cameras.length;r++){let n=i.cameras[r];if(Ji.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Ki.setFromProjectionMatrix(Ji,n.coordinateSystem,n.reversedDepth),Ki.containsPoint(t))return!0}return!1}clone(){return new Fp}},Jg=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let n=this.pool,a=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1,index:-1});let s=n[this.index];a.push(s),this.index++,s.start=e,s.count=t,s.z=i,s.index=r}reset(){this.list.length=0,this.index=0}},AS=new Ue,RS=new Se(1,1,1),CS=new is,IS=new Zg,PS=new Xt,LS=new Ai,DS=new E,NS=new E,US=new E,OS=new Jg,FS=new ut,rs=class extends xi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},bo=new E,Mo=new E,_d=new Ue,Oa=new Ro,Ks=new Ai,Bl=new E,bd=new E,Po=class extends Ot{constructor(e=new xt,t=new rs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,n=t.count;r<n;r++)bo.fromBufferAttribute(t,r-1),Mo.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=bo.distanceTo(Mo);e.setAttribute("lineDistance",new Be(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,n=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ks.copy(i.boundingSphere),Ks.applyMatrix4(r),Ks.radius+=n,e.ray.intersectsSphere(Ks)===!1)return;_d.copy(r).invert(),Oa.copy(e.ray).applyMatrix4(_d);let s=n/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=this.isLineSegments?2:1,c=i.index,h=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,v=d-1;p<v;p+=l){let g=c.getX(p),m=c.getX(p+1),f=$s(this,e,Oa,o,g,m,p);f&&t.push(f)}if(this.isLineLoop){let p=c.getX(d-1),v=c.getX(u),g=$s(this,e,Oa,o,p,v,d-1);g&&t.push(g)}}else{let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let p=u,v=d-1;p<v;p+=l){let g=$s(this,e,Oa,o,p,p+1,p);g&&t.push(g)}if(this.isLineLoop){let p=$s(this,e,Oa,o,d-1,u,d-1);p&&t.push(p)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,n=i.length;r<n;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Md=new E,Sd=new E,Lo=class extends Po{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,n=t.count;r<n;r+=2)Md.fromBufferAttribute(t,r),Sd.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Md.distanceTo(Sd);e.setAttribute("lineDistance",new Be(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},kp=class extends Po{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ch=class extends xi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Td=new Ue,Hc=new Ro,Qs=new Ai,eo=new E,Bp=class extends Ot{constructor(e=new xt,t=new ch){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,n=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qs.copy(i.boundingSphere),Qs.applyMatrix4(r),Qs.radius+=n,e.ray.intersectsSphere(Qs)===!1)return;Td.copy(r).invert(),Hc.copy(e.ray).applyMatrix4(Td);let s=n/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=i.index,c=i.attributes.position;if(l!==null){let h=Math.max(0,a.start),u=Math.min(l.count,a.start+a.count);for(let d=h,p=u;d<p;d++){let v=l.getX(d);eo.fromBufferAttribute(c,v),Ed(eo,v,o,r,e,t,this)}}else{let h=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let d=h,p=u;d<p;d++)eo.fromBufferAttribute(c,d),Ed(eo,d,o,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,n=i.length;r<n;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Do=class extends ti{constructor(e,t,i,r,n,a,s,o,l){super(e,t,i,r,n,a,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hp=class extends ti{constructor(e,t,i=cn,r,n,a,s=Wt,o=Wt,l,c=qa,h=1){if(c!==qa&&c!==Ya)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,r,n,a,s,o,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new th(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},zp=class extends ti{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ca=class Gp extends xt{constructor(t=1,i=1,r=4,n=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:i,capSegments:r,radialSegments:n,heightSegments:a},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),n=Math.max(3,Math.floor(n)),a=Math.max(1,Math.floor(a));let s=[],o=[],l=[],c=[],h=i/2,u=Math.PI/2*t,d=i,p=2*u+d,v=r*2+a,g=n+1,m=new E,f=new E;for(let y=0;y<=v;y++){let x=0,_=0,A=0,w=0;if(y<=r){let S=y/r,M=S*Math.PI/2;_=-h-t*Math.cos(M),A=t*Math.sin(M),w=-t*Math.cos(M),x=S*u}else if(y<=r+a){let S=(y-r)/a;_=-h+S*i,A=t,w=0,x=u+S*d}else{let S=(y-r-a)/r,M=S*Math.PI/2;_=h+t*Math.sin(M),A=t*Math.cos(M),w=t*Math.sin(M),x=u+d+S*u}let R=Math.max(0,Math.min(1,x/p)),L=0;y===0?L=.5/n:y===v&&(L=-.5/n);for(let S=0;S<=n;S++){let M=S/n,I=M*Math.PI*2,F=Math.sin(I),z=Math.cos(I);f.x=-A*z,f.y=_,f.z=A*F,o.push(f.x,f.y,f.z),m.set(-A*z,w,A*F),m.normalize(),l.push(m.x,m.y,m.z),c.push(M+L,R)}if(y>0){let S=(y-1)*g;for(let M=0;M<n;M++){let I=S+M,F=S+M+1,z=y*g+M,k=y*g+M+1;s.push(I,F,z),s.push(F,k,z)}}}this.setIndex(s),this.setAttribute("position",new Be(o,3)),this.setAttribute("normal",new Be(l,3)),this.setAttribute("uv",new Be(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gp(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},No=class Vp extends xt{constructor(t=1,i=32,r=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:n},i=Math.max(3,i);let a=[],s=[],o=[],l=[],c=new E,h=new ee;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=i;u++,d+=3){let p=r+u/i*n;c.x=t*Math.cos(p),c.y=t*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[d]/t+1)/2,h.y=(s[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=i;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Be(s,3)),this.setAttribute("normal",new Be(o,3)),this.setAttribute("uv",new Be(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vp(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Tr=class Wp extends xt{constructor(t=1,i=1,r=1,n=32,a=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:n,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),a=Math.floor(a);let h=[],u=[],d=[],p=[],v=0,g=[],m=r/2,f=0;y(),s===!1&&(t>0&&x(!0),i>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Be(u,3)),this.setAttribute("normal",new Be(d,3)),this.setAttribute("uv",new Be(p,2));function y(){let _=new E,A=new E,w=0,R=(i-t)/r;for(let L=0;L<=a;L++){let S=[],M=L/a,I=M*(i-t)+t;for(let F=0;F<=n;F++){let z=F/n,k=z*l+o,Y=Math.sin(k),V=Math.cos(k);A.x=I*Y,A.y=-M*r+m,A.z=I*V,u.push(A.x,A.y,A.z),_.set(Y,R,V).normalize(),d.push(_.x,_.y,_.z),p.push(z,1-M),S.push(v++)}g.push(S)}for(let L=0;L<n;L++)for(let S=0;S<a;S++){let M=g[S][L],I=g[S+1][L],F=g[S+1][L+1],z=g[S][L+1];(t>0||S!==0)&&(h.push(M,I,z),w+=3),(i>0||S!==a-1)&&(h.push(I,F,z),w+=3)}c.addGroup(f,w,0),f+=w}function x(_){let A=v,w=new ee,R=new E,L=0,S=_===!0?t:i,M=_===!0?1:-1;for(let F=1;F<=n;F++)u.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),v++;let I=v;for(let F=0;F<=n;F++){let z=F/n*l+o,k=Math.cos(z),Y=Math.sin(z);R.x=S*Y,R.y=m*M,R.z=S*k,u.push(R.x,R.y,R.z),d.push(0,M,0),w.x=k*.5+.5,w.y=Y*.5*M+.5,p.push(w.x,w.y),v++}for(let F=0;F<n;F++){let z=A+F,k=I+F;_===!0?h.push(k,k+1,z):h.push(k+1,k,z),L+=3}c.addGroup(f,L,_===!0?1:2),f+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wp(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pn=class Xp extends Tr{constructor(t=1,i=1,r=32,n=1,a=!1,s=0,o=Math.PI*2){super(0,t,i,r,n,a,s,o),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:r,heightSegments:n,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(t){return new Xp(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ns=class jp extends xt{constructor(t=[],i=[],r=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:n};let a=[],s=[];o(n),c(r),h(),this.setAttribute("position",new Be(a,3)),this.setAttribute("normal",new Be(a.slice(),3)),this.setAttribute("uv",new Be(s,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let x=new E,_=new E,A=new E;for(let w=0;w<i.length;w+=3)p(i[w+0],x),p(i[w+1],_),p(i[w+2],A),l(x,_,A,y)}function l(y,x,_,A){let w=A+1,R=[];for(let L=0;L<=w;L++){R[L]=[];let S=y.clone().lerp(_,L/w),M=x.clone().lerp(_,L/w),I=w-L;for(let F=0;F<=I;F++)F===0&&L===w?R[L][F]=S:R[L][F]=S.clone().lerp(M,F/I)}for(let L=0;L<w;L++)for(let S=0;S<2*(w-L)-1;S++){let M=Math.floor(S/2);S%2===0?(d(R[L][M+1]),d(R[L+1][M]),d(R[L][M])):(d(R[L][M+1]),d(R[L+1][M+1]),d(R[L+1][M]))}}function c(y){let x=new E;for(let _=0;_<a.length;_+=3)x.x=a[_+0],x.y=a[_+1],x.z=a[_+2],x.normalize().multiplyScalar(y),a[_+0]=x.x,a[_+1]=x.y,a[_+2]=x.z}function h(){let y=new E;for(let x=0;x<a.length;x+=3){y.x=a[x+0],y.y=a[x+1],y.z=a[x+2];let _=m(y)/2/Math.PI+.5,A=f(y)/Math.PI+.5;s.push(_,1-A)}v(),u()}function u(){for(let y=0;y<s.length;y+=6){let x=s[y+0],_=s[y+2],A=s[y+4],w=Math.max(x,_,A),R=Math.min(x,_,A);w>.9&&R<.1&&(x<.2&&(s[y+0]+=1),_<.2&&(s[y+2]+=1),A<.2&&(s[y+4]+=1))}}function d(y){a.push(y.x,y.y,y.z)}function p(y,x){let _=y*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function v(){let y=new E,x=new E,_=new E,A=new E,w=new ee,R=new ee,L=new ee;for(let S=0,M=0;S<a.length;S+=9,M+=6){y.set(a[S+0],a[S+1],a[S+2]),x.set(a[S+3],a[S+4],a[S+5]),_.set(a[S+6],a[S+7],a[S+8]),w.set(s[M+0],s[M+1]),R.set(s[M+2],s[M+3]),L.set(s[M+4],s[M+5]),A.copy(y).add(x).add(_).divideScalar(3);let I=m(A);g(w,M+0,y,I),g(R,M+2,x,I),g(L,M+4,_,I)}}function g(y,x,_,A){A<0&&y.x===1&&(s[x]=y.x-1),_.x===0&&_.z===0&&(s[x]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jp(t.vertices,t.indices,t.radius,t.details)}},Kg=class qp extends ns{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,n=1/r,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-r,0,-n,r,0,n,-r,0,n,r,-n,-r,0,-n,r,0,n,-r,0,n,r,0,-r,0,-n,r,0,-n,-r,0,n,r,0,n],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,s,t,i),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new qp(t.radius,t.detail)}},to=new E,io=new E,Hl=new E,ro=new Xn,$g=class extends xt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(Kn*t),n=e.getIndex(),a=e.getAttribute("position"),s=n?n.count:a.count,o=[0,0,0],l=["a","b","c"],c=new Array(3),h={},u=[];for(let d=0;d<s;d+=3){n?(o[0]=n.getX(d),o[1]=n.getX(d+1),o[2]=n.getX(d+2)):(o[0]=d,o[1]=d+1,o[2]=d+2);let{a:p,b:v,c:g}=ro;if(p.fromBufferAttribute(a,o[0]),v.fromBufferAttribute(a,o[1]),g.fromBufferAttribute(a,o[2]),ro.getNormal(Hl),c[0]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,c[1]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,c[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(c[0]===c[1]||c[1]===c[2]||c[2]===c[0]))for(let m=0;m<3;m++){let f=(m+1)%3,y=c[m],x=c[f],_=ro[l[m]],A=ro[l[f]],w=`${y}_${x}`,R=`${x}_${y}`;R in h&&h[R]?(Hl.dot(h[R].normal)<=r&&(u.push(_.x,_.y,_.z),u.push(A.x,A.y,A.z)),h[R]=null):w in h||(h[w]={index0:o[m],index1:o[f],normal:Hl.clone()})}}for(let d in h)if(h[d]){let{index0:p,index1:v}=h[d];to.fromBufferAttribute(a,p),io.fromBufferAttribute(a,v),u.push(to.x,to.y,to.z),u.push(io.x,io.y,io.z)}this.setAttribute("position",new Be(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},nr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),n=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),n+=i.distanceTo(r),t.push(n),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,n=i.length,a;t?a=t:a=e*i[n-1];let s=0,o=n-1,l;for(;s<=o;)if(r=Math.floor(s+(o-s)/2),l=i[r]-a,l<0)s=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===a)return r/(n-1);let c=i[r],h=i[r+1]-c,u=(a-c)/h;return(r+u)/(n-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let n=this.getPoint(i),a=this.getPoint(r),s=t||(n.isVector2?new ee:new E);return s.copy(a).sub(n).normalize(),s}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new E,r=[],n=[],a=[],s=new E,o=new Ue;for(let d=0;d<=e;d++){let p=d/e;r[d]=this.getTangentAt(p,new E)}n[0]=new E,a[0]=new E;let l=Number.MAX_VALUE,c=Math.abs(r[0].x),h=Math.abs(r[0].y),u=Math.abs(r[0].z);c<=l&&(l=c,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),u<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),n[0].crossVectors(r[0],s),a[0].crossVectors(r[0],n[0]);for(let d=1;d<=e;d++){if(n[d]=n[d-1].clone(),a[d]=a[d-1].clone(),s.crossVectors(r[d-1],r[d]),s.length()>Number.EPSILON){s.normalize();let p=Math.acos($e(r[d-1].dot(r[d]),-1,1));n[d].applyMatrix4(o.makeRotationAxis(s,p))}a[d].crossVectors(r[d],n[d])}if(t===!0){let d=Math.acos($e(n[0].dot(n[e]),-1,1));d/=e,r[0].dot(s.crossVectors(n[0],n[e]))>0&&(d=-d);for(let p=1;p<=e;p++)n[p].applyMatrix4(o.makeRotationAxis(r[p],d*p)),a[p].crossVectors(r[p],n[p])}return{tangents:r,normals:n,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},hh=class extends nr{constructor(e=0,t=0,i=1,r=1,n=0,a=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=n,this.aEndAngle=a,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new ee){let i=t,r=Math.PI*2,n=this.aEndAngle-this.aStartAngle,a=Math.abs(n)<Number.EPSILON;for(;n<0;)n+=r;for(;n>r;)n-=r;n<Number.EPSILON&&(a?n=0:n=r),this.aClockwise===!0&&!a&&(n===r?n=-r:n=n-r);let s=this.aStartAngle+e*n,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=o-this.aX,d=l-this.aY;o=u*c-d*h+this.aX,l=u*h+d*c+this.aY}return i.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qg=class extends hh{constructor(e,t,i,r,n,a){super(e,t,i,i,r,n,a),this.isArcCurve=!0,this.type="ArcCurve"}};no=new E,zl=new uh,Gl=new uh,Vl=new uh,ev=class extends nr{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new E){let i=t,r=this.points,n=r.length,a=(n-(this.closed?0:1))*e,s=Math.floor(a),o=a-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/n)+1)*n:o===0&&s===n-1&&(s=n-2,o=1);let l,c;this.closed||s>0?l=r[(s-1)%n]:(no.subVectors(r[0],r[1]).add(r[0]),l=no);let h=r[s%n],u=r[(s+1)%n];if(this.closed||s+2<n?c=r[(s+2)%n]:(no.subVectors(r[n-1],r[n-2]).add(r[n-1]),c=no),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(c),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),zl.initNonuniformCatmullRom(l.x,h.x,u.x,c.x,p,v,g),Gl.initNonuniformCatmullRom(l.y,h.y,u.y,c.y,p,v,g),Vl.initNonuniformCatmullRom(l.z,h.z,u.z,c.z,p,v,g)}else this.curveType==="catmullrom"&&(zl.initCatmullRom(l.x,h.x,u.x,c.x,this.tension),Gl.initCatmullRom(l.y,h.y,u.y,c.y,this.tension),Vl.initCatmullRom(l.z,h.z,u.z,c.z,this.tension));return i.set(zl.calc(o),Gl.calc(o),Vl.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new E().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Yp=class extends nr{constructor(e=new ee,t=new ee,i=new ee,r=new ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ee){let i=t,r=this.v0,n=this.v1,a=this.v2,s=this.v3;return i.set(Va(e,r.x,n.x,a.x,s.x),Va(e,r.y,n.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lv=class extends nr{constructor(e=new E,t=new E,i=new E,r=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new E){let i=t,r=this.v0,n=this.v1,a=this.v2,s=this.v3;return i.set(Va(e,r.x,n.x,a.x,s.x),Va(e,r.y,n.y,a.y,s.y),Va(e,r.z,n.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zp=class extends nr{constructor(e=new ee,t=new ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ee){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cv=class extends nr{constructor(e=new E,t=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new E){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new E){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jp=class extends nr{constructor(e=new ee,t=new ee,i=new ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ee){let i=t,r=this.v0,n=this.v1,a=this.v2;return i.set(Ga(e,r.x,n.x,a.x),Ga(e,r.y,n.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kp=class extends nr{constructor(e=new E,t=new E,i=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new E){let i=t,r=this.v0,n=this.v1,a=this.v2;return i.set(Ga(e,r.x,n.x,a.x),Ga(e,r.y,n.y,a.y),Ga(e,r.z,n.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$p=class extends nr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ee){let i=t,r=this.points,n=(r.length-1)*e,a=Math.floor(n),s=n-a,o=r[a===0?a:a-1],l=r[a],c=r[a>r.length-2?r.length-1:a+1],h=r[a>r.length-3?r.length-1:a+2];return i.set(wd(s,o.x,l.x,c.x,h.x),wd(s,o.y,l.y,c.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ee().fromArray(r))}return this}},So=Object.freeze({__proto__:null,ArcCurve:Qg,CatmullRomCurve3:ev,CubicBezierCurve:Yp,CubicBezierCurve3:lv,EllipseCurve:hh,LineCurve:Zp,LineCurve3:cv,QuadraticBezierCurve:Jp,QuadraticBezierCurve3:Kp,SplineCurve:$p}),hv=class extends nr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new So[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),n=0;for(;n<r.length;){if(r[n]>=i){let a=r[n]-i,s=this.curves[n],o=s.getLength(),l=o===0?0:1-a/o;return s.getPointAt(l,t)}n++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,n=this.curves;r<n.length;r++){let a=n[r],s=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,o=a.getPoints(s);for(let l=0;l<o.length;l++){let c=o[l];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new So[r.type]().fromJSON(r))}return this}},Ad=class extends hv{constructor(e){super(),this.type="Path",this.currentPoint=new ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Zp(this.currentPoint.clone(),new ee(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let n=new Jp(this.currentPoint.clone(),new ee(e,t),new ee(i,r));return this.curves.push(n),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,n,a){let s=new Yp(this.currentPoint.clone(),new ee(e,t),new ee(i,r),new ee(n,a));return this.curves.push(s),this.currentPoint.set(n,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new $p(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,n,a){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,i,r,n,a),this}absarc(e,t,i,r,n,a){return this.absellipse(e,t,i,i,r,n,a),this}ellipse(e,t,i,r,n,a,s,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,i,r,n,a,s,o),this}absellipse(e,t,i,r,n,a,s,o){let l=new hh(e,t,i,r,n,a,s,o);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},as=class extends Ad{constructor(e){super(e),this.uuid=wi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Ad().fromJSON(r))}return this}};Rv=class{static triangulate(e,t,i=2){return uv(e,t,i)}},ln=class nf{static area(t){let i=t.length,r=0;for(let n=i-1,a=0;a<i;n=a++)r+=t[n].x*t[a].y-t[a].x*t[n].y;return r*.5}static isClockWise(t){return nf.area(t)<0}static triangulateShape(t,i){let r=[],n=[],a=[];Cd(t),Id(r,t);let s=t.length;i.forEach(Cd);for(let l=0;l<i.length;l++)n.push(s),s+=i[l].length,Id(r,i[l]);let o=Rv.triangulate(r,n);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};Uo=class af extends xt{constructor(t=new as([new ee(.5,.5),new ee(-.5,.5),new ee(-.5,-.5),new ee(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,n=[],a=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];s(c)}this.setAttribute("position",new Be(n,3)),this.setAttribute("uv",new Be(a,2)),this.computeVertexNormals();function s(o){let l=[],c=i.curveSegments!==void 0?i.curveSegments:12,h=i.steps!==void 0?i.steps:1,u=i.depth!==void 0?i.depth:1,d=i.bevelEnabled!==void 0?i.bevelEnabled:!0,p=i.bevelThickness!==void 0?i.bevelThickness:.2,v=i.bevelSize!==void 0?i.bevelSize:p-.1,g=i.bevelOffset!==void 0?i.bevelOffset:0,m=i.bevelSegments!==void 0?i.bevelSegments:3,f=i.extrudePath,y=i.UVGenerator!==void 0?i.UVGenerator:Cv,x,_=!1,A,w,R,L;f&&(x=f.getSpacedPoints(h),_=!0,d=!1,A=f.computeFrenetFrames(h,!1),w=new E,R=new E,L=new E),d||(m=0,p=0,v=0,g=0);let S=o.extractPoints(c),M=S.shape,I=S.holes;if(!ln.isClockWise(M)){M=M.reverse();for(let Z=0,Q=I.length;Z<Q;Z++){let te=I[Z];ln.isClockWise(te)&&(I[Z]=te.reverse())}}function F(Z){let Q=10000000000000001e-36,te=Z[0];for(let J=1;J<=Z.length;J++){let ge=J%Z.length,oe=Z[ge],he=oe.x-te.x,Ye=oe.y-te.y,Je=he*he+Ye*Ye,Ze=Math.max(Math.abs(oe.x),Math.abs(oe.y),Math.abs(te.x),Math.abs(te.y)),C=Q*Ze*Ze;if(Je<=C){Z.splice(ge,1),J--;continue}te=oe}}F(M),I.forEach(F);let z=I.length,k=M;for(let Z=0;Z<z;Z++){let Q=I[Z];M=M.concat(Q)}function Y(Z,Q,te){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(Q,te)}let V=M.length;function re(Z,Q,te){let J,ge,oe,he=Z.x-Q.x,Ye=Z.y-Q.y,Je=te.x-Z.x,Ze=te.y-Z.y,C=he*he+Ye*Ye,b=he*Ze-Ye*Je;if(Math.abs(b)>Number.EPSILON){let U=Math.sqrt(C),j=Math.sqrt(Je*Je+Ze*Ze),K=Q.x-Ye/U,X=Q.y+he/U,Ee=te.x-Ze/j,de=te.y+Je/j,Ce=((Ee-K)*Ze-(de-X)*Je)/(he*Ze-Ye*Je);J=K+he*Ce-Z.x,ge=X+Ye*Ce-Z.y;let Le=J*J+ge*ge;if(Le<=2)return new ee(J,ge);oe=Math.sqrt(Le/2)}else{let U=!1;he>Number.EPSILON?Je>Number.EPSILON&&(U=!0):he<-Number.EPSILON?Je<-Number.EPSILON&&(U=!0):Math.sign(Ye)===Math.sign(Ze)&&(U=!0),U?(J=-Ye,ge=he,oe=Math.sqrt(C)):(J=he,ge=Ye,oe=Math.sqrt(C/2))}return new ee(J/oe,ge/oe)}let W=[];for(let Z=0,Q=k.length,te=Q-1,J=Z+1;Z<Q;Z++,te++,J++)te===Q&&(te=0),J===Q&&(J=0),W[Z]=re(k[Z],k[te],k[J]);let ce=[],xe,ze=W.concat();for(let Z=0,Q=z;Z<Q;Z++){let te=I[Z];xe=[];for(let J=0,ge=te.length,oe=ge-1,he=J+1;J<ge;J++,oe++,he++)oe===ge&&(oe=0),he===ge&&(he=0),xe[J]=re(te[J],te[oe],te[he]);ce.push(xe),ze=ze.concat(xe)}let Xe;if(m===0)Xe=ln.triangulateShape(k,I);else{let Z=[],Q=[];for(let te=0;te<m;te++){let J=te/m,ge=p*Math.cos(J*Math.PI/2),oe=v*Math.sin(J*Math.PI/2)+g;for(let he=0,Ye=k.length;he<Ye;he++){let Je=Y(k[he],W[he],oe);Te(Je.x,Je.y,-ge),J===0&&Z.push(Je)}for(let he=0,Ye=z;he<Ye;he++){let Je=I[he];xe=ce[he];let Ze=[];for(let C=0,b=Je.length;C<b;C++){let U=Y(Je[C],xe[C],oe);Te(U.x,U.y,-ge),J===0&&Ze.push(U)}J===0&&Q.push(Ze)}}Xe=ln.triangulateShape(Z,Q)}let ft=Xe.length,ct=v+g;for(let Z=0;Z<V;Z++){let Q=d?Y(M[Z],ze[Z],ct):M[Z];_?(R.copy(A.normals[0]).multiplyScalar(Q.x),w.copy(A.binormals[0]).multiplyScalar(Q.y),L.copy(x[0]).add(R).add(w),Te(L.x,L.y,L.z)):Te(Q.x,Q.y,0)}for(let Z=1;Z<=h;Z++)for(let Q=0;Q<V;Q++){let te=d?Y(M[Q],ze[Q],ct):M[Q];_?(R.copy(A.normals[Z]).multiplyScalar(te.x),w.copy(A.binormals[Z]).multiplyScalar(te.y),L.copy(x[Z]).add(R).add(w),Te(L.x,L.y,L.z)):Te(te.x,te.y,u/h*Z)}for(let Z=m-1;Z>=0;Z--){let Q=Z/m,te=p*Math.cos(Q*Math.PI/2),J=v*Math.sin(Q*Math.PI/2)+g;for(let ge=0,oe=k.length;ge<oe;ge++){let he=Y(k[ge],W[ge],J);Te(he.x,he.y,u+te)}for(let ge=0,oe=I.length;ge<oe;ge++){let he=I[ge];xe=ce[ge];for(let Ye=0,Je=he.length;Ye<Je;Ye++){let Ze=Y(he[Ye],xe[Ye],J);_?Te(Ze.x,Ze.y+x[h-1].y,x[h-1].x+te):Te(Ze.x,Ze.y,u+te)}}}q(),pe();function q(){let Z=n.length/3;if(d){let Q=0,te=V*Q;for(let J=0;J<ft;J++){let ge=Xe[J];Fe(ge[2]+te,ge[1]+te,ge[0]+te)}Q=h+m*2,te=V*Q;for(let J=0;J<ft;J++){let ge=Xe[J];Fe(ge[0]+te,ge[1]+te,ge[2]+te)}}else{for(let Q=0;Q<ft;Q++){let te=Xe[Q];Fe(te[2],te[1],te[0])}for(let Q=0;Q<ft;Q++){let te=Xe[Q];Fe(te[0]+V*h,te[1]+V*h,te[2]+V*h)}}r.addGroup(Z,n.length/3-Z,0)}function pe(){let Z=n.length/3,Q=0;me(k,Q),Q+=k.length;for(let te=0,J=I.length;te<J;te++){let ge=I[te];me(ge,Q),Q+=ge.length}r.addGroup(Z,n.length/3-Z,1)}function me(Z,Q){let te=Z.length;for(;--te>=0;){let J=te,ge=te-1;ge<0&&(ge=Z.length-1);for(let oe=0,he=h+m*2;oe<he;oe++){let Ye=V*oe,Je=V*(oe+1),Ze=Q+J+Ye,C=Q+ge+Ye,b=Q+ge+Je,U=Q+J+Je;Re(Ze,C,b,U)}}}function Te(Z,Q,te){l.push(Z),l.push(Q),l.push(te)}function Fe(Z,Q,te){rt(Z),rt(Q),rt(te);let J=n.length/3,ge=y.generateTopUV(r,n,J-3,J-2,J-1);P(ge[0]),P(ge[1]),P(ge[2])}function Re(Z,Q,te,J){rt(Z),rt(Q),rt(J),rt(Q),rt(te),rt(J);let ge=n.length/3,oe=y.generateSideWallUV(r,n,ge-6,ge-3,ge-2,ge-1);P(oe[0]),P(oe[1]),P(oe[3]),P(oe[1]),P(oe[2]),P(oe[3])}function rt(Z){n.push(l[Z*3+0]),n.push(l[Z*3+1]),n.push(l[Z*3+2])}function P(Z){a.push(Z.x),a.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return Iv(i,r,t)}static fromJSON(t,i){let r=[];for(let a=0,s=t.shapes.length;a<s;a++){let o=i[t.shapes[a]];r.push(o)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new So[n.type]().fromJSON(n)),new af(r,t.options)}},Cv={generateTopUV:function(e,t,i,r,n){let a=t[i*3],s=t[i*3+1],o=t[r*3],l=t[r*3+1],c=t[n*3],h=t[n*3+1];return[new ee(a,s),new ee(o,l),new ee(c,h)]},generateSideWallUV:function(e,t,i,r,n,a){let s=t[i*3],o=t[i*3+1],l=t[i*3+2],c=t[r*3],h=t[r*3+1],u=t[r*3+2],d=t[n*3],p=t[n*3+1],v=t[n*3+2],g=t[a*3],m=t[a*3+1],f=t[a*3+2];return Math.abs(o-h)<Math.abs(s-c)?[new ee(s,1-l),new ee(c,1-u),new ee(d,1-v),new ee(g,1-f)]:[new ee(o,1-l),new ee(h,1-u),new ee(p,1-v),new ee(m,1-f)]}};Pv=class sf extends ns{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,n=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,a,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new sf(t.radius,t.detail)}},of=class lf extends xt{constructor(t=[new ee(0,-.5),new ee(.5,0),new ee(0,.5)],i=12,r=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:r,phiLength:n},i=Math.floor(i),n=$e(n,0,Math.PI*2);let a=[],s=[],o=[],l=[],c=[],h=1/i,u=new E,d=new ee,p=new E,v=new E,g=new E,m=0,f=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:m=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,p.x=f*1,p.y=-m,p.z=f*0,v.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(v)}for(let y=0;y<=i;y++){let x=r+y*h*n,_=Math.sin(x),A=Math.cos(x);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*_,u.y=t[w].y,u.z=t[w].x*A,s.push(u.x,u.y,u.z),d.x=y/i,d.y=w/(t.length-1),o.push(d.x,d.y);let R=l[3*w+0]*_,L=l[3*w+1],S=l[3*w+0]*A;c.push(R,L,S)}}for(let y=0;y<i;y++)for(let x=0;x<t.length-1;x++){let _=x+y*t.length,A=_,w=_+t.length,R=_+t.length+1,L=_+1;a.push(A,w,L),a.push(R,L,w)}this.setIndex(a),this.setAttribute("position",new Be(s,3)),this.setAttribute("uv",new Be(o,2)),this.setAttribute("normal",new Be(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lf(t.points,t.segments,t.phiStart,t.phiLength)}},Lv=class cf extends ns{constructor(t=1,i=0){let r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,n,t,i),this.type="OctahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new cf(t.radius,t.detail)}},Er=class hf extends xt{constructor(t=1,i=1,r=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:n};let a=t/2,s=i/2,o=Math.floor(r),l=Math.floor(n),c=o+1,h=l+1,u=t/o,d=i/l,p=[],v=[],g=[],m=[];for(let f=0;f<h;f++){let y=f*d-s;for(let x=0;x<c;x++){let _=x*u-a;v.push(_,-y,0),g.push(0,0,1),m.push(x/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){let x=y+c*f,_=y+c*(f+1),A=y+1+c*(f+1),w=y+1+c*f;p.push(x,_,w),p.push(_,A,w)}this.setIndex(p),this.setAttribute("position",new Be(v,3)),this.setAttribute("normal",new Be(g,3)),this.setAttribute("uv",new Be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hf(t.width,t.height,t.widthSegments,t.heightSegments)}},Oo=class uf extends xt{constructor(t=.5,i=1,r=32,n=1,a=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:r,phiSegments:n,thetaStart:a,thetaLength:s},r=Math.max(3,r),n=Math.max(1,n);let o=[],l=[],c=[],h=[],u=t,d=(i-t)/n,p=new E,v=new ee;for(let g=0;g<=n;g++){for(let m=0;m<=r;m++){let f=a+m/r*s;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),v.x=(p.x/i+1)/2,v.y=(p.y/i+1)/2,h.push(v.x,v.y)}u+=d}for(let g=0;g<n;g++){let m=g*(r+1);for(let f=0;f<r;f++){let y=f+m,x=y,_=y+r+1,A=y+r+2,w=y+1;o.push(x,_,w),o.push(_,A,w)}}this.setIndex(o),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new uf(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Dv=class df extends xt{constructor(t=new as([new ee(0,.5),new ee(-.5,-.5),new ee(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:i};let r=[],n=[],a=[],s=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(r),this.setAttribute("position",new Be(n,3)),this.setAttribute("normal",new Be(a,3)),this.setAttribute("uv",new Be(s,2));function c(h){let u=n.length/3,d=h.extractPoints(i),p=d.shape,v=d.holes;ln.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=v.length;m<f;m++){let y=v[m];ln.isClockWise(y)===!0&&(v[m]=y.reverse())}let g=ln.triangulateShape(p,v);for(let m=0,f=v.length;m<f;m++){let y=v[m];p=p.concat(y)}for(let m=0,f=p.length;m<f;m++){let y=p[m];n.push(y.x,y.y,0),a.push(0,0,1),s.push(y.x,y.y)}for(let m=0,f=g.length;m<f;m++){let y=g[m],x=y[0]+u,_=y[1]+u,A=y[2]+u;r.push(x,_,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes;return Nv(i,t)}static fromJSON(t,i){let r=[];for(let n=0,a=t.shapes.length;n<a;n++){let s=i[t.shapes[n]];r.push(s)}return new df(r,t.curveSegments)}};Gi=class pf extends xt{constructor(t=1,i=32,r=16,n=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:n,phiLength:a,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),c=0,h=[],u=new E,d=new E,p=[],v=[],g=[],m=[];for(let f=0;f<=r;f++){let y=[],x=f/r,_=0;f===0&&s===0?_=.5/i:f===r&&l===Math.PI&&(_=-.5/i);for(let A=0;A<=i;A++){let w=A/i;u.x=-t*Math.cos(n+w*a)*Math.sin(s+x*o),u.y=t*Math.cos(s+x*o),u.z=t*Math.sin(n+w*a)*Math.sin(s+x*o),v.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(w+_,1-x),y.push(c++)}h.push(y)}for(let f=0;f<r;f++)for(let y=0;y<i;y++){let x=h[f][y+1],_=h[f][y],A=h[f+1][y],w=h[f+1][y+1];(f!==0||s>0)&&p.push(x,_,w),(f!==r-1||l<Math.PI)&&p.push(_,A,w)}this.setIndex(p),this.setAttribute("position",new Be(v,3)),this.setAttribute("normal",new Be(g,3)),this.setAttribute("uv",new Be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pf(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Uv=class ff extends ns{constructor(t=1,i=0){let r=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],n=[2,1,0,0,3,2,1,3,0,2,3,1];super(r,n,t,i),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new ff(t.radius,t.detail)}},ar=class mf extends xt{constructor(t=1,i=.4,r=12,n=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:n,arc:a},r=Math.floor(r),n=Math.floor(n);let s=[],o=[],l=[],c=[],h=new E,u=new E,d=new E;for(let p=0;p<=r;p++)for(let v=0;v<=n;v++){let g=v/n*a,m=p/r*Math.PI*2;u.x=(t+i*Math.cos(m))*Math.cos(g),u.y=(t+i*Math.cos(m))*Math.sin(g),u.z=i*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(v/n),c.push(p/r)}for(let p=1;p<=r;p++)for(let v=1;v<=n;v++){let g=(n+1)*p+v-1,m=(n+1)*(p-1)+v-1,f=(n+1)*(p-1)+v,y=(n+1)*p+v;s.push(g,m,y),s.push(m,f,y)}this.setIndex(s),this.setAttribute("position",new Be(o,3)),this.setAttribute("normal",new Be(l,3)),this.setAttribute("uv",new Be(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mf(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Ov=class gf extends xt{constructor(t=1,i=.4,r=64,n=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:i,tubularSegments:r,radialSegments:n,p:a,q:s},r=Math.floor(r),n=Math.floor(n);let o=[],l=[],c=[],h=[],u=new E,d=new E,p=new E,v=new E,g=new E,m=new E,f=new E;for(let x=0;x<=r;++x){let _=x/r*a*Math.PI*2;y(_,a,s,t,p),y(_+.01,a,s,t,v),m.subVectors(v,p),f.addVectors(v,p),g.crossVectors(m,f),f.crossVectors(g,m),g.normalize(),f.normalize();for(let A=0;A<=n;++A){let w=A/n*Math.PI*2,R=-i*Math.cos(w),L=i*Math.sin(w);u.x=p.x+(R*f.x+L*g.x),u.y=p.y+(R*f.y+L*g.y),u.z=p.z+(R*f.z+L*g.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(x/r),h.push(A/n)}}for(let x=1;x<=r;x++)for(let _=1;_<=n;_++){let A=(n+1)*(x-1)+(_-1),w=(n+1)*x+(_-1),R=(n+1)*x+_,L=(n+1)*(x-1)+_;o.push(A,w,L),o.push(w,R,L)}this.setIndex(o),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(h,2));function y(x,_,A,w,R){let L=Math.cos(x),S=Math.sin(x),M=A/_*x,I=Math.cos(M);R.x=w*(2+I)*.5*L,R.y=w*(2+I)*S*.5,R.z=w*Math.sin(M)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gf(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Fv=class vf extends xt{constructor(t=new Kp(new E(-1,-1,0),new E(-1,1,0),new E(1,1,0)),i=64,r=1,n=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:r,radialSegments:n,closed:a};let s=t.computeFrenetFrames(i,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new E,l=new E,c=new ee,h=new E,u=[],d=[],p=[],v=[];g(),this.setIndex(v),this.setAttribute("position",new Be(u,3)),this.setAttribute("normal",new Be(d,3)),this.setAttribute("uv",new Be(p,2));function g(){for(let x=0;x<i;x++)m(x);m(a===!1?i:0),y(),f()}function m(x){h=t.getPointAt(x/i,h);let _=s.normals[x],A=s.binormals[x];for(let w=0;w<=n;w++){let R=w/n*Math.PI*2,L=Math.sin(R),S=-Math.cos(R);l.x=S*_.x+L*A.x,l.y=S*_.y+L*A.y,l.z=S*_.z+L*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+r*l.x,o.y=h.y+r*l.y,o.z=h.z+r*l.z,u.push(o.x,o.y,o.z)}}function f(){for(let x=1;x<=i;x++)for(let _=1;_<=n;_++){let A=(n+1)*(x-1)+(_-1),w=(n+1)*x+(_-1),R=(n+1)*x+_,L=(n+1)*(x-1)+_;v.push(A,w,L),v.push(w,R,L)}}function y(){for(let x=0;x<=i;x++)for(let _=0;_<=n;_++)c.x=x/i,c.y=_/n,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new vf(new So[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},kv=class extends xt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new E,n=new E;if(e.index!==null){let a=e.attributes.position,s=e.index,o=e.groups;o.length===0&&(o=[{start:0,count:s.count,materialIndex:0}]);for(let l=0,c=o.length;l<c;++l){let h=o[l],u=h.start,d=h.count;for(let p=u,v=u+d;p<v;p+=3)for(let g=0;g<3;g++){let m=s.getX(p+g),f=s.getX(p+(g+1)%3);r.fromBufferAttribute(a,m),n.fromBufferAttribute(a,f),Pd(r,n,i)===!0&&(t.push(r.x,r.y,r.z),t.push(n.x,n.y,n.z))}}}else{let a=e.attributes.position;for(let s=0,o=a.count/3;s<o;s++)for(let l=0;l<3;l++){let c=3*s+l,h=3*s+(l+1)%3;r.fromBufferAttribute(a,c),n.fromBufferAttribute(a,h),Pd(r,n,i)===!0&&(t.push(r.x,r.y,r.z),t.push(n.x,n.y,n.z))}}this.setAttribute("position",new Be(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};kS=Object.freeze({__proto__:null,BoxGeometry:dn,CapsuleGeometry:ca,CircleGeometry:No,ConeGeometry:pn,CylinderGeometry:Tr,DodecahedronGeometry:Kg,EdgesGeometry:$g,ExtrudeGeometry:Uo,IcosahedronGeometry:Pv,LatheGeometry:of,OctahedronGeometry:Lv,PlaneGeometry:Er,PolyhedronGeometry:ns,RingGeometry:Oo,ShapeGeometry:Dv,SphereGeometry:Gi,TetrahedronGeometry:Uv,TorusGeometry:ar,TorusKnotGeometry:Ov,TubeGeometry:Fv,WireframeGeometry:kv}),ha=class extends xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ir,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Vi=class extends ha{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},xf=class extends xi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Se(16777215),this.specular=new Se(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ir,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Fo=class extends xi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Se(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Bv=class extends xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Hv=class extends xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};ua=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],n=t[i-1];i:{e:{let a;t:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<n)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(n=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=n)){let s=t[1];e<s&&(i=2,n=s);for(let o=i-2;;){if(n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=n,n=t[--i-1],e>=n)break e}a=i,i=0;break t}break i}for(;i<a;){let s=i+a>>>1;e<t[s]?a=s:i=s+1}if(r=t[i],n=t[i-1],n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,n,r)}return this.interpolate_(i,n,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,n=e*r;for(let a=0;a!==r;++a)t[a]=i[n+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vv=class extends ua{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vu,endingEnd:Vu}}intervalChanged_(e,t,i){let r=this.parameterPositions,n=e-2,a=e+1,s=r[n],o=r[a];if(s===void 0)switch(this.getSettings_().endingStart){case Wu:n=e,s=2*t-i;break;case Xu:n=r.length-2,s=t+r[n]-r[n+1];break;default:n=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Wu:a=e,o=2*i-t;break;case Xu:a=1,o=i+r[1]-r[0];break;default:a=e-1,o=t}let l=(i-t)*.5,c=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=n*c,this._offsetNext=a*c}interpolate_(e,t,i,r){let n=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-t)/(r-t),v=p*p,g=v*p,m=-u*g+2*u*v-u*p,f=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*p+1,y=(-1-d)*g+(1.5+d)*v+.5*p,x=d*g-d*v;for(let _=0;_!==s;++_)n[_]=m*a[c+_]+f*a[l+_]+y*a[o+_]+x*a[h+_];return n}},Wv=class extends ua{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let n=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=(i-t)/(r-t),h=1-c;for(let u=0;u!==s;++u)n[u]=a[l+u]*h+a[o+u]*c;return n}},Xv=class extends ua{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Wi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=oo(t,this.TimeBufferType),this.values=oo(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:oo(e.times,Array),values:oo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Xv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vv(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ia:t=this.InterpolantFactoryMethodDiscrete;break;case ra:t=this.InterpolantFactoryMethodLinear;break;case fl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ia;case this.InterpolantFactoryMethodLinear:return ra;case this.InterpolantFactoryMethodSmooth:return fl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,n=0,a=r-1;for(;n!==r&&i[n]<e;)++n;for(;a!==-1&&i[a]>t;)--a;if(++a,n!==0||a!==r){n>=a&&(a=Math.max(a,1),n=a-1);let s=this.getValueSize();this.times=i.slice(n,a),this.values=this.values.slice(n*s,a*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,n=i.length;n===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let s=0;s!==n;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(a!==null&&a>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,a),e=!1;break}a=o}if(r!==void 0&&zv(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===fl,n=e.length-1,a=1;for(let s=1;s<n;++s){let o=!1,l=e[s],c=e[s+1];if(l!==c&&(s!==1||l!==e[0]))if(r)o=!0;else{let h=s*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let v=t[h+p];if(v!==t[u+p]||v!==t[d+p]){o=!0;break}}}if(o){if(s!==a){e[a]=e[s];let h=s*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++a}}if(n>0){e[a]=e[n];for(let s=n*i,o=a*i,l=0;l!==i;++l)t[o+l]=t[s+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Wi.prototype.ValueTypeName="";Wi.prototype.TimeBufferType=Float32Array;Wi.prototype.ValueBufferType=Float32Array;Wi.prototype.DefaultInterpolation=ra;da=class extends Wi{constructor(e,t,i){super(e,t,i)}};da.prototype.ValueTypeName="bool";da.prototype.ValueBufferType=Array;da.prototype.DefaultInterpolation=ia;da.prototype.InterpolantFactoryMethodLinear=void 0;da.prototype.InterpolantFactoryMethodSmooth=void 0;_f=class extends Wi{constructor(e,t,i,r){super(e,t,i,r)}};_f.prototype.ValueTypeName="color";un=class extends Wi{constructor(e,t,i,r){super(e,t,i,r)}};un.prototype.ValueTypeName="number";jv=class extends ua{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let n=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let c=l+s;l!==c;l+=4)oi.slerpFlat(n,0,a,l-s,a,l,o);return n}},sr=class extends Wi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new jv(this.times,this.values,this.getValueSize(),e)}};sr.prototype.ValueTypeName="quaternion";sr.prototype.InterpolantFactoryMethodSmooth=void 0;pa=class extends Wi{constructor(e,t,i){super(e,t,i)}};pa.prototype.ValueTypeName="string";pa.prototype.ValueBufferType=Array;pa.prototype.DefaultInterpolation=ia;pa.prototype.InterpolantFactoryMethodLinear=void 0;pa.prototype.InterpolantFactoryMethodSmooth=void 0;Sr=class extends Wi{constructor(e,t,i,r){super(e,t,i,r)}};Sr.prototype.ValueTypeName="vector";ko=class{constructor(e="",t=-1,i=[],r=Vm){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=wi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let a=0,s=i.length;a!==s;++a)t.push(Yv(i[a]).scale(r));let n=new this(e.name,e.duration,t,e.blendMode);return n.uuid=e.uuid,n.userData=JSON.parse(e.userData||"{}"),n}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let n=0,a=i.length;n!==a;++n)t.push(Wi.toJSON(i[n]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let n=t.length,a=[];for(let s=0;s<n;s++){let o=[],l=[];o.push((s+n-1)%n,s,(s+1)%n),l.push(0,1,0);let c=Gv(o);o=Ld(o,1,c),l=Ld(l,1,c),!r&&o[0]===0&&(o.push(n),l.push(l[0])),a.push(new un(".morphTargetInfluences["+t[s].name+"]",o,l).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},n=/^([\w-]*?)([\d]+)$/;for(let s=0,o=e.length;s<o;s++){let l=e[s],c=l.name.match(n);if(c&&c.length>1){let h=c[1],u=r[h];u||(r[h]=u=[]),u.push(l)}}let a=[];for(let s in r)a.push(this.CreateFromMorphTargetSequence(s,r[s],t,i));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(c,h,u,d,p){if(u.length!==0){let v=[],g=[];yf(u,v,g,d),v.length!==0&&p.push(new c(h,v,g))}},r=[],n=e.name||"default",a=e.fps||30,s=e.blendMode,o=e.length||-1,l=e.hierarchy||[];for(let c=0;c<l.length;c++){let h=l[c].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let u={},d;for(d=0;d<h.length;d++)if(h[d].morphTargets)for(let p=0;p<h[d].morphTargets.length;p++)u[h[d].morphTargets[p]]=-1;for(let p in u){let v=[],g=[];for(let m=0;m!==h[d].morphTargets.length;++m){let f=h[d];v.push(f.time),g.push(f.morphTarget===p?1:0)}r.push(new un(".morphTargetInfluence["+p+"]",v,g))}o=u.length*a}else{let u=".bones["+t[c].name+"]";i(Sr,u+".position",h,"pos",r),i(sr,u+".quaternion",h,"rot",r),i(Sr,u+".scale",h,"scl",r)}}return r.length===0?null:new this(n,o,r,s)}resetDuration(){let e=this.tracks,t=0;for(let i=0,r=e.length;i!==r;++i){let n=this.tracks[i];t=Math.max(t,n.times[n.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};_r={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},Zv=class{constructor(e,t,i){let r=this,n=!1,a=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(c){s++,n===!1&&r.onStart!==void 0&&r.onStart(c,a,s),n=!0},this.itemEnd=function(c){a++,r.onProgress!==void 0&&r.onProgress(c,a,s),a===s&&(n=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],p=l[h+1];if(d.global&&(d.lastIndex=0),d.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Jv=new Zv,fn=class{constructor(e){this.manager=e!==void 0?e:Jv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,n){i.load(e,r,t,n)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};fn.DEFAULT_MATERIAL_NAME="__DEFAULT";vr={},Kv=class extends Error{constructor(e,t){super(e),this.response=t}},dh=class extends fn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let n=_r.get(`file:${e}`);if(n!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(n),this.manager.itemEnd(e)},0),n;if(vr[e]!==void 0){vr[e].push({onLoad:t,onProgress:i,onError:r});return}vr[e]=[],vr[e].push({onLoad:t,onProgress:i,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),s=this.mimeType,o=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let c=vr[e],h=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,v=0,g=new ReadableStream({start(m){f();function f(){h.read().then(({done:y,value:x})=>{if(y)m.close();else{v+=x.byteLength;let _=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let A=0,w=c.length;A<w;A++){let R=c[A];R.onProgress&&R.onProgress(_)}m.enqueue(x),f()}},y=>{m.error(y)})}}});return new Response(g)}else throw new Kv(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(o){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(c=>new DOMParser().parseFromString(c,s));case"json":return l.json();default:if(s==="")return l.text();{let c=/charset="?([^;"\s]*)"?/i.exec(s),h=c&&c[1]?c[1].toLowerCase():void 0,u=new TextDecoder(h);return l.arrayBuffer().then(d=>u.decode(d))}}}).then(l=>{_r.add(`file:${e}`,l);let c=vr[e];delete vr[e];for(let h=0,u=c.length;h<u;h++){let d=c[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let c=vr[e];if(c===void 0)throw this.manager.itemError(e),l;delete vr[e];for(let h=0,u=c.length;h<u;h++){let d=c[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Vn=new WeakMap,$v=class extends fn{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let n=this,a=_r.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)n.manager.itemStart(e),setTimeout(function(){t&&t(a),n.manager.itemEnd(e)},0);else{let h=Vn.get(a);h===void 0&&(h=[],Vn.set(a,h)),h.push({onLoad:t,onError:r})}return a}let s=Za("img");function o(){c(),t&&t(this);let h=Vn.get(this)||[];for(let u=0;u<h.length;u++){let d=h[u];d.onLoad&&d.onLoad(this)}Vn.delete(this),n.manager.itemEnd(e)}function l(h){c(),r&&r(h),_r.remove(`image:${e}`);let u=Vn.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(h)}Vn.delete(this),n.manager.itemError(e),n.manager.itemEnd(e)}function c(){s.removeEventListener("load",o,!1),s.removeEventListener("error",l,!1)}return s.addEventListener("load",o,!1),s.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),_r.add(`image:${e}`,s),n.manager.itemStart(e),s.src=e,s}},bf=class extends fn{constructor(e){super(e)}load(e,t,i,r){let n=new ti,a=new $v(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(s){n.image=s,n.needsUpdate=!0,t!==void 0&&t(n)},i,r),n}},Bo=class extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Mf=class extends Bo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Wl=new Ue,Dd=new E,Nd=new E,ph=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=tr,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Dd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dd),Nd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nd),t.updateMatrixWorld(),Wl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Wl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Qv=class extends ph{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=na*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,n=e.distance||t.far;(i!==t.fov||r!==t.aspect||n!==t.far)&&(t.fov=i,t.aspect=r,t.far=n,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Sf=class extends Bo{constructor(e,t,i=0,r=Math.PI/3,n=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=i,this.angle=r,this.penumbra=n,this.decay=a,this.map=null,this.shadow=new Qv}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ud=new Ue,Fa=new E,Xl=new E,ex=class extends ph{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ee(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,n=e.distance||i.far;n!==i.far&&(i.far=n,i.updateProjectionMatrix()),Fa.setFromMatrixPosition(e.matrixWorld),i.position.copy(Fa),Xl.copy(i.position),Xl.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Xl),i.updateMatrixWorld(),r.makeTranslation(-Fa.x,-Fa.y,-Fa.z),Ud.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ud,i.coordinateSystem,i.reversedDepth)}},Tf=class extends Bo{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new ex}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ho=class extends rh{constructor(e=-1,t=1,i=1,r=-1,n=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=n,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,n,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,n=i-e,a=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=l*this.view.offsetX,a=n+l*this.view.width,s-=c*this.view.offsetY,o=s-c*this.view.height}this.projectionMatrix.makeOrthographic(n,a,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tx=class extends ph{constructor(){super(new Ho(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zo=class extends Bo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new tx}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},fa=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},jl=new WeakMap,Ef=class extends fn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let n=this,a=_r.get(`image-bitmap:${e}`);if(a!==void 0){if(n.manager.itemStart(e),a.then){a.then(l=>{if(jl.has(a)===!0)r&&r(jl.get(a)),n.manager.itemError(e),n.manager.itemEnd(e);else return t&&t(l),n.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),n.manager.itemEnd(e)},0),a}let s={};s.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",s.headers=this.requestHeader,s.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,s).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(n.options,{colorSpaceConversion:"none"}))}).then(function(l){return _r.add(`image-bitmap:${e}`,l),t&&t(l),n.manager.itemEnd(e),l}).catch(function(l){r&&r(l),jl.set(o,l),_r.remove(`image-bitmap:${e}`),n.manager.itemError(e),n.manager.itemEnd(e)});_r.add(`image-bitmap:${e}`,o),n.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},BS=new Ue,HS=new Ue,zS=new Ue,ix=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},GS=new E,VS=new oi,WS=new E,XS=new E,jS=new E,qS=new E,YS=new oi,ZS=new E,JS=new E,fh="\\[\\]\\.:\\/",rx=new RegExp("["+fh+"]","g"),mh="[^"+fh+"]",nx="[^"+fh.replace("\\.","")+"]",ax=/((?:WC+[\/:])*)/.source.replace("WC",mh),sx=/(WCOD+)?/.source.replace("WCOD",nx),ox=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mh),lx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mh),cx=new RegExp("^"+ax+sx+ox+lx+"$"),hx=["material","materials","bones","map"],ux=class{constructor(e,t,i){let r=i||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,n=i.length;r!==n;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Et=class qn{constructor(t,i,r){this.path=i,this.parsedPath=r||qn.parseTrackName(i),this.node=qn.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new qn.Composite(t,i,r):new qn(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(rx,"")}static parseTrackName(t){let i=cx.exec(t);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},n=r.nodeName&&r.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let a=r.nodeName.substring(n+1);hx.indexOf(a)!==-1&&(r.nodeName=r.nodeName.substring(0,n),r.objectName=a)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},n=r(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let n=0,a=r.length;n!==a;++n)t[i++]=r[n]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let n=0,a=r.length;n!==a;++n)r[n]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let n=0,a=r.length;n!==a;++n)r[n]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let n=0,a=r.length;n!==a;++n)r[n]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,n=i.propertyName,a=i.propertyIndex;if(t||(t=qn.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let c=i.objectIndex;switch(r){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let s=t[n];if(s===void 0){let c=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=ux;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];KS=new Float32Array(1),$S=new Ue,QS=new ee,eT=new E,tT=new E,iT=new E,rT=new E,nT=new E,aT=new E,sT=new E,oT=new E,lT=new E,cT=new Ue,hT=new Ue,uT=new E,dT=new Se,pT=new Se,fT=new E,mT=new E,gT=new E,vT=new E,xT=new rh,yT=new Xt,_T=new E;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");fx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mx=`#ifdef USE_ALPHAHASH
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
#endif`,gx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_x=`#ifdef USE_AOMAP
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
#endif`,bx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mx=`#ifdef USE_BATCHING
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
#endif`,Sx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ex=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ax=`#ifdef USE_IRIDESCENCE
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
#endif`,Rx=`#ifdef USE_BUMPMAP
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
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ux=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ox=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fx=`#define PI 3.141592653589793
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
} // validated`,kx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bx=`vec3 transformedNormal = objectNormal;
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
#endif`,Hx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jx=`#ifdef USE_ENVMAP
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
#endif`,qx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yx=`#ifdef USE_ENVMAP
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
#endif`,Zx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ey=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ty=`#ifdef USE_GRADIENTMAP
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
}`,iy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ry=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ay=`uniform bool receiveShadow;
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
#endif`,sy=`#ifdef USE_ENVMAP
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
#endif`,oy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ly=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uy=`PhysicalMaterial material;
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
#endif`,dy=`struct PhysicalMaterial {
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
}`,py=`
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
#endif`,fy=`#if defined( RE_IndirectDiffuse )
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
#endif`,my=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_y=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,by=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,My=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sy=`#if defined( USE_POINTS_UV )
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
#endif`,Ty=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ey=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ay=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ry=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cy=`#ifdef USE_MORPHTARGETS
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
#endif`,Iy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Py=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ly=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ny=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Oy=`#ifdef USE_NORMALMAP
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
#endif`,Fy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ky=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,By=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ky=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$y=`float getShadowMask() {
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
}`,Qy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e1=`#ifdef USE_SKINNING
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
#endif`,t1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,i1=`#ifdef USE_SKINNING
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
#endif`,r1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,n1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,s1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o1=`#ifdef USE_TRANSMISSION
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
#endif`,l1=`#ifdef USE_TRANSMISSION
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
#endif`,c1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,p1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,f1=`uniform sampler2D t2D;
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
}`,m1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,v1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y1=`#include <common>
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
}`,_1=`#if DEPTH_PACKING == 3200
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
}`,b1=`#define DISTANCE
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
}`,M1=`#define DISTANCE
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
}`,S1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E1=`uniform float scale;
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
}`,w1=`uniform vec3 diffuse;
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
}`,A1=`#include <common>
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
}`,R1=`uniform vec3 diffuse;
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
}`,C1=`#define LAMBERT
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
}`,I1=`#define LAMBERT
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
}`,P1=`#define MATCAP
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
}`,L1=`#define MATCAP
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
}`,D1=`#define NORMAL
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
}`,N1=`#define NORMAL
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
}`,U1=`#define PHONG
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
}`,O1=`#define PHONG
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
}`,F1=`#define STANDARD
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
}`,k1=`#define STANDARD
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
}`,B1=`#define TOON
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
}`,H1=`#define TOON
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
}`,z1=`uniform float size;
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
}`,G1=`uniform vec3 diffuse;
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
}`,V1=`#include <common>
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
}`,W1=`uniform vec3 color;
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
}`,X1=`uniform float rotation;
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
}`,j1=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:fx,alphahash_pars_fragment:mx,alphamap_fragment:gx,alphamap_pars_fragment:vx,alphatest_fragment:xx,alphatest_pars_fragment:yx,aomap_fragment:_x,aomap_pars_fragment:bx,batching_pars_vertex:Mx,batching_vertex:Sx,begin_vertex:Tx,beginnormal_vertex:Ex,bsdfs:wx,iridescence_fragment:Ax,bumpmap_pars_fragment:Rx,clipping_planes_fragment:Cx,clipping_planes_pars_fragment:Ix,clipping_planes_pars_vertex:Px,clipping_planes_vertex:Lx,color_fragment:Dx,color_pars_fragment:Nx,color_pars_vertex:Ux,color_vertex:Ox,common:Fx,cube_uv_reflection_fragment:kx,defaultnormal_vertex:Bx,displacementmap_pars_vertex:Hx,displacementmap_vertex:zx,emissivemap_fragment:Gx,emissivemap_pars_fragment:Vx,colorspace_fragment:Wx,colorspace_pars_fragment:Xx,envmap_fragment:jx,envmap_common_pars_fragment:qx,envmap_pars_fragment:Yx,envmap_pars_vertex:Zx,envmap_physical_pars_fragment:sy,envmap_vertex:Jx,fog_vertex:Kx,fog_pars_vertex:$x,fog_fragment:Qx,fog_pars_fragment:ey,gradientmap_pars_fragment:ty,lightmap_pars_fragment:iy,lights_lambert_fragment:ry,lights_lambert_pars_fragment:ny,lights_pars_begin:ay,lights_toon_fragment:oy,lights_toon_pars_fragment:ly,lights_phong_fragment:cy,lights_phong_pars_fragment:hy,lights_physical_fragment:uy,lights_physical_pars_fragment:dy,lights_fragment_begin:py,lights_fragment_maps:fy,lights_fragment_end:my,logdepthbuf_fragment:gy,logdepthbuf_pars_fragment:vy,logdepthbuf_pars_vertex:xy,logdepthbuf_vertex:yy,map_fragment:_y,map_pars_fragment:by,map_particle_fragment:My,map_particle_pars_fragment:Sy,metalnessmap_fragment:Ty,metalnessmap_pars_fragment:Ey,morphinstance_vertex:wy,morphcolor_vertex:Ay,morphnormal_vertex:Ry,morphtarget_pars_vertex:Cy,morphtarget_vertex:Iy,normal_fragment_begin:Py,normal_fragment_maps:Ly,normal_pars_fragment:Dy,normal_pars_vertex:Ny,normal_vertex:Uy,normalmap_pars_fragment:Oy,clearcoat_normal_fragment_begin:Fy,clearcoat_normal_fragment_maps:ky,clearcoat_pars_fragment:By,iridescence_pars_fragment:Hy,opaque_fragment:zy,packing:Gy,premultiplied_alpha_fragment:Vy,project_vertex:Wy,dithering_fragment:Xy,dithering_pars_fragment:jy,roughnessmap_fragment:qy,roughnessmap_pars_fragment:Yy,shadowmap_pars_fragment:Zy,shadowmap_pars_vertex:Jy,shadowmap_vertex:Ky,shadowmask_pars_fragment:$y,skinbase_vertex:Qy,skinning_pars_vertex:e1,skinning_vertex:t1,skinnormal_vertex:i1,specularmap_fragment:r1,specularmap_pars_fragment:n1,tonemapping_fragment:a1,tonemapping_pars_fragment:s1,transmission_fragment:o1,transmission_pars_fragment:l1,uv_pars_fragment:c1,uv_pars_vertex:h1,uv_vertex:u1,worldpos_vertex:d1,background_vert:p1,background_frag:f1,backgroundCube_vert:m1,backgroundCube_frag:g1,cube_vert:v1,cube_frag:x1,depth_vert:y1,depth_frag:_1,distanceRGBA_vert:b1,distanceRGBA_frag:M1,equirect_vert:S1,equirect_frag:T1,linedashed_vert:E1,linedashed_frag:w1,meshbasic_vert:A1,meshbasic_frag:R1,meshlambert_vert:C1,meshlambert_frag:I1,meshmatcap_vert:P1,meshmatcap_frag:L1,meshnormal_vert:D1,meshnormal_frag:N1,meshphong_vert:U1,meshphong_frag:O1,meshphysical_vert:F1,meshphysical_frag:k1,meshtoon_vert:B1,meshtoon_frag:H1,points_vert:z1,points_frag:G1,shadow_vert:V1,shadow_frag:W1,sprite_vert:X1,sprite_frag:j1},ve={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},$i={basic:{uniforms:si([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:si([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Se(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:si([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:si([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:si([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Se(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:si([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:si([ve.points,ve.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:si([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:si([ve.common,ve.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:si([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:si([ve.sprite,ve.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:si([ve.common,ve.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:si([ve.lights,ve.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};$i.physical={uniforms:si([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};lo={r:0,b:0,g:0},tn=new ir,q1=new Ue;Zn=4,Fd=[.125,.215,.35,.446,.526,.582],on=20,ql=new Ho,kd=new Se,Yl=null,Zl=0,Jl=0,Kl=!1,an=(1+Math.sqrt(5))/2,Wn=1/an,Bd=[new E(-an,Wn,0),new E(an,Wn,0),new E(-Wn,0,an),new E(Wn,0,an),new E(0,an,-Wn),new E(0,an,Wn),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)],e_=new E,Vc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,n={}){let{size:a=256,position:s=e_}=n;Yl=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,r,o,s),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yl,Zl,Jl),this._renderer.xr.enabled=Kl,e.scissorTest=!1,co(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ea||e.mapping===ta?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yl=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:di,minFilter:di,generateMipmaps:!1,type:oa,format:pi,colorSpace:ei,depthBuffer:!1},r=Hd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hd(e,t,i);let{_lodMax:n}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=t_(n)),this._blurMaterial=i_(n,e,t)}return r}_compileMaterial(e){let t=new ut(this._lodPlanes[0],e);this._renderer.compile(t,ql)}_sceneToCubeUV(e,t,i,r,n){let a=new Yt(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(kd),l.toneMapping=Hr,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null));let u=new At({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1}),d=new ut(new dn,u),p=!1,v=e.background;v?v.isColor&&(u.color.copy(v),e.background=null,p=!0):(u.color.copy(kd),p=!0);for(let g=0;g<6;g++){let m=g%3;m===0?(a.up.set(0,s[g],0),a.position.set(n.x,n.y,n.z),a.lookAt(n.x+o[g],n.y,n.z)):m===1?(a.up.set(0,0,s[g]),a.position.set(n.x,n.y,n.z),a.lookAt(n.x,n.y+o[g],n.z)):(a.up.set(0,s[g],0),a.position.set(n.x,n.y,n.z),a.lookAt(n.x,n.y,n.z+o[g]));let f=this._cubeSize;co(r,m*f,g>2?f:0,f,f),l.setRenderTarget(r),p&&l.render(d,a),l.render(e,a)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===ea||e.mapping===ta;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zd());let n=r?this._cubemapMaterial:this._equirectMaterial,a=new ut(this._lodPlanes[0],n),s=n.uniforms;s.envMap.value=e;let o=this._cubeSize;co(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,ql)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let n=1;n<r;n++){let a=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),s=Bd[(r-n-1)%Bd.length];this._blur(e,n-1,n,a,s)}t.autoClear=i}_blur(e,t,i,r,n){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",n),this._halfBlur(a,e,i,i,r,"longitudinal",n)}_halfBlur(e,t,i,r,n,a,s){let o=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,h=new ut(this._lodPlanes[r],l),u=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(n)?Math.PI/(2*d):2*Math.PI/(2*on-1),v=n/p,g=isFinite(n)?1+Math.floor(c*v):on;g>on&&console.warn(`sigmaRadians, ${n}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${on}`);let m=[],f=0;for(let w=0;w<on;++w){let R=w/v,L=Math.exp(-R*R/2);m.push(L),w===0?f+=L:w<g&&(f+=2*L)}for(let w=0;w<m.length;w++)m[w]=m[w]/f;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=a==="latitudinal",s&&(u.poleAxis.value=s);let{_lodMax:y}=this;u.dTheta.value=p,u.mipInt.value=y-i;let x=this._sizeLods[r],_=3*x*(r>y-Zn?r-y+Zn:0),A=4*(this._cubeSize-x);co(t,_,A,3*x,2*x),o.setRenderTarget(t),o.render(h,ql)}};Af=new ti,Vd=new Hp(1,1),Rf=new Sp,Cf=new Sg,If=new Pp,Wd=[],Xd=[],jd=new Float32Array(16),qd=new Float32Array(9),Yd=new Float32Array(4);J_=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=C_(t.type)}},K_=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Z_(t.type)}},$_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let n=0,a=r.length;n!==a;++n){let s=r[n];s.setValue(e,t[s.id],i)}}},$l=/(\w+)(\])?(\[|\.)?/g;xo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let n=e.getActiveUniform(t,r),a=e.getUniformLocation(t,n.name);Q_(n,a,this)}}setValue(e,t,i,r){let n=this.map[t];n!==void 0&&n.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let n=0,a=t.length;n!==a;++n){let s=t[n],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,n=e.length;r!==n;++r){let a=e[r];a.id in t&&i.push(a)}return i}};eb=37297,tb=0;Kd=new et;ho=new E;hb=/^[ \t]*#include +<([\w\d./]+)>/gm;ub=new Map;pb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;bb=0,Mb=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),n=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(n)===!1&&(a.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Sb(e),t.set(e,i)),i}},Sb=class{constructor(e){this.id=bb++,this.code=e,this.usedTimes=0}};Ib=0;Nb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ub=`uniform sampler2D shadow_pass;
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
}`;Fb={[tc]:ic,[rc]:sc,[nc]:oc,[Qn]:ac,[ic]:tc,[sc]:rc,[oc]:nc,[ac]:Qn};zb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gb=`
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

}`,Vb=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new zp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new rr({vertexShader:zb,fragmentShader:Gb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new Er(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wb=class extends la{constructor(e,t){super();let i=this,r=null,n=1,a=null,s="local-floor",o=1,l=null,c=null,h=null,u=null,d=null,p=null,v=typeof XRWebGLBinding<"u",g=new Vb,m={},f=t.getContextAttributes(),y=null,x=null,_=[],A=[],w=new ee,R=null,L=new Yt;L.viewport=new dt;let S=new Yt;S.viewport=new dt;let M=[L,S],I=new ix,F=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let pe=_[q];return pe===void 0&&(pe=new Ul,_[q]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(q){let pe=_[q];return pe===void 0&&(pe=new Ul,_[q]=pe),pe.getGripSpace()},this.getHand=function(q){let pe=_[q];return pe===void 0&&(pe=new Ul,_[q]=pe),pe.getHandSpace()};function k(q){let pe=A.indexOf(q.inputSource);if(pe===-1)return;let me=_[pe];me!==void 0&&(me.update(q.inputSource,q.frame,l||a),me.dispatchEvent({type:q.type,data:q.inputSource}))}function Y(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",V);for(let q=0;q<_.length;q++){let pe=A[q];pe!==null&&(A[q]=null,_[q].disconnect(pe))}F=null,z=null,g.reset();for(let q in m)delete m[q];e.setRenderTarget(y),d=null,u=null,h=null,r=null,x=null,ct.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){n=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",V),f.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(w),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,me=null,Te=null;f.depth&&(Te=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=f.stencil?Ya:qa,me=f.stencil?ja:cn);let Fe={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:n};h=this.getBinding(),u=h.createProjectionLayer(Fe),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new zr(u.textureWidth,u.textureHeight,{format:pi,type:tr,depthTexture:new Hp(u.textureWidth,u.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let pe={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:n};d=new XRWebGLLayer(r,t,pe),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new zr(d.framebufferWidth,d.framebufferHeight,{format:pi,type:tr,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await r.requestReferenceSpace(s),ct.setContext(r),ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(q){for(let pe=0;pe<q.removed.length;pe++){let me=q.removed[pe],Te=A.indexOf(me);Te>=0&&(A[Te]=null,_[Te].disconnect(me))}for(let pe=0;pe<q.added.length;pe++){let me=q.added[pe],Te=A.indexOf(me);if(Te===-1){for(let Re=0;Re<_.length;Re++)if(Re>=A.length){A.push(me),Te=Re;break}else if(A[Re]===null){A[Re]=me,Te=Re;break}if(Te===-1)break}let Fe=_[Te];Fe&&Fe.connect(me)}}let re=new E,W=new E;function ce(q,pe,me){re.setFromMatrixPosition(pe.matrixWorld),W.setFromMatrixPosition(me.matrixWorld);let Te=re.distanceTo(W),Fe=pe.projectionMatrix.elements,Re=me.projectionMatrix.elements,rt=Fe[14]/(Fe[10]-1),P=Fe[14]/(Fe[10]+1),Z=(Fe[9]+1)/Fe[5],Q=(Fe[9]-1)/Fe[5],te=(Fe[8]-1)/Fe[0],J=(Re[8]+1)/Re[0],ge=rt*te,oe=rt*J,he=Te/(-te+J),Ye=he*-te;if(pe.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ye),q.translateZ(he),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Fe[10]===-1)q.projectionMatrix.copy(pe.projectionMatrix),q.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{let Je=rt+he,Ze=P+he,C=ge-Ye,b=oe+(Te-Ye),U=Z*P/Ze*Je,j=Q*P/Ze*Je;q.projectionMatrix.makePerspective(C,b,U,j,Je,Ze),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function xe(q,pe){pe===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(pe.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let pe=q.near,me=q.far;g.texture!==null&&(g.depthNear>0&&(pe=g.depthNear),g.depthFar>0&&(me=g.depthFar)),I.near=S.near=L.near=pe,I.far=S.far=L.far=me,(F!==I.near||z!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,z=I.far),I.layers.mask=q.layers.mask|6,L.layers.mask=I.layers.mask&3,S.layers.mask=I.layers.mask&5;let Te=q.parent,Fe=I.cameras;xe(I,Te);for(let Re=0;Re<Fe.length;Re++)xe(Fe[Re],Te);Fe.length===2?ce(I,L,S):I.projectionMatrix.copy(L.projectionMatrix),ze(q,I,Te)};function ze(q,pe,me){me===null?q.matrix.copy(pe.matrixWorld):(q.matrix.copy(me.matrixWorld),q.matrix.invert(),q.matrix.multiply(pe.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(pe.projectionMatrix),q.projectionMatrixInverse.copy(pe.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=na*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&d===null))return o},this.setFoveation=function(q){o=q,u!==null&&(u.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(q){return m[q]};let Xe=null;function ft(q,pe){if(c=pe.getViewerPose(l||a),p=pe,c!==null){let me=c.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let Te=!1;me.length!==I.cameras.length&&(I.cameras.length=0,Te=!0);for(let Re=0;Re<me.length;Re++){let rt=me[Re],P=null;if(d!==null)P=d.getViewport(rt);else{let Q=h.getViewSubImage(u,rt);P=Q.viewport,Re===0&&(e.setRenderTargetTextures(x,Q.colorTexture,Q.depthStencilTexture),e.setRenderTarget(x))}let Z=M[Re];Z===void 0&&(Z=new Yt,Z.layers.enable(Re),Z.viewport=new dt,M[Re]=Z),Z.matrix.fromArray(rt.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(rt.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(P.x,P.y,P.width,P.height),Re===0&&(I.matrix.copy(Z.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Te===!0&&I.cameras.push(Z)}let Fe=r.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let Re=h.getDepthInformation(me[0]);Re&&Re.isValid&&Re.texture&&g.init(Re,r.renderState)}if(Fe&&Fe.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let Re=0;Re<me.length;Re++){let rt=me[Re].camera;if(rt){let P=m[rt];P||(P=new zp,m[rt]=P);let Z=h.getCameraImage(rt);P.sourceTexture=Z}}}}for(let me=0;me<_.length;me++){let Te=A[me],Fe=_[me];Te!==null&&Fe!==void 0&&Fe.update(Te,pe,l||a)}Xe&&Xe(q,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),p=null}let ct=new wf;ct.setAnimationLoop(ft),this.setAnimationLoop=function(q){Xe=q},this.dispose=function(){}}},rn=new ir,Xb=new Ue;Pf=class{constructor(e={}){let{canvas:t=gg(),context:i=null,depth:r=!0,stencil:n=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let p=new Uint32Array(4),v=new Int32Array(4),g=null,m=null,f=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,_=!1;this._outputColorSpace=Ut;let A=0,w=0,R=null,L=-1,S=null,M=new dt,I=new dt,F=null,z=new Se(0),k=0,Y=t.width,V=t.height,re=1,W=null,ce=null,xe=new dt(0,0,Y,V),ze=new dt(0,0,Y,V),Xe=!1,ft=new is,ct=!1,q=!1,pe=new Ue,me=new E,Te=new dt,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function rt(){return R===null?re:1}let P=i;function Z(T,O){return t.getContext(T,O)}try{let T={alpha:!0,depth:r,stencil:n,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),P===null){let O="webgl2";if(P=Z(O,T),P===null)throw Z(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Q,te,J,ge,oe,he,Ye,Je,Ze,C,b,U,j,K,X,Ee,de,Ce,Le,le,ye,ke,Ne,be;function nt(){Q=new n_(P),Q.init(),ke=new Hb(P,Q),te=new K1(P,Q,e,ke),J=new kb(P,Q),te.reversedDepthBuffer&&u&&J.buffers.depth.setReversed(!0),ge=new o_(P),oe=new Eb,he=new Bb(P,Q,J,oe,te,ke,ge),Ye=new Q1(x),Je=new r_(x),Ze=new px(P),Ne=new Z1(P,Ze),C=new a_(P,Ze,ge,Ne),b=new c_(P,C,Ze,ge),Le=new l_(P,te,he),Ee=new $1(oe),U=new Tb(x,Ye,Je,Q,te,Ne,Ee),j=new jb(x,oe),K=new Ab,X=new Db(Q),Ce=new Y1(x,Ye,Je,J,b,d,o),de=new Ob(x,b,te),be=new qb(P,ge,te,J),le=new J1(P,Q,ge),ye=new s_(P,Q,ge),ge.programs=U.programs,x.capabilities=te,x.extensions=Q,x.properties=oe,x.renderLists=K,x.shadowMap=de,x.state=J,x.info=ge}nt();let D=new Wb(x,P);this.xr=D,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=Q.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Q.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(T){T!==void 0&&(re=T,this.setSize(Y,V,!1))},this.getSize=function(T){return T.set(Y,V)},this.setSize=function(T,O,B=!0){if(D.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=T,V=O,t.width=Math.floor(T*re),t.height=Math.floor(O*re),B===!0&&(t.style.width=T+"px",t.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(Y*re,V*re).floor()},this.setDrawingBufferSize=function(T,O,B){Y=T,V=O,re=B,t.width=Math.floor(T*B),t.height=Math.floor(O*B),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(M)},this.getViewport=function(T){return T.copy(xe)},this.setViewport=function(T,O,B,H){T.isVector4?xe.set(T.x,T.y,T.z,T.w):xe.set(T,O,B,H),J.viewport(M.copy(xe).multiplyScalar(re).round())},this.getScissor=function(T){return T.copy(ze)},this.setScissor=function(T,O,B,H){T.isVector4?ze.set(T.x,T.y,T.z,T.w):ze.set(T,O,B,H),J.scissor(I.copy(ze).multiplyScalar(re).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(T){J.setScissorTest(Xe=T)},this.setOpaqueSort=function(T){W=T},this.setTransparentSort=function(T){ce=T},this.getClearColor=function(T){return T.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,B=!0){let H=0;if(T){let N=!1;if(R!==null){let ie=R.texture.format;N=ie===Qc||ie===$c||ie===Kc}if(N){let ie=R.texture.type,Me=ie===tr||ie===cn||ie===Xa||ie===ja||ie===Yc||ie===Zc,we=Ce.getClearColor(),Ae=Ce.getClearAlpha(),Ge=we.r,We=we.g,Ve=we.b;Me?(p[0]=Ge,p[1]=We,p[2]=Ve,p[3]=Ae,P.clearBufferuiv(P.COLOR,0,p)):(v[0]=Ge,v[1]=We,v[2]=Ve,v[3]=Ae,P.clearBufferiv(P.COLOR,0,v))}else H|=P.COLOR_BUFFER_BIT}O&&(H|=P.DEPTH_BUFFER_BIT),B&&(H|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),Ce.dispose(),K.dispose(),X.dispose(),oe.dispose(),Ye.dispose(),Je.dispose(),b.dispose(),Ne.dispose(),be.dispose(),U.dispose(),D.dispose(),D.removeEventListener("sessionstart",Yi),D.removeEventListener("sessionend",Zi),Zr.stop()};function _e(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let T=ge.autoReset,O=de.enabled,B=de.autoUpdate,H=de.needsUpdate,N=de.type;nt(),ge.autoReset=T,de.enabled=O,de.autoUpdate=B,de.needsUpdate=H,de.type=N}function Pe(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ne(T){let O=T.target;O.removeEventListener("dispose",ne),$(O)}function $(T){Ie(T),oe.remove(T)}function Ie(T){let O=oe.get(T).programs;O!==void 0&&(O.forEach(function(B){U.releaseProgram(B)}),T.isShaderMaterial&&U.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,B,H,N,ie){O===null&&(O=Fe);let Me=N.isMesh&&N.matrixWorld.determinant()<0,we=am(T,O,B,H,N);J.setMaterial(H,Me);let Ae=B.index,Ge=1;if(H.wireframe===!0){if(Ae=C.getWireframeAttribute(B),Ae===void 0)return;Ge=2}let We=B.drawRange,Ve=B.attributes.position,ht=We.start*Ge,_t=(We.start+We.count)*Ge;ie!==null&&(ht=Math.max(ht,ie.start*Ge),_t=Math.min(_t,(ie.start+ie.count)*Ge)),Ae!==null?(ht=Math.max(ht,0),_t=Math.min(_t,Ae.count)):Ve!=null&&(ht=Math.max(ht,0),_t=Math.min(_t,Ve.count));let Mt=_t-ht;if(Mt<0||Mt===1/0)return;Ne.setup(N,H,we,B,Ae);let Pt,bt=le;if(Ae!==null&&(Pt=Ze.get(Ae),bt=ye,bt.setIndex(Pt)),N.isMesh)H.wireframe===!0?(J.setLineWidth(H.wireframeLinewidth*rt()),bt.setMode(P.LINES)):bt.setMode(P.TRIANGLES);else if(N.isLine){let De=H.linewidth;De===void 0&&(De=1),J.setLineWidth(De*rt()),N.isLineSegments?bt.setMode(P.LINES):N.isLineLoop?bt.setMode(P.LINE_LOOP):bt.setMode(P.LINE_STRIP)}else N.isPoints?bt.setMode(P.POINTS):N.isSprite&&bt.setMode(P.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Ja("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),bt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))bt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let De=N._multiDrawStarts,jt=N._multiDrawCounts,ur=N._multiDrawCount,Ni=Ae?Ze.get(Ae).bytesPerElement:1,Rn=oe.get(H).currentProgram.getUniforms();for(let mi=0;mi<ur;mi++)Rn.setValue(P,"_gl_DrawID",mi),bt.render(De[mi]/Ni,jt[mi])}else if(N.isInstancedMesh)bt.renderInstances(ht,Mt,N.count);else if(B.isInstancedBufferGeometry){let De=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,jt=Math.min(B.instanceCount,De);bt.renderInstances(ht,Mt,jt)}else bt.render(ht,Mt)};function Oe(T,O,B){T.transparent===!0&&T.side===Qt&&T.forceSinglePass===!1?(T.side=Ft,T.needsUpdate=!0,Ps(T,O,B),T.side=er,T.needsUpdate=!0,Ps(T,O,B),T.side=Qt):Ps(T,O,B)}this.compile=function(T,O,B=null){B===null&&(B=T),m=X.get(B),m.init(O),y.push(m),B.traverseVisible(function(N){N.isLight&&N.layers.test(O.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),T!==B&&T.traverseVisible(function(N){N.isLight&&N.layers.test(O.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),m.setupLights();let H=new Set;return T.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let ie=N.material;if(ie)if(Array.isArray(ie))for(let Me=0;Me<ie.length;Me++){let we=ie[Me];Oe(we,B,N),H.add(we)}else Oe(ie,B,N),H.add(ie)}),m=y.pop(),H},this.compileAsync=function(T,O,B=null){let H=this.compile(T,O,B);return new Promise(N=>{function ie(){if(H.forEach(function(Me){oe.get(Me).currentProgram.isReady()&&H.delete(Me)}),H.size===0){N(T);return}setTimeout(ie,10)}Q.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let kt=null;function gt(T){kt&&kt(T)}function Yi(){Zr.stop()}function Zi(){Zr.start()}let Zr=new wf;Zr.setAnimationLoop(gt),typeof self<"u"&&Zr.setContext(self),this.setAnimationLoop=function(T){kt=T,D.setAnimationLoop(T),T===null?Zr.stop():Zr.start()},D.addEventListener("sessionstart",Yi),D.addEventListener("sessionend",Zi),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),D.enabled===!0&&D.isPresenting===!0&&(D.cameraAutoUpdate===!0&&D.updateCamera(O),O=D.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,O,R),m=X.get(T,y.length),m.init(O),y.push(m),pe.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),ft.setFromProjectionMatrix(pe,zi,O.reversedDepth),q=this.localClippingEnabled,ct=Ee.init(this.clippingPlanes,q),g=K.get(T,f.length),g.init(),f.push(g),D.enabled===!0&&D.isPresenting===!0){let ie=x.xr.getDepthSensingMesh();ie!==null&&dl(ie,O,-1/0,x.sortObjects)}dl(T,O,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(W,ce),Re=D.enabled===!1||D.isPresenting===!1||D.hasDepthSensing()===!1,Re&&Ce.addToRenderList(g,T),this.info.render.frame++,ct===!0&&Ee.beginShadows();let B=m.state.shadowsArray;de.render(B,T,O),ct===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=g.opaque,N=g.transmissive;if(m.setupLights(),O.isArrayCamera){let ie=O.cameras;if(N.length>0)for(let Me=0,we=ie.length;Me<we;Me++){let Ae=ie[Me];Nu(H,N,T,Ae)}Re&&Ce.render(T);for(let Me=0,we=ie.length;Me<we;Me++){let Ae=ie[Me];Du(g,T,Ae,Ae.viewport)}}else N.length>0&&Nu(H,N,T,O),Re&&Ce.render(T),Du(g,T,O);R!==null&&w===0&&(he.updateMultisampleRenderTarget(R),he.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(x,T,O),Ne.resetDefaultState(),L=-1,S=null,y.pop(),y.length>0?(m=y[y.length-1],ct===!0&&Ee.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,f.pop(),f.length>0?g=f[f.length-1]:g=null};function dl(T,O,B,H){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)B=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||ft.intersectsSprite(T)){H&&Te.setFromMatrixPosition(T.matrixWorld).applyMatrix4(pe);let ie=b.update(T),Me=T.material;Me.visible&&g.push(T,ie,Me,B,Te.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||ft.intersectsObject(T))){let ie=b.update(T),Me=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Te.copy(T.boundingSphere.center)):(ie.boundingSphere===null&&ie.computeBoundingSphere(),Te.copy(ie.boundingSphere.center)),Te.applyMatrix4(T.matrixWorld).applyMatrix4(pe)),Array.isArray(Me)){let we=ie.groups;for(let Ae=0,Ge=we.length;Ae<Ge;Ae++){let We=we[Ae],Ve=Me[We.materialIndex];Ve&&Ve.visible&&g.push(T,ie,Ve,B,Te.z,We)}}else Me.visible&&g.push(T,ie,Me,B,Te.z,null)}}let N=T.children;for(let ie=0,Me=N.length;ie<Me;ie++)dl(N[ie],O,B,H)}function Du(T,O,B,H){let N=T.opaque,ie=T.transmissive,Me=T.transparent;m.setupLightsView(B),ct===!0&&Ee.setGlobalState(x.clippingPlanes,B),H&&J.viewport(M.copy(H)),N.length>0&&Is(N,O,B),ie.length>0&&Is(ie,O,B),Me.length>0&&Is(Me,O,B),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Nu(T,O,B,H){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[H.id]===void 0&&(m.state.transmissionRenderTarget[H.id]=new zr(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?oa:tr,minFilter:Qi,samples:4,stencilBuffer:n,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let N=m.state.transmissionRenderTarget[H.id],ie=H.viewport||M;N.setSize(ie.z*x.transmissionResolutionScale,ie.w*x.transmissionResolutionScale);let Me=x.getRenderTarget(),we=x.getActiveCubeFace(),Ae=x.getActiveMipmapLevel();x.setRenderTarget(N),x.getClearColor(z),k=x.getClearAlpha(),k<1&&x.setClearColor(16777215,.5),x.clear(),Re&&Ce.render(B);let Ge=x.toneMapping;x.toneMapping=Hr;let We=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),m.setupLightsView(H),ct===!0&&Ee.setGlobalState(x.clippingPlanes,H),Is(T,B,H),he.updateMultisampleRenderTarget(N),he.updateRenderTargetMipmap(N),Q.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let ht=0,_t=O.length;ht<_t;ht++){let Mt=O[ht],Pt=Mt.object,bt=Mt.geometry,De=Mt.material,jt=Mt.group;if(De.side===Qt&&Pt.layers.test(H.layers)){let ur=De.side;De.side=Ft,De.needsUpdate=!0,Uu(Pt,B,H,bt,De,jt),De.side=ur,De.needsUpdate=!0,Ve=!0}}Ve===!0&&(he.updateMultisampleRenderTarget(N),he.updateRenderTargetMipmap(N))}x.setRenderTarget(Me,we,Ae),x.setClearColor(z,k),We!==void 0&&(H.viewport=We),x.toneMapping=Ge}function Is(T,O,B){let H=O.isScene===!0?O.overrideMaterial:null;for(let N=0,ie=T.length;N<ie;N++){let Me=T[N],we=Me.object,Ae=Me.geometry,Ge=Me.group,We=Me.material;We.allowOverride===!0&&H!==null&&(We=H),we.layers.test(B.layers)&&Uu(we,O,B,Ae,We,Ge)}}function Uu(T,O,B,H,N,ie){T.onBeforeRender(x,O,B,H,N,ie),T.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),N.onBeforeRender(x,O,B,H,T,ie),N.transparent===!0&&N.side===Qt&&N.forceSinglePass===!1?(N.side=Ft,N.needsUpdate=!0,x.renderBufferDirect(B,O,H,N,T,ie),N.side=er,N.needsUpdate=!0,x.renderBufferDirect(B,O,H,N,T,ie),N.side=Qt):x.renderBufferDirect(B,O,H,N,T,ie),T.onAfterRender(x,O,B,H,N,ie)}function Ps(T,O,B){O.isScene!==!0&&(O=Fe);let H=oe.get(T),N=m.state.lights,ie=m.state.shadowsArray,Me=N.state.version,we=U.getParameters(T,N.state,ie,O,B),Ae=U.getProgramCacheKey(we),Ge=H.programs;H.environment=T.isMeshStandardMaterial?O.environment:null,H.fog=O.fog,H.envMap=(T.isMeshStandardMaterial?Je:Ye).get(T.envMap||H.environment),H.envMapRotation=H.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Ge===void 0&&(T.addEventListener("dispose",ne),Ge=new Map,H.programs=Ge);let We=Ge.get(Ae);if(We!==void 0){if(H.currentProgram===We&&H.lightsStateVersion===Me)return Fu(T,we),We}else we.uniforms=U.getUniforms(T),T.onBeforeCompile(we,x),We=U.acquireProgram(we,Ae),Ge.set(Ae,We),H.uniforms=we.uniforms;let Ve=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ve.clippingPlanes=Ee.uniform),Fu(T,we),H.needsLights=om(T),H.lightsStateVersion=Me,H.needsLights&&(Ve.ambientLightColor.value=N.state.ambient,Ve.lightProbe.value=N.state.probe,Ve.directionalLights.value=N.state.directional,Ve.directionalLightShadows.value=N.state.directionalShadow,Ve.spotLights.value=N.state.spot,Ve.spotLightShadows.value=N.state.spotShadow,Ve.rectAreaLights.value=N.state.rectArea,Ve.ltc_1.value=N.state.rectAreaLTC1,Ve.ltc_2.value=N.state.rectAreaLTC2,Ve.pointLights.value=N.state.point,Ve.pointLightShadows.value=N.state.pointShadow,Ve.hemisphereLights.value=N.state.hemi,Ve.directionalShadowMap.value=N.state.directionalShadowMap,Ve.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ve.spotShadowMap.value=N.state.spotShadowMap,Ve.spotLightMatrix.value=N.state.spotLightMatrix,Ve.spotLightMap.value=N.state.spotLightMap,Ve.pointShadowMap.value=N.state.pointShadowMap,Ve.pointShadowMatrix.value=N.state.pointShadowMatrix),H.currentProgram=We,H.uniformsList=null,We}function Ou(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=xo.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Fu(T,O){let B=oe.get(T);B.outputColorSpace=O.outputColorSpace,B.batching=O.batching,B.batchingColor=O.batchingColor,B.instancing=O.instancing,B.instancingColor=O.instancingColor,B.instancingMorph=O.instancingMorph,B.skinning=O.skinning,B.morphTargets=O.morphTargets,B.morphNormals=O.morphNormals,B.morphColors=O.morphColors,B.morphTargetsCount=O.morphTargetsCount,B.numClippingPlanes=O.numClippingPlanes,B.numIntersection=O.numClipIntersection,B.vertexAlphas=O.vertexAlphas,B.vertexTangents=O.vertexTangents,B.toneMapping=O.toneMapping}function am(T,O,B,H,N){O.isScene!==!0&&(O=Fe),he.resetTextureUnits();let ie=O.fog,Me=H.isMeshStandardMaterial?O.environment:null,we=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ei,Ae=(H.isMeshStandardMaterial?Je:Ye).get(H.envMap||Me),Ge=H.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,We=!!B.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ve=!!B.morphAttributes.position,ht=!!B.morphAttributes.normal,_t=!!B.morphAttributes.color,Mt=Hr;H.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Mt=x.toneMapping);let Pt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,bt=Pt!==void 0?Pt.length:0,De=oe.get(H),jt=m.state.lights;if(ct===!0&&(q===!0||T!==S)){let qt=T===S&&H.id===L;Ee.setState(H,T,qt)}let ur=!1;H.version===De.__version?(De.needsLights&&De.lightsStateVersion!==jt.state.version||De.outputColorSpace!==we||N.isBatchedMesh&&De.batching===!1||!N.isBatchedMesh&&De.batching===!0||N.isBatchedMesh&&De.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&De.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&De.instancing===!1||!N.isInstancedMesh&&De.instancing===!0||N.isSkinnedMesh&&De.skinning===!1||!N.isSkinnedMesh&&De.skinning===!0||N.isInstancedMesh&&De.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&De.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&De.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&De.instancingMorph===!1&&N.morphTexture!==null||De.envMap!==Ae||H.fog===!0&&De.fog!==ie||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==Ee.numPlanes||De.numIntersection!==Ee.numIntersection)||De.vertexAlphas!==Ge||De.vertexTangents!==We||De.morphTargets!==Ve||De.morphNormals!==ht||De.morphColors!==_t||De.toneMapping!==Mt||De.morphTargetsCount!==bt)&&(ur=!0):(ur=!0,De.__version=H.version);let Ni=De.currentProgram;ur===!0&&(Ni=Ps(H,O,N));let Rn=!1,mi=!1,Ca=!1,Lt=Ni.getUniforms(),Si=De.uniforms;if(J.useProgram(Ni.program)&&(Rn=!0,mi=!0,Ca=!0),H.id!==L&&(L=H.id,mi=!0),Rn||S!==T){J.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Lt.setValue(P,"projectionMatrix",T.projectionMatrix),Lt.setValue(P,"viewMatrix",T.matrixWorldInverse);let qt=Lt.map.cameraPosition;qt!==void 0&&qt.setValue(P,me.setFromMatrixPosition(T.matrixWorld)),te.logarithmicDepthBuffer&&Lt.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Lt.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,mi=!0,Ca=!0)}if(N.isSkinnedMesh){Lt.setOptional(P,N,"bindMatrix"),Lt.setOptional(P,N,"bindMatrixInverse");let qt=N.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),Lt.setValue(P,"boneTexture",qt.boneTexture,he))}N.isBatchedMesh&&(Lt.setOptional(P,N,"batchingTexture"),Lt.setValue(P,"batchingTexture",N._matricesTexture,he),Lt.setOptional(P,N,"batchingIdTexture"),Lt.setValue(P,"batchingIdTexture",N._indirectTexture,he),Lt.setOptional(P,N,"batchingColorTexture"),N._colorsTexture!==null&&Lt.setValue(P,"batchingColorTexture",N._colorsTexture,he));let Ti=B.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&Le.update(N,B,Ni),(mi||De.receiveShadow!==N.receiveShadow)&&(De.receiveShadow=N.receiveShadow,Lt.setValue(P,"receiveShadow",N.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Si.envMap.value=Ae,Si.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&O.environment!==null&&(Si.envMapIntensity.value=O.environmentIntensity),mi&&(Lt.setValue(P,"toneMappingExposure",x.toneMappingExposure),De.needsLights&&sm(Si,Ca),ie&&H.fog===!0&&j.refreshFogUniforms(Si,ie),j.refreshMaterialUniforms(Si,H,re,V,m.state.transmissionRenderTarget[T.id]),xo.upload(P,Ou(De),Si,he)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(xo.upload(P,Ou(De),Si,he),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Lt.setValue(P,"center",N.center),Lt.setValue(P,"modelViewMatrix",N.modelViewMatrix),Lt.setValue(P,"normalMatrix",N.normalMatrix),Lt.setValue(P,"modelMatrix",N.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let qt=H.uniformsGroups;for(let Ui=0,pl=qt.length;Ui<pl;Ui++){let Jr=qt[Ui];be.update(Jr,Ni),be.bind(Jr,Ni)}}return Ni}function sm(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function om(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,O,B){let H=oe.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),oe.get(T.texture).__webglTexture=O,oe.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:B,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let B=oe.get(T);B.__webglFramebuffer=O,B.__useDefaultFramebuffer=O===void 0};let lm=P.createFramebuffer();this.setRenderTarget=function(T,O=0,B=0){R=T,A=O,w=B;let H=!0,N=null,ie=!1,Me=!1;if(T){let we=oe.get(T);if(we.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(P.FRAMEBUFFER,null),H=!1;else if(we.__webglFramebuffer===void 0)he.setupRenderTarget(T);else if(we.__hasExternalTextures)he.rebindTextures(T,oe.get(T.texture).__webglTexture,oe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let We=T.depthTexture;if(we.__boundDepthTexture!==We){if(We!==null&&oe.has(We)&&(T.width!==We.image.width||T.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(T)}}let Ae=T.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(Me=!0);let Ge=oe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ge[O])?N=Ge[O][B]:N=Ge[O],ie=!0):T.samples>0&&he.useMultisampledRTT(T)===!1?N=oe.get(T).__webglMultisampledFramebuffer:Array.isArray(Ge)?N=Ge[B]:N=Ge,M.copy(T.viewport),I.copy(T.scissor),F=T.scissorTest}else M.copy(xe).multiplyScalar(re).floor(),I.copy(ze).multiplyScalar(re).floor(),F=Xe;if(B!==0&&(N=lm),J.bindFramebuffer(P.FRAMEBUFFER,N)&&H&&J.drawBuffers(T,N),J.viewport(M),J.scissor(I),J.setScissorTest(F),ie){let we=oe.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,we.__webglTexture,B)}else if(Me){let we=O;for(let Ae=0;Ae<T.textures.length;Ae++){let Ge=oe.get(T.textures[Ae]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ae,Ge.__webglTexture,B,we)}}else if(T!==null&&B!==0){let we=oe.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,we.__webglTexture,B)}L=-1},this.readRenderTargetPixels=function(T,O,B,H,N,ie,Me,we=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=oe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Me!==void 0&&(Ae=Ae[Me]),Ae){J.bindFramebuffer(P.FRAMEBUFFER,Ae);try{let Ge=T.textures[we],We=Ge.format,Ve=Ge.type;if(!te.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-H&&B>=0&&B<=T.height-N&&(T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+we),P.readPixels(O,B,H,N,ke.convert(We),ke.convert(Ve),ie))}finally{let Ge=R!==null?oe.get(R).__webglFramebuffer:null;J.bindFramebuffer(P.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(T,O,B,H,N,ie,Me,we=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=oe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Me!==void 0&&(Ae=Ae[Me]),Ae)if(O>=0&&O<=T.width-H&&B>=0&&B<=T.height-N){J.bindFramebuffer(P.FRAMEBUFFER,Ae);let Ge=T.textures[we],We=Ge.format,Ve=Ge.type;if(!te.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ht),P.bufferData(P.PIXEL_PACK_BUFFER,ie.byteLength,P.STREAM_READ),T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+we),P.readPixels(O,B,H,N,ke.convert(We),ke.convert(Ve),0);let _t=R!==null?oe.get(R).__webglFramebuffer:null;J.bindFramebuffer(P.FRAMEBUFFER,_t);let Mt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await vg(P,Mt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ht),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ie),P.deleteBuffer(ht),P.deleteSync(Mt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,B=0){let H=Math.pow(2,-B),N=Math.floor(T.image.width*H),ie=Math.floor(T.image.height*H),Me=O!==null?O.x:0,we=O!==null?O.y:0;he.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,B,0,0,Me,we,N,ie),J.unbindTexture()};let cm=P.createFramebuffer(),hm=P.createFramebuffer();this.copyTextureToTexture=function(T,O,B=null,H=null,N=0,ie=null){ie===null&&(N!==0?(Ja("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=N,N=0):ie=0);let Me,we,Ae,Ge,We,Ve,ht,_t,Mt,Pt=T.isCompressedTexture?T.mipmaps[ie]:T.image;if(B!==null)Me=B.max.x-B.min.x,we=B.max.y-B.min.y,Ae=B.isBox3?B.max.z-B.min.z:1,Ge=B.min.x,We=B.min.y,Ve=B.isBox3?B.min.z:0;else{let Ti=Math.pow(2,-N);Me=Math.floor(Pt.width*Ti),we=Math.floor(Pt.height*Ti),T.isDataArrayTexture?Ae=Pt.depth:T.isData3DTexture?Ae=Math.floor(Pt.depth*Ti):Ae=1,Ge=0,We=0,Ve=0}H!==null?(ht=H.x,_t=H.y,Mt=H.z):(ht=0,_t=0,Mt=0);let bt=ke.convert(O.format),De=ke.convert(O.type),jt;O.isData3DTexture?(he.setTexture3D(O,0),jt=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(he.setTexture2DArray(O,0),jt=P.TEXTURE_2D_ARRAY):(he.setTexture2D(O,0),jt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);let ur=P.getParameter(P.UNPACK_ROW_LENGTH),Ni=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Rn=P.getParameter(P.UNPACK_SKIP_PIXELS),mi=P.getParameter(P.UNPACK_SKIP_ROWS),Ca=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Pt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Pt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ge),P.pixelStorei(P.UNPACK_SKIP_ROWS,We),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ve);let Lt=T.isDataArrayTexture||T.isData3DTexture,Si=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let Ti=oe.get(T),qt=oe.get(O),Ui=oe.get(Ti.__renderTarget),pl=oe.get(qt.__renderTarget);J.bindFramebuffer(P.READ_FRAMEBUFFER,Ui.__webglFramebuffer),J.bindFramebuffer(P.DRAW_FRAMEBUFFER,pl.__webglFramebuffer);for(let Jr=0;Jr<Ae;Jr++)Lt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,oe.get(T).__webglTexture,N,Ve+Jr),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,oe.get(O).__webglTexture,ie,Mt+Jr)),P.blitFramebuffer(Ge,We,Me,we,ht,_t,Me,we,P.DEPTH_BUFFER_BIT,P.NEAREST);J.bindFramebuffer(P.READ_FRAMEBUFFER,null),J.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(N!==0||T.isRenderTargetTexture||oe.has(T)){let Ti=oe.get(T),qt=oe.get(O);J.bindFramebuffer(P.READ_FRAMEBUFFER,cm),J.bindFramebuffer(P.DRAW_FRAMEBUFFER,hm);for(let Ui=0;Ui<Ae;Ui++)Lt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ti.__webglTexture,N,Ve+Ui):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ti.__webglTexture,N),Si?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,qt.__webglTexture,ie,Mt+Ui):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,qt.__webglTexture,ie),N!==0?P.blitFramebuffer(Ge,We,Me,we,ht,_t,Me,we,P.COLOR_BUFFER_BIT,P.NEAREST):Si?P.copyTexSubImage3D(jt,ie,ht,_t,Mt+Ui,Ge,We,Me,we):P.copyTexSubImage2D(jt,ie,ht,_t,Ge,We,Me,we);J.bindFramebuffer(P.READ_FRAMEBUFFER,null),J.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Si?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(jt,ie,ht,_t,Mt,Me,we,Ae,bt,De,Pt.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(jt,ie,ht,_t,Mt,Me,we,Ae,bt,Pt.data):P.texSubImage3D(jt,ie,ht,_t,Mt,Me,we,Ae,bt,De,Pt):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ie,ht,_t,Me,we,bt,De,Pt.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ie,ht,_t,Pt.width,Pt.height,bt,Pt.data):P.texSubImage2D(P.TEXTURE_2D,ie,ht,_t,Me,we,bt,De,Pt);P.pixelStorei(P.UNPACK_ROW_LENGTH,ur),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ni),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Rn),P.pixelStorei(P.UNPACK_SKIP_ROWS,mi),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ca),ie===0&&O.generateMipmaps&&P.generateMipmap(jt),J.unbindTexture()},this.initRenderTarget=function(T){oe.get(T).__webglFramebuffer===void 0&&he.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?he.setTextureCube(T,0):T.isData3DTexture?he.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?he.setTexture2DArray(T,0):he.setTexture2D(T,0),J.unbindTexture()},this.resetState=function(){A=0,w=0,R=null,J.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};});wr();wr();var ga={q:"med",aniso:1,uTime:{value:0}};function Lf(e,t){ga.q=e,t&&(ga.aniso=Math.min(e==="high"?8:4,t.capabilities.getMaxAnisotropy?.()||1))}var Yb=(()=>{let e=new Uint8Array([122,122,122,255,176,176,176,255,222,222,222,255,246,246,246,255]),t=new Co(e,4,1,pi);return t.minFilter=t.magFilter=Wt,t.generateMipmaps=!1,t.needsUpdate=!0,t})(),Zb=["roughness","metalness","flatShading","shininess","specular","envMapIntensity","envMap","roughnessMap","metalnessMap","reflectivity"];function mn(e={}){let t={...e};for(let i of Zb)delete t[i];return new Fo({gradientMap:Yb,...t})}function Df(e){Object.assign(e,{sunDir:{value:new E(.3,.6,.2)},cloud:{value:.45},night:{value:0},uTime:ga.uTime});let t=ga.q!=="low";return new rr({side:Ft,depthWrite:!1,fog:!1,uniforms:e,vertexShader:"varying vec3 vP; void main(){vP=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 bottom; uniform vec3 sunDir; uniform float cloud; uniform float night; uniform float uTime; varying vec3 vP;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float fbm(vec2 p){float s=0.0,a=0.5; for(int i=0;i<5;i++){s+=a*n(p); p*=2.03; a*=0.5;} return s;}
      void main(){
        vec3 d=normalize(vP); float hgt=clamp(d.y*1.6+0.1,0.0,1.0);
        vec3 c=mix(bottom,top,pow(hgt,0.8));
        float sd=max(dot(d,normalize(sunDir)),0.0); float up=clamp(sunDir.y*3.0,0.0,1.0)*(1.0-night);
        c+=vec3(1.0,0.78,0.5)*pow(sd,8.0)*0.35*up + vec3(1.0,0.95,0.85)*smoothstep(0.9993,0.9997,sd)*up*2.0;
        ${t?`if(d.y>0.0){ vec2 uv=d.xz/(d.y+0.12)*1.2+vec2(uTime*0.004,uTime*0.002);
          float f=fbm(uv); float cov=smoothstep(0.62-cloud*0.35,0.95-cloud*0.25,f)*smoothstep(0.0,0.18,d.y);
          vec3 cc=mix(vec3(1.0,0.99,0.97),vec3(0.62,0.66,0.72),smoothstep(0.55,1.0,f)*0.8+cloud*0.35);
          cc=mix(cc,bottom*0.9,night*0.85); cc+=vec3(1.0,0.75,0.45)*pow(sd,6.0)*0.4*up;
          c=mix(c,cc,cov*0.92); }`:""}
        gl_FragColor=vec4(c,1.0);
        #include <colorspace_fragment>
      }`})}function Nf(e){if(ga.q==="low")return new xf({color:e,shininess:90,specular:8960989,transparent:!0,opacity:.92});let t=new ha({color:e,roughness:.06,metalness:.15,transparent:!0,opacity:.9,envMapIntensity:1.2});return t.onBeforeCompile=i=>{i.uniforms.uTime=ga.uTime,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWw;`).replace("#include <project_vertex>",`#include <project_vertex>
vWw=(modelMatrix*vec4(transformed,1.0)).xyz;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWw; uniform float uTime;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        { vec2 p=vWw.xz; float t=uTime;
          vec2 g=vec2(cos(p.x*0.9+t*1.3)+0.6*cos(p.x*2.3-p.y*1.7+t*2.1)+0.3*cos((p.x+p.y)*4.1+t*2.9), cos(p.y*0.8-t*1.1)+0.6*cos(p.y*2.1+p.x*1.3-t*1.7)+0.3*cos((p.y-p.x)*3.7-t*2.6));
          vec3 wn=normalize(vec3(-g.x*0.06,1.0,-g.y*0.06)); normal=normalize((viewMatrix*vec4(wn,0.0)).xyz); }`)},t}wr();wr();wr();function vh(e,t=!1){let i=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),n=new Set(Object.keys(e[0].morphAttributes)),a={},s={},o=e[0].morphTargetsRelative,l=new xt,c=0;for(let h=0;h<e.length;++h){let u=e[h],d=0;if(i!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.attributes[p]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.morphAttributes[p])}if(t){let p;if(i)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(i){let h=0,u=[];for(let d=0;d<e.length;++d){let p=e[d].index;for(let v=0;v<p.count;++v)u.push(p.getX(v)+h);h+=e[d].attributes.position.count}l.setIndex(u)}for(let h in a){let u=Uf(a[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in s){let u=s[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let g=0;g<s[h].length;++g)p.push(s[h][g][d]);let v=Uf(p);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(v)}}return l}function Uf(e){let t,i,r,n=-1,a=0;for(let c=0;c<e.length;++c){let h=e[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(i===void 0&&(i=h.itemSize),i!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=h.normalized),r!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*i}let s=new t(a),o=new wt(s,i,r),l=0;for(let c=0;c<e.length;++c){let h=e[c];if(h.isInterleavedBufferAttribute){let u=l/i;for(let d=0,p=h.count;d<p;d++)for(let v=0;v<i;v++){let g=h.getComponent(d,v);o.setComponent(d+u,v,g)}}else s.set(h.array,l);l+=h.count*i}return n!==void 0&&(o.gpuType=n),o}function xh(e,t){if(t===fp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(t===ts||t===wo){let i=e.getIndex();if(i===null){let s=[],o=e.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)s.push(l);e.setIndex(s),i=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}let r=i.count-2,n=[];if(t===ts)for(let s=1;s<=r;s++)n.push(i.getX(0)),n.push(i.getX(s)),n.push(i.getX(s+1));else for(let s=0;s<r;s++)s%2===0?(n.push(i.getX(s)),n.push(i.getX(s+1)),n.push(i.getX(s+2))):(n.push(i.getX(s+2)),n.push(i.getX(s+1)),n.push(i.getX(s)));n.length/3!==r&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let a=e.clone();return a.setIndex(n),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),e}var Vo=class extends fn{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(i){return new Eh(i)}),this.register(function(i){return new wh(i)}),this.register(function(i){return new Uh(i)}),this.register(function(i){return new Oh(i)}),this.register(function(i){return new Fh(i)}),this.register(function(i){return new Rh(i)}),this.register(function(i){return new Ch(i)}),this.register(function(i){return new Ih(i)}),this.register(function(i){return new Ph(i)}),this.register(function(i){return new Th(i)}),this.register(function(i){return new Lh(i)}),this.register(function(i){return new Ah(i)}),this.register(function(i){return new Nh(i)}),this.register(function(i){return new Dh(i)}),this.register(function(i){return new Mh(i)}),this.register(function(i){return new kh(i)}),this.register(function(i){return new Bh(i)})}load(t,i,r,n){let a=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let c=fa.extractUrlBase(t);s=fa.resolveURL(c,this.path)}else s=fa.extractUrlBase(t);this.manager.itemStart(t);let o=function(c){n?n(c):console.error(c),a.manager.itemError(t),a.manager.itemEnd(t)},l=new dh(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{a.parse(c,s,function(h){i(h),a.manager.itemEnd(t)},o)}catch(h){o(h)}},r,o)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,i,r,n){let a,s={},o={},l=new TextDecoder;if(typeof t=="string")a=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Hf){try{s[at.KHR_BINARY_GLTF]=new Hh(t)}catch(u){n&&n(u);return}a=JSON.parse(s[at.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(t));else a=t;if(a.asset===void 0||a.asset.version[0]<2){n&&n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new qh(a,{path:i||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,s[u.name]=!0}if(a.extensionsUsed)for(let h=0;h<a.extensionsUsed.length;++h){let u=a.extensionsUsed[h],d=a.extensionsRequired||[];switch(u){case at.KHR_MATERIALS_UNLIT:s[u]=new Sh;break;case at.KHR_DRACO_MESH_COMPRESSION:s[u]=new zh(a,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:s[u]=new Gh;break;case at.KHR_MESH_QUANTIZATION:s[u]=new Vh;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(s),c.setPlugins(o),c.parse(r,n)}parseAsync(t,i){let r=this;return new Promise(function(n,a){r.parse(t,i,n,a)})}};function Jb(){let e={};return{get:function(t){return e[t]},add:function(t,i){e[t]=i},remove:function(t){delete e[t]},removeAll:function(){e={}}}}var at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Mh=class{constructor(t){this.parser=t,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,i=this.parser.json.nodes||[];for(let r=0,n=i.length;r<n;r++){let a=i[r];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(t){let i=this.parser,r="light:"+t,n=i.cache.get(r);if(n)return n;let a=i.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[t],c,h=new Se(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],ei);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new zo(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Tf(h),c.distance=u;break;case"spot":c=new Sf(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),or(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=i.createUniqueName(l.name||"light_"+t),n=Promise.resolve(c),i.cache.add(r,n),n}getDependency(t,i){if(t==="light")return this._loadLight(i)}createNodeAttachment(t){let i=this,r=this.parser,a=r.json.nodes[t],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return r._getNodeRef(i.cache,o,l)})}},Sh=class{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return At}extendParams(t,i,r){let n=[];t.color=new Se(1,1,1),t.opacity=1;let a=i.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let s=a.baseColorFactor;t.color.setRGB(s[0],s[1],s[2],ei),t.opacity=s[3]}a.baseColorTexture!==void 0&&n.push(r.assignTexture(t,"map",a.baseColorTexture,Ut))}return Promise.all(n)}},Th=class{constructor(t){this.parser=t,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,i){let n=this.parser.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let a=n.extensions[this.name].emissiveStrength;return a!==void 0&&(i.emissiveIntensity=a),Promise.resolve()}},Eh=class{constructor(t){this.parser=t,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let r=this.parser.json.materials[t];return!r.extensions||!r.extensions[this.name]?null:Vi}extendMaterialParams(t,i){let r=this.parser,n=r.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let a=[],s=n.extensions[this.name];if(s.clearcoatFactor!==void 0&&(i.clearcoat=s.clearcoatFactor),s.clearcoatTexture!==void 0&&a.push(r.assignTexture(i,"clearcoatMap",s.clearcoatTexture)),s.clearcoatRoughnessFactor!==void 0&&(i.clearcoatRoughness=s.clearcoatRoughnessFactor),s.clearcoatRoughnessTexture!==void 0&&a.push(r.assignTexture(i,"clearcoatRoughnessMap",s.clearcoatRoughnessTexture)),s.clearcoatNormalTexture!==void 0&&(a.push(r.assignTexture(i,"clearcoatNormalMap",s.clearcoatNormalTexture)),s.clearcoatNormalTexture.scale!==void 0)){let o=s.clearcoatNormalTexture.scale;i.clearcoatNormalScale=new ee(o,o)}return Promise.all(a)}},wh=class{constructor(t){this.parser=t,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(t){let r=this.parser.json.materials[t];return!r.extensions||!r.extensions[this.name]?null:Vi}extendMaterialParams(t,i){let n=this.parser.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let a=n.extensions[this.name];return i.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}},Ah=class{constructor(t){this.parser=t,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let r=this.parser.json.materials[t];return!r.extensions||!r.extensions[this.name]?null:Vi}extendMaterialParams(t,i){let r=this.parser,n=r.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let a=[],s=n.extensions[this.name];return s.iridescenceFactor!==void 0&&(i.iridescence=s.iridescenceFactor),s.iridescenceTexture!==void 0&&a.push(r.assignTexture(i,"iridescenceMap",s.iridescenceTexture)),s.iridescenceIor!==void 0&&(i.iridescenceIOR=s.iridescenceIor),i.iridescenceThicknessRange===void 0&&(i.iridescenceThicknessRange=[100,400]),s.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessRange[0]=s.iridescenceThicknessMinimum),s.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessRange[1]=s.iridescenceThicknessMaximum),s.iridescenceThicknessTexture!==void 0&&a.push(r.assignTexture(i,"iridescenceThicknessMap",s.iridescenceThicknessTexture)),Promise.all(a)}},Rh=class{constructor(t){this.parser=t,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(t){let r=this.parser.json.materials[t];return!r.extensions||!r.extensions[this.name]?null:Vi}extendMaterialParams(t,i){let r=this.parser,n=r.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let a=[];i.sheenColor=new Se(0,0,0),i.sheenRoughness=0,i.sheen=1;let s=n.extensions[this.name];if(s.sheenColorFactor!==void 0){let o=s.sheenColorFactor;i.sheenColor.setRGB(o[0],o[1],o[2],ei)}return s.sheenRoughnessFactor!==void 0&&(i.sheenRoughness=s.sheenRoughnessFactor),s.sheenColorTexture!==void 0&&a.push(r.assignTexture(i,"sheenColorMap",s.sheenColorTexture,Ut)),s.sheenRoughnessTexture!==void 0&&a.push(r.assignTexture(i,"sheenRoughnessMap",s.sheenRoughnessTexture)),Promise.all(a)}},Ch=class{constructor(t){this.parser=t,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let r=this.parser.json.materials[t];return!r.extensions||!r.extensions[this.name]?null:Vi}extendMaterialParams(t,i){let r=this.parser,n=r.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let a=[],s=n.extensions[this.name];return s.transmissionFactor!==void 0&&(i.transmission=s.transmissionFactor),s.transmissionTexture!==void 0&&a.push(r.assignTexture(i,"transmissionMap",s.transmissionTexture)),Promise.all(a)}},Ih=class{constructor(t){this.parser=t,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(t){let r=this.parser.json.materials[t];return!r.extensions||!r.extensions[this.name]?null:Vi}extendMaterialParams(t,i){let r=this.parser,n=r.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let a=[],s=n.extensions[this.name];i.thickness=s.thicknessFactor!==void 0?s.thicknessFactor:0,s.thicknessTexture!==void 0&&a.push(r.assignTexture(i,"thicknessMap",s.thicknessTexture)),i.attenuationDistance=s.attenuationDistance||1/0;let o=s.attenuationColor||[1,1,1];return i.attenuationColor=new Se().setRGB(o[0],o[1],o[2],ei),Promise.all(a)}},Ph=class{constructor(t){this.parser=t,this.name=at.KHR_MATERIALS_IOR}getMaterialType(t){let r=this.parser.json.materials[t];return!r.extensions||!r.extensions[this.name]?null:Vi}extendMaterialParams(t,i){let n=this.parser.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let a=n.extensions[this.name];return i.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}},Lh=class{constructor(t){this.parser=t,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(t){let r=this.parser.json.materials[t];return!r.extensions||!r.extensions[this.name]?null:Vi}extendMaterialParams(t,i){let r=this.parser,n=r.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let a=[],s=n.extensions[this.name];i.specularIntensity=s.specularFactor!==void 0?s.specularFactor:1,s.specularTexture!==void 0&&a.push(r.assignTexture(i,"specularIntensityMap",s.specularTexture));let o=s.specularColorFactor||[1,1,1];return i.specularColor=new Se().setRGB(o[0],o[1],o[2],ei),s.specularColorTexture!==void 0&&a.push(r.assignTexture(i,"specularColorMap",s.specularColorTexture,Ut)),Promise.all(a)}},Dh=class{constructor(t){this.parser=t,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(t){let r=this.parser.json.materials[t];return!r.extensions||!r.extensions[this.name]?null:Vi}extendMaterialParams(t,i){let r=this.parser,n=r.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let a=[],s=n.extensions[this.name];return i.bumpScale=s.bumpFactor!==void 0?s.bumpFactor:1,s.bumpTexture!==void 0&&a.push(r.assignTexture(i,"bumpMap",s.bumpTexture)),Promise.all(a)}},Nh=class{constructor(t){this.parser=t,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let r=this.parser.json.materials[t];return!r.extensions||!r.extensions[this.name]?null:Vi}extendMaterialParams(t,i){let r=this.parser,n=r.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let a=[],s=n.extensions[this.name];return s.anisotropyStrength!==void 0&&(i.anisotropy=s.anisotropyStrength),s.anisotropyRotation!==void 0&&(i.anisotropyRotation=s.anisotropyRotation),s.anisotropyTexture!==void 0&&a.push(r.assignTexture(i,"anisotropyMap",s.anisotropyTexture)),Promise.all(a)}},Uh=class{constructor(t){this.parser=t,this.name=at.KHR_TEXTURE_BASISU}loadTexture(t){let i=this.parser,r=i.json,n=r.textures[t];if(!n.extensions||!n.extensions[this.name])return null;let a=n.extensions[this.name],s=i.options.ktx2Loader;if(!s){if(r.extensionsRequired&&r.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return i.loadTextureImage(t,a.source,s)}},Oh=class{constructor(t){this.parser=t,this.name=at.EXT_TEXTURE_WEBP}loadTexture(t){let i=this.name,r=this.parser,n=r.json,a=n.textures[t];if(!a.extensions||!a.extensions[i])return null;let s=a.extensions[i],o=n.images[s.source],l=r.textureLoader;if(o.uri){let c=r.options.manager.getHandler(o.uri);c!==null&&(l=c)}return r.loadTextureImage(t,s.source,l)}},Fh=class{constructor(t){this.parser=t,this.name=at.EXT_TEXTURE_AVIF}loadTexture(t){let i=this.name,r=this.parser,n=r.json,a=n.textures[t];if(!a.extensions||!a.extensions[i])return null;let s=a.extensions[i],o=n.images[s.source],l=r.textureLoader;if(o.uri){let c=r.options.manager.getHandler(o.uri);c!==null&&(l=c)}return r.loadTextureImage(t,s.source,l)}},kh=class{constructor(t){this.name=at.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let i=this.parser.json,r=i.bufferViews[t];if(r.extensions&&r.extensions[this.name]){let n=r.extensions[this.name],a=this.parser.getDependency("buffer",n.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){let l=n.byteOffset||0,c=n.byteLength||0,h=n.count,u=n.byteStride,d=new Uint8Array(o,l,c);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(h,u,d,n.mode,n.filter).then(function(p){return p.buffer}):s.ready.then(function(){let p=new ArrayBuffer(h*u);return s.decodeGltfBuffer(new Uint8Array(p),h,u,d,n.mode,n.filter),p})})}else return null}},Bh=class{constructor(t){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let i=this.parser.json,r=i.nodes[t];if(!r.extensions||!r.extensions[this.name]||r.mesh===void 0)return null;let n=i.meshes[r.mesh];for(let c of n.primitives)if(c.mode!==Ri.TRIANGLES&&c.mode!==Ri.TRIANGLE_STRIP&&c.mode!==Ri.TRIANGLE_FAN&&c.mode!==void 0)return null;let s=r.extensions[this.name].attributes,o=[],l={};for(let c in s)o.push(this.parser.getDependency("accessor",s[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(t)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,p=[];for(let v of u){let g=new Ue,m=new E,f=new oi,y=new E(1,1,1),x=new Io(v.geometry,v.material,d);for(let _=0;_<d;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&f.fromBufferAttribute(l.ROTATION,_),l.SCALE&&y.fromBufferAttribute(l.SCALE,_),x.setMatrixAt(_,g.compose(m,f,y));for(let _ in l)if(_==="_COLOR_0"){let A=l[_];x.instanceColor=new Ka(A.array,A.itemSize,A.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&v.geometry.setAttribute(_,l[_]);Ot.prototype.copy.call(x,v),this.parser.assignFinalMaterial(x),p.push(x)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},Hf="glTF",os=12,Of={JSON:1313821514,BIN:5130562},Hh=class{constructor(t){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;let i=new DataView(t,0,os),r=new TextDecoder;if(this.header={magic:r.decode(new Uint8Array(t.slice(0,4))),version:i.getUint32(4,!0),length:i.getUint32(8,!0)},this.header.magic!==Hf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let n=this.header.length-os,a=new DataView(t,os),s=0;for(;s<n;){let o=a.getUint32(s,!0);s+=4;let l=a.getUint32(s,!0);if(s+=4,l===Of.JSON){let c=new Uint8Array(t,os+s,o);this.content=r.decode(c)}else if(l===Of.BIN){let c=os+s;this.body=t.slice(c,c+o)}s+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},zh=class{constructor(t,i){if(!i)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=i,this.dracoLoader.preload()}decodePrimitive(t,i){let r=this.json,n=this.dracoLoader,a=t.extensions[this.name].bufferView,s=t.extensions[this.name].attributes,o={},l={},c={};for(let h in s){let u=Xh[h]||h.toLowerCase();o[u]=s[h]}for(let h in t.attributes){let u=Xh[h]||h.toLowerCase();if(s[h]!==void 0){let d=r.accessors[t.attributes[h]],p=va[d.componentType];c[u]=p.name,l[u]=d.normalized===!0}}return i.getDependency("bufferView",a).then(function(h){return new Promise(function(u,d){n.decodeDracoFile(h,function(p){for(let v in p.attributes){let g=p.attributes[v],m=l[v];m!==void 0&&(g.normalized=m)}u(p)},o,c,ei,d)})})}},Gh=class{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(t,i){return(i.texCoord===void 0||i.texCoord===t.channel)&&i.offset===void 0&&i.rotation===void 0&&i.scale===void 0||(t=t.clone(),i.texCoord!==void 0&&(t.channel=i.texCoord),i.offset!==void 0&&t.offset.fromArray(i.offset),i.rotation!==void 0&&(t.rotation=i.rotation),i.scale!==void 0&&t.repeat.fromArray(i.scale),t.needsUpdate=!0),t}},Vh=class{constructor(){this.name=at.KHR_MESH_QUANTIZATION}},Wo=class extends ua{constructor(t,i,r,n){super(t,i,r,n)}copySampleValue_(t){let i=this.resultBuffer,r=this.sampleValues,n=this.valueSize,a=t*n*3+n;for(let s=0;s!==n;s++)i[s]=r[a+s];return i}interpolate_(t,i,r,n){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=n-i,u=(r-i)/h,d=u*u,p=d*u,v=t*c,g=v-c,m=-2*p+3*d,f=p-d,y=1-m,x=f-d+u;for(let _=0;_!==o;_++){let A=s[g+_+o],w=s[g+_+l]*h,R=s[v+_+o],L=s[v+_]*h;a[_]=y*A+x*w+m*R+f*L}return a}},Kb=new oi,Wh=class extends Wo{interpolate_(t,i,r,n){let a=super.interpolate_(t,i,r,n);return Kb.fromArray(a).normalize().toArray(a),a}},Ri={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},va={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ff={9728:Wt,9729:di,9984:jc,9985:Ha,9986:Yn,9987:Qi},kf={33071:yr,33648:Wa,10497:Mr},yh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Xh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Gr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},$b={CUBICSPLINE:void 0,LINEAR:ra,STEP:ia},_h={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Qb(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new ha({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:er})),e.DefaultMaterial}function gn(e,t,i){for(let r in i.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=i.extensions[r])}function or(e,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(e.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function eM(e,t,i){let r=!1,n=!1,a=!1;for(let c=0,h=t.length;c<h;c++){let u=t[c];if(u.POSITION!==void 0&&(r=!0),u.NORMAL!==void 0&&(n=!0),u.COLOR_0!==void 0&&(a=!0),r&&n&&a)break}if(!r&&!n&&!a)return Promise.resolve(e);let s=[],o=[],l=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];if(r){let d=u.POSITION!==void 0?i.getDependency("accessor",u.POSITION):e.attributes.position;s.push(d)}if(n){let d=u.NORMAL!==void 0?i.getDependency("accessor",u.NORMAL):e.attributes.normal;o.push(d)}if(a){let d=u.COLOR_0!==void 0?i.getDependency("accessor",u.COLOR_0):e.attributes.color;l.push(d)}}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return r&&(e.morphAttributes.position=h),n&&(e.morphAttributes.normal=u),a&&(e.morphAttributes.color=d),e.morphTargetsRelative=!0,e})}function tM(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let i=0,r=t.weights.length;i<r;i++)e.morphTargetInfluences[i]=t.weights[i];if(t.extras&&Array.isArray(t.extras.targetNames)){let i=t.extras.targetNames;if(e.morphTargetInfluences.length===i.length){e.morphTargetDictionary={};for(let r=0,n=i.length;r<n;r++)e.morphTargetDictionary[i[r]]=r}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function iM(e){let t,i=e.extensions&&e.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(i?t="draco:"+i.bufferView+":"+i.indices+":"+bh(i.attributes):t=e.indices+":"+bh(e.attributes)+":"+e.mode,e.targets!==void 0)for(let r=0,n=e.targets.length;r<n;r++)t+=":"+bh(e.targets[r]);return t}function bh(e){let t="",i=Object.keys(e).sort();for(let r=0,n=i.length;r<n;r++)t+=i[r]+":"+e[i[r]]+";";return t}function jh(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function rM(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var nM=new Ue,qh=class{constructor(t={},i={}){this.json=t,this.extensions={},this.plugins={},this.options=i,this.cache=new Jb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let r=!1,n=-1,a=!1,s=-1;if(typeof navigator<"u"){let o=navigator.userAgent;r=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);n=r&&l?parseInt(l[1],10):-1,a=o.indexOf("Firefox")>-1,s=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||r&&n<17||a&&s<98?this.textureLoader=new bf(this.options.manager):this.textureLoader=new Ef(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new dh(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,i){let r=this,n=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([r.getDependencies("scene"),r.getDependencies("animation"),r.getDependencies("camera")])}).then(function(s){let o={scene:s[0][n.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:n.asset,parser:r,userData:{}};return gn(a,o,n),or(o,n),Promise.all(r._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();t(o)})}).catch(i)}_markDefs(){let t=this.json.nodes||[],i=this.json.skins||[],r=this.json.meshes||[];for(let n=0,a=i.length;n<a;n++){let s=i[n].joints;for(let o=0,l=s.length;o<l;o++)t[s[o]].isBone=!0}for(let n=0,a=t.length;n<a;n++){let s=t[n];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(r[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(t,i){i!==void 0&&(t.refs[i]===void 0&&(t.refs[i]=t.uses[i]=0),t.refs[i]++)}_getNodeRef(t,i,r){if(t.refs[i]<=1)return r;let n=r.clone(),a=(s,o)=>{let l=this.associations.get(s);l!=null&&this.associations.set(o,l);for(let[c,h]of s.children.entries())a(h,o.children[c])};return a(r,n),n.name+="_instance_"+t.uses[i]++,n}_invokeOne(t){let i=Object.values(this.plugins);i.push(this);for(let r=0;r<i.length;r++){let n=t(i[r]);if(n)return n}return null}_invokeAll(t){let i=Object.values(this.plugins);i.unshift(this);let r=[];for(let n=0;n<i.length;n++){let a=t(i[n]);a&&r.push(a)}return r}getDependency(t,i){let r=t+":"+i,n=this.cache.get(r);if(!n){switch(t){case"scene":n=this.loadScene(i);break;case"node":n=this._invokeOne(function(a){return a.loadNode&&a.loadNode(i)});break;case"mesh":n=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(i)});break;case"accessor":n=this.loadAccessor(i);break;case"bufferView":n=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(i)});break;case"buffer":n=this.loadBuffer(i);break;case"material":n=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(i)});break;case"texture":n=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(i)});break;case"skin":n=this.loadSkin(i);break;case"animation":n=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(i)});break;case"camera":n=this.loadCamera(i);break;default:if(n=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(t,i)}),!n)throw new Error("Unknown type: "+t);break}this.cache.add(r,n)}return n}getDependencies(t){let i=this.cache.get(t);if(!i){let r=this,n=this.json[t+(t==="mesh"?"es":"s")]||[];i=Promise.all(n.map(function(a,s){return r.getDependency(t,s)})),this.cache.add(t,i)}return i}loadBuffer(t){let i=this.json.buffers[t],r=this.fileLoader;if(i.type&&i.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+i.type+" buffer type is not supported.");if(i.uri===void 0&&t===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);let n=this.options;return new Promise(function(a,s){r.load(fa.resolveURL(i.uri,n.path),a,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+i.uri+'".'))})})}loadBufferView(t){let i=this.json.bufferViews[t];return this.getDependency("buffer",i.buffer).then(function(r){let n=i.byteLength||0,a=i.byteOffset||0;return r.slice(a,a+n)})}loadAccessor(t){let i=this,r=this.json,n=this.json.accessors[t];if(n.bufferView===void 0&&n.sparse===void 0){let s=yh[n.type],o=va[n.componentType],l=n.normalized===!0,c=new o(n.count*s);return Promise.resolve(new wt(c,s,l))}let a=[];return n.bufferView!==void 0?a.push(this.getDependency("bufferView",n.bufferView)):a.push(null),n.sparse!==void 0&&(a.push(this.getDependency("bufferView",n.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",n.sparse.values.bufferView))),Promise.all(a).then(function(s){let o=s[0],l=yh[n.type],c=va[n.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=n.byteOffset||0,p=n.bufferView!==void 0?r.bufferViews[n.bufferView].byteStride:void 0,v=n.normalized===!0,g,m;if(p&&p!==u){let f=Math.floor(d/p),y="InterleavedBuffer:"+n.bufferView+":"+n.componentType+":"+f+":"+n.count,x=i.cache.get(y);x||(g=new c(o,f*p,n.count*p/h),x=new ah(g,p/h),i.cache.add(y,x)),m=new sh(x,l,d%p/h,v)}else o===null?g=new c(n.count*l):g=new c(o,d,n.count*l),m=new wt(g,l,v);if(n.sparse!==void 0){let f=yh.SCALAR,y=va[n.sparse.indices.componentType],x=n.sparse.indices.byteOffset||0,_=n.sparse.values.byteOffset||0,A=new y(s[1],x,n.sparse.count*f),w=new c(s[2],_,n.sparse.count*l);o!==null&&(m=new wt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let R=0,L=A.length;R<L;R++){let S=A[R];if(m.setX(S,w[R*l]),l>=2&&m.setY(S,w[R*l+1]),l>=3&&m.setZ(S,w[R*l+2]),l>=4&&m.setW(S,w[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=v}return m})}loadTexture(t){let i=this.json,r=this.options,a=i.textures[t].source,s=i.images[a],o=this.textureLoader;if(s.uri){let l=r.manager.getHandler(s.uri);l!==null&&(o=l)}return this.loadTextureImage(t,a,o)}loadTextureImage(t,i,r){let n=this,a=this.json,s=a.textures[t],o=a.images[i],l=(o.uri||o.bufferView)+":"+s.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(i,r).then(function(h){h.flipY=!1,h.name=s.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(a.samplers||{})[s.sampler]||{};return h.magFilter=Ff[d.magFilter]||di,h.minFilter=Ff[d.minFilter]||Qi,h.wrapS=kf[d.wrapS]||Mr,h.wrapT=kf[d.wrapT]||Mr,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Wt&&h.minFilter!==di,n.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,i){let r=this,n=this.json,a=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let s=n.images[t],o=self.URL||self.webkitURL,l=s.uri||"",c=!1;if(s.bufferView!==void 0)l=r.getDependency("bufferView",s.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:s.mimeType});return l=o.createObjectURL(d),l});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,p){let v=d;i.isImageBitmapLoader===!0&&(v=function(g){let m=new ti(g);m.needsUpdate=!0,d(m)}),i.load(fa.resolveURL(u,a.path),v,void 0,p)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),or(u,s),u.userData.mimeType=s.mimeType||rM(s.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,i,r,n){let a=this;return this.getDependency("texture",r.index).then(function(s){if(!s)return null;if(r.texCoord!==void 0&&r.texCoord>0&&(s=s.clone(),s.channel=r.texCoord),a.extensions[at.KHR_TEXTURE_TRANSFORM]){let o=r.extensions!==void 0?r.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=a.associations.get(s);s=a.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(s,o),a.associations.set(s,l)}}return n!==void 0&&(s.colorSpace=n),t[i]=s,s})}assignFinalMaterial(t){let i=t.geometry,r=t.material,n=i.attributes.tangent===void 0,a=i.attributes.color!==void 0,s=i.attributes.normal===void 0;if(t.isPoints){let o="PointsMaterial:"+r.uuid,l=this.cache.get(o);l||(l=new ch,xi.prototype.copy.call(l,r),l.color.copy(r.color),l.map=r.map,l.sizeAttenuation=!1,this.cache.add(o,l)),r=l}else if(t.isLine){let o="LineBasicMaterial:"+r.uuid,l=this.cache.get(o);l||(l=new rs,xi.prototype.copy.call(l,r),l.color.copy(r.color),l.map=r.map,this.cache.add(o,l)),r=l}if(n||a||s){let o="ClonedMaterial:"+r.uuid+":";n&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),s&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=r.clone(),a&&(l.vertexColors=!0),s&&(l.flatShading=!0),n&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(r))),r=l}t.material=r}getMaterialType(){return ha}loadMaterial(t){let i=this,r=this.json,n=this.extensions,a=r.materials[t],s,o={},l=a.extensions||{},c=[];if(l[at.KHR_MATERIALS_UNLIT]){let u=n[at.KHR_MATERIALS_UNLIT];s=u.getMaterialType(),c.push(u.extendParams(o,a,i))}else{let u=a.pbrMetallicRoughness||{};if(o.color=new Se(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],ei),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(i.assignTexture(o,"map",u.baseColorTexture,Ut)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(i.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(i.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),s=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,o)})))}a.doubleSided===!0&&(o.side=Qt);let h=a.alphaMode||_h.OPAQUE;if(h===_h.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===_h.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&s!==At&&(c.push(i.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new ee(1,1),a.normalTexture.scale!==void 0)){let u=a.normalTexture.scale;o.normalScale.set(u,u)}if(a.occlusionTexture!==void 0&&s!==At&&(c.push(i.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&s!==At){let u=a.emissiveFactor;o.emissive=new Se().setRGB(u[0],u[1],u[2],ei)}return a.emissiveTexture!==void 0&&s!==At&&c.push(i.assignTexture(o,"emissiveMap",a.emissiveTexture,Ut)),Promise.all(c).then(function(){let u=new s(o);return a.name&&(u.name=a.name),or(u,a),i.associations.set(u,{materials:t}),a.extensions&&gn(n,u,a),u})}createUniqueName(t){let i=Et.sanitizeNodeName(t||"");return i in this.nodeNamesUsed?i+"_"+ ++this.nodeNamesUsed[i]:(this.nodeNamesUsed[i]=0,i)}loadGeometries(t){let i=this,r=this.extensions,n=this.primitiveCache;function a(o){return r[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,i).then(function(l){return Bf(l,o,i)})}let s=[];for(let o=0,l=t.length;o<l;o++){let c=t[o],h=iM(c),u=n[h];if(u)s.push(u.promise);else{let d;c.extensions&&c.extensions[at.KHR_DRACO_MESH_COMPRESSION]?d=a(c):d=Bf(new xt,c,i),n[h]={primitive:c,promise:d},s.push(d)}}return Promise.all(s)}loadMesh(t){let i=this,r=this.json,n=this.extensions,a=r.meshes[t],s=a.primitives,o=[];for(let l=0,c=s.length;l<c;l++){let h=s[l].material===void 0?Qb(this.cache):this.getDependency("material",s[l].material);o.push(h)}return o.push(i.loadGeometries(s)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,v=h.length;p<v;p++){let g=h[p],m=s[p],f,y=c[p];if(m.mode===Ri.TRIANGLES||m.mode===Ri.TRIANGLE_STRIP||m.mode===Ri.TRIANGLE_FAN||m.mode===void 0)f=a.isSkinnedMesh===!0?new oh(g,y):new ut(g,y),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===Ri.TRIANGLE_STRIP?f.geometry=xh(f.geometry,wo):m.mode===Ri.TRIANGLE_FAN&&(f.geometry=xh(f.geometry,ts));else if(m.mode===Ri.LINES)f=new Lo(g,y);else if(m.mode===Ri.LINE_STRIP)f=new Po(g,y);else if(m.mode===Ri.LINE_LOOP)f=new kp(g,y);else if(m.mode===Ri.POINTS)f=new Bp(g,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&tM(f,a),f.name=i.createUniqueName(a.name||"mesh_"+t),or(f,a),m.extensions&&gn(n,f,m),i.assignFinalMaterial(f),u.push(f)}for(let p=0,v=u.length;p<v;p++)i.associations.set(u[p],{meshes:t,primitives:p});if(u.length===1)return a.extensions&&gn(n,u[0],a),u[0];let d=new je;a.extensions&&gn(n,d,a),i.associations.set(d,{meshes:t});for(let p=0,v=u.length;p<v;p++)d.add(u[p]);return d})}loadCamera(t){let i,r=this.json.cameras[t],n=r[r.type];if(!n){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return r.type==="perspective"?i=new Yt(vp.radToDeg(n.yfov),n.aspectRatio||1,n.znear||1,n.zfar||2e6):r.type==="orthographic"&&(i=new Ho(-n.xmag,n.xmag,n.ymag,-n.ymag,n.znear,n.zfar)),r.name&&(i.name=this.createUniqueName(r.name)),or(i,r),Promise.resolve(i)}loadSkin(t){let i=this.json.skins[t],r=[];for(let n=0,a=i.joints.length;n<a;n++)r.push(this._loadNodeShallow(i.joints[n]));return i.inverseBindMatrices!==void 0?r.push(this.getDependency("accessor",i.inverseBindMatrices)):r.push(null),Promise.all(r).then(function(n){let a=n.pop(),s=n,o=[],l=[];for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u){o.push(u);let d=new Ue;a!==null&&d.fromArray(a.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',i.joints[c])}return new Up(o,l)})}loadAnimation(t){let i=this.json,r=this,n=i.animations[t],a=n.name?n.name:"animation_"+t,s=[],o=[],l=[],c=[],h=[];for(let u=0,d=n.channels.length;u<d;u++){let p=n.channels[u],v=n.samplers[p.sampler],g=p.target,m=g.node,f=n.parameters!==void 0?n.parameters[v.input]:v.input,y=n.parameters!==void 0?n.parameters[v.output]:v.output;g.node!==void 0&&(s.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",y)),c.push(v),h.push(g))}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],v=u[2],g=u[3],m=u[4],f=[];for(let x=0,_=d.length;x<_;x++){let A=d[x],w=p[x],R=v[x],L=g[x],S=m[x];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let M=r._createAnimationTracks(A,w,R,L,S);if(M)for(let I=0;I<M.length;I++)f.push(M[I])}let y=new ko(a,void 0,f);return or(y,n),y})}createNodeMesh(t){let i=this.json,r=this,n=i.nodes[t];return n.mesh===void 0?null:r.getDependency("mesh",n.mesh).then(function(a){let s=r._getNodeRef(r.meshCache,n.mesh,a);return n.weights!==void 0&&s.traverse(function(o){if(o.isMesh)for(let l=0,c=n.weights.length;l<c;l++)o.morphTargetInfluences[l]=n.weights[l]}),s})}loadNode(t){let i=this.json,r=this,n=i.nodes[t],a=r._loadNodeShallow(t),s=[],o=n.children||[];for(let c=0,h=o.length;c<h;c++)s.push(r.getDependency("node",o[c]));let l=n.skin===void 0?Promise.resolve(null):r.getDependency("skin",n.skin);return Promise.all([a,Promise.all(s),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,nM)});for(let p=0,v=u.length;p<v;p++)h.add(u[p]);return h})}_loadNodeShallow(t){let i=this.json,r=this.extensions,n=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let a=i.nodes[t],s=a.name?n.createUniqueName(a.name):"",o=[],l=n._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&o.push(l),a.camera!==void 0&&o.push(n.getDependency("camera",a.camera).then(function(c){return n._getNodeRef(n.cameraCache,a.camera,c)})),n._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){o.push(c)}),this.nodeCache[t]=Promise.all(o).then(function(c){let h;if(a.isBone===!0?h=new lh:c.length>1?h=new je:c.length===1?h=c[0]:h=new Ot,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(a.name&&(h.userData.name=a.name,h.name=s),or(h,a),a.extensions&&gn(r,h,a),a.matrix!==void 0){let u=new Ue;u.fromArray(a.matrix),h.applyMatrix4(u)}else a.translation!==void 0&&h.position.fromArray(a.translation),a.rotation!==void 0&&h.quaternion.fromArray(a.rotation),a.scale!==void 0&&h.scale.fromArray(a.scale);if(!n.associations.has(h))n.associations.set(h,{});else if(a.mesh!==void 0&&n.meshCache.refs[a.mesh]>1){let u=n.associations.get(h);n.associations.set(h,{...u})}return n.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let i=this.extensions,r=this.json.scenes[t],n=this,a=new je;r.name&&(a.name=n.createUniqueName(r.name)),or(a,r),r.extensions&&gn(i,a,r);let s=r.nodes||[],o=[];for(let l=0,c=s.length;l<c;l++)o.push(n.getDependency("node",s[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)a.add(l[h]);let c=h=>{let u=new Map;for(let[d,p]of n.associations)(d instanceof xi||d instanceof ti)&&u.set(d,p);return h.traverse(d=>{let p=n.associations.get(d);p!=null&&u.set(d,p)}),u};return n.associations=c(a),a})}_createAnimationTracks(t,i,r,n,a){let s=[],o=t.name?t.name:t.uuid,l=[];Gr[a.path]===Gr.weights?t.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(Gr[a.path]){case Gr.weights:c=un;break;case Gr.rotation:c=sr;break;case Gr.translation:case Gr.scale:c=Sr;break;default:switch(r.itemSize){case 1:c=un;break;case 2:case 3:default:c=Sr;break}break}let h=n.interpolation!==void 0?$b[n.interpolation]:ra,u=this._getArrayFromAccessor(r);for(let d=0,p=l.length;d<p;d++){let v=new c(l[d]+"."+Gr[a.path],i.array,u,h);n.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),s.push(v)}return s}_getArrayFromAccessor(t){let i=t.array;if(t.normalized){let r=jh(i.constructor),n=new Float32Array(i.length);for(let a=0,s=i.length;a<s;a++)n[a]=i[a]*r;i=n}return i}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(r){let n=this instanceof sr?Wh:Wo;return new n(this.times,this.values,this.getValueSize()/3,r)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function aM(e,t,i){let r=t.attributes,n=new Xt;if(r.POSITION!==void 0){let o=i.json.accessors[r.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(n.set(new E(l[0],l[1],l[2]),new E(c[0],c[1],c[2])),o.normalized){let h=jh(va[o.componentType]);n.min.multiplyScalar(h),n.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=t.targets;if(a!==void 0){let o=new E,l=new E;for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u.POSITION!==void 0){let d=i.json.accessors[u.POSITION],p=d.min,v=d.max;if(p!==void 0&&v!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(v[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(v[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(v[2]))),d.normalized){let g=jh(va[d.componentType]);l.multiplyScalar(g)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}n.expandByVector(o)}e.boundingBox=n;let s=new Ai;n.getCenter(s.center),s.radius=n.min.distanceTo(n.max)/2,e.boundingSphere=s}function Bf(e,t,i){let r=t.attributes,n=[];function a(s,o){return i.getDependency("accessor",s).then(function(l){e.setAttribute(o,l)})}for(let s in r){let o=Xh[s]||s.toLowerCase();o in e.attributes||n.push(a(r[s],o))}if(t.indices!==void 0&&!e.index){let s=i.getDependency("accessor",t.indices).then(function(o){e.setIndex(o)});n.push(s)}return lt.workingColorSpace!==ei&&"COLOR_0"in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`),or(e,t),aM(e,t,i),Promise.all(n).then(function(){return t.targets!==void 0?eM(e,t.targets,i):e})}wr();var oM=[{ml:"\u0D35\u0D46\u0D33\u0D4D\u0D33 \u0D37\u0D7C\u0D1F\u0D4D\u0D1F\u0D4D",c:"#f3f3ee",kind:"shirt",g:"m"},{ml:"\u0D06\u0D15\u0D3E\u0D36\u0D28\u0D40\u0D32 \u0D37\u0D7C\u0D1F\u0D4D\u0D1F\u0D4D",c:"#8ec5ea",kind:"shirt",g:"m"},{ml:"\u0D15\u0D31\u0D41\u0D2A\u0D4D\u0D2A\u0D4D \u0D37\u0D7C\u0D1F\u0D4D\u0D1F\u0D4D",c:"#25252a",kind:"shirt",g:"m"},{ml:"\u0D2E\u0D46\u0D31\u0D42\u0D7A \u0D37\u0D7C\u0D1F\u0D4D\u0D1F\u0D4D",c:"#7a1f2b",kind:"shirt",g:"m"},{ml:"\u0D28\u0D40\u0D32 \u0D1A\u0D46\u0D15\u0D4D\u0D15\u0D4D \u0D37\u0D7C\u0D1F\u0D4D\u0D1F\u0D4D",c:"#3d6fb6",kind:"shirt",g:"m",pat:["#3d6fb6","#dfe9f7","#1c3766"]},{ml:"\u0D1A\u0D41\u0D35\u0D2A\u0D4D\u0D2A\u0D4D \u0D1A\u0D46\u0D15\u0D4D\u0D15\u0D4D \u0D37\u0D7C\u0D1F\u0D4D\u0D1F\u0D4D",c:"#b8323a",kind:"shirt",g:"m",pat:["#b8323a","#f4d9d2","#5a1418"]},{ml:"\u0D2E\u0D1E\u0D4D\u0D1E \u0D1F\u0D40 \u0D37\u0D7C\u0D1F\u0D4D\u0D1F\u0D4D",c:"#ffc93c",kind:"tee"},{ml:"\u0D2A\u0D1A\u0D4D\u0D1A \u0D1F\u0D40 \u0D37\u0D7C\u0D1F\u0D4D\u0D1F\u0D4D",c:"#2a9d55",kind:"tee"},{ml:"\u0D2B\u0D41\u0D1F\u0D4D\u0D2C\u0D4B\u0D7E \u0D1C\u0D47\u0D34\u0D4D\u0D38\u0D3F",c:"#1f5fbf",kind:"jersey"},{ml:"\u0D15\u0D41\u0D7C\u0D24\u0D4D\u0D24",c:"#efe3c8",kind:"kurta",g:"m"},{ml:"\u0D1A\u0D41\u0D30\u0D3F\u0D26\u0D3E\u0D7C (\u0D2A\u0D1A\u0D4D\u0D1A)",c:"#2a9d8f",kind:"churidar",dup:"#f4d35e",g:"w"},{ml:"\u0D1A\u0D41\u0D30\u0D3F\u0D26\u0D3E\u0D7C (\u0D2A\u0D3F\u0D19\u0D4D\u0D15\u0D4D)",c:"#d9628f",kind:"churidar",dup:"#fff4f8",g:"w"},{ml:"\u0D1A\u0D41\u0D30\u0D3F\u0D26\u0D3E\u0D7C (\u0D28\u0D40\u0D32)",c:"#3a5ba0",kind:"churidar",dup:"#f2c6de",g:"w"},{ml:"\u0D15\u0D38\u0D35\u0D4D \u0D38\u0D3E\u0D30\u0D3F",c:"#f7f2e2",kind:"saree",bd:"#d4a52a",bl:"#c8961f",g:"w"},{ml:"\u0D1A\u0D41\u0D35\u0D2A\u0D4D\u0D2A\u0D4D \u0D38\u0D3E\u0D30\u0D3F",c:"#b3122e",kind:"saree",bd:"#f2c14e",bl:"#8f0d24",g:"w"},{ml:"\u0D28\u0D40\u0D32 \u0D38\u0D3E\u0D30\u0D3F",c:"#1f6fa8",kind:"saree",bd:"#f4f1de",bl:"#174f7a",g:"w"},{ml:"\u0D2A\u0D7C\u0D26\u0D4D\u0D26",c:"#141416",kind:"purdah",sc:"#141416",g:"w"},{ml:"\u0D2A\u0D7C\u0D26\u0D4D\u0D26 + \u0D15\u0D33\u0D7C \u0D24\u0D1F\u0D4D\u0D1F\u0D02",c:"#1d1f2b",kind:"purdah",sc:"#7d4f8e",g:"w"},{ml:"\u0D1F\u0D4B\u0D2A\u0D4D\u0D2A\u0D4D (\u0D2E\u0D1E\u0D4D\u0D1E)",c:"#f6bd60",kind:"wtop",g:"w"},{ml:"\u0D1F\u0D4B\u0D2A\u0D4D\u0D2A\u0D4D (\u0D35\u0D46\u0D33\u0D4D\u0D33)",c:"#f1f1ee",kind:"wtop",g:"w"},{ml:"\u0D38\u0D4D\u0D15\u0D42\u0D7E \u0D2F\u0D42\u0D23\u0D3F\u0D2B\u0D4B\u0D02",c:"#8fbfe8",kind:"churidar",dup:"#1f3b73",g:"w"}],lM=[{ml:"\u0D35\u0D46\u0D33\u0D4D\u0D33 \u0D2E\u0D41\u0D23\u0D4D\u0D1F\u0D4D",mundu:"white",c:"#f6f5ee",g:"m"},{ml:"\u0D15\u0D38\u0D35\u0D4D \u0D2E\u0D41\u0D23\u0D4D\u0D1F\u0D4D",mundu:"kasavu",c:"#f7f2e2",g:"m"},{ml:"\u0D15\u0D33\u0D4D\u0D33\u0D3F\u0D2E\u0D41\u0D23\u0D4D\u0D1F\u0D4D",mundu:"lungi",c:"#2a6f97",g:"m"},{ml:"\u0D15\u0D3E\u0D35\u0D3F \u0D2E\u0D41\u0D23\u0D4D\u0D1F\u0D4D",mundu:"kaavi",c:"#c9662a",g:"m"},{ml:"\u0D1C\u0D40\u0D7B\u0D38\u0D4D",pants:"jeans",c:"#2b4c7e"},{ml:"\u0D2B\u0D4B\u0D7C\u0D2E\u0D7D \u0D2A\u0D3E\u0D28\u0D4D\u0D31\u0D4D",pants:"formal",c:"#34343e",g:"m"},{ml:"\u0D1F\u0D4D\u0D30\u0D3E\u0D15\u0D4D\u0D15\u0D4D \u0D2A\u0D3E\u0D28\u0D4D\u0D31\u0D4D",pants:"track",c:"#1d1f2e"},{ml:"\u0D37\u0D4B\u0D7C\u0D1F\u0D4D\u0D38\u0D4D",pants:"shorts",c:"#6b705c",g:"m"},{ml:"\u0D32\u0D46\u0D17\u0D4D\u0D17\u0D3F\u0D7B\u0D38\u0D4D (\u0D15\u0D31\u0D41\u0D2A\u0D4D\u0D2A\u0D4D)",pants:"leggings",c:"#1a1a1d",g:"w"},{ml:"\u0D32\u0D46\u0D17\u0D4D\u0D17\u0D3F\u0D7B\u0D38\u0D4D (\u0D35\u0D46\u0D33\u0D4D\u0D33)",pants:"leggings",c:"#ecebe4",g:"w"},{ml:"\u0D28\u0D40\u0D33\u0D7B \u0D2A\u0D3E\u0D35\u0D3E\u0D1F",skirt:"pavada",c:"#6a2c91",g:"w"},{ml:"\u0D28\u0D47\u0D35\u0D3F \u0D2A\u0D3E\u0D28\u0D4D\u0D31\u0D4D",pants:"formal",c:"#1f2a4d",g:"m"}];var zw=oM.map(e=>e.c),Gw=lM.map(e=>({ml:e.ml,c:e.c,mundu:!!e.mundu}));var cM=new At({color:"#2a1d14",side:Ft});cM.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed += normalize(normal) * 0.014;`)};var hM=new At({color:"#2a1d14",side:Ft});hM.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vB = position; transformed += normalize(normal) * 0.014;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vB;`).replace("void main() {",`void main() {
 if (vB.y < 0.97 && vB.y > 0.13 && abs(vB.x) < 0.3) discard;`)};function Gf(e="models/"){return uM(e)}var Vw=new E,Ww=new E,Xw=new E;var jw=new Ue,qw=new E;var li={ready:!1,loading:null,src:{},clips:{},info:{},veh:{}};function Vf(e,t,i={},r=0){let n=li.veh[e];if(!n)return null;let a=n.clone(!0),s=new je,o=new je;o.rotation.y=r,o.add(a),s.add(o),s.updateMatrixWorld(!0);let l=new Xt().setFromObject(o),c=l.getSize(new E);c.x>c.z&&(o.rotation.y+=Math.PI/2,s.updateMatrixWorld(!0),l=new Xt().setFromObject(o),c=l.getSize(new E));let h=t/Math.max(c.z,.001);o.scale.setScalar(h),s.updateMatrixWorld(!0),l.setFromObject(o);let u=l.getCenter(new E);return o.position.set(-u.x,-l.min.y,-u.z),a.traverse(d=>{if(!d.isMesh)return;d.castShadow=!0;let v=(Array.isArray(d.material)?d.material:[d.material]).map(g=>{let m=i[g.name],f=mn({color:m?new Se(m):g.color,map:g.map||null});return f.name=g.name,f});d.material=Array.isArray(d.material)?v:v[0]}),s}var zf={m_shirt:"m",m_tee:"m",m_long:"m",f_casual:"f",f_dress:"f",f_alt:"f"};function uM(e){if(li.loading)return li.loading;let t=new Vo,i=a=>new Promise((s,o)=>t.load(e+"q/"+a+".glb?v=20261225a",s,void 0,o)),r=a=>new Promise(s=>t.load(e+"v/"+a+".glb?v=20261225a",o=>s(o),void 0,()=>s(null))),n=Promise.all(["Bus","SchoolBus","SimpleCarHigh","SimpleCarShort","BasicCar"].map(a=>r(a).then(s=>{s&&(li.veh[a]=s.scene)})));return li.loading=Promise.all([n,...Object.keys(zf).map(a=>i(a).then(s=>[a,s]))]).then(([,...a])=>{for(let[s,o]of a){if(li.src[s]=o.scene,o.animations.length){let p={};o.scene.traverse(g=>{g.isBone&&(p[g.name]=g.quaternion.clone())});let v=new Set;for(let g of o.animations)for(let m of g.tracks)m.name.endsWith(".quaternion")&&v.add(m.name);for(let g of o.animations){let m=new Set(g.tracks.map(f=>f.name));for(let f of v)if(!m.has(f)){let y=f.slice(0,-11),_=(o.animations.find(w=>w!==g&&w.tracks.some(R=>R.name===f)&&/Idle|Standing/.test(w.name))||o.animations.find(w=>w.tracks.some(R=>R.name===f))).tracks.find(w=>w.name===f),A=p[y]&&g.name!=="Idle"?p[y].toArray():Array.from(_.values.slice(0,4));g.tracks.push(new sr(f,[0],A))}}li.clips[zf[s]]=Object.fromEntries(o.animations.map(g=>[g.name,g]))}o.scene.updateMatrixWorld(!0);let l=new E,c=null;o.scene.traverse(p=>{p.isBone&&p.name==="Hips"&&(c=p),p.isSkinnedMesh&&p.skeleton.pose()}),o.scene.updateMatrixWorld(!0);let h=new Xt().setFromObject(o.scene,!0),u=h.max.y-h.min.y,d=c?c.getWorldPosition(l).y:u*.53;li.info[s]={H:u,minY:h.min.y,hipY:d,hipR:0};{let p=c?c.getWorldPosition(new E):new E,v=0,g=0;o.scene.traverse(m=>{if(!m.isSkinnedMesh)return;let f=m.geometry.attributes.position,y=new Float32Array(f.count*3);for(let x=0;x<f.count;x++)m.getVertexPosition(x,l),l.applyMatrix4(m.matrixWorld),y[x*3]=(l.x-p.x)/u,y[x*3+1]=(l.y-h.min.y)/u,y[x*3+2]=(l.z-p.z)/u,/Shoes/.test(m.material?.name||"")&&(l.y-h.min.y)/u<.06&&(v+=y[x*3+2],g++);m.geometry.setAttribute("bp",new wt(y,3))}),g&&v/g<0&&o.scene.traverse(m=>{if(m.isSkinnedMesh){let f=m.geometry.attributes.bp.array;for(let y=0;y<f.length;y+=3)f[y+2]*=-1,f[y]*=-1}})}o.scene.traverse(p=>{if(p.isSkinnedMesh&&/Pants|Dress/.test(p.material?.name||"")){let v=p.geometry.attributes.position,g=0,m=c?c.getWorldPosition(new E):new E;for(let f=0;f<v.count;f++)p.getVertexPosition(f,l),l.applyMatrix4(p.matrixWorld),Math.abs(l.y-d)<u*.05&&(g=Math.max(g,Math.hypot(l.x-m.x,(l.z-m.z)/.86)));li.info[s].hipR=Math.max(li.info[s].hipR,g)}})}return li.ready=!!(li.clips.m&&li.clips.f),li.ready}).catch(a=>(console.warn("people models",a),!1)),li.loading}var Yh=mn({vertexColors:!0});Yh.name="qPeople";Yh.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 bp; attribute vec2 pat; attribute vec3 c2; attribute vec3 c3; varying vec3 vBp; varying vec2 vPat; varying vec3 vC2; varying vec3 vC3;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vBp = bp; vPat = pat; vC2 = c2; vC3 = c3;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vBp; varying vec2 vPat; varying vec3 vC2; varying vec3 vC3;`).replace("#include <color_fragment>",`#include <color_fragment>
  { float id = floor(vPat.x + 0.5); float hy = vPat.y; float x = vBp.x, y = vBp.y, z = vBp.z; vec3 col = diffuseColor.rgb;
    if (id == 1.0) { float u = x + 0.6 * z; float a = step(0.5, fract(u / 0.032)), b = step(0.5, fract(y / 0.032));
      col = mix(col, mix(col, vC2, 0.55), max(a, b)); col = mix(col, vC2, a * b * 0.6);
      float ln = max(step(0.93, fract(u / 0.096)), step(0.93, fract(y / 0.096))); col = mix(col, vC3, ln * 0.85); }
    else if (id == 2.0) { if (y < hy + 0.02) col = vC2; else if (y < 0.84) {
      if (z > 0.0) { float d = abs(x - (-0.1 + (y - hy) * 0.62)); if (d < 0.062) col = d > 0.049 ? vC3 : vC2; }
      else if (x > -0.012) col = x < 0.012 ? vC3 : vC2; } }
    else if (id == 3.0 && y > hy) { float ax = abs(x);
      if ((z > 0.02 && abs(y - (0.685 + 3.2 * x * x)) < 0.034) || (y > 0.8 && ax > 0.05 && ax < 0.13) || (z < -0.035 && ax > 0.045 && ax < 0.095 && y > hy + 0.05)) col = vC2; }
    else if (id == 4.0) { if (y > 0.29) col = vC2; }
    else if (id == 5.0) { if (abs(x) < 0.12 && y > 0.05 && y < hy + 0.03) col = vC2; }
    diffuseColor.rgb = col; }`)};Yh.customProgramCacheKey=()=>"qPeople2";wr();var jo=2.4,tt=4.6,ot=7.2,Rt=Math.random,pt=e=>e[Rt()*e.length|0],He=(e,t)=>e+Rt()*(t-e),dM='"Anek Malayalam","Noto Sans Malayalam",sans-serif',Zh=mn({vertexColors:!0}),$w=mn({vertexColors:!0,side:Qt}),pM=new At({vertexColors:!0}),Xo=new Se,st=class{constructor(){this.g=[],this.l=[]}_push(t,i,r,n,a,s,o,l,c){l&&t.rotateZ(l),o&&t.rotateX(o),s&&t.rotateY(s),t.translate(r,n,a),Xo.set(i);let h=t.attributes.position.count,u=new Float32Array(h*3);for(let d=0;d<h;d++)u[d*3]=Xo.r,u[d*3+1]=Xo.g,u[d*3+2]=Xo.b;return t.setAttribute("color",new wt(u,3)),t.index==null&&(t=t.toNonIndexed()),(c?this.l:this.g).push((t.index,t)),t}box(t,i,r,n,a,s,o,l=0,c=0,h=0,u=!1){return this._push(new dn(t,i,r),o,n,a,s,l,c,h,u)}cyl(t,i,r,n,a,s,o,l=8,c=0,h=0,u=0){return this._push(new Tr(t,i,r,l),o,n,a,s,c,h,u)}sph(t,i,r,n,a,s=1,o=1,l=1,c=8){let h=new Gi(t,c,Math.max(4,c-2));return h.scale(s,o,l),this._push(h,a,i,r,n,0,0,0)}cone(t,i,r,n,a,s,o=7,l=0,c=0,h=0){return this._push(new pn(t,i,o),s,r,n,a,l,c,h)}geo(t,i,r,n,a,s=0,o=0,l=0){return this._push(t,i,r,n,a,s,o,l)}build(t=!0){let i=new je;for(let[r,n]of[[this.g,Zh],[this.l,pM]]){if(!r.length)continue;let a=r.map(l=>{let c=(l.index,l);for(let h of Object.keys(c.attributes))["position","normal","color"].includes(h)||c.deleteAttribute(h);return c.index?c.toNonIndexed():c}),s=vh(a,!1);if(!s)continue;s.computeBoundingSphere();let o=new ut(s,n);o.castShadow=t&&n===Zh,o.receiveShadow=n===Zh,i.add(o),a.forEach(l=>l.dispose())}return i}},Jh=new Map;function Ci(e,t,i,r,n=0,a=512,s=128){let o=[e,t,i,r,n,a,s].join("|");if(Jh.has(o))return Jh.get(o);let l=document.createElement("canvas");l.width=a,l.height=s;let c=l.getContext("2d"),h=c.createLinearGradient(0,0,0,s);h.addColorStop(0,i),h.addColorStop(1,xa(i,-.18)),c.fillStyle=h,c.fillRect(0,0,a,s),n===1&&(c.fillStyle=r,c.fillRect(0,s*.88,a,s*.12),c.fillRect(0,0,a,s*.06)),n===2&&(c.strokeStyle=r,c.lineWidth=s*.05,c.strokeRect(s*.08,s*.08,a-s*.16,s-s*.16)),n===3&&(c.fillStyle=xa(r,0),c.beginPath(),c.arc(s*.5,s*.5,s*.32,0,7),c.fill()),c.fillStyle=r,c.textAlign="center",c.textBaseline="middle";let u=(g,m,f,y)=>{let x=f;do c.font=`${m} ${x}px ${dM}`,x-=2;while(c.measureText(g).width>y&&x>10)},d=n===3?a/2+s*.3:a/2,p=n===3?a-s*1.1:a-s*.3;t?(u(e,800,s*.56,p),c.fillText(e,d,s*.42),u(t,600,s*.2,p),c.globalAlpha=.9,c.fillText(t.toUpperCase(),d,s*.8),c.globalAlpha=1):(u(e,800,s*.62,p),c.fillText(e,d,s*.53));let v=new Do(l);return v.colorSpace=Ut,v.anisotropy=4,Jh.set(o,v),v}function xa(e,t){let i=new Se(e),r={};return i.getHSL(r),i.setHSL(r.h,r.s,Math.max(0,Math.min(1,r.l+t))),"#"+i.getHexString()}var Kh=new Map;function fM(e){return Kh.has(e)||Kh.set(e,new At({map:e,toneMapped:!1})),Kh.get(e)}var mM=new Er(1,1);function Ii(e,t,i,r,n,a,s,o){let l=new ut(mM,fM(t));return l.scale.set(i,r,1),l.position.set(n,a,s),l.rotation.y=o,e.add(l),l}var $h=[["\u0D39\u0D4B\u0D1F\u0D4D\u0D1F\u0D7D \u0D30\u0D41\u0D1A\u0D3F","Hotel Ruchi","#c1121f","#fff3c4"],["\u0D2E\u0D32\u0D2C\u0D3E\u0D7C \u0D1F\u0D40 \u0D38\u0D4D\u0D31\u0D4D\u0D31\u0D3E\u0D7E","Malabar Tea Stall","#1b5e20","#ffe082"],["\u0D36\u0D4D\u0D30\u0D40 \u0D17\u0D23\u0D47\u0D37\u0D4D \u0D1F\u0D46\u0D15\u0D4D\u0D38\u0D4D\u0D31\u0D4D\u0D31\u0D48\u0D7D\u0D38\u0D4D","Sree Ganesh Textiles","#6a1b9a","#ffffff"],["\u0D2B\u0D3E\u0D24\u0D4D\u0D24\u0D3F\u0D2E \u0D2B\u0D3E\u0D7B\u0D38\u0D3F","Fathima Fancy","#ad1457","#ffffff"],["\u0D38\u0D2B \u0D2E\u0D4A\u0D2C\u0D48\u0D7D\u0D38\u0D4D","Safa Mobiles","#0d47a1","#ffffff"],["\u0D1C\u0D28\u0D24 \u0D2E\u0D46\u0D21\u0D3F\u0D15\u0D4D\u0D15\u0D7D\u0D38\u0D4D","Janatha Medicals","#ffffff","#1b7f3b"],["\u0D2C\u0D3F\u0D38\u0D4D\u0D2E\u0D3F \u0D38\u0D4D\u0D31\u0D4D\u0D31\u0D4B\u0D34\u0D4D\u0D38\u0D4D","Bismi Stores","#f9a825","#3e2723"],["\u0D15\u0D43\u0D37\u0D4D\u0D23 \u0D1C\u0D4D\u0D35\u0D32\u0D4D\u0D32\u0D31\u0D3F","Krishna Jewellery","#4a148c","#ffd54f"],["\u0D28\u0D4D\u0D2F\u0D42 \u0D38\u0D4D\u0D31\u0D4D\u0D31\u0D3E\u0D7C \u0D2B\u0D41\u0D1F\u0D4D\u200C\u0D35\u0D46\u0D2F\u0D7C","New Star Footwear","#212121","#ffeb3b"],["\u0D2E\u0D3E\u0D24\u0D3E \u0D2C\u0D41\u0D15\u0D4D\u0D15\u0D4D \u0D38\u0D4D\u0D31\u0D4D\u0D31\u0D3E\u0D7E","Matha Book Stall","#e65100","#ffffff"],["\u0D17\u0D4D\u0D30\u0D40\u0D7B \u0D35\u0D3E\u0D32\u0D3F \u0D2C\u0D47\u0D15\u0D4D\u0D15\u0D31\u0D3F","Green Valley Bakery","#2e7d32","#ffffff"],["\u0D15\u0D42\u0D7E \u0D2C\u0D3E\u0D7C","Cool Bar \xB7 Juice","#00acc1","#ffffff"],["\u0D15\u0D47\u0D30\u0D33 \u0D32\u0D4B\u0D1F\u0D4D\u0D1F\u0D31\u0D3F \u0D0F\u0D1C\u0D7B\u0D38\u0D3F","Lottery Agency","#fdd835","#b71c1c"],["\u0D31\u0D4B\u0D2F\u0D7D \u0D39\u0D3E\u0D7C\u0D21\u0D4D\u200C\u0D35\u0D46\u0D2F\u0D47\u0D34\u0D4D\u0D38\u0D4D","Royal Hardwares","#37474f","#ffca28"],["\u0D2B\u0D4D\u0D30\u0D23\u0D4D\u0D1F\u0D4D\u0D38\u0D4D \u0D38\u0D4D\u0D31\u0D4D\u0D31\u0D41\u0D21\u0D3F\u0D2F\u0D4B","Friends Photo Studio","#000000","#ff4081"],["\u0D38\u0D3F\u0D31\u0D4D\u0D31\u0D3F \u0D1F\u0D48\u0D32\u0D47\u0D34\u0D4D\u0D38\u0D4D","City Tailors","#5d4037","#ffe0b2"],["\u0D0E\u0D35\u0D7C\u0D17\u0D4D\u0D30\u0D40\u0D7B \u0D07\u0D32\u0D15\u0D4D\u0D1F\u0D4D\u0D30\u0D3F\u0D15\u0D4D\u0D15\u0D7D\u0D38\u0D4D","Evergreen Electricals","#1565c0","#fff59d"],["\u0D2E\u0D32\u0D2F\u0D3E\u0D33\u0D3F \u0D2E\u0D46\u0D38\u0D4D\u0D38\u0D4D","Malayali Mess \xB7 Meals Ready","#b71c1c","#ffffff"],["\u0D39\u0D3E\u0D2A\u0D4D\u0D2A\u0D3F \u0D1A\u0D3F\u0D15\u0D4D\u0D15\u0D7B \u0D38\u0D4D\u0D31\u0D4D\u0D31\u0D3E\u0D7E","Happy Chicken","#ff6f00","#ffffff"],["\u0D38\u0D4D\u0D31\u0D4D\u0D31\u0D3E\u0D7C \u0D2C\u0D3E\u0D17\u0D4D \u0D39\u0D57\u0D38\u0D4D","Star Bag House","#283593","#ffffff"],["\u0D06\u0D2F\u0D3F\u0D37 \u0D2B\u0D4D\u0D30\u0D42\u0D1F\u0D4D\u0D1F\u0D4D\u0D38\u0D4D","Ayisha Fruits","#43a047","#fffde7"],["\u0D2A\u0D41\u0D24\u0D3F\u0D2F \u0D2A\u0D3E\u0D24\u0D4D\u0D30\u0D15\u0D4D\u0D15\u0D1F","Steel & Vessels","#90a4ae","#102027"],["\u0D05\u0D2E\u0D4D\u0D2E \u0D39\u0D4B\u0D1F\u0D4D\u0D1F\u0D7D","Amma Hotel \xB7 Porotta Beef","#d84315","#fff8e1"],["\u0D35\u0D3F\u0D28\u0D4D\u0D28\u0D47\u0D34\u0D4D\u0D38\u0D4D \u0D38\u0D4D\u0D2A\u0D4B\u0D7C\u0D1F\u0D4D\u0D38\u0D4D","Winners Sports","#1b5e20","#ffffff"]],gM=[["\u0D06\u0D2F\u0D3F\u0D37 \u0D2B\u0D4D\u0D30\u0D42\u0D1F\u0D4D\u0D1F\u0D4D\u0D38\u0D4D","Fruits","#43a047","#fffde7"],["\u0D2A\u0D1A\u0D4D\u0D1A\u0D15\u0D4D\u0D15\u0D31\u0D3F","Vegetables","#2e7d32","#ffffff"],["\u0D2E\u0D40\u0D7B \u0D2E\u0D3E\u0D7C\u0D15\u0D4D\u0D15\u0D31\u0D4D\u0D31\u0D4D","Fish Market","#0277bd","#ffffff"],["\u0D2A\u0D32\u0D1A\u0D30\u0D15\u0D4D\u0D15\u0D4D","Grocery","#f57f17","#3e2723"],["\u0D09\u0D23\u0D15\u0D4D\u0D15\u0D2E\u0D40\u0D7B","Dry Fish","#6d4c41","#ffffff"],["\u0D35\u0D3E\u0D34\u0D15\u0D4D\u0D15\u0D41\u0D32","Banana","#f9a825","#1b5e20"]],ls=["#f2e3b3","#cfe8cf","#f5c6c6","#f7efe1","#bfdcef","#f6d68b","#e7d4f2","#d8e8b0","#f2c9a0","#e3e3e3","#a8d5c8"],ii=!1;function Xf(e){ii=e}function vM(e,t,i,r,n,a){let s=-(r+n/2),o=i*ot,l=pt(ls),c=a==="market"?1:Rt()<.5?2:Rt()<.6?1:3,h=c*3.3+.5,u=7,d=i>0?-Math.PI/2:Math.PI/2;e.box(u,h,n-.15,i*(ot+u/2),h/2,s,l);let p=n-.9;e.box(.1,2.5,p,o-i*.02,1.3,s,ii?"#c9984f":"#3b332c",0,0,0,ii),e.box(.16,.7,p,o-i*.06,2.25,s,"#9aa3a8");for(let m=0;m<4;m++)e.box(.17,.03,p,o-i*.07,2+m*.16,s,"#7d868c");e.box(1.3,.14,n+.1,o-i*.6,2.95,s,xa(l,.08)),e.box(.12,.95,n-.3,o-i*.04,3.55,s,xa(l,-.25));let v=pt(a==="market"?gM:$h);Ii(t,Ci(v[0],v[1],v[2],v[3],Rt()*4|0),n-.5,.82,o-i*.11,3.55,s,d);let g=Rt();if(a==="market"||g<.3){e.box(.9,.7,p*.8,o-i*.8,.35+.18,s,"#8d6e4f");for(let m=0;m<7;m++)e.sph(.22,o-i*He(.55,1.05),.98,s+He(-p*.35,p*.35),pt(["#f57f17","#c62828","#fdd835","#7cb342","#fb8c00","#2e7d32"]),1,.8,1,6);if(Rt()<.6)for(let m=0;m<3;m++){let f=s+He(-p*.4,p*.4);e.cyl(.12,.16,.7,o-i*.9,2.45,f,"#e8c33a",7)}}else if(g<.55)for(let m=0;m<3;m++)e.box(.5,He(.4,.9),.5,o-i*He(.5,1.1),.45,s+He(-p*.35,p*.35),pt(["#d7ccc8","#bcaaa4","#ffcc80","#90caf9"]));else if(g<.7)for(let m=0;m<2;m++){let f=s+He(-p*.3,p*.3);e.box(.42,.05,.42,o-i*1,.45,f,"#e53935"),e.box(.42,.45,.05,o-i*1.2,.68,f,"#e53935")}for(let m=1;m<c;m++){let f=m*3.3+1.5,y=Math.max(1,Math.floor(n/2.4));for(let x=0;x<y;x++){let _=s-n/2+(x+.5)*n/y;e.box(.08,1.3,1.1,o-i*.02,f,_,ii&&Rt()<.6?"#d9b16a":"#33536b",0,0,0,ii),e.box(.6,.08,1.4,o-i*.3,f+.8,_,xa(l,-.12))}}if(Rt()<.35&&a!=="market"){let m=n+.4;for(let f of[-1,1])e.box(u*.62,.18,m,i*(ot+u/2)+f*i*u*.27,h+1,s,"#b5523b",0,0,f*i*.52);e.box(.3,.3,m,i*(ot+u/2),h+1.75,s,"#8e3b28")}else e.box(u,.5,n-.15,i*(ot+u/2),h+.25,s,xa(l,-.06)),Rt()<.3&&e.cyl(.6,.6,1.1,i*(ot+4),h+1,s,"#2b6cb0",10);ii&&e.box(.06,.06,p*.7,o-i*.3,2.78,s,"#fffbe6",0,0,0,!0)}function Wf(e,t,i,r=He(6,9)){let n=He(-.18,.18),a=4,s=t,o=0;for(let l=0;l<a;l++){let c=r/a,h=n*(l+1)/a;e.cyl(.17-l*.02,.2-l*.02,c+.1,s+Math.sin(h)*c/2,o+c/2,i,"#8a6d4e",6,0,0,-h),s+=Math.sin(h)*c,o+=Math.cos(h)*c}for(let l=0;l<8;l++){let c=l/8*Math.PI*2+He(-.2,.2),h=new pn(.42,3.2,4);h.scale(1,1,.18),h.translate(0,1.6,0),h.rotateX(Math.PI/2+.75),h.rotateY(c),e.geo(h,l%2?"#3f8f3a":"#2f7a30",s,o,i)}e.sph(.35,s,o-.25,i,"#6b8e23",1,1,1,6)}function cs(e,t,i,r=1,n=0){e.cyl(.18*r,.26*r,2.4*r,t,n+1.2*r,i,"#6d4c34",6),e.sph(1.5*r,t,n+3.2*r,i,pt(["#3c8d40","#2e7d32","#4e9a3c","#357a38"]),1,.85,1,7),e.sph(1*r,t+.6*r,n+3.9*r,i+.3*r,pt(["#58a64a","#46953f"]),1,.9,1,6)}function xM(e,t,i,r){if(e.box(.2,7.2,.2,t,3.6,i,"#b8b8b0"),e.box(1.6,.12,.12,t,6.9,i,"#8f8f88",Math.PI/2),r){let n=Math.sign(-t);e.box(1.4,.08,.08,t+n*.7,6,i,"#8f8f88"),e.box(.5,.12,.25,t+n*1.35,5.95,i,ii?"#fff2c0":"#dfe6e9",0,0,0,ii)}}function yM(e,t,i,r){let n=i-t,a=-(t+n/2);e.box(tt*2,.06,n,0,0,a,r==="ghat"?"#44474b":"#3d4146");for(let s=Math.ceil(t/5)*5;s<i;s+=5)for(let o of[-jo/2,jo/2])e.box(.12,.02,2.2,o,.04,-(s+1.1),"#e9e6da");for(let s of[-tt+.25,tt-.25])e.box(.14,.02,n,s,.04,a,r==="ghat"||r==="bridge"?"#f2c230":"#e9e6da");if(!(r==="bridge"||r==="ghat"))for(let s of[-1,1]){e.box(ot-tt,.2,n,s*(tt+(ot-tt)/2),.1,a,r==="market"?"#a59d8f":"#bdb6a8");for(let o=Math.ceil(t);o<i;o+=1)e.box(.16,.22,1,s*(tt+.08),.11,-(o+.5),Math.floor(o)%2?"#f2c230":"#2a2a2a")}}function jf(e,t,i,r,n={}){let a=new je,s=new st;yM(s,t,i,r);let o=i-t;if(r==="bridge"){let l=-(t+o/2);s.box(tt*2+2.6,1,o,0,-.5,l,"#c9c2b5");for(let c of[-1,1]){s.box(1.3,.3,o,c*(tt+.65),.15,l,"#d9d3c6");for(let h=Math.ceil(t/2.5)*2.5;h<i;h+=2.5)s.box(.18,1,.18,c*(tt+1.2),.75,-h,"#f4f1ea");if(s.box(.16,.14,o,c*(tt+1.2),1.28,l,"#f4f1ea"),s.box(.12,.1,o,c*(tt+1.2),.75,l,"#f4f1ea"),Math.floor(t/30)!==Math.floor(i/30)){let h=Math.floor(i/30)*30;s.box(.16,5.5,.16,c*(tt+1.1),2.75,-h,"#cfd8dc"),s.box(1.2,.08,.1,c*(tt+.55),5.45,-h,"#cfd8dc"),s.box(.45,.1,.22,c*(tt+0),5.4,-h,ii?"#fff2c0":"#eceff1",0,0,0,ii)}s.box(20,1.2,o,c*46,-2.4,l,"#c8b48a"),s.box(40,3.5,o,c*66,-1.4,l,"#4d8b3d");for(let h=0;h<Math.round(o/9);h++)Wf(s,c*He(42,60),-(t+Rt()*o),He(7,11))}if(Math.floor(t/40)!==Math.floor(i/40)){let c=Math.floor(i/40)*40;s.box(tt*2,4,1.6,0,-3,-c,"#b0a899")}}else if(r==="ghat"){let l=-(t+o/2);s.box(1.4,.06,o,-(tt+.7),0,l,"#8d7b5a"),s.box(2,.06,o,tt+1,0,l,"#8d7b5a");for(let c=t;c<i;c+=3){let h=He(5,9);s.box(He(2.2,3.2),h,3.2,-(tt+2.6+He(0,.6)),h/2,-(c+1.5),pt(["#8a7f72","#7d7468","#968a7a","#6f675d"]),He(-.1,.1)),Rt()<.45&&cs(s,-(tt+He(4,7)),-(c+1.5),He(1,1.4),h-.5)}for(let c=Math.ceil(t/2)*2;c<i;c+=2)s.box(.15,.7,.15,tt+.6,.35,-c,"#5d5d5d");for(let c=Math.ceil(t/2)*2;c<i;c+=2)s.box(.08,.32,2,tt+.55,.62,-(c+1),Math.floor(c/2)%2?"#f2c230":"#202020");s.box(12,1,o,tt+8,-4,l,"#4f7d3a");for(let c=0;c<Math.round(o/4);c++)cs(s,tt+He(3,22),-(t+Rt()*o),He(1,1.9),-He(2,7));if(Rt()<.35){let c=He(t,i),h=new je,u=new st;u.sph(.2,0,.32,0,"#6d5135",1,1.2,1),u.sph(.13,0,.62,.05,"#7b5d40"),u.sph(.07,0,.6,.15,"#d9b38c"),u.cyl(.03,.02,.5,0,.3,-.25,"#6d5135",5,0,.9),h.add(u.build()),h.position.set(tt+.6,.95,-c),h.rotation.y=-Math.PI/2+He(-.5,.5),a.add(h)}if(Math.floor(t/120)!==Math.floor(i/120)){let c=Math.floor(i/120)*120;s.box(.12,2.2,.12,-(tt+1.1),1.1,-c,"#eeeeee"),Ii(a,Ci("\u0D05\u0D1F\u0D4D\u0D1F\u0D2A\u0D4D\u0D2A\u0D3E\u0D1F\u0D3F \u0D1A\u0D41\u0D30\u0D02","Drive slow \xB7 Ghat road","#1b5e20","#ffffff",2),1.8,.7,-(tt+1),2.4,-c,Math.PI/2)}}else{for(let l of[-1,1]){if(r==="stand"&&l<0&&!n.noStand){MM(s,a,t,i);continue}let c=t;for(;c<i-1;){let h=Math.min(He(4.5,8.5),i-c);if(h<2.5)break;if(Rt()<.12&&h>4?(s.box(7,.08,h,l*(ot+3.5),.03,-(c+h/2),"#8f8a7e"),Wf(s,l*(ot+He(2,5)),-(c+h/2),He(6,9)),Rt()<.5&&cs(s,l*(ot+6),-(c+h*.3))):vM(s,a,l,c,h,r),r==="market"&&Rt()<.55){let u=pt(["#1e63c6","#ff7a1a","#2e9e4f","#d8312b"]);s.box(2.3,.04,h-.3,l*(ot-1.2),2.65,-(c+h/2),u,0,0,l*.12);for(let d of[c+.3,c+h-.3])s.cyl(.04,.04,2.6,l*(ot-2.3),1.3,-d,"#c9a46a",5)}c+=h}for(let h=Math.ceil(t/32)*32+(l>0?16:0);h<i;h+=32)xM(s,l*(tt+.9),-h,!0);for(let h of[6.55,6.85])s.box(.03,.03,o,l*(tt+.9+(h>6.7?.5:-.5)),h,-(t+o/2),"#2b2b2b")}for(let l of[-1,1]){let c=-(t+o/2);s.box(3,7,o,l*(ot+10),3.5,c,"#3f7a3a");for(let h=0;h<Math.round(o/7);h++)s.sph(He(2,3.2),l*(ot+He(9,12)),He(6.5,8.5),-(t+Rt()*o),pt(["#3c8d40","#2e7d32","#4e9a3c"]),1,.8,1,6)}}return a.add(s.build(r!=="bridge")),a}var _M=[["#1d5fbf","#f4f1e6"],["#c62828","#fff3c4"],["#2e7d32","#ffffff"],["#6a1b9a","#ffd54f"],["#ef6c00","#ffffff"],["#00838f","#ffffff"]],bM=["\u0D2A\u0D3E\u0D32\u0D15\u0D4D\u0D15\u0D3E\u0D1F\u0D4D","\u0D2A\u0D46\u0D30\u0D3F\u0D28\u0D4D\u0D24\u0D7D\u0D2E\u0D23\u0D4D\u0D23","\u0D05\u0D1F\u0D4D\u0D1F\u0D2A\u0D4D\u0D2A\u0D3E\u0D1F\u0D3F","\u0D15\u0D4B\u0D34\u0D3F\u0D15\u0D4D\u0D15\u0D4B\u0D1F\u0D4D","\u0D24\u0D43\u0D36\u0D4D\u0D36\u0D42\u0D7C","\u0D1A\u0D46\u0D7C\u0D2A\u0D4D\u0D2A\u0D41\u0D33\u0D36\u0D4D\u0D36\u0D47\u0D30\u0D3F","\u0D15\u0D4B\u0D19\u0D4D\u0D19\u0D3E\u0D1F\u0D4D","\u0D06\u0D28\u0D15\u0D4D\u0D15\u0D1F\u0D4D\u0D1F\u0D3F"];function Qh(e,t){let i=Vf("Bus",10.5,{Bottom:e[0],Top:e[1],Material:"#151515",Bumper:"#202020",Windows:"#22303c",Lights:"#fff3c4",Details:"#2a2a2a"});if(!i){let n=new je,a=new st;a.box(2.5,2.6,10.5,0,1.75,0,e[0]),a.box(2.52,.8,9.6,0,2.3,0,"#22303c"),a.box(2.54,.35,10.52,0,1,0,e[1]);for(let s of[3.4,-3.4])for(let o of[-1.1,1.1])a.cyl(.5,.5,.35,o,.5,s,"#151515",10,0,0,Math.PI/2);return n.add(a.build()),n}i.updateMatrixWorld(!0);let r=new Xt().setFromObject(i);Ii(i,Ci(t,"","#111111","#ffd60a",0,512,96),1.9,.34,0,r.max.y-.32,r.max.z+.04,0);for(let n of[-1,1])Ii(i,Ci(t,"","#ffffff",e[0],1,512,96),3.2,.42,n*(r.max.x+.02),r.max.y-.55,1.5,n*Math.PI/2);return i}function MM(e,t,i,r){let n=r-i,a=-(i+n/2);e.box(18,.08,n,-(ot+9),.02,a,"#4a4e52"),e.box(.25,.25,n,-(ot+.1),.12,a,"#d9d3c6"),e.box(5,.25,n,-(ot+15),4,a,"#e7e2d6"),e.box(5.2,.1,n+.2,-(ot+15),4.18,a,"#c0392b");for(let s=Math.ceil(i/6)*6;s<r;s+=6)e.box(.35,4,.35,-(ot+13),2,-s,"#d9d3c6"),e.box(.35,4,.35,-(ot+17),2,-s,"#d9d3c6"),e.box(.5,.45,3,-(ot+14.5),.25,-(s+3),"#6d4c41");e.box(6,6,n,-(ot+20.5),3,a,"#f2e3b3");for(let s=i;s<r-12;s+=He(13,17)){let o=Qh(pt(_M),pt(bM));o.position.set(-(ot+He(4.5,8)),0,-(s+6)),o.rotation.y=Rt()<.5?Math.PI:0,t.add(o)}if(Math.floor(i/200)!==Math.floor(r/200)||i<1){let s=i<1?18:Math.floor(r/200)*200;e.box(.3,5,.3,-(ot+1),2.5,-s+4,"#9e9e9e"),e.box(.3,5,.3,-(ot+1),2.5,-s-4,"#9e9e9e"),Ii(t,Ci("\u0D2E\u0D23\u0D4D\u0D23\u0D3E\u0D7C\u0D15\u0D4D\u0D15\u0D3E\u0D1F\u0D4D \u0D2C\u0D38\u0D4D \u0D38\u0D4D\u0D31\u0D4D\u0D31\u0D3E\u0D7B\u0D21\u0D4D","Mannarkkad Bus Stand","#0d47a1","#ffffff",1,1024,192),8.4,1.6,-(ot+.8),5.2,-s,Math.PI/2)}}function qf(e,t,i,r){let n=new je,a=new st,s=tt+2.6;if(i==="ghat"){a.box(s*2,.06,s*2,0,0,-e,"#44474b");for(let c=-14;c<=14;c+=3){let h=He(6,10);a.box(3.2,h,3,c,h/2,-(e+s+2+He(0,1)),pt(["#8a7f72","#7d7468","#968a7a"])),Rt()<.5&&cs(a,c,-(e+s+4),1.2,h-.5)}for(let c=-s;c<=s;c+=2)a.box(2,.32,.08,c+1,.62,-(e+s-.2),Math.round(c/2)%2?"#f2c230":"#202020");for(let c of[-1,1])if(!t.includes(c))for(let h=-s;h<=s;h+=3){let u=He(6,9);a.box(3,u,3.2,c*(s+1.6),u/2,-(e+h),pt(["#8a7f72","#7d7468"]))}for(let c of t){a.box(46,.06,tt*2,c*(s+46/2),0,-e,"#44474b");for(let u=s;u<s+46;u+=3){let d=He(5,9);a.box(3,d,2.6,c*(u+1.5),d/2,-(e+tt+2.2),pt(["#8a7f72","#7d7468","#968a7a"])),Rt()<.6&&cs(a,c*(u+1.5),-(e-tt-5),He(1,1.6),-2)}}}else{a.box(s*2,.06,s*2,0,0,-e,"#3d4146");for(let h=-3;h<=3;h++)a.box(.5,.02,3,h*1.2,.04,-(e-s+2),"#f0f0f0");let c=26;a.box(c,10.5,8,0,5.25,-(e+s+4.6),"#efe6cf");for(let h=0;h<3;h++)for(let u=0;u<8;u++)a.box(2,1.4,.1,-c/2+1.6+u*3.2,1.6+h*3.3,-(e+s+.55),ii&&Rt()<.6?"#d9b16a":"#33536b",0,0,0,ii);a.box(s*2+4,.2,2,0,.1,-(e+s+0),"#bdb6a8"),Ii(n,Ci(r?.front?.[0]||"\u0D28\u0D4D\u0D2F\u0D42 \u0D38\u0D3F\u0D31\u0D4D\u0D31\u0D3F \u0D15\u0D4B\u0D02\u0D2A\u0D4D\u0D32\u0D15\u0D4D\u0D38\u0D4D",r?.front?.[1]||"New City Complex","#0d47a1","#ffffff",1,1024,192),12,2,0,8.6,-(e+s+.5),0);for(let h of[-1,1]){if(t.includes(h)){a.box(50,.06,tt*2,h*(s+50/2),0,-e,"#3d4146");for(let d of[-1,1]){a.box(50,.2,ot-tt,h*(s+50/2),.1,-(e+d*(tt+(ot-tt)/2)),"#bdb6a8");let p=s+1;for(;p<s+50-3;){let v=He(5,8),g=He(4,8);a.box(v-.2,g,7,h*(p+v/2),g/2,-(e+d*(ot+3.5)),pt(ls)),a.box(v-.9,2.4,.1,h*(p+v/2),1.3,-(e+d*(ot-.02)),ii?"#c9984f":"#3b332c",0,0,0,ii);let m=pt($h);Ii(n,Ci(m[0],m[1],m[2],m[3],1),v-.6,.8,h*(p+v/2),3.5,-(e+d*(ot-.11)),d>0?0:Math.PI),p+=v}}for(let d of[-1,1])a.box(50,7,3,h*(s+50/2),3.5,-(e+d*(ot+10)),"#3f7a3a")}else{a.box(8,8,s*2+2,h*(s+4),4,-e,pt(ls)),a.box(2.6,.2,s*2,h*(s+.6),.1,-e,"#bdb6a8");for(let u=0;u<3;u++)a.box(.1,2.4,2.6,h*(s-.02),1.3,-(e-s+2+u*3.8),ii?"#c9984f":"#3b332c",0,0,0,ii);Ii(n,Ci(...pt($h).slice(0,4)),9,1,h*(s-.1),3.4,-e,h>0?-Math.PI/2:Math.PI/2)}for(let u of[1])a.box(8,9,8,h*(s+4.2),4.5,-(e+u*(s+4.2)),pt(ls));a.box(8,9,8,h*(s+4.2),4.5,-(e-s-4.2),pt(ls))}}let o=t.length===2?"\u2B05  "+r.l+"      "+r.r+"  \u27A1":t[0]<0?"\u2B05  "+r.l:r.r+"  \u27A1",l=-(e-26);return a.box(.15,4.2,.15,-2.8,2.1,l,"#8c8c8c"),a.box(.15,4.2,.15,2.8,2.1,l,"#8c8c8c"),Ii(n,Ci(o,"","#0b6b2e","#ffffff",2,1024,160),6.4,1,0,4.4,l+.1,0),n.add(a.build()),n}function Yf(e="#f6c90e"){let t=new je,i=new st,r="#"+new Se(e).multiplyScalar(.62).getHexString(),n=(l,c,h)=>{let u=new as;u.moveTo(l[0][0],l[0][1]);for(let p of l.slice(1))u.lineTo(p[0],p[1]);let d=new Uo(u,{depth:c,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04,bevelSegments:1});d.rotateY(-Math.PI/2),d.translate(c/2,0,0),i.geo(d,h,0,0,0)};n([[-1.2,.32],[-1.2,1.02],[.55,1.02],[.95,.98],[1.3,.78],[1.36,.45],[1.15,.32]],1.28,e),n([[.5,.98],[.95,.94],[1.28,.76],[1.32,.6],[.5,.6]],1.32,r);let a=new Tr(.7,.7,2.25,14,1,!0,-Math.PI/2,Math.PI);a.rotateX(-Math.PI/2),a.scale(1,.55,1);let s=new ut(a,mn({color:"#141414",side:Qt}));s.position.set(0,1.6,-.18),s.castShadow=!0,t.add(s),i.box(1.36,.62,.06,0,1.33,-1.28,"#141414");for(let l of[-.66,.66])i.box(.05,.62,.05,l,1.33,.85,"#141414"),i.box(.05,.62,.05,l,1.33,-.5,"#141414");i.box(1.32,.06,.12,0,.42,1.38,"#d9d9d9"),i.box(1.2,.6,.04,0,1.34,.9,"#9ecae1",0,-.12),i.box(1.36,.08,.6,0,1.06,-.2,"#111");for(let[l,c]of[[0,1.05],[-.62,-.75],[.62,-.75]])i.cyl(.3,.3,.2,l,.3,c,"#161616",12,0,0,Math.PI/2);i.box(.24,.24,.04,0,.85,1.41,"#fff7c2"),i.sph(.15,0,1.45,.45,"#7a4b2a"),i.box(.42,.5,.3,0,1.1,.4,pt(["#e8e1cf","#7fb2d9","#ffffff"])),t.add(i.build()),t.rotation.y=0;let o=new je;return t.rotation.y=Math.PI,o.add(t),o}function Zf(){let e=new je,t=new st;t.box(1.5,.12,2.2,0,.95,0,"#8d6e4f"),t.box(1.5,.35,.08,0,1.15,1.08,"#6d4c34"),t.box(1.5,.35,.08,0,1.15,-1.08,"#6d4c34");for(let n of[-.74,.74])t.box(.08,.35,2.2,n,1.15,0,"#6d4c34");for(let n=0;n<22;n++)t.sph(.16,He(-.6,.6),1.2+Rt()*.2,He(-.95,.95),pt(["#f57f17","#fdd835","#c62828","#7cb342","#fb8c00"]),1,.85,1,6);for(let n of[-.8,.8]){let a=new ar(.42,.04,6,16);t.geo(a,"#222",n,.45,.2,Math.PI/2)}t.cyl(.03,.03,.95,0,.5,-1,"#444"),t.cyl(.03,.03,1.6,.6,1.7,.9,"#ddd");let i=new pn(1.25,.5,8);t.geo(i,"#e53935",.6,2.55,.9);let r=new pn(1.27,.5,8,1,!0,0,Math.PI/4);return t.geo(r,"#ffffff",.6,2.56,.9),e.add(t.build()),e}function Jf(e=!1){let t=new je,i=new st,r=pt(["#f1ece2","#8d6e4f","#d8cbb5"]),n=e?-.55:0;i.box(.75,.75,1.7,0,1.15+n,0,r),i.box(.6,.55,.5,0,1.35+n,1.05,r),i.box(.4,.3,.35,0,1.2+n,1.4,"#e8b4a0");for(let a of[-.22,.22])i.cone(.05,.3,a,1.75+n,1,"#e9e1c8",5,0,0,-a*2),i.box(.25,.08,.12,a*1.7,1.55+n,.95,r);if(!e)for(let[a,s]of[[-.25,.6],[.25,.6],[-.25,-.6],[.25,-.6]])i.box(.16,.8,.16,a,.4,s,r);if(i.box(.06,.7,.06,0,1.1+n,-.9,r),i.sph(.12,0,.92+n,.25,"#e8b4a0"),r==="#f1ece2")for(let a=0;a<3;a++)i.box(.77,.3,.3,0,1.25+n,He(-.6,.6),"#5d4037");return t.add(i.build()),t}function Kf(){let e=new je,t=new st,i=pt(["#f5f5f5","#3e2723","#8d6e4f"]);t.box(.35,.38,.8,0,.62,0,i),t.box(.25,.25,.3,0,.85,.48,i);for(let r of[-.08,.08])t.cone(.03,.18,r,1.05,.42,"#bdbdbd",4,0,-.4);for(let[r,n]of[[-.12,.3],[.12,.3],[-.12,-.3],[.12,-.3]])t.box(.08,.45,.08,r,.22,n,i);return e.add(t.build()),e}function $f(){let e=new je,t=new st,i=2.2;for(let r of[-i/2+.1,i/2-.1])t.box(.08,1,.08,r,.5,0,"#333"),t.box(.08,.06,.7,r,.03,0,"#333");for(let r=0;r<6;r++)t.box(i/6,.32,.06,-i/2+(r+.5)*i/6,.78,0,r%2?"#202020":"#f2c230");return t.box(i,.05,.05,0,.45,0,"#333"),e.add(t.build()),Ii(e,Ci("\u0D2A\u0D4B\u0D32\u0D40\u0D38\u0D4D","Police","#ffffff","#1a237e",0,256,96),.7,.25,0,.78,.04,0),e}function Qf(e=!1){let t=new je,i=new No(1,14),r=i.attributes.position;for(let s=1;s<r.count;s++){let o=.8+Math.random()*.35;r.setX(s,r.getX(s)*o),r.setY(s,r.getY(s)*o)}i.rotateX(-Math.PI/2);let n=new ut(i,new At({color:e?"#55636e":"#1d1f21"}));n.scale.set(.95,1,.75),n.position.y=.05,t.add(n);let a=new ut(new Oo(.95,1.12,14).rotateX(-Math.PI/2),new At({color:"#5b5f63"}));if(a.scale.set(.95,1,.75),a.position.y=.045,t.add(a),e){let s=new ut(new No(.35,10).rotateX(-Math.PI/2),new At({color:"#a9c2d6",transparent:!0,opacity:.6}));s.position.set(.2,.055,-.1),t.add(s)}return t}var SM=[["\u0D38\u0D46\u0D35\u0D7B\u0D38\u0D4D \u0D2B\u0D41\u0D1F\u0D4D\u0D2C\u0D4B\u0D7E \u0D1F\u0D42\u0D7C\u0D23\u0D2E\u0D46\u0D28\u0D4D\u0D31\u0D4D","Sevens Football \xB7 Mannarkkad","#0b3d91","#ffd54f"],["\u0D2E\u0D23\u0D4D\u0D23\u0D3E\u0D7C\u0D15\u0D4D\u0D15\u0D3E\u0D1F\u0D4D \u0D2B\u0D46\u0D38\u0D4D\u0D31\u0D4D\u0D31\u0D4D 2026","Mannarkkad Fest","#b71c1c","#ffffff"],["\u0D35\u0D4D\u0D2F\u0D3E\u0D2A\u0D3E\u0D30\u0D4B\u0D24\u0D4D\u0D38\u0D35\u0D02","Shopping Festival \xB7 Big Offers","#ff6f00","#ffffff"],["\u0D38\u0D4D\u0D35\u0D3E\u0D17\u0D24\u0D02","Welcome to Mannarkkad","#1b5e20","#ffffff"],["\u0D15\u0D4D\u0D30\u0D3F\u0D2F\u0D47\u0D31\u0D4D\u0D31\u0D7C \u0D15\u0D47\u0D30\u0D33","Creator Kerala","#111111","#ffcc00"],["\u0D2E\u0D46\u0D17\u0D3E \u0D2E\u0D46\u0D21\u0D3F\u0D15\u0D4D\u0D15\u0D7D \u0D15\u0D4D\u0D2F\u0D3E\u0D2E\u0D4D\u0D2A\u0D4D","Free Medical Camp \xB7 Sunday","#00695c","#ffffff"]];function eu(e,t=!1){let i=new je,r=new st;if(t){r.cyl(.28,.36,e+2,0,1.55,0,"#6d4c34",8,0,0,Math.PI/2+.04);for(let a=0;a<6;a++)r.sph(He(.5,.9),He(-e/2,e/2),1.9+Rt()*.4,He(-.4,.4),pt(["#3c8d40","#2e7d32","#58a64a"]),1,.7,1,6);return r.sph(.6,-e/2-.6,.6,0,"#7d7468"),r.sph(.6,e/2+.6,.6,0,"#7d7468"),i.add(r.build()),i}for(let a of[-e/2,e/2])r.cyl(.06,.07,3.2,a,1.6,0,"#c9a46a",6);r.box(e,.04,.03,0,2.9,0,"#444"),i.add(r.build());let n=pt(SM);return Ii(i,Ci(n[0],n[1],n[2],n[3],1,1024,256),e-.1,1.15,0,1.95,.02,0),Ii(i,Ci(n[0],n[1],n[2],n[3],1,1024,256),e-.1,1.15,0,1.95,-.02,Math.PI),i}function e0(e){let t=new je,i=new st;i.cyl(.32,.36,e,0,.33,0,"#6d4c34",9,0,0,Math.PI/2);for(let r of[-e/2,e/2])i.cyl(.3,.3,.02,r,.33,0,"#c8a27a",9,0,0,Math.PI/2);return t.add(i.build()),t}function t0(){let e=new je,t=new st;return t.sph(1,0,.75,0,"#7d7468",1.1,.8,1,7),t.sph(.6,.6,.45,.4,"#8a7f72",1,.8,1,6),e.add(t.build()),e}function i0(){let e=pt(["#d62828","#f1f1f1","#1d3557","#9a9a9a","#2a9d8f","#e9c46a","#5e548e"]),t="#"+new Se(e).multiplyScalar(.5).getHexString(),i=new je,r=new st,n=(s,o,l)=>{let c=new as;s.forEach(([u,d],p)=>p?c.lineTo(u,d):c.moveTo(u,d));let h=new Uo(c,{depth:o,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:1});h.rotateY(-Math.PI/2),h.translate(o/2,0,0),r.geo(h,l,0,0,0)};n([[-1.9,.36],[-1.92,.92],[-1.55,1],[1.25,.98],[1.88,.8],[1.92,.5],[1.8,.36]],1.62,e),n([[-1.5,.98],[-1.22,1.46],[.3,1.48],[.92,.98]],1.48,"#1c2a36"),r.box(1.5,.07,1.42,0,1.53,-.45,e);for(let[s,o]of[[-.82,1.25],[.82,1.25],[-.82,-1.25],[.82,-1.25]])r.cyl(.34,.34,.24,s,.34,o,"#161616",12,0,0,Math.PI/2);for(let s of[1.98,-1.98])r.box(1.7,.14,.12,0,.42,s,"#2a2a2a");for(let s of[-.6,.6])r.box(.34,.12,.05,s,.78,1.97,"#fff8d8"),r.box(.34,.11,.05,s,.82,-1.97,"#c1121f");r.box(.6,.14,.03,0,.6,-1.99,"#f4f4f4"),r.box(.6,.14,.03,0,.6,1.99,"#f4f4f4"),i.add(r.build()),i.rotation.y=Math.PI;let a=new je;return a.add(i),a}function r0(){let e=new je,t=new st,i=pt(["#386641","#e8e2cf","#7a1f2b","#1d3557"]);t.box(1.7,.75,3.8,0,.9,0,i),t.box(1.6,.25,1.4,0,1.35,1.1,i),t.box(1.72,.95,2.1,0,1.75,-.7,"#d6ccaa"),t.box(1.5,.5,.05,0,1.6,.36,"#9ecae1");for(let[n,a]of[[-.85,1.2],[.85,1.2],[-.85,-1.2],[.85,-1.2]])t.cyl(.42,.42,.3,n,.42,a,"#161616",12,0,0,Math.PI/2);t.box(1.1,.4,.06,0,.95,1.92,"#1c1c1c");for(let n of[-.6,.6])t.box(.25,.25,.04,n,1,1.95,"#fff7c2");e.add(t.build());let r=new je;return e.rotation.y=Math.PI,r.add(e),r}function n0(){let e=new je,t=new st;return t.box(.22,.1,.16,0,0,0,"#3f8f3a"),t.box(.225,.02,.165,0,.051,0,"#5aa64e"),t.box(.012,.105,.17,0,0,0,"#f5f0e1"),t.box(.225,.105,.012,0,0,0,"#f5f0e1"),e.add(t.build(!0)),e}function a0(){let e=new je,t=new st;t.cyl(.13,.1,.3,0,.15,0,"#7a4a24",12),t.cyl(.132,.132,.05,0,.29,0,"#e9d3a8",12),t.cyl(.1,.1,.02,0,.005,0,"#6b3f1d",12),e.add(t.build(!1));let i=new ut(new Tr(.145,.112,.34,14,1,!0),new At({color:"#d8f1ff",transparent:!0,opacity:.35,side:Qt,depthWrite:!1}));return i.position.y=.16,e.add(i),e}function tu(e=!1){let t=new je,i=new st,r=new Gi(.62,12,6,0,Math.PI*2,0,Math.PI/2.4);r.scale(1,.55,1),i.geo(r,"#151515",0,.95,0),i.cyl(.015,.015,1,0,.5,0,"#5d4037",5);let n=new ar(.07,.018,5,10,Math.PI);return i.geo(n,"#5d4037",.07,.02,0,0,0,Math.PI),t.add(i.build(e)),t}function iu(){let e=new je,t=new st,i=new ar(.22,.08,8,14,Math.PI);t.geo(i,"#d32f2f",0,.12,0,0,0,Math.PI);for(let r of[-.22,.22])t.box(.17,.14,.17,r,.06,0,"#e0e0e0");return e.add(t.build(!1)),e}function s0(){let e=new ut(new Oo(.45,.75,24).rotateX(-Math.PI/2),new At({color:"#ffd24a",transparent:!0,opacity:.5,depthWrite:!1}));return e.position.y=.06,e}function o0(){let e=new st;for(let i=0;i<26;i++){let r=i/26*Math.PI*2+He(-.08,.08),n=He(230,300),a=He(35,85);e.cone(He(45,80),a,Math.cos(r)*n,a/2-6,Math.sin(r)*n,pt(["#6f93a6","#7d9fb0","#5f8597"]),6)}let t=e.build(!1);return t.traverse(i=>{i.isMesh&&(i.material=new At({vertexColors:!0,fog:!1}),i.castShadow=i.receiveShadow=!1)}),t}var ae=null,ya=null,fi=null,St=null,Vr=null,hs=null,h0=!0,au=!0,ru=!1,Zo=0,us=0,nu=null,ds=0,u0=0,EM=112,_a=60/EM/4;function Ar(){if(ae){ae.state==="suspended"&&ae.resume();return}try{ae=new(window.AudioContext||window.webkitAudioContext)}catch{return}ya=ae.createGain(),ya.gain.value=.9;let e=ae.createDynamicsCompressor();e.threshold.value=-16,e.ratio.value=3,e.attack.value=.01,e.release.value=.2,ya.connect(e),e.connect(ae.destination),fi=ae.createGain(),fi.gain.value=h0?.5:0,fi.connect(ya),St=ae.createGain(),St.gain.value=au?.9:0,St.connect(ya),Vr=ae.createConvolver();let t=ae.sampleRate*1.6,i=ae.createBuffer(2,t,ae.sampleRate);for(let o=0;o<2;o++){let l=i.getChannelData(o);for(let c=0;c<t;c++)l[c]=(Math.random()*2-1)*Math.pow(1-c/t,3.2)}Vr.buffer=i;let r=ae.createGain();r.gain.value=.22,Vr.connect(r),r.connect(ya),hs=ae.createDelay(1),hs.delayTime.value=_a*3;let n=ae.createGain();n.gain.value=.28;let a=ae.createBiquadFilter();a.type="lowpass",a.frequency.value=2200,hs.connect(a),a.connect(n),n.connect(hs);let s=ae.createGain();s.gain.value=.3,a.connect(s),s.connect(fi)}function su(e){h0=e,fi&&fi.gain.setTargetAtTime(e?.5:0,ae.currentTime,.1)}function ou(e){au=e,St&&St.gain.setTargetAtTime(e?.9:0,ae.currentTime,.05)}function d0(e){ds=e}function p0(e){u0=e}var qo=null;function Pi(){if(!qo){qo=ae.createBuffer(1,ae.sampleRate*1,ae.sampleRate);let t=qo.getChannelData(0);for(let i=0;i<t.length;i++)t[i]=Math.random()*2-1}let e=ae.createBufferSource();return e.buffer=qo,e}var vn=e=>440*Math.pow(2,(e-69)/12);function Ct(e,t,i,r,n,a=1e-4){e.gain.cancelScheduledValues(t),e.gain.setValueAtTime(1e-4,t),e.gain.exponentialRampToValueAtTime(r,t+i),e.gain.exponentialRampToValueAtTime(Math.max(a,1e-4),t+i+n)}var wM=[0,2,4,7,9],f0=62,yi=(e,t=0)=>f0+wM[(e%5+5)%5]+12*(Math.floor(e/5)+t),AM=[[38,38,50,38],[35,35,47,35],[43,43,55,43],[45,45,57,40]],RM=[[0,null,2,null,3,null,2,1,0,null,null,2,1,null,0,null,-1,null,0,null,2,null,3,4,3,null,null,2,null,null,null,null,1,null,2,null,4,null,3,2,3,null,null,4,5,null,4,null,3,null,2,null,1,null,2,3,2,null,null,null,0,null,null,null],[5,null,4,3,4,null,2,null,3,null,2,1,2,null,null,null,0,1,2,null,3,null,2,null,4,null,3,null,2,null,null,null,3,null,4,5,6,null,5,4,5,null,4,3,4,null,null,null,2,null,3,null,1,null,2,null,0,null,null,null,null,null,null,null]];function l0(e,t,i=.25,r=.5){let n=vn(t),a=ae.createGain(),s=ae.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(Math.min(6e3,n*6),e),s.frequency.exponentialRampToValueAtTime(Math.max(300,n*1.5),e+r),s.Q.value=2;for(let[o,l,c]of[["triangle",-4,1],["triangle",5,.8],["sine",1200,.25]]){let h=ae.createOscillator();h.type=o,h.frequency.value=n,h.detune.value=l;let u=ae.createGain();u.gain.value=c,h.connect(u),u.connect(s),h.start(e),h.stop(e+r+.05)}s.connect(a),Ct(a,e,.006,i,r),a.connect(fi),a.connect(hs),a.connect(Vr)}function CM(e,t,i){let r=ae.createOscillator();r.type="triangle",r.frequency.value=vn(t);let n=ae.createOscillator();n.type="sine",n.frequency.value=vn(t-12);let a=ae.createGain(),s=ae.createBiquadFilter();s.type="lowpass",s.frequency.value=520,r.connect(s),n.connect(s),s.connect(a),Ct(a,e,.01,.34,i*.9,.05),a.gain.setTargetAtTime(1e-4,e+i*.9,.03),a.connect(fi),r.start(e),n.start(e),r.stop(e+i+.2),n.stop(e+i+.2)}function IM(e,t=.55){let i=ae.createOscillator();i.type="sine",i.frequency.setValueAtTime(130,e),i.frequency.exponentialRampToValueAtTime(42,e+.14);let r=ae.createGain();Ct(r,e,.003,t,.22),i.connect(r),r.connect(fi),i.start(e),i.stop(e+.3)}function PM(e,t=.06){let i=Pi(),r=ae.createBiquadFilter();r.type="highpass",r.frequency.value=7e3;let n=ae.createGain();Ct(n,e,.004,t,.05),i.connect(r),r.connect(n),n.connect(fi),i.start(e,Math.random()*.5),i.stop(e+.08)}function LM(e,t=.12){let i=Pi(),r=ae.createBiquadFilter();r.type="bandpass",r.frequency.value=1800,r.Q.value=.8;let n=ae.createGain();Ct(n,e,.002,t,.12),i.connect(r),r.connect(n),n.connect(fi),n.connect(Vr),i.start(e,Math.random()*.5),i.stop(e+.16)}function Jo(e,t=.3,i){let r=ae.createOscillator();r.type="triangle",r.frequency.setValueAtTime(320,e),r.frequency.exponentialRampToValueAtTime(150,e+.08);let n=ae.createGain();Ct(n,e,.002,t,.12),r.connect(n),n.connect(i||fi),r.start(e),r.stop(e+.15);let a=Pi(),s=ae.createBiquadFilter();s.type="bandpass",s.frequency.value=900,s.Q.value=1.5;let o=ae.createGain();Ct(o,e,.001,t*.6,.06),a.connect(s),s.connect(o),o.connect(i||fi),a.start(e,Math.random()*.5),a.stop(e+.08)}function DM(e,t,i){for(let r of t){let n=ae.createOscillator();n.type="sawtooth",n.frequency.value=vn(r),n.detune.value=(Math.random()-.5)*12;let a=ae.createBiquadFilter();a.type="lowpass",a.frequency.value=700;let s=ae.createGain();s.gain.setValueAtTime(1e-4,e),s.gain.linearRampToValueAtTime(.03,e+i*.3),s.gain.linearRampToValueAtTime(1e-4,e+i),n.connect(a),a.connect(s),s.connect(fi),s.connect(Vr),n.start(e),n.stop(e+i+.05)}}var NM=[[62,66,69],[59,62,66],[55,59,62],[57,61,64]];function UM(){for(;Zo<ae.currentTime+.12;){let e=us%64,t=Math.floor(e/16),i=e%16,r=Zo,n=Math.floor(us/128)%2;i%4===0&&IM(r,i===0?.55:.42),(i===4||i===12)&&LM(r,.1+ds*.05),(i%2===1||ds>.5)&&PM(r,i%2?.05:.03),u0>0&&(i%2===0||i===13||i===15)&&Jo(r,i%4===0?.26:.16);let a=AM[t];(i===0||i===6||i===8||i===14)&&CM(r,a[[0,6,8,14].indexOf(i)],_a*(i===0||i===8?5:2)),i===0&&DM(r,NM[t],_a*16);let s=RM[n][e];s!=null&&us>=32&&l0(r,yi(s),.16+.05*ds,_a*5),ds>.6&&i%4===2&&l0(r,yi([0,2,3,4][t],1),.06,_a*2),us++,Zo+=_a}}function lu(){!ae||ru||(ru=!0,us=0,Zo=ae.currentTime+.08,nu=setInterval(UM,40))}function cu(){ru=!1,clearInterval(nu),nu=null}var Yo=0,c0=0;function Qe(e,t={}){if(!ae||!au)return;let i=ae.currentTime;if(e==="coin"){i-c0<.35?Yo=Math.min(Yo+1,9):Yo=0,c0=i;let r=yi(Yo,1)+7;for(let[n,a,s]of[[1,.16,.25],[2.01,.05,.15],[3,.03,.1]]){let o=ae.createOscillator();o.type="sine",o.frequency.value=vn(r)*n;let l=ae.createGain();Ct(l,i,.003,a,s),o.connect(l),l.connect(St),l.connect(Vr),o.start(i),o.stop(i+s+.05)}}else if(e==="jump"){let r=Pi(),n=ae.createBiquadFilter();n.type="bandpass",n.Q.value=1.2,n.frequency.setValueAtTime(500,i),n.frequency.exponentialRampToValueAtTime(2400,i+.18);let a=ae.createGain();Ct(a,i,.02,.18,.2),r.connect(n),n.connect(a),a.connect(St),r.start(i),r.stop(i+.3)}else if(e==="slide"){let r=Pi(),n=ae.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(1800,i),n.frequency.exponentialRampToValueAtTime(300,i+.4);let a=ae.createGain();Ct(a,i,.02,.16,.4),r.connect(n),n.connect(a),a.connect(St),r.start(i),r.stop(i+.5)}else if(e==="land"){let r=ae.createOscillator();r.frequency.setValueAtTime(90,i),r.frequency.exponentialRampToValueAtTime(50,i+.08);let n=ae.createGain();Ct(n,i,.002,.12,.08),r.connect(n),n.connect(St),r.start(i),r.stop(i+.12)}else if(e==="lane"){let r=Pi(),n=ae.createBiquadFilter();n.type="bandpass",n.frequency.value=1400,n.Q.value=2;let a=ae.createGain();Ct(a,i,.01,.05,.09),r.connect(n),n.connect(a),a.connect(St),r.start(i),r.stop(i+.12)}else if(e==="stumble"){let r=ae.createOscillator();r.type="square",r.frequency.setValueAtTime(160,i),r.frequency.exponentialRampToValueAtTime(60,i+.18);let n=ae.createBiquadFilter();n.type="lowpass",n.frequency.value=600;let a=ae.createGain();Ct(a,i,.003,.3,.2),r.connect(n),n.connect(a),a.connect(St),r.start(i),r.stop(i+.25),Qe("thud")}else if(e==="thud"){let r=Pi(),n=ae.createBiquadFilter();n.type="lowpass",n.frequency.value=400;let a=ae.createGain();Ct(a,i,.003,.5,.22),r.connect(n),n.connect(a),a.connect(St),r.start(i),r.stop(i+.3),OM(i)}else if(e==="crash"){Qe("thud");let r=Pi(),n=ae.createBiquadFilter();n.type="bandpass",n.frequency.value=2500,n.Q.value=.6;let a=ae.createGain();Ct(a,i+.02,.005,.25,.5),r.connect(n),n.connect(a),a.connect(St),r.start(i),r.stop(i+.6)}else if(e==="bark")for(let r of t.once?[0]:[0,.22]){let n=ae.createOscillator();n.type="sawtooth",n.frequency.setValueAtTime(420,i+r),n.frequency.exponentialRampToValueAtTime(190,i+r+.12);let a=ae.createBiquadFilter();a.type="bandpass",a.frequency.value=900,a.Q.value=3;let s=Pi(),o=ae.createGain();o.gain.value=.25,s.connect(o),o.connect(a);let l=ae.createGain();Ct(l,i+r,.008,.32,.13),n.connect(a),a.connect(l),l.connect(St),n.start(i+r),n.stop(i+r+.2),s.start(i+r),s.stop(i+r+.2)}else if(e==="busHorn")(t.tune||[0,4,7,12,7]).forEach((n,a)=>{let s=i+a*.11;for(let o of[-6,6]){let l=ae.createOscillator();l.type="sawtooth",l.frequency.value=vn(69+n),l.detune.value=o;let c=ae.createBiquadFilter();c.type="bandpass",c.frequency.value=1300,c.Q.value=1.1;let h=ae.createGain();Ct(h,s,.01,.09,.1,.05),h.gain.setTargetAtTime(1e-4,s+.1,.02),l.connect(c),c.connect(h),h.connect(St),l.start(s),l.stop(s+.18)}});else if(e==="autoHorn")for(let r of[0,.16]){let n=ae.createOscillator();n.type="square",n.frequency.value=520;let a=ae.createBiquadFilter();a.type="bandpass",a.frequency.value=1100,a.Q.value=2;let s=ae.createGain();Ct(s,i+r,.005,.1,.1,.06),s.gain.setTargetAtTime(1e-4,i+r+.11,.01),n.connect(a),a.connect(s),s.connect(St),n.start(i+r),n.stop(i+r+.16)}else if(e==="moo"){let r=ae.createOscillator();r.type="sawtooth",r.frequency.setValueAtTime(140,i),r.frequency.linearRampToValueAtTime(110,i+.7);let n=ae.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(400,i),n.frequency.linearRampToValueAtTime(900,i+.3),n.frequency.linearRampToValueAtTime(350,i+.8);let a=ae.createGain();Ct(a,i,.15,.22,.7),r.connect(n),n.connect(a),a.connect(St),r.start(i),r.stop(i+.95)}else if(e==="power")[0,2,4,7].forEach((r,n)=>lr(i+n*.06,yi(r,1),.14));else if(e==="chaya"){[0,2,3,4,7].forEach((s,o)=>lr(i+o*.05,yi(s,1),.15));let r=Pi(),n=ae.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(300,i),n.frequency.exponentialRampToValueAtTime(3e3,i+.5);let a=ae.createGain();Ct(a,i,.05,.12,.5),r.connect(n),n.connect(a),a.connect(St),r.start(i),r.stop(i+.6)}else if(e==="shield")lr(i,yi(4,1),.2),lr(i+.08,yi(2,1),.15),Qe("thud");else if(e==="mission")[0,2,4,5,7].forEach((r,n)=>lr(i+n*.08,yi(r,1),.16)),Jo(i+.45,.3,St);else if(e==="record"){[0,4,7,9,12].forEach((r,n)=>lr(i+n*.09,f0+r+12,.18));for(let r=0;r<6;r++)Jo(i+.5+r*.08,.25,St)}else if(e==="zone")for(let r=0;r<4;r++)Jo(i+r*.09,.22,St);else if(e==="turn"){let r=Pi(),n=ae.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(800,i),n.frequency.exponentialRampToValueAtTime(300,i+.25);let a=ae.createGain();Ct(a,i,.02,.15,.25),r.connect(n),n.connect(a),a.connect(St),r.start(i),r.stop(i+.3)}else if(e==="splash"){let r=Pi(),n=ae.createBiquadFilter();n.type="bandpass",n.frequency.value=1200,n.Q.value=.7;let a=ae.createGain();Ct(a,i,.005,.25,.35),r.connect(n),n.connect(a),a.connect(St),r.start(i),r.stop(i+.4)}else e==="near"?(lr(i,yi(3,1),.08),lr(i+.05,yi(5,1),.08)):e==="click"?lr(i,yi(2,1),.08):e==="count"&&lr(i,t.hi?yi(5,1):yi(0,1),.16)}function OM(e){let t=ae.createOscillator();t.frequency.setValueAtTime(110,e),t.frequency.exponentialRampToValueAtTime(40,e+.15);let i=ae.createGain();Ct(i,e,.003,.4,.2),t.connect(i),i.connect(St),t.start(e),t.stop(e+.25)}function lr(e,t,i){let r=vn(t),n=ae.createGain(),a=ae.createBiquadFilter();a.type="lowpass",a.frequency.value=r*4;for(let s of[-5,5]){let o=ae.createOscillator();o.type="triangle",o.frequency.value=r,o.detune.value=s,o.connect(a),o.start(e),o.stop(e+.5)}a.connect(n),Ct(n,e,.004,i,.35),n.connect(St),n.connect(Vr)}wr();var $o=Math.random,Ko=e=>e[$o()*e.length|0],kM=new At({color:"#2a1d14",side:Ft});function ri(e,t,i,r){let n=new je;return n.position.set(t,i,r),e.add(n),n}function ci(e,t,i=0){let r=t.build(!0);return e.add(r),i&&r.children.forEach(n=>{let a=new ut(n.geometry,kM);a.scale.setScalar(1+i),a.castShadow=!1,n.add(a)}),r}function ps(e,t,i,r,n,a,s,o=8){let l=new ca(t,i,4,o);return e.geo(l,s,r,n,a)}var BM=["#8a5634","#a26a3e","#c1844f","#d9a06a","#6b4129"];function Qo(e={}){let t=e.kind||"boy",i=t==="girl"||t==="woman"||t==="saree",r=e.skin||Ko(BM),n=e.hair||(t==="oldman"?"#d8d4cc":"#1c1410"),a=e.shirt||Ko(["#3d6fb6","#e8e4d8","#7fb2d9","#c0392b","#2a9d55","#f2c14e"]),s=e.low||(i?Ko(["#f4d35e","#ffffff","#1f2a4d"]):"#f5f2e8"),o=e.ink?.045:0,l=new je,c=t==="kid"?.78:1,h=ri(l,0,.6*c,0);h.scale.setScalar(c);let u={kind:t,body:h,S:c,ph:$o()*6,blinkT:1+$o()*3,land:0,st:"idle",lean:0};{let y=new st;if(t==="boy"||t==="man")y.cyl(.19,.25,.3,0,-.13,0,s,14),y.cyl(.252,.252,.03,0,-.27,0,"#d4a52a",14),y.cyl(.2,.2,.06,0,0,0,s,14),y.box(.1,.16,.05,.08,-.06,.2,s,0,0,.3);else if(t==="oldman"){y.cyl(.2,.27,.56,0,-.27,0,s,14);for(let x=0;x<5;x++)y.cyl(.205+x*.013,.205+x*.013,.025,0,-.06-x*.11,0,"#1f4e79",14)}else t==="saree"||t==="woman"?(y.cyl(.2,.3,.6,0,-.29,0,s,14),y.cyl(.302,.302,.05,0,-.57,0,"#d4a52a",14)):t==="girl"?(y.cyl(.18,.27,.36,0,-.16,0,a,14),y.cyl(.272,.272,.03,0,-.33,0,"#ffffff",14)):y.cyl(.19,.22,.22,0,-.08,0,s,12);u.hipMesh=ci(h,y,o)}u.legs=[];let d=t==="girl"?s:r,p=t==="saree"||t==="woman"||t==="oldman";for(let y of[-1,1]){let x=ri(h,y*.1,-.04,0),_=new st;ps(_,.075,.2,0,-.16,0,t==="kid"?s:d),ci(x,_,p?0:o);let A=ri(x,0,-.3,0),w=new st;ps(w,.068,.2,0,-.14,0,d),w.box(.13,.05,.22,0,-.29,.04,Ko(["#2f6fd6","#5b3a22","#1a1a1a"])),ci(A,w,p?0:o),p&&(x.visible=!(t==="saree"||t==="woman")),u.legs.push({th:x,kn:A})}let v=ri(h,0,.04,0);u.chest=v;{let y=new st,x=t==="saree"?"#c8961f":a,_=new ca(.19,.16,4,12);if(_.scale(1.08,1,.82),y.geo(_,x,0,.2,0),t==="boy"||t==="man"||t==="oldman"||t==="kid"){for(let A of[-1,1])y.box(.11,.035,.08,A*.065,.4,.11,"#ffffff",0,-.35,A*.4);for(let A=0;A<3;A++)y.sph(.012,0,.32-A*.075,.165,"#f3f0e6",1,1,.6,5);y.box(.075,.07,.01,.085,.27,.158,m0(x)),e.bag!==!1&&t==="boy"&&(y.box(.03,.5,.02,0,.2,.16,"#6d4c34",0,0,.75),y.box(.03,.5,.02,0,.2,-.16,"#6d4c34",0,0,-.75),y.box(.2,.18,.08,-.2,-.02,-.06,"#8d6e4f"),y.box(.2,.05,.085,-.2,.06,-.06,"#6d4c34"))}if(t==="girl"){y.box(.36,.06,.3,0,.36,0,e.shawl||"#f4d35e",0,0,0);for(let A of[-1,1])y.box(.07,.5,.03,A*.08,.15,-.16,e.shawl||"#f4d35e",0,.12,0)}t==="saree"&&y.box(.12,.5,.3,.09,.15,0,s,0,0,-.45),t==="woman"&&y.box(.36,.06,.3,0,.36,0,e.shawl||"#ffffff"),ci(v,y,o)}u.arms=[];let g=t==="saree"?"#c8961f":a;for(let y of[-1,1]){let x=ri(v,y*.24,.34,0),_=new st;ps(_,.065,.12,0,-.1,0,r),_.cyl(.078,.085,.13,0,-.06,0,g,10),ci(x,_,o);let A=ri(x,0,-.22,0),w=new st;ps(w,.058,.12,0,-.09,0,r),w.sph(.075,0,-.22,0,r,1,1,1,8),i&&t!=="girl"&&w.cyl(.062,.062,.025,0,-.14,0,"#d4a52a",8),ci(A,w,o),u.arms.push({sh:x,el:A,hand:ri(A,0,-.22,0)})}let m=ri(v,0,.42,0),f=ri(m,0,.27,0);u.head=f;{let y=new st,x=t==="kid"?.3:.28;y.sph(x,0,0,0,r,1,1,.95,18);for(let A of[-1,1])y.sph(.055,A*x*.98,-.01,0,r,.6,1,1,8);y.sph(.035,0,-.04,x*.97,m0(r),1,.8,.8,8);let _=new ar(.06,.017,6,12,Math.PI);_.rotateZ(Math.PI),y.geo(_,"#7a2a20",0,-.1,x*.9),y.sph(.028,0,-.13,x*.88,"#e57373",1.4,.6,.6,6);for(let A of[-1,1])y.sph(.04,A*.15,-.075,x*.82,"#e9917a",1,.6,.4,6);for(let A of[-1,1])y.box(.08,.018,.02,A*.095,.115,x*.9,n,0,0,-A*.12);if(t==="oldman")y.sph(x*1.02,0,.01,-.02,n,1.02,.7,1,14),y.sph(x*.8,0,.12,0,r,1,.7,1,12),y.box(.12,.03,.03,0,-.065,x*.95,n);else if(i){y.sph(x*1.06,0,.04,-.02,n,1.02,.92,1.04,16),y.sph(.07,-.13,.2,.18,n,1.4,.7,.8,8),y.sph(.07,.13,.2,.18,n,1.4,.7,.8,8),y.sph(.013,0,.09,x*.97,"#b3122e",1,1,.5,5);for(let A=0;A<5;A++)y.sph(.06-A*.006,0,-.12-A*.09,-x*.95,n,1,1.1,1,7);for(let A=0;A<6;A++)y.sph(.024,Math.cos(A)*.1,-.02+Math.sin(A*1.3)*.03,-x*.95-.02,"#ffffff",1,1,1,5)}else{y.sph(x*1.05,0,.05,-.03,n,1.02,.85,1.05,16);for(let A=0;A<5;A++)y.sph(.08,-.16+A*.075,.2+(A===1?.03:0),.2,n,1,.7,.7,8);t==="man"&&y.box(.14,.03,.03,0,-.06,x*.95,n)}ci(f,y,o*.8),u.eyes=[];for(let A of[-1,1]){let w=ri(f,A*.095,.02,x*.86),R=new st;R.sph(.062,0,0,0,"#ffffff",.9,1.1,.5,10),R.sph(.04,0,-.005,.025,"#2b1a10",1,1.1,.5,9),R.sph(.013,.015,.02,.045,"#ffffff",1,1,.5,5),ci(w,R),u.eyes.push(w)}}if(l.userData=u,u.handR=u.arms[1].hand,u.handL=u.arms[0].hand,t==="oldman"&&e.umbrella!==!1){let y=new st;y.cyl(.012,.012,.9,0,.35,0,"#3e2723",5);let x=new Gi(.5,10,5,0,Math.PI*2,0,Math.PI/2.3);x.scale(1,.5,1),y.geo(x,"#151515",0,.8,0),ci(u.handL,y),u.arms[0].hold=!0}return l.traverse(y=>{y.isMesh&&(y.castShadow=!0)}),l}function m0(e){let t=new Se(e);return t.multiplyScalar(.8),"#"+t.getHexString()}var Xi=(e,t,i)=>e+(t-e)*i;function fs(e,t,i,r=0,n=0){let a=e.userData;if(!a.body)return;t!==a.st&&((a.st==="jump"&&t==="run"||t==="jump")&&(a.land=1),a.st=t);let s=Math.min(1,i*14),o={};if(t==="run"||t==="stumble"){a.ph+=i*(5.5+r*.42);let u=a.ph,d=Math.sin(u),p=Math.cos(u);if(o.lean=.22,o.bob=Math.abs(d)*.07,o.th=[-d*.95,d*.95],o.kn=[Math.max(0,d)*1.5+.2,Math.max(0,-d)*1.5+.2],o.sh=[d*1,-d*1],o.el=[-1.3,-1.3],o.side=[.12,.12],o.head=-.08+Math.sin(u*2)*.04,o.sq=1+Math.cos(u*2)*.045,o.twist=d*.12,t==="stumble"){let v=Math.sin(n*22);o.sh=[-2.2+v*.6,-2-v*.6],o.side=[.6+v*.3,.6-v*.3],o.el=[-.5,-.5],o.head=.25+v*.1,o.lean=-.15}}else if(t==="jump")o.lean=.1,o.bob=.05,o.th=[-1.2,-.5],o.kn=[1.7,1.1],o.sh=[-2.6,-2.4],o.el=[-.3,-.3],o.side=[.35,.35],o.head=-.15,o.sq=1.06,o.twist=0;else if(t==="slide")o.lean=-1.15,o.bob=-.32,o.th=[-1.45,-1.25],o.kn=[.25,.5],o.sh=[-.4,-.2],o.el=[-.6,-.6],o.side=[.7,.7],o.head=.55,o.sq=1,o.twist=0;else if(t==="walk"){a.ph+=i*(3.2+r*1.2);let u=Math.sin(a.ph);o.lean=.04,o.bob=Math.abs(u)*.025,o.th=[-u*.45,u*.45],o.kn=[Math.max(0,u)*.5+.05,Math.max(0,-u)*.5+.05],o.sh=[u*.4,-u*.4],o.el=[-.35,-.35],o.side=[.08,.08],o.head=0,o.sq=1,o.twist=u*.05}else if(t==="cheer"){a.ph+=i*9;let u=Math.sin(a.ph);o.lean=-.05,o.bob=Math.abs(u)*.06,o.th=[0,0],o.kn=[.1,.1],o.sh=[-2.9+u*.25,-2.9-u*.25],o.el=[-.3,-.3],o.side=[.3+u*.15,.3-u*.15],o.head=-.12,o.sq=1+Math.abs(u)*.04,o.twist=0}else if(t==="fall")o.lean=-1.4,o.bob=-.45,o.th=[-1.6,-1.1],o.kn=[.3,.9],o.sh=[-2.8,-2.6],o.el=[-.2,-.2],o.side=[.9,.9],o.head=.4,o.sq=1,o.twist=0;else{a.ph+=i*1.6;let u=Math.sin(a.ph);o.lean=0,o.bob=u*.01,o.th=[0,0],o.kn=[.05,.05],o.sh=[.05+u*.05,.05-u*.05],o.el=[-.25,-.25],o.side=[.1,.1],o.head=Math.sin(a.ph*.5)*.08,o.sq=1+u*.012,o.twist=Math.sin(a.ph*.37)*.25}a.land>0&&(a.land=Math.max(0,a.land-i*4.5));let l=a.land>0?Math.sin(a.land*Math.PI)*.22:0,c=o.sq-l;a.body.rotation.x=Xi(a.body.rotation.x,o.lean,s),a.body.position.y=Xi(a.body.position.y,.6*a.S+o.bob*a.S,s),a.body.scale.set(a.S*(1+(1-c)*.6),a.S*c,a.S*(1+(1-c)*.6)),a.chest.rotation.y=Xi(a.chest.rotation.y,o.twist,s);for(let u=0;u<2;u++){let d=a.legs[u];d.th.rotation.x=Xi(d.th.rotation.x,o.th[u],s),d.kn.rotation.x=Xi(d.kn.rotation.x,o.kn[u],s);let p=a.arms[u];if(p.hold){p.sh.rotation.x=Xi(p.sh.rotation.x,-1.2,s),p.el.rotation.x=-.6;continue}p.sh.rotation.x=Xi(p.sh.rotation.x,o.sh[u],s),p.sh.rotation.z=Xi(p.sh.rotation.z,(u?1:-1)*o.side[u],s),p.el.rotation.x=Xi(p.el.rotation.x,o.el[u],s)}a.head.rotation.x=Xi(a.head.rotation.x,o.head,s),t==="idle"?a.head.rotation.y=Xi(a.head.rotation.y,Math.sin(a.ph*.3)*.4,s*.3):a.head.rotation.y*=.9,a.blinkT-=i;let h=a.blinkT<.12?.1:1;a.blinkT<0&&(a.blinkT=2+$o()*3);for(let u of a.eyes)u.scale.y=h}function g0(){let e=new je,t=ri(e,0,0,0),i="#c9853f",r="#f2d3a6",n="#5a3418";{let h=new st,u=new ca(.2,.42,4,10);u.rotateX(Math.PI/2),h.geo(u,i,0,.6,-.02),h.sph(.17,0,.55,.2,r,1,.9,1,10),h.cyl(.155,.155,.05,0,.72,.28,"#d32f2f",12,0,.6),h.sph(.035,0,.62,.38,"#f2c230",1,1,.6,6),ci(t,h,.05)}let a=ri(t,0,.86,.36);{let h=new st;h.sph(.21,0,0,0,i,1.05,.95,1,14),h.sph(.12,0,-.07,.17,r,1.05,.8,1.05,10),h.sph(.045,0,-.02,.29,"#1a1a1a",1.2,.9,.8,8);let u=new ar(.045,.012,5,10,Math.PI);u.rotateZ(Math.PI),h.geo(u,"#3a1d10",0,-.1,.25);for(let d of[-1,1])h.sph(.065,d*.08,.06,.16,"#ffffff",.9,1.05,.5,9),h.sph(.042,d*.08,.055,.19,"#2b1a10",1,1.05,.5,8),h.sph(.013,d*.08+.012,.075,.21,"#ffffff",1,1,.5,5),h.box(.07,.016,.02,d*.085,.14,.16,n,0,0,-d*.25);ci(a,h,.04)}let s=[];for(let h of[-1,1]){let u=ri(a,h*.15,.12,-.02),d=new st,p=new Gi(.09,8,6);p.scale(.55,1.2,.35),d.geo(p,n,0,-.08,0),ci(u,d),u.rotation.z=h*.5,s.push(u)}let o=ri(a,0,-.14,.24);{let h=new st;h.sph(.04,0,-.03,.02,"#ef7a8a",1,1.4,.5,8),ci(o,h)}let l=[];for(let[h,u]of[[-.11,.24],[.11,.24],[-.11,-.26],[.11,-.26]]){let d=ri(t,h,.52,u),p=new st;ps(p,.06,.28,0,-.22,0,i),p.sph(.075,0,-.45,.03,r,1,.6,1.2,8),ci(d,p,.04),l.push(d)}let c=ri(t,0,.72,-.36);{let h=new st,u=new ar(.12,.04,6,10,Math.PI*1.2);u.rotateY(Math.PI/2),h.geo(u,i,0,.1,-.05),ci(c,h)}return e.userData={body:t,head:a,legs:l,tail:c,tongue:o,ears:s,ph:0},e.scale.setScalar(1.08),e.traverse(h=>{h.isMesh&&(h.castShadow=!0)}),e}function ms(e,t,i){let r=e.userData;r.ph+=t*(4+i*.6);let n=r.ph,a=Math.min(1,i/5)*1;r.legs[0].rotation.x=Math.sin(n)*a,r.legs[1].rotation.x=Math.sin(n+.6)*a,r.legs[2].rotation.x=Math.sin(n+Math.PI)*a,r.legs[3].rotation.x=Math.sin(n+Math.PI+.6)*a,r.body.position.y=Math.abs(Math.sin(n))*.1*a+(a<.1?Math.sin(n*.5)*.01:0),r.body.rotation.x=Math.sin(n)*.1*a,r.head.rotation.x=-Math.sin(n)*.12*a+(a<.1?Math.sin(n*.3)*.1:0);for(let s=0;s<2;s++)r.ears[s].rotation.x=-.3-Math.sin(n+1)*.5*a;r.tail.rotation.y=Math.sin(n*2.4)*.6,r.tongue.rotation.x=Math.sin(n*2)*.25}var ue=e=>document.getElementById(e),Ht=Math.random,Li=(e,t)=>e+Ht()*(t-e),Nt=e=>e[Ht()*e.length|0],Mu=(e,t,i)=>e<t?t:e>i?i:e,uu=jo,yn=tt,nl=yn+2.6,HM="https://wowcraftsmkd-wq.github.io/naattuvazhi/mannarkkad-run/",Mn=(()=>{try{let e=localStorage.getItem("nv_lang");if(e==="en"||e==="ml")return e}catch{}return"ml"})(),zM={title:["\u0D31\u0D7A \u0D15\u0D47\u0D30\u0D33 \u0D31\u0D7A","Run Kerala Run"],route1:["Route 1: \u0D2E\u0D23\u0D4D\u0D23\u0D3E\u0D7C\u0D15\u0D4D\u0D15\u0D3E\u0D1F\u0D4D","Route 1: Mannarkkad"],nextTown:["\u0D05\u0D1F\u0D41\u0D24\u0D4D\u0D24\u0D24\u0D4D \u0D28\u0D3F\u0D19\u0D4D\u0D19\u0D33\u0D41\u0D1F\u0D46 \u0D28\u0D3E\u0D1F\u0D4D?","Your town next?"],tag:["\u0D2A\u0D4A\u0D24\u0D3F\u0D1A\u0D4D\u0D1A\u0D4B\u0D31\u0D41\u0D2E\u0D3E\u0D2F\u0D3F \u0D13\u0D1F\u0D46\u0D1F\u0D3E \u0D13\u0D1F\u0D4D\u0D1F\u0D02!","Run with the lunch packet!"],story:["\u0D2C\u0D38\u0D4D\u0D38\u0D3F\u0D31\u0D19\u0D4D\u0D19\u0D3F\u0D2F\u0D24\u0D47\u0D2F\u0D41\u0D33\u0D4D\u0D33\u0D42, \u0D09\u0D1A\u0D4D\u0D1A\u0D2F\u0D4D\u0D15\u0D4D\u0D15\u0D24\u0D4D\u0D24\u0D46 \u0D2A\u0D4A\u0D24\u0D3F\u0D1A\u0D4D\u0D1A\u0D4B\u0D31\u0D4D \u0D15\u0D2F\u0D4D\u0D2F\u0D3F\u0D7D. \u0D2E\u0D23\u0D02 \u0D2A\u0D3F\u0D1F\u0D3F\u0D1A\u0D4D\u0D1A\u0D4D \u0D2C\u0D38\u0D4D \u0D38\u0D4D\u0D31\u0D4D\u0D31\u0D3E\u0D7B\u0D21\u0D3F\u0D32\u0D46 \u0D1F\u0D48\u0D17\u0D7C \u0D2A\u0D3F\u0D28\u0D4D\u0D28\u0D3E\u0D32\u0D46! \u0D15\u0D4B\u0D2F\u0D3F\u0D7B \u0D2A\u0D46\u0D31\u0D41\u0D15\u0D4D\u0D15\u0D3F, \u0D35\u0D23\u0D4D\u0D1F\u0D3F\u0D15\u0D7E \u0D35\u0D46\u0D1F\u0D4D\u0D1F\u0D3F\u0D1A\u0D4D\u0D1A\u0D4D \u0D13\u0D1F\u0D3F\u0D15\u0D4D\u0D15\u0D4B.","Just off the bus with today's lunch packet, and Tiger, the bus stand dog, has smelt it! Grab coins, dodge the traffic, run!"],best:["\u0D2C\u0D46\u0D38\u0D4D\u0D31\u0D4D\u0D31\u0D4D","Best"],today:["\u0D07\u0D28\u0D4D\u0D28\u0D4D","Today"],appu:["\u0D05\u0D2A\u0D4D\u0D2A\u0D41","Appu"],ammu:["\u0D05\u0D2E\u0D4D\u0D2E\u0D41","Ammu"],play:["\u0D13\u0D1F\u0D3E\u0D02!","RUN!"],shop:["\u0D15\u0D1F","Shop"],missions:["\u0D26\u0D57\u0D24\u0D4D\u0D2F\u0D19\u0D4D\u0D19\u0D7E","Missions"],express:["\u0D0E\u0D15\u0D4D\u0D38\u0D4D\u0D2A\u0D4D\u0D30\u0D38\u0D4D","Express"],home:["\u0D28\u0D3E\u0D1F\u0D4D\u0D1F\u0D41\u0D35\u0D34\u0D3F","Naattuvazhi"],ctrlHelp:["\u0D38\u0D4D\u0D35\u0D48\u0D2A\u0D4D\u0D2A\u0D4D \u0D1A\u0D46\u0D2F\u0D4D\u0D24\u0D4D \u0D15\u0D33\u0D3F\u0D15\u0D4D\u0D15\u0D3E\u0D02, \u0D15\u0D40\u0D2C\u0D4B\u0D7C\u0D21\u0D3F\u0D7D \u0D06\u0D30\u0D4B \u0D15\u0D40\u0D15\u0D7E","Swipe to play \xB7 arrow keys on a computer"],misHelp:["\u0D13\u0D30\u0D4B \u0D26\u0D57\u0D24\u0D4D\u0D2F\u0D02 \u0D24\u0D40\u0D30\u0D41\u0D2E\u0D4D\u0D2A\u0D4B\u0D34\u0D41\u0D02 \u0D38\u0D4D\u0D15\u0D4B\u0D7C \u0D17\u0D41\u0D23\u0D28\u0D02 \u0D15\u0D42\u0D1F\u0D41\u0D02, \u0D15\u0D4B\u0D2F\u0D3F\u0D28\u0D41\u0D02 \u0D15\u0D3F\u0D1F\u0D4D\u0D1F\u0D41\u0D02.","Each mission done raises your score multiplier and pays coins."],paused:["\u0D28\u0D3F\u0D7C\u0D24\u0D4D\u0D24\u0D3F","Paused"],resume:["\u0D24\u0D41\u0D1F\u0D30\u0D3E\u0D02","Resume"],quit:["\u0D2E\u0D46\u0D28\u0D41\u0D35\u0D3F\u0D32\u0D47\u0D15\u0D4D\u0D15\u0D4D","Main menu"],padOn:["\u0D38\u0D4D\u0D15\u0D4D\u0D30\u0D40\u0D7B \u0D2C\u0D1F\u0D4D\u0D1F\u0D23\u0D41\u0D15\u0D7E: \u0D13\u0D7A","Screen buttons: on"],padOff:["\u0D38\u0D4D\u0D15\u0D4D\u0D30\u0D40\u0D7B \u0D2C\u0D1F\u0D4D\u0D1F\u0D23\u0D41\u0D15\u0D7E: \u0D13\u0D2B\u0D4D","Screen buttons: off"],distance:["\u0D26\u0D42\u0D30\u0D02","Distance"],coins:["\u0D15\u0D4B\u0D2F\u0D3F\u0D7B","Coins"],reached:["\u0D0E\u0D24\u0D4D\u0D24\u0D3F\u0D2F\u0D24\u0D4D","Reached"],again:["\u0D35\u0D40\u0D23\u0D4D\u0D1F\u0D41\u0D02 \u0D13\u0D1F\u0D3E\u0D02","Run again"],menu:["\u0D2E\u0D46\u0D28\u0D41","Menu"],overDog:["\u0D1F\u0D48\u0D17\u0D7C \u0D2A\u0D4A\u0D24\u0D3F\u0D1A\u0D4D\u0D1A\u0D4B\u0D31\u0D4D \u0D15\u0D4A\u0D23\u0D4D\u0D1F\u0D41\u0D2A\u0D4B\u0D2F\u0D3F!","Tiger got the lunch!"],overCrash:["\u0D07\u0D1F\u0D3F\u0D1A\u0D4D\u0D1A\u0D41 \u0D35\u0D40\u0D23\u0D41!","Crashed!"],overWall:["\u0D24\u0D3F\u0D30\u0D3F\u0D2F\u0D3E\u0D7B \u0D2E\u0D31\u0D28\u0D4D\u0D28\u0D41!","Forgot to turn!"],whyCaught:["\u0D30\u0D23\u0D4D\u0D1F\u0D41 \u0D24\u0D35\u0D23 \u0D24\u0D1F\u0D4D\u0D1F\u0D3F\u0D35\u0D40\u0D23\u0D41, \u0D1F\u0D48\u0D17\u0D7C \u0D2A\u0D3F\u0D1F\u0D3F\u0D1A\u0D4D\u0D1A\u0D41.","Tripped twice and Tiger caught up."],whyCrash:["{x} \u0D2E\u0D41\u0D28\u0D4D\u0D28\u0D3F\u0D7D \u0D35\u0D28\u0D4D\u0D28\u0D41, \u0D07\u0D1F\u0D3F\u0D1A\u0D4D\u0D1A\u0D41.","Ran into {x}."],whyWall:["\u0D1C\u0D19\u0D4D\u0D37\u0D28\u0D3F\u0D7D \u0D07\u0D1F\u0D24\u0D4D\u0D24\u0D4B\u0D1F\u0D4D\u0D1F\u0D4B \u0D35\u0D32\u0D24\u0D4D\u0D24\u0D4B\u0D1F\u0D4D\u0D1F\u0D4B \u0D38\u0D4D\u0D35\u0D48\u0D2A\u0D4D\u0D2A\u0D4D \u0D1A\u0D46\u0D2F\u0D4D\u0D2F\u0D23\u0D02.","Swipe left or right at a junction."],newRec:["\u0D2A\u0D41\u0D24\u0D3F\u0D2F \u0D31\u0D46\u0D15\u0D4D\u0D15\u0D4B\u0D7C\u0D21\u0D4D!","New record!"],revive:["{n} \u0D15\u0D4B\u0D2F\u0D3F\u0D28\u0D4D \u0D12\u0D30\u0D41 \u0D1A\u0D3E\u0D2F \u0D15\u0D41\u0D1F\u0D3F\u0D1A\u0D4D\u0D1A\u0D4D \u0D24\u0D41\u0D1F\u0D30\u0D3E\u0D02","Have a chaya and continue \xB7 {n} coins"],reviveNo:["\u0D24\u0D41\u0D1F\u0D30\u0D3E\u0D7B {n} \u0D15\u0D4B\u0D2F\u0D3F\u0D7B \u0D35\u0D47\u0D23\u0D02","Need {n} coins to continue"],bank:["+{n} \u0D15\u0D4B\u0D2F\u0D3F\u0D7B \u0D28\u0D3E\u0D1F\u0D4D\u0D1F\u0D41\u0D35\u0D34\u0D3F \u0D2C\u0D3E\u0D19\u0D4D\u0D15\u0D3F\u0D32\u0D47\u0D15\u0D4D\u0D15\u0D4D","+{n} coins to your Naattuvazhi bank"],hintLane:["\u2B05 \u27A1 \u0D38\u0D4D\u0D35\u0D48\u0D2A\u0D4D\u0D2A\u0D4D \u0D1A\u0D46\u0D2F\u0D4D\u0D24\u0D3E\u0D7D \u0D32\u0D46\u0D2F\u0D3F\u0D7B \u0D2E\u0D3E\u0D31\u0D3E\u0D02","\u2B05 \u27A1 Swipe to change lane"],hintJump:["\u2B06 \u0D2E\u0D41\u0D15\u0D33\u0D3F\u0D32\u0D47\u0D15\u0D4D\u0D15\u0D4D \u0D38\u0D4D\u0D35\u0D48\u0D2A\u0D4D\u0D2A\u0D4D: \u0D1A\u0D3E\u0D1F\u0D3E\u0D02","\u2B06 Swipe up to jump"],hintSlide:["\u2B07 \u0D24\u0D3E\u0D34\u0D47\u0D15\u0D4D\u0D15\u0D4D \u0D38\u0D4D\u0D35\u0D48\u0D2A\u0D4D\u0D2A\u0D4D: \u0D15\u0D41\u0D28\u0D3F\u0D1E\u0D4D\u0D1E\u0D4D \u0D2A\u0D4B\u0D15\u0D3E\u0D02","\u2B07 Swipe down to slide"],hintTurn:["\u0D1C\u0D19\u0D4D\u0D37\u0D7B! \u0D24\u0D3F\u0D30\u0D3F\u0D2F\u0D3E\u0D7B \u0D38\u0D4D\u0D35\u0D48\u0D2A\u0D4D\u0D2A\u0D4D \u0D1A\u0D46\u0D2F\u0D4D\u0D2F\u0D42","Junction! Swipe to turn"],stumble:["\u0D24\u0D1F\u0D4D\u0D1F\u0D3F\u0D35\u0D40\u0D23\u0D41! \u0D1F\u0D48\u0D17\u0D7C \u0D05\u0D1F\u0D41\u0D24\u0D4D\u0D24\u0D4D!","Tripped! Tiger is close!"],near:["\u0D15\u0D37\u0D4D\u0D1F\u0D3F\u0D1A\u0D4D\u0D1A\u0D4D!","Close one!"],shield:["\u0D15\u0D41\u0D1F \u0D30\u0D15\u0D4D\u0D37\u0D3F\u0D1A\u0D4D\u0D1A\u0D41!","Umbrella saved you!"],chaya:["\u0D1A\u0D3E\u0D2F \u0D2C\u0D42\u0D38\u0D4D\u0D31\u0D4D\u0D31\u0D4D!","Chaya boost!"],umb:["\u0D15\u0D41\u0D1F!","Umbrella!"],mag:["\u0D15\u0D3E\u0D28\u0D4D\u0D24\u0D02!","Magnet!"],rain:["\u0D2E\u0D34 \u0D2A\u0D46\u0D2F\u0D4D\u0D2F\u0D41\u0D28\u0D4D\u0D28\u0D41, \u0D15\u0D41\u0D34\u0D3F\u0D15\u0D33\u0D3F\u0D7D \u0D35\u0D46\u0D33\u0D4D\u0D33\u0D02!","Rain! Puddles everywhere"],night:["\u0D30\u0D3E\u0D24\u0D4D\u0D30\u0D3F \u0D13\u0D1F\u0D4D\u0D1F\u0D02","Night run"],misDone:["\u0D26\u0D57\u0D24\u0D4D\u0D2F\u0D02 \u0D2A\u0D42\u0D7C\u0D24\u0D4D\u0D24\u0D3F! \u0D17\u0D41\u0D23\u0D28\u0D02 x{n}","Mission done! Multiplier x{n}"],buy:["\u0D35\u0D3E\u0D19\u0D4D\u0D19\u0D3E\u0D02","Buy"],max:["\u0D2B\u0D41\u0D7E","Max"],upChaya:["\u0D1A\u0D3E\u0D2F \u0D2C\u0D42\u0D38\u0D4D\u0D31\u0D4D\u0D31\u0D4D","Chaya boost"],upChayaD:["\u0D15\u0D42\u0D1F\u0D41\u0D24\u0D7D \u0D28\u0D47\u0D30\u0D02 \u0D05\u0D24\u0D3F\u0D35\u0D47\u0D17\u0D02","Lasts longer"],upUmb:["\u0D15\u0D41\u0D1F","Umbrella"],upUmbD:["\u0D15\u0D42\u0D1F\u0D41\u0D24\u0D7D \u0D28\u0D47\u0D30\u0D02 \u0D15\u0D42\u0D1F\u0D46","Stays longer"],upMag:["\u0D15\u0D3E\u0D28\u0D4D\u0D24\u0D02","Coin magnet"],upMagD:["\u0D15\u0D42\u0D1F\u0D41\u0D24\u0D7D \u0D28\u0D47\u0D30\u0D02 \u0D15\u0D4B\u0D2F\u0D3F\u0D7B \u0D35\u0D32\u0D3F\u0D15\u0D4D\u0D15\u0D41\u0D02","Pulls coins longer"],upHead:["\u0D39\u0D46\u0D21\u0D4D \u0D38\u0D4D\u0D31\u0D4D\u0D31\u0D3E\u0D7C\u0D1F\u0D4D\u0D1F\u0D4D","Head start"],upHeadD:["\u0D13\u0D1F\u0D4D\u0D1F\u0D02 \u0D24\u0D41\u0D1F\u0D19\u0D4D\u0D19\u0D41\u0D2E\u0D4D\u0D2A\u0D4B\u0D7E \u0D1A\u0D3E\u0D2F \u0D15\u0D41\u0D1F\u0D3F\u0D1A\u0D4D\u0D1A\u0D4D \u0D15\u0D41\u0D24\u0D3F\u0D15\u0D4D\u0D15\u0D41\u0D02","Start each run with a chaya dash"],share:["\u0D31\u0D7A \u0D15\u0D47\u0D30\u0D33 \u0D31\u0D7A \u0D17\u0D46\u0D2F\u0D3F\u0D2E\u0D3F\u0D7D \u0D1E\u0D3E\u0D7B {s} \u0D2A\u0D4B\u0D2F\u0D3F\u0D28\u0D4D\u0D31\u0D4D, {d} \u0D2E\u0D40\u0D31\u0D4D\u0D31\u0D7C \u0D13\u0D1F\u0D3F! \u0D1F\u0D48\u0D17\u0D31\u0D3F\u0D28\u0D46 \u0D24\u0D4B\u0D7D\u0D2A\u0D4D\u0D2A\u0D3F\u0D15\u0D4D\u0D15\u0D3E\u0D2E\u0D4B? ","I scored {s} and ran {d} m in Run Kerala Run! Can you beat Tiger? "],z_stand:["\u0D2E\u0D23\u0D4D\u0D23\u0D3E\u0D7C\u0D15\u0D4D\u0D15\u0D3E\u0D1F\u0D4D \u0D2C\u0D38\u0D4D \u0D38\u0D4D\u0D31\u0D4D\u0D31\u0D3E\u0D7B\u0D21\u0D4D","Mannarkkad Bus Stand"],z_town:["\u0D15\u0D4B\u0D1F\u0D24\u0D3F\u0D2A\u0D4D\u0D2A\u0D1F\u0D3F","Kodathippadi"],z_market:["\u0D2E\u0D3E\u0D7C\u0D15\u0D4D\u0D15\u0D31\u0D4D\u0D31\u0D4D \u0D31\u0D4B\u0D21\u0D4D","Market Road"],z_bridge:["\u0D15\u0D41\u0D28\u0D4D\u0D24\u0D3F\u0D2A\u0D4D\u0D2A\u0D41\u0D34 \u0D2A\u0D3E\u0D32\u0D02","Kunthipuzha Bridge"],z_ghat:["\u0D1A\u0D41\u0D30\u0D02 \u0D35\u0D34\u0D3F, \u0D05\u0D1F\u0D4D\u0D1F\u0D2A\u0D4D\u0D2A\u0D3E\u0D1F\u0D3F\u0D2F\u0D3F\u0D32\u0D47\u0D15\u0D4D\u0D15\u0D4D","Ghat road to Attappadi"],zs_stand:["\u0D13\u0D1F\u0D4D\u0D1F\u0D02 \u0D24\u0D41\u0D1F\u0D19\u0D4D\u0D19\u0D3F!","And he is off!"],zs_town:["\u0D24\u0D3F\u0D30\u0D15\u0D4D\u0D15\u0D41\u0D33\u0D4D\u0D33 \u0D1C\u0D19\u0D4D\u0D37\u0D7B","The busy junction"],zs_market:["\u0D2A\u0D34\u0D35\u0D23\u0D4D\u0D1F\u0D3F\u0D15\u0D7E \u0D38\u0D42\u0D15\u0D4D\u0D37\u0D3F\u0D15\u0D4D\u0D15\u0D23\u0D47","Mind the fruit carts"],zs_bridge:["\u0D2A\u0D41\u0D34\u0D2F\u0D41\u0D1F\u0D46 \u0D2E\u0D41\u0D15\u0D33\u0D3F\u0D32\u0D42\u0D1F\u0D46","Over the river"],zs_ghat:["\u0D35\u0D33\u0D35\u0D41\u0D15\u0D7E, \u0D2A\u0D3E\u0D31\u0D15\u0D7E, \u0D15\u0D41\u0D30\u0D19\u0D4D\u0D19\u0D28\u0D4D\u0D2E\u0D3E\u0D7C","Bends, rocks and monkeys"],o_auto:["\u0D12\u0D30\u0D41 \u0D13\u0D1F\u0D4D\u0D1F\u0D4B","an auto"],o_bus:["\u0D2C\u0D38\u0D4D\u0D38\u0D4D","a bus"],o_cart:["\u0D2A\u0D34\u0D35\u0D23\u0D4D\u0D1F\u0D3F","a fruit cart"],o_cow:["\u0D2A\u0D36\u0D41","a cow"],o_goat:["\u0D06\u0D1F\u0D4D","a goat"],o_barricade:["\u0D2C\u0D3E\u0D30\u0D3F\u0D15\u0D4D\u0D15\u0D47\u0D21\u0D4D","a barricade"],o_banner:["\u0D2C\u0D3E\u0D28\u0D7C","a banner"],o_car:["\u0D15\u0D3E\u0D7C","a car"],o_jeep:["\u0D1C\u0D40\u0D2A\u0D4D\u0D2A\u0D4D","a jeep"],o_rock:["\u0D2A\u0D3E\u0D31","a rock"],o_log:["\u0D2E\u0D30\u0D24\u0D4D\u0D24\u0D1F\u0D3F","a log"],o_tree:["\u0D35\u0D40\u0D23 \u0D2E\u0D30\u0D02","a fallen tree"],o_wall:["\u0D15\u0D46\u0D1F\u0D4D\u0D1F\u0D3F\u0D1F\u0D02","a building"],m_coins:["\u0D12\u0D31\u0D4D\u0D31 \u0D13\u0D1F\u0D4D\u0D1F\u0D24\u0D4D\u0D24\u0D3F\u0D7D {n} \u0D15\u0D4B\u0D2F\u0D3F\u0D7B","Collect {n} coins in one run"],m_dist:["\u0D12\u0D31\u0D4D\u0D31 \u0D13\u0D1F\u0D4D\u0D1F\u0D24\u0D4D\u0D24\u0D3F\u0D7D {n} \u0D2E\u0D40\u0D31\u0D4D\u0D31\u0D7C","Run {n} m in one run"],m_jump:["\u0D12\u0D31\u0D4D\u0D31 \u0D13\u0D1F\u0D4D\u0D1F\u0D24\u0D4D\u0D24\u0D3F\u0D7D {n} \u0D1A\u0D3E\u0D1F\u0D4D\u0D1F\u0D02","Jump {n} times in one run"],m_slide:["\u0D12\u0D31\u0D4D\u0D31 \u0D13\u0D1F\u0D4D\u0D1F\u0D24\u0D4D\u0D24\u0D3F\u0D7D {n} \u0D38\u0D4D\u0D32\u0D48\u0D21\u0D4D","Slide {n} times in one run"],m_turns:["\u0D12\u0D31\u0D4D\u0D31 \u0D13\u0D1F\u0D4D\u0D1F\u0D24\u0D4D\u0D24\u0D3F\u0D7D {n} \u0D1C\u0D19\u0D4D\u0D37\u0D7B \u0D24\u0D3F\u0D30\u0D3F\u0D2F\u0D23\u0D02","Take {n} turns in one run"],m_chaya:["\u0D12\u0D31\u0D4D\u0D31 \u0D13\u0D1F\u0D4D\u0D1F\u0D24\u0D4D\u0D24\u0D3F\u0D7D {n} \u0D1A\u0D3E\u0D2F","Drink {n} chaya in one run"],m_bridge:["\u0D15\u0D41\u0D28\u0D4D\u0D24\u0D3F\u0D2A\u0D4D\u0D2A\u0D41\u0D34 \u0D2A\u0D3E\u0D32\u0D02 \u0D15\u0D1F\u0D15\u0D4D\u0D15\u0D23\u0D02","Cross Kunthipuzha bridge"],m_total:["\u0D06\u0D15\u0D46 {n} \u0D15\u0D4B\u0D2F\u0D3F\u0D7B \u0D2A\u0D46\u0D31\u0D41\u0D15\u0D4D\u0D15\u0D23\u0D02","Collect {n} coins in total"],m_bus:["\u0D12\u0D31\u0D4D\u0D31 \u0D13\u0D1F\u0D4D\u0D1F\u0D24\u0D4D\u0D24\u0D3F\u0D7D {n} \u0D2C\u0D38\u0D4D\u0D38\u0D4D \u0D35\u0D46\u0D1F\u0D4D\u0D1F\u0D3F\u0D15\u0D4D\u0D15\u0D23\u0D02","Dodge {n} buses in one run"],ghat:["\u0D1A\u0D41\u0D30\u0D02","Ghat"]},it=(e,t={})=>{let i=zM[e],r=i?i[Mn==="en"?1:0]:e;for(let[n,a]of Object.entries(t))r=r.replace("{"+n+"}",a);return r};function T0(){document.querySelectorAll("[data-t]").forEach(e=>e.textContent=it(e.dataset.t)),ue("bLang").textContent=Mn==="en"?"\u0D2E\u0D32\u0D2F\u0D3E\u0D33\u0D02":"English",document.documentElement.lang=Mn==="en"?"en":"ml"}var se=(()=>{let e={};try{e=JSON.parse(localStorage.getItem("mrun_save")||"{}")}catch{}return Object.assign({coins:0,best:0,bestD:0,day:{d:"",best:0},up:{chaya:0,umb:0,mag:0,head:0},mis:{coins:0,dist:0,jump:0,slide:0,turns:0,chaya:0,bridge:0,total:0,bus:0},act:["dist","coins","jump"],tot:0,mult:1,hero:0,music:1,sound:1,pad:null,tut:0,runs:0,nvDay:{d:"",a:0}},e)})(),An=()=>{try{localStorage.setItem("mrun_save",JSON.stringify(se))}catch{}},ba=()=>new Date().toDateString();se.day.d!==ba()&&(se.day={d:ba(),best:0});var E0={coins:[50,120,250,500,900,1500],dist:[300,700,1200,2e3,3200,5e3],jump:[10,25,45,80],slide:[8,20,40,70],turns:[2,5,9,14],chaya:[1,2,3],bridge:[1],total:[500,2e3,6e3,15e3],bus:[3,8,15]},v0=[250,600,1200,2500,5e3],As=ue("c"),Ma=matchMedia("(pointer:coarse)").matches,Yr;try{Yr=new Pf({canvas:As,antialias:!Ma||devicePixelRatio<2,powerPreference:"high-performance"})}catch(e){throw ue("loadTxt").textContent=Mn==="en"?"3D does not run in this browser. Open it in Chrome on your phone.":"\u0D08 \u0D2C\u0D4D\u0D30\u0D57\u0D38\u0D31\u0D3F\u0D7D 3D \u0D13\u0D1F\u0D41\u0D28\u0D4D\u0D28\u0D3F\u0D32\u0D4D\u0D32. \u0D2B\u0D4B\u0D23\u0D3F\u0D7D Chrome-\u0D7D \u0D24\u0D41\u0D31\u0D28\u0D4D\u0D28\u0D4D \u0D28\u0D4B\u0D15\u0D4D\u0D15\u0D42.",e}Yr.setPixelRatio(Math.min(devicePixelRatio,Ma?1.5:1.75));Yr.shadowMap.enabled=!0;Yr.shadowMap.type=To;Lf("med",Yr);var ni=new nh,Tt=new Yt(68,1,.1,600);function w0(){let e=innerWidth,t=innerHeight;Yr.setSize(e,t,!1),Tt.aspect=e/t,Tt.fov=e<t?74:62,Tt.updateProjectionMatrix()}addEventListener("resize",w0);w0();var du=(()=>{let e=new Date(Date.now()+198e5);return e.getUTCHours()+e.getUTCMinutes()/60})(),ys=new URLSearchParams(location.search),Rr=ys.has("night")?ys.get("night")==="1":du>=19||du<5.8,GM=!Rr&&!ys.has("night")&&du>=17.4;Xf(Rr);var qi=!1,xn={top:{value:new Se},bottom:{value:new Se}},A0=new ut(new Gi(450,24,12),Df(xn));ni.add(A0);var R0=new Mf("#d6ecff","#6b5a45",1.1);ni.add(R0);var hr=new zo("#fff1d6",1.6);hr.castShadow=!0;hr.shadow.mapSize.set(Ma?1024:2048,Ma?1024:2048);Object.assign(hr.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:1,far:80});hr.shadow.bias=-8e-4;ni.add(hr);ni.add(hr.target);var C0=o0();ni.add(C0);var _s=new ut(new Er(900,900).rotateX(-Math.PI/2),new At({color:"#4c7c3c"}));_s.position.y=-9;ni.add(_s);var Tn=new ut(new Er(260,260).rotateX(-Math.PI/2),Nf("#3f86a8"));Tn.position.y=-3.4;ni.add(Tn);Tn.visible=!1;function Su(){let e="#3d8fd8",t="#cfe7f3",i=1.1,r=1.6,n="#fff1d6",a="#cfe0e6";GM&&(e="#4e6fb0",t="#f6c28b",n="#ffc98f",r=1.25,a="#e6c3a0"),Rr&&(e="#0a1630",t="#2b3d63",i=.75,r=.45,n="#9fb6ff",a="#1e2c48"),qi&&(e=Rr?"#151c26":"#7d8b96",t=Rr?"#2a333f":"#b6c0c7",i*=.85,r*=.45,a=Rr?"#252e39":"#aab4ba"),xn.top.value.set(e),xn.bottom.value.set(t),R0.intensity=i,hr.intensity=r,hr.color.set(n),ni.fog=new Lp(a,40,qi?120:165),xn.cloud&&(xn.cloud.value=qi?.95:.45),xn.night&&(xn.night.value=Rr?1:0),_s.material.color.set(Rr?"#1b2a1d":"#4c7c3c")}Su();var I0=new xt,Tu=900,P0=new Float32Array(Tu*6);for(let e=0;e<Tu;e++){let t=Li(-25,25),i=Li(0,22),r=Li(-30,12);P0.set([t,i,r,t+.05,i-.7,r],e*6)}I0.setAttribute("position",new wt(P0,3));var Cr=new Lo(I0,new rs({color:"#cfe3f3",transparent:!0,opacity:.45}));Cr.visible=!1;Cr.frustumCulled=!1;ni.add(Cr);var cl=420,L0=new Tr(.3,.3,.07,18).rotateX(Math.PI/2),VM=new Fo({color:"#ffc21a",emissive:"#7a4f00"}),Pr=new Io(L0,VM,cl);Pr.instanceMatrix.setUsage(gp);Pr.frustumCulled=!1;Pr.castShadow=!1;ni.add(Pr);var Sa=[];for(let e=cl-1;e>=0;e--)Sa.push(e);var bs=[],Ta=new Ue,al=new oi,Ea=new E,wa=new E,WM=new E(1,1,1),D0=new E(0,0,0),N0=new E(0,1,0);function U0(){for(let e=0;e<cl;e++)Ta.compose(Ea.set(0,-50,0),al,D0),Pr.setMatrixAt(e,Ta);Pr.instanceMatrix.needsUpdate=!0}U0();function Eu(e,t,i,r){if(!Sa.length)return;let a={i:Sa.pop(),seg:e,s:t,x:i,y:r,alive:!0,pull:!1,w:new E};e.grp.localToWorld(a.w.set(i,r,-t)),bs.push(a),e.coins.push(a)}function wu(e){e.i<0||(Ta.compose(Ea.set(0,-50,0),al,D0),Pr.setMatrixAt(e.i,Ta),Sa.push(e.i),e.i=-1,e.alive=!1)}var XM=[["\u0D2A\u0D3E\u0D32\u0D15\u0D4D\u0D15\u0D3E\u0D1F\u0D4D","\u0D15\u0D4B\u0D34\u0D3F\u0D15\u0D4D\u0D15\u0D4B\u0D1F\u0D4D"],["\u0D05\u0D1F\u0D4D\u0D1F\u0D2A\u0D4D\u0D2A\u0D3E\u0D1F\u0D3F","\u0D2A\u0D46\u0D30\u0D3F\u0D28\u0D4D\u0D24\u0D7D\u0D2E\u0D23\u0D4D\u0D23"],["\u0D24\u0D46\u0D19\u0D4D\u0D15\u0D30","\u0D15\u0D41\u0D2E\u0D30\u0D02\u0D2A\u0D41\u0D24\u0D4D\u0D24\u0D42\u0D7C"],["\u0D06\u0D30\u0D4D\u0D2F\u0D2E\u0D4D\u0D2A\u0D3E\u0D35\u0D4D","\u0D15\u0D3E\u0D30\u0D3E\u0D15\u0D41\u0D7C\u0D36\u0D4D\u0D36\u0D3F"],["\u0D28\u0D46\u0D32\u0D4D\u0D32\u0D3F\u0D2A\u0D4D\u0D2A\u0D41\u0D34","\u0D1A\u0D19\u0D4D\u0D19\u0D32\u0D40\u0D30\u0D3F"],["\u0D05\u0D32\u0D28\u0D32\u0D4D\u0D32\u0D42\u0D7C","\u0D15\u0D4B\u0D1F\u0D4D\u0D1F\u0D4B\u0D2A\u0D4D\u0D2A\u0D3E\u0D1F\u0D02"],["\u0D15\u0D3E\u0D1E\u0D4D\u0D1E\u0D3F\u0D30\u0D2A\u0D4D\u0D2A\u0D41\u0D34","\u0D1A\u0D3F\u0D31\u0D15\u0D4D\u0D15\u0D7D\u0D2A\u0D4D\u0D2A\u0D1F\u0D3F"],["\u0D36\u0D3F\u0D30\u0D41\u0D35\u0D3E\u0D23\u0D3F","\u0D12\u0D32\u0D35\u0D15\u0D4D\u0D15\u0D4B\u0D1F\u0D4D"],["\u0D24\u0D1A\u0D4D\u0D1A\u0D2E\u0D4D\u0D2A\u0D3E\u0D31","\u0D15\u0D32\u0D4D\u0D32\u0D1F\u0D3F\u0D15\u0D4D\u0D15\u0D4B\u0D1F\u0D4D"]],jM=[["\u0D28\u0D4D\u0D2F\u0D42 \u0D38\u0D3F\u0D31\u0D4D\u0D31\u0D3F \u0D15\u0D4B\u0D02\u0D2A\u0D4D\u0D32\u0D15\u0D4D\u0D38\u0D4D","New City Complex"],["\u0D2E\u0D32\u0D2C\u0D3E\u0D7C \u0D1F\u0D35\u0D7C","Malabar Tower"],["\u0D17\u0D4D\u0D30\u0D40\u0D7B \u0D2A\u0D4D\u0D32\u0D3E\u0D38","Green Plaza \xB7 Shopping"],["\u0D15\u0D4D\u0D30\u0D3F\u0D2F\u0D47\u0D31\u0D4D\u0D31\u0D7C \u0D15\u0D47\u0D30\u0D33","Creator Kerala"],["\u0D38\u0D3F\u0D31\u0D4D\u0D31\u0D3F \u0D38\u0D46\u0D28\u0D4D\u0D31\u0D7C","City Centre Mall"],["\u0D15\u0D47\u0D30\u0D33 \u0D1F\u0D46\u0D15\u0D4D\u0D38\u0D4D\u0D31\u0D4D\u0D31\u0D48\u0D7D\u0D38\u0D4D","Kerala Textiles \xB7 Wedding Collection"]],x0=2700;function _n(e){if(e<0)return"stand";let t=Math.floor(e/x0),i=e%x0;return i<380?t===0?"stand":"town":i<950?"town":i<1400?"market":i<1700?"bridge":"ghat"}var En=[];function O0(e,t,i,r){let n=r?290:Li(170,290);for(n=Math.round(n);_n(i+n-50)==="bridge"||_n(i+n+30)==="bridge"||_n(i+n+70)==="bridge";)n+=20;let a=Nt([[-1],[1],[-1,1],[-1,1]]),s=new je;s.position.copy(e),s.rotation.y=t,ni.add(s),s.updateMatrixWorld(!0);let o=Nt(XM),l={l:o[0],r:o[1],front:Nt(jM)},c={first:r,grp:s,h:t,o:e.clone(),L:n,D0:i,open:a,names:l,chunks:[],genS:r?-20:nl+50,obS:r?46:62,nextRow:r?46:64,obs:[],coins:[],peds:[],choice:0,next:null,jdone:!1},h=_n(i+n),u=qf(n,a,h==="ghat"?"ghat":"town",l);return s.add(u),c.jt=h,En.push(c),c}var qM=24;function pu(e,t,i){let r=0;for(;r<i&&e.genS<e.L-nl&&e.genS<t+150;){let n=e.genS,a=Math.min(n+qM,e.L-nl);if(a-n<1){e.genS=e.L;break}let s=_n(e.D0+n),o=jf(e,n,a,s,{noStand:!e.first});e.grp.add(o),e.chunks.push({s0:n,s1:a,g:o,th:s}),s==="bridge"&&(Tn.visible=!0),eS(e,n,a,s),JM(e,n,a,s),e.genS=a,r++}}function F0(e){e.traverse(t=>{t.isMesh&&t.geometry&&!t.geometry.userData.keep&&t.geometry!==L0&&t.geometry.type==="BufferGeometry"&&t.geometry.dispose()})}function k0(e){for(let i of e.coins)wu(i);e.coins.length=0;for(let i of e.peds)B0(i);ni.remove(e.grp),F0(e.grp);let t=En.indexOf(e);t>=0&&En.splice(t,1)}var el={low:.95,trip:.3,high:1.08},fu=260;function hi(e,t,i,r,n={}){let a,s=1,o=1,l="block",c=0,h=3,u=t;switch(t){case"auto":a=Yf(Nt(["#f6c90e","#f6c90e","#2a9d55","#f6c90e"])),s=.72,o=2.8;break;case"bus":a=Qh(Nt([["#1d5fbf","#f4f1e6"],["#c62828","#fff3c4"],["#2e7d32","#ffffff"],["#6a1b9a","#ffd54f"],["#ef6c00","#ffffff"]]),Nt(["\u0D2A\u0D3E\u0D32\u0D15\u0D4D\u0D15\u0D3E\u0D1F\u0D4D","\u0D05\u0D1F\u0D4D\u0D1F\u0D2A\u0D4D\u0D2A\u0D3E\u0D1F\u0D3F","\u0D2A\u0D46\u0D30\u0D3F\u0D28\u0D4D\u0D24\u0D7D\u0D2E\u0D23\u0D4D\u0D23","\u0D15\u0D4B\u0D34\u0D3F\u0D15\u0D4D\u0D15\u0D4B\u0D1F\u0D4D","\u0D24\u0D43\u0D36\u0D4D\u0D36\u0D42\u0D7C"])),s=1.3,o=10.5;break;case"car":a=i0(),s=.9,o=4;break;case"jeep":a=r0(),s=.9,o=3.9;break;case"cart":a=Zf(),s=.8,o=2.3;break;case"cow":a=Jf(n.lying),s=n.cross?.95:.45,o=n.cross?.6:1.9,n.lying&&(l="low",h=1,s=.5);break;case"goat":a=Kf(),s=n.cross?.45:.25,o=n.cross?.3:.8;break;case"rock":a=t0(),s=1,o=1.8;break;case"barricade":a=$f(),s=1.1,o=.4,l="low",h=el.low,n.w&&(a.scale.x=n.w/2.2,s=n.w/2);break;case"pothole":a=Qf(qi),s=.95,o=1.4,l="trip",h=el.trip;break;case"banner":a=eu(n.w||2.4),s=(n.w||2.4)/2,o=.3,l="high",c=el.high,h=4;break;case"tree":a=eu(n.w||9.2,!0),s=(n.w||9.2)/2,o=.7,l="high",c=el.high,h=4;break;case"log":a=e0(n.w||2.4),s=(n.w||2.4)/2,o=.7,l="low",h=.72;break}n.cross&&(a.rotation.y=n.vx>0?-Math.PI/2:Math.PI/2),(n.vs>0||n.oncoming)&&(a.rotation.y=Math.PI),a.position.set(r,0,-i),e.grp.add(a);let d={kind:t,name:u,s0:i-o/2,s1:i+o/2,d:o,x:r,hw:s,y0:c,y1:h,type:l,m:a,vs:n.vs||0,vx:0,cross:n.cross,cvx:n.vx||0,xMax:n.xMax,trig:n.trig||0,horn:!1,hit:!1,passed:!1,busOut:n.busOut,tx:n.tx,near:!1};return e.obs.push(d),d}var ui=[-uu,0,uu];function mu(e,t,i,r,n=.9){for(let a=t;a<=i;a+=2.3)Eu(e,a,ui[r+1],n)}function YM(e,t,i,r=9){for(let a=0;a<7;a++){let s=a/6,o=t-r/2+s*r;Eu(e,o,ui[i+1],.9+Math.sin(s*Math.PI)*1.4)}}function ZM(e,t,i){let r=Nt(qi?["umb","umb","chaya","mag"]:["chaya","umb","mag","mag"]),n=new je,a=r==="chaya"?a0():r==="umb"?tu():iu();a.scale.setScalar(r==="umb"?1.3:2.4),n.add(a),n.add(s0());let s=ui[i+1];n.position.set(s,0,-t),e.grp.add(n),e.obs.push({kind:"pow",pk:r,s0:t-.6,s1:t+.6,x:s,hw:.7,y0:0,y1:2.4,type:"pow",m:n,inner:a,vs:0})}function JM(e,t,i,r){let n=e.first?46:62,a=e.L-36;for(;e.nextRow<i;){let s=e.nextRow,o=e.D0+s,l=Cu(o),c=Mu(o/3200,0,1),h=l*(1.75-.55*c)+Li(0,6);if(e.nextRow+=h,s<n||s>a){s>30&&s<e.L-30&&mu(e,s,Math.min(s+h-4,e.L-30),(Ht()*3|0)-1);continue}KM(e,s,r,h,c,o)}}function KM(e,t,i,r,n,a){let s=[!0,!0,!0],o=[],l=[],c=(f,y,x={})=>{s[f+1]=!1;let _=Nt(y);return hi(e,_,t+(_==="bus"?5:0),ui[f+1],x)},h={stand:[["b1",26],["b2",14+14*n],["jump",8],["slide",8],["mix",10],["busOut",18],["onc",8],["trip",10],["cowX",4]],town:[["b1",24],["b2",16+16*n],["jump",9],["slide",10],["mix",12],["busSlow",9],["onc",12],["trip",10],["cowX",6]],market:[["b1",28],["b2",18+14*n],["jump",8],["slide",12],["mix",12],["onc",6],["trip",10],["cowX",9]],bridge:[["b1",22],["b2",12+14*n],["jump",12],["onc",18],["trip",14],["busSlow",8]],ghat:[["b1",24],["b2",12+14*n],["jump",14],["slide",12],["onc",14],["trip",10],["goatX",8]]}[i],u=0;for(let[,f]of h)u+=f;let d=Ht()*u,p=h[0][0];for(let[f,y]of h)if(d-=y,d<=0){p=f;break}let v=i==="ghat"?["rock","rock","jeep"]:i==="bridge"?["car","auto","barricade"]:i==="market"?["cart","cart","auto","cow"]:["auto","cart","car","cow","auto"],g=[-1,0,1];if(p==="b1"){let f=Nt(g),y=Nt(v);if(y==="barricade"?(hi(e,"barricade",t,ui[f+1]),s[f+1]=!1,o.push(f)):c(f,[y],y==="cow"&&Ht()<.4?{lying:!0}:{}),Ht()<.3+n*.3){let x=Nt(g.filter(_=>s[_+1]));hi(e,"pothole",t+Li(4,7),ui[x+1])}}else if(p==="b2"){let f=Nt(g);for(let y of g)y!==f&&c(y,v.filter(x=>x!=="barricade"))}else if(p==="jump"){let f=yn*2-.4;if(i==="ghat")hi(e,"log",t,0,{w:f});else for(let y of g)hi(e,Ht()<.7?"barricade":"pothole",t,ui[y+1]);g.forEach(y=>o.push(y)),s.fill(!1)}else if(p==="slide")i==="ghat"?hi(e,"tree",t,0,{w:yn*2+.6}):hi(e,"banner",t,0,{w:yn*2+.2}),g.forEach(f=>l.push(f)),s.fill(!1);else if(p==="mix"){let f=[-1,0,1].sort(()=>Ht()-.5);c(f[0],v.filter(y=>y!=="barricade")),hi(e,"barricade",t,ui[f[1]+1]),o.push(f[1]),s[f[1]+1]=!1,hi(e,"banner",t,ui[f[2]+1]),l.push(f[2]),s[f[2]+1]=!1}else if(p==="busOut"){let f=hi(e,"bus",t+5,-(ot+4.5),{busOut:!0,tx:-uu,trig:48});f.m.rotation.y=0,s[0]=!1}else if(p==="busSlow"){let f=Nt(g),y=hi(e,"bus",t+6,ui[f+1],{vs:0});y.vs=Cu(a)*.35,y.fwd=!0,s[f+1]=!1}else if(p==="onc"){let f=Nt(g),y=i==="ghat"?Nt(["jeep","jeep","car"]):i==="market"?"auto":Nt(["auto","auto","car","bus"]),x=hi(e,y,t+(y==="bus"?5:0),ui[f+1],{oncoming:!0});x.vs=-Li(4,7),x.onc=!0,s[f+1]=!1}else if(p==="trip"){let f=Nt(g);if(hi(e,"pothole",t,ui[f+1]),o.push(f),s[f+1]=!1,Ht()<.5){let y=Nt(g.filter(x=>s[x+1]));hi(e,"pothole",t+Li(5,9),ui[y+1])}}else if(p==="cowX"||p==="goatX"){let f=Ht()<.5?1:-1,y=hi(e,p==="cowX"?"cow":"goat",t,-f*(yn+1.2),{cross:!0,vx:f*(p==="cowX"?1:1.6),trig:34});y.xMax=f*(yn+1.4)}let m=g.filter(f=>s[f+1]);if(a>fu&&m.length)ZM(e,t+r*.5,Nt(m)),fu=a+Li(260,420);else if(o.length&&Ht()<.65)YM(e,t,Nt(o));else if(l.length&&Ht()<.6)mu(e,t-3,t+3,Nt(l),.45);else if(m.length){let f=Nt(m);mu(e,t-4,t+Math.min(r-6,16),f)}}var $M=Ma?5:8,Au=[],y0=!1,tl=["man","saree","oldman","kid","woman","man","saree","kid"];function QM(){for(let e=0;e<$M;e++){let t=Qo({kind:tl[e%tl.length],low:tl[e%tl.length]==="saree"?Nt(["#b3122e","#1f6fa8","#2a9d55","#7b2d8b"]):void 0});t.visible=!1,Au.push({ch:t,seg:null,s:0,x:0,v:0,cheer:0})}}function eS(e,t,i,r){if(!(r==="ghat"||r==="bridge"))for(let n=0;n<2;n++){if(Ht()>.55)continue;let a=Au.find(o=>!o.seg);if(!a)return;a.seg=e,a.s=Li(t,i);let s=Ht()<.5?-1:1;a.x=s*Li(yn+1,ot-.9),a.v=Ht()<.55?Li(.8,1.4)*(Ht()<.5?1:-1):0,a.cheer=0,a.ch.position.set(a.x,.2,-a.s),a.ch.rotation.y=a.v?a.v>0?Math.PI:0:s>0?-Math.PI/2:Math.PI/2,a.ch.position.y=.2,a.ch.visible=!0,e.grp.add(a.ch),e.peds.push(a)}}function B0(e){if(e.ch.parent&&e.ch.parent.remove(e.ch),e.ch.visible=!1,e.seg){let t=e.seg.peds.indexOf(e);t>=0&&e.seg.peds.splice(t,1)}e.seg=null}var Zt=null;var Mi=new je;ni.add(Mi);var sl=new je;sl.rotation.y=Math.PI;Mi.add(sl);var Di=new je,Wr=g0();Wr.rotation.y=Math.PI;Di.add(Wr);ni.add(Di);var Jt=n0(),Rs=tu(!0);Rs.scale.setScalar(1.35);Rs.position.set(.15,1.15,.05);Rs.visible=!1;Mi.add(Rs);var Sn=iu();Sn.scale.setScalar(1.4);Sn.position.set(-.45,1.9,0);Sn.visible=!1;Mi.add(Sn);function Ru(){Zt&&sl.remove(Zt),Zt=se.hero?Qo({kind:"girl",ink:!0,skin:"#c1844f",shirt:"#d9628f",low:"#fff3f7",shawl:"#f4d35e"}):Qo({kind:"boy",ink:!0,skin:"#a26a3e",shirt:"#3d6fb6",low:"#f7f4ea"}),sl.add(Zt),Zt.userData.handR.add(Jt),Jt.scale.setScalar(1.25),Jt.position.set(0,-.06,.04),Jt.rotation.set(0,0,0)}var G={seg:null,s:0,lane:0,x:0,xv:0,y:0,vy:0,slideT:0,stumbleT:0,invT:0,alive:!1,D:0},yt={chaya:0,umb:0,mag:0},It="loading",qe=null,_i=0,Ms=new E,ol=new E,Ss=new E,gu=performance.now(),xs=0,cr=9,Xr=0,ll="",ji=!1,il=!1;var _0=0,H0=()=>5+se.up.chaya*1.3,z0=()=>12+se.up.umb*4,G0=()=>8+se.up.mag*2.5;function Cu(e){return Math.min(23.5,10.8+e*.0036)}function rl(e){return G.seg.grp.localToWorld(e.set(G.x,G.y,-G.s))}var vu=+(new URLSearchParams(location.search).get("d")||0)||0,V0=1;function W0(){for(let t of[...En])k0(t);bs.length=0,U0(),Sa.length=0;for(let t=cl-1;t>=0;t--)Sa.push(t);Tn.visible=!1,fu=260;let e=O0(new E(0,0,0),0,vu,!0);Object.assign(G,{seg:e,s:2,lane:0,x:0,xv:0,y:0,vy:0,slideT:0,stumbleT:0,invT:0,alive:!0,D:vu+2}),yt.chaya=yt.umb=yt.mag=0,_i=0,Ss.set(0,0,0);for(let t=0;t<6;t++)pu(e,0,1)}function Ts(){Ar(),lu(),qi=ys.has("rain")?ys.get("rain")==="1":se.runs>0&&Ht()<.28,Su(),Cr.visible=qi,W0(),qe={score:0,coins:0,jumps:0,slides:0,turns:0,chaya:0,bus:0,revives:0,stumbles:0,best:se.best,recShown:!1,start:performance.now(),bridge:0,hintT:0},cr=2.2,Xr=4,ll="",It="run",ji=!1,ue("menu").classList.add("hide"),ue("cOver").classList.add("hide"),ue("hud").classList.remove("hide"),Iu(),J0(),Mi.rotation.set(0,0,0),Jt.visible=!0,Zt&&Jt.parent!==Zt.userData.handR&&(Zt.userData.handR.add(Jt),Jt.scale.setScalar(1.25),Jt.position.set(0,-.06,.04)),se.up.head>0&&(yt.chaya=2+se.up.head*1.4,G.invT=yt.chaya+1,Qe("chaya")),setTimeout(()=>Qe("bark"),300),qi?qr("\u2614",it("rain")):Rr&&qr("\u{1F319}",it("night")),se.runs++,An()}var bi=null,wn=0;function X0(e,t){bi={x:e,y:t,t:performance.now(),done:!1},Ar()}function j0(e,t){if(!bi||bi.done)return;let i=e-bi.x,r=t-bi.y,n=Math.max(22,Math.min(innerWidth,innerHeight)*.04);Math.hypot(i,r)>n&&(bi.done=!0,Ir(Math.abs(i)>Math.abs(r)?i>0?"R":"L":r>0?"D":"U"))}function q0(e,t){if(bi&&!bi.done&&performance.now()-bi.t<350&&It==="run"&&!ji){let i=innerWidth;Ir(e<i*.33?"L":e>i*.67?"R":"U")}bi=null}var tS=e=>e===As||e===document.body||e?.id==="hud"||!!e?.closest?.("#hud");document.addEventListener("touchstart",e=>{if(wn=performance.now(),Ar(),It!=="run"||!tS(e.target))return;let t=e.changedTouches[0];X0(t.clientX,t.clientY),e.preventDefault()},{passive:!1});document.addEventListener("touchmove",e=>{if(It==="run"&&bi){let t=e.changedTouches[0];j0(t.clientX,t.clientY)}(It==="run"||e.target===As)&&e.preventDefault()},{passive:!1});document.addEventListener("touchend",e=>{if(wn=performance.now(),It!=="run"||!bi)return;let t=e.changedTouches[0];q0(t.clientX,t.clientY)},{passive:!1});document.addEventListener("touchcancel",()=>{bi=null});As.addEventListener("pointerdown",e=>{e.pointerType==="touch"||performance.now()-wn<800||X0(e.clientX,e.clientY)});As.addEventListener("pointermove",e=>{e.pointerType==="touch"||performance.now()-wn<800||j0(e.clientX,e.clientY)});addEventListener("pointerup",e=>{e.pointerType==="touch"||performance.now()-wn<800||q0(e.clientX,e.clientY)});addEventListener("keydown",e=>{let t=e.key;["ArrowLeft","a","A"].includes(t)?Ir("L"):["ArrowRight","d","D"].includes(t)?Ir("R"):["ArrowUp","w","W"," "].includes(t)?Ir("U"):["ArrowDown","s","S"].includes(t)?Ir("D"):t==="Escape"||t==="p"||t==="P"?ul():t==="Enter"&&It==="menu"&&Ts(),(t.startsWith("Arrow")||t===" ")&&e.preventDefault()});for(let[e,t]of[["pL","L"],["pR","R"],["pU","U"],["pD","D"]])ue(e).addEventListener("touchstart",i=>{i.preventDefault(),i.stopPropagation(),wn=performance.now(),Ar(),Ir(t)},{passive:!1}),ue(e).addEventListener("pointerdown",i=>{i.pointerType==="touch"||performance.now()-wn<800||(i.preventDefault(),i.stopPropagation(),Ar(),Ir(t))});function Ra(e,t){let i=0;e.addEventListener("touchend",r=>{r.preventDefault(),i=performance.now(),t(r)},{passive:!1}),e.addEventListener("click",r=>{performance.now()-i<700||t(r)})}function Ir(e){if(It!=="run"||ji||!G.alive)return;let t=G.seg;if(e==="L"||e==="R"){let i=e==="L"?-1:1;if(!t.choice&&t.open.includes(i)&&t.L-G.s<26&&G.s<t.L+1.5){t.choice=i,Y0(t),Qe("turn"),Z0(),ue("turnA").classList.remove("on");return}let r=Mu(G.lane+i,-1,1);r!==G.lane?(G.prevLane=G.lane,G.lane=r,Qe("lane")):iS()}else e==="U"?G.y<=.001&&(G.vy=9.2,G.slideT=0,qe.jumps++,Qe("jump")):e==="D"&&(G.y>.001&&(G.vy=Math.min(G.vy,-14)),G.slideT<=0&&(qe.slides++,Qe("slide")),G.slideT=.78)}function iS(){G.invT>0||hl(20)}function Y0(e){let t=e.h+(e.choice<0?Math.PI/2:-Math.PI/2),i=e.grp.localToWorld(new E(0,0,-e.L));e.next=O0(i,t,e.D0+e.L,!1);for(let r=10;r<50;r+=2.4)Eu(e.next,r,0,.9)}var hl=e=>{try{navigator.vibrate&&navigator.vibrate(e)}catch{}},xu=0,yu=0,Es=0;function qr(e,t){ue("toastB").textContent=e,ue("toastS").textContent=t||"",ue("toast").classList.add("on"),xu=2.4}function _u(e){ue("pop").textContent=e,ue("pop").classList.add("on"),yu=.9}function gs(e){ue("hint").textContent=e,ue("hint").classList.add("on"),Es=2.6}function Z0(){ue("hint").classList.remove("on"),Es=0}function J0(){ue("score").textContent=Math.floor(qe?.score||0).toLocaleString("en-IN"),ue("mult").textContent="x"+se.mult,ue("dist").textContent=Math.floor(G.D)+" m \xB7 "+it("z_"+(ll||"stand")).split(",")[0],ue("hCoins").textContent=qe?.coins||0;let e=[["chaya","\u{1F375}",H0()],["umb","\u2602\uFE0F",z0()],["mag","\u{1F9F2}",G0()]].filter(([t])=>yt[t]>0);ue("pws").innerHTML=e.map(([t,i,r])=>`<div class="pw">${i}<i><b style="width:${Math.max(0,Math.min(100,yt[t]/r*100))}%"></b></i></div>`).join("")}function Iu(){il=se.pad==null?Ma:!!se.pad,ue("pad").classList.toggle("hide",!il||It!=="run"),ue("bPad").textContent=it(il?"padOn":"padOff")}var Aa={t:0};function K0(e){requestAnimationFrame(K0);let t=Math.min(.05,(e-gu)/1e3)*V0;gu=e,ji&&(t=0),Aa.t+=t;try{It==="run"&&t>0?rS(t):It==="dead"?sS(t):It==="menu"&&cS(t)}catch(n){if(!window.__errShown){window.__errShown=1,console.error(n);try{let a=document.createElement("div");a.style.cssText="position:fixed;left:6px;bottom:6px;z-index:99;font:11px sans-serif;color:#fff;background:rgba(0,0,0,.55);padding:3px 6px;border-radius:6px;pointer-events:none",a.textContent="err: "+String(n&&n.message||n).slice(0,90),document.body.appendChild(a)}catch{}}}let i=Aa.t;for(let n of En)for(let a of n.obs)a.type==="pow"&&a.m.visible&&(a.inner.rotation.y=i*2,a.inner.position.y=.9+Math.sin(i*3+a.s0)*.15);al.setFromAxisAngle(N0,i*3.2);for(let n of bs)!n.alive||n.i<0||(Ta.compose(n.w,al,WM),Pr.setMatrixAt(n.i,Ta));Pr.instanceMatrix.needsUpdate=!0;let r=Zt?Mi.position:wa.set(0,0,0);for(let n of Au){if(!n.seg)continue;n.v&&t&&(n.s+=n.v*t,n.ch.position.z=-n.s),n.seg===G.seg&&Math.abs(n.s-G.s)<12&&It==="run"&&!n.cheer&&(n.cheer=1),fs(n.ch,n.cheer&&!n.v?"cheer":n.v?"walk":"idle",t||.016,Math.abs(n.v),i)}if(A0.position.copy(Tt.position),C0.position.set(Tt.position.x,0,Tt.position.z),_s.position.x=Tt.position.x,_s.position.z=Tt.position.z,Tn.position.x=Tt.position.x,Tn.position.z=Tt.position.z,hr.position.copy(Mi.position).add(Ea.set(14,26,10)),hr.target.position.copy(Mi.position),qi){Cr.position.copy(Tt.position);let n=Cr.geometry.attributes.position.array;for(let a=0;a<Tu;a++){let s=n[a*6+1]-t*24;s<-3&&(s+=25),n[a*6+1]=s,n[a*6+4]=s-.7}Cr.geometry.attributes.position.needsUpdate=!0,Cr.rotation.y=_i}xu>0&&(xu-=t)<=0&&ue("toast").classList.remove("on"),yu>0&&(yu-=t)<=0&&ue("pop").classList.remove("on"),Es>0&&(Es-=t)<=0&&ue("hint").classList.remove("on"),Yr.render(ni,Tt)}function rS(e){window.__botFn&&window.__botFn();let t=G.seg;for(let d of["chaya","umb","mag"])yt[d]>0&&(yt[d]-=e,yt[d]<=0&&(yt[d]=0,d==="chaya"&&(G.invT=Math.max(G.invT,1))));Rs.visible=yt.umb>0,Sn.visible=yt.mag>0,Sn.visible&&(Sn.rotation.y+=e*4),ue("speedfx").style.opacity=yt.chaya>0?1:0,G.invT>0&&(G.invT-=e),G.stumbleT>0&&(G.stumbleT-=e);let i=Cu(G.D)*(yt.chaya>0?1.55:1)*(G.stumbleT>0?.72:1);d0(Mu(G.D/2500,0,1)),G.s+=i*e,G.D+=i*e,qe.score+=i*e*se.mult;let r=ui[G.lane+1],n=G.x;if(G.x+=(r-G.x)*Math.min(1,e*14),G.xv=(G.x-n)/e,(G.y>0||G.vy>0)&&(G.vy-=25*e,G.y+=G.vy*e,G.y<=0&&(G.y=0,G.vy=0,Qe("land"))),G.slideT>0&&(G.slideT-=e),t.choice&&G.s>=t.L){let d=rl(new E),p=t.next;G.seg=p,G.s=G.s-t.L,qe.turns++;let v=rl(new E);Ss.add(d.sub(v)),t.dropAt=G.D+45}else if(!t.choice&&G.s>t.L+nl-1.8){ws("wall",it("o_wall"));return}let a=G.seg;for(let d of[...En])d!==a&&d!==a.next&&d.dropAt&&G.D>d.dropAt&&k0(d);for(let d=a.chunks.length-1;d>=0;d--){let p=a.chunks[d];p.s1<G.s-30&&(a.grp.remove(p.g),F0(p.g),a.chunks.splice(d,1))}for(let d of[...a.peds])d.s<G.s-14&&B0(d);for(let d=a.obs.length-1;d>=0;d--){let p=a.obs[d];p.s1<G.s-25&&(a.grp.remove(p.m),a.obs.splice(d,1))}for(let d=a.coins.length-1;d>=0;d--){let p=a.coins[d];if(p.s<G.s-12&&!p.pull){wu(p),a.coins.splice(d,1);let v=bs.indexOf(p);v>=0&&bs.splice(v,1)}}pu(a,G.s,1),a.next&&pu(a.next,G.s-a.L,1);let s=_n(G.D);s!==ll&&(ll=s,qr(it("z_"+s),it("zs_"+s)),Qe("zone"),p0(s==="town"?1:0),s==="bridge"&&(qe.bridge=1));let o=a.L-G.s,l=ue("turnA");!a.choice&&o<30&&o>-2?(l.textContent=a.open.length===2?"\u25C0   \u25B6":a.open[0]<0?"\u25C0":"\u25B6",l.classList.add("on"),se.tut<4&&!qe.turnHint&&(qe.turnHint=1,gs(it("hintTurn")))):l.classList.remove("on");for(let d of a.obs){if(d.type==="pow")continue;let p=(d.s0+d.s1)/2-G.s;if(d.vs&&p<70){let v=d.vs*e;d.s0+=v,d.s1+=v,d.m.position.z-=v,d.onc&&!d.horn&&p<30&&(d.horn=!0,Qe(d.kind==="bus"?"busHorn":"autoHorn"))}d.busOut&&p<d.trig&&(d.horn||(d.horn=!0,Qe("busHorn",{tune:[0,5,9,12,9,5]})),d.x+=(d.tx-d.x)*Math.min(1,e*1.4),d.m.position.x=d.x,d.m.rotation.y=-(d.tx-d.x)*.06),d.cross&&p<d.trig&&(d.horn||(d.horn=!0,d.kind==="cow"&&Qe("moo")),(d.cvx>0&&d.x<d.xMax||d.cvx<0&&d.x>d.xMax)&&(d.x+=d.cvx*e,d.m.position.x=d.x))}let c=rl(wa.set(0,0,0)).add(Ss);c.y+=.9;for(let d of[a,a.next])if(d)for(let p of d.coins){if(!p.alive)continue;if(p.pull){p.w.lerp(c,Math.min(1,e*12)),p.w.distanceTo(c)<.7&&M0(p);continue}if(d!==a)continue;let v=p.s-G.s,g=p.x-G.x;if(yt.mag>0&&v>-1&&v<18&&Math.abs(g)<8){p.pull=!0;continue}Math.abs(v)<.8&&Math.abs(g)<.95&&Math.abs(p.y-(G.y+(G.slideT>0?.5:.9)))<1.05&&M0(p)}let h=G.slideT>0&&G.y<.3?.85:1.75;for(let d of a.obs){if(d.hit)continue;let p=G.s+.35>d.s0&&G.s-.35<d.s1,v=Math.abs(G.x-d.x)<d.hw+.3,g=G.y<d.y1&&G.y+h>d.y0;if(d.type==="pow"){p&&v&&(d.hit=!0,d.m.visible=!1,aS(d.pk));continue}if(!d.passed&&d.s1<G.s-.4&&(d.passed=!0,d.kind==="bus"&&qe.bus++,(d.onc||d.busOut||d.fwd)&&Math.abs(G.x-d.x)<d.hw+1.4&&!d.hit&&(_u(it("near")+" +"+25*se.mult),qe.score+=25*se.mult,Qe("near"))),!(p&&v&&g)){d.wasS=p;continue}if(G.invT>0||yt.chaya>0){yt.chaya>0&&d.type!=="trip"&&(d.hit=!0,b0(d));continue}let m=d.wasS&&Math.abs(G.xv)>1.5;if(d.type==="trip")d.hit=!0,qi&&Qe("splash"),S0();else if(m)d.hit=!1,G.lane=G.prevLane??G.lane,S0(),G.invT=.5;else if(d.hit=!0,yt.umb>0)yt.umb=0,G.invT=1.2,Qe("shield"),_u(it("shield")),b0(d),hl(40);else{ws((d.type==="high","crash"),it("o_"+d.name));return}}Xr>0&&(Xr-=e);let u=Xr>0?2.4:9.5;cr+=(u-cr)*Math.min(1,e*(u<cr?3:.5)),Xr>0&&performance.now()-_0>1400&&(_0=performance.now(),Qe("bark",{once:Ht()<.5})),im(!1),!qe.recShown&&se.best>0&&qe.score>se.best&&(qe.recShown=!0,qr(it("newRec"),"\u{1F3C6}"),Qe("record")),se.tut<4&&nS(a),Q0(e,i),J0()}function nS(e){if(Es>0)return;let t=e.obs.find(i=>i.type!=="pow"&&i.s0-G.s>6&&i.s0-G.s<26&&Math.abs(i.x-G.x)<i.hw+.3);if(G.D>8&&!qe.h0){qe.h0=1,gs(it("hintLane"));return}t&&((t.type==="low"||t.type==="trip")&&!qe.h1?(qe.h1=1,gs(it("hintJump"))):t.type==="high"&&!qe.h2?(qe.h2=1,gs(it("hintSlide"))):t.type==="block"&&!qe.h3&&(qe.h3=1,gs(it("hintLane"))))}function b0(e){e.knock=1;let t=e.m;t.rotation.z=(Ht()-.5)*.8,t.position.y=.3,t.position.x+=(e.x>G.x?1:-1)*1.5}function M0(e){e.alive=!1,wu(e),qe.coins++,se.tot++,qe.score+=5*se.mult,Qe("coin")}function aS(e){e==="chaya"&&(yt.chaya=H0(),G.invT=yt.chaya+1,qe.chaya++,Qe("chaya"),qr(it("chaya"),"\u{1F375}")),e==="umb"&&(yt.umb=z0(),Qe("power"),qr(it("umb"),"\u2602\uFE0F")),e==="mag"&&(yt.mag=G0(),Qe("power"),qr(it("mag"),"\u{1F9F2}"))}function S0(){if(qe.stumbles++,Qe("stumble"),hl(60),$0(),Xr>0){ws("dog");return}Xr=7,G.stumbleT=.6,G.invT=Math.max(G.invT,.6),cr=Math.min(cr,4),_u(it("stumble")),Qe("bark")}function $0(){let e=ue("flash");e.style.opacity=1,setTimeout(()=>e.style.opacity=0,180)}var bn=new E,jr=new E;function Q0(e,t){let i=G.seg.h-_i;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;_i+=i*Math.min(1,e*7),Ss.multiplyScalar(Math.max(0,1-e*6));let r=rl(Ea.set(0,0,0)).add(Ss);if(r.y=G.y,Mi.position.copy(r),Mi.rotation.y=_i+(G.x-ui[G.lane+1])*-.12,bn.set(-Math.sin(_i),0,-Math.cos(_i)),jr.set(Math.cos(_i),0,-Math.sin(_i)),Zt){let l=G.slideT>0&&G.y<.05;fs(Zt,G.y>.05?"jump":l?"slide":G.stumbleT>0?"stumble":"run",e,t,Aa.t)}let n=wa.copy(r).addScaledVector(bn,-cr).addScaledVector(jr,(G.lane<1?1.35:-1.35)+Math.sin(Aa.t*1.3)*.3);n.y=0,Di.position.lerp(n,Math.min(1,e*10)),Di.rotation.y=_i,Di.visible=cr<8.5,ms(Wr,e,t);let a=Ea.copy(r).addScaledVector(bn,-4.9).addScaledVector(jr,-G.x*.22);a.y=2.8+G.y*.35,Ms.lerp(a,Math.min(1,e*10));let s=wa.copy(r).addScaledVector(bn,7).addScaledVector(jr,-G.x*.15);s.y=1.2+G.y*.25,ol.lerp(s,Math.min(1,e*12)),Tt.position.copy(Ms),Tt.lookAt(ol);let o=(innerWidth<innerHeight?74:62)+(yt.chaya>0?9:0)+Math.min(6,(t-11)*.4);Tt.fov+=(o-Tt.fov)*Math.min(1,e*3),Tt.updateProjectionMatrix()}var vs="",em="";function ws(e,t=""){G.alive=!1,It="dead",xs=0,vs=e,em=t,Qe(e==="dog"?"bark":"crash"),e!=="dog"&&Qe("bark"),hl([80,40,120]),$0(),ue("turnA").classList.remove("on"),ue("pad").classList.add("hide"),ue("speedfx").style.opacity=0,Z0()}function sS(e){xs+=e,Zt&&fs(Zt,"fall",e,0,Aa.t);let t=bn.set(-Math.sin(_i),0,-Math.cos(_i)),i=Mi.position;if(xs<.9){let n=wa.copy(i).addScaledVector(t,-.6);n.y=0,Di.position.lerp(n,Math.min(1,e*5)),Di.visible=!0,ms(Wr,e,8)}else Jt.parent!==Wr.userData.head&&(Wr.userData.head.add(Jt),Jt.position.set(0,-.12,.3),Jt.rotation.set(0,0,0),Jt.scale.setScalar(.9)),Di.position.addScaledVector(t,e*5),Di.rotation.y=_i,ms(Wr,e,5);let r=Ea.copy(i).addScaledVector(t,-4.2).addScaledVector(jr,1.6);r.y=2.4,Ms.lerp(r,Math.min(1,e*3)),Tt.position.copy(Ms),ol.lerp(wa.copy(i).setY(.6),Math.min(1,e*4)),Tt.lookAt(ol),xs>1.7&&ue("cOver").classList.contains("hide")&&It==="dead"&&oS()}function oS(){let e=Math.floor(qe.score),t=Math.floor(G.D),i=e>se.best;i&&(se.best=e),se.bestD=Math.max(se.bestD,t),se.day.d!==ba()&&(se.day={d:ba(),best:0}),se.day.best=Math.max(se.day.best,e),se.coins+=qe.coins;let r=0;try{if(localStorage.getItem("nv_profile")){let s=ba();if(se.nvDay.d!==s&&(se.nvDay={d:s,a:0}),r=Math.max(0,Math.min(100,Math.floor(qe.coins/2),500-se.nvDay.a)),r>0){se.nvDay.a+=r;let o=+(localStorage.getItem("nv_coins")??1e3);if(localStorage.setItem("nv_coins",String(o+r)),r>=20){let l=JSON.parse(localStorage.getItem("nv_txn")||"[]");l.unshift({t:Date.now(),k:"mannarkkad-run",a:r}),localStorage.setItem("nv_txn",JSON.stringify(l.slice(0,12)))}}}}catch{}im(!0),An(),ue("oT").textContent=it(vs==="dog"?"overDog":vs==="wall"?"overWall":"overCrash"),ue("oWhy").textContent=vs==="dog"?it("whyCaught"):vs==="wall"?it("whyWall"):it("whyCrash",{x:em}),ue("oRec").textContent=it("newRec"),ue("oRec").classList.toggle("hide",!i),ue("oScore").textContent=e.toLocaleString("en-IN"),ue("oDist").textContent=t+" m",ue("oCoins").textContent=qe.coins,ue("oBest").textContent=se.best.toLocaleString("en-IN"),ue("oZone").textContent=it("z_"+_n(G.D)).split(",")[0].replace("\u0D2E\u0D23\u0D4D\u0D23\u0D3E\u0D7C\u0D15\u0D4D\u0D15\u0D3E\u0D1F\u0D4D ","").replace("Mannarkkad ",""),ue("oBank").textContent=r>0?it("bank",{n:r}):"",ue("oMis").innerHTML=Lu(!0);let n=200*Math.pow(2,qe.revives),a=ue("bRevive");a.classList.remove("hide"),a.disabled=se.coins<n,a.style.opacity=se.coins<n?.5:1,a.textContent=se.coins<n?it("reviveNo",{n}):"\u{1F375} "+it("revive",{n}),a.dataset.cost=n,qe.revives>=3&&a.classList.add("hide"),ue("bShare").href="https://wa.me/?text="+encodeURIComponent(it("share",{s:e,d:t})+HM),ue("cOver").classList.remove("hide"),ue("hud").classList.add("hide"),i&&Qe("record")}function lS(){let e=+ue("bRevive").dataset.cost;if(!(se.coins<e)){se.coins-=e,qe.revives++,An(),se.coins-=qe.coins,se.coins<0&&(se.coins=0),ue("cOver").classList.add("hide"),ue("hud").classList.remove("hide"),Iu(),G.alive=!0,It="run",G.invT=2.5,yt.chaya=1.5,cr=9,Xr=0,G.lane=0;for(let t of G.seg.obs)t.s0>G.s-5&&t.s0<G.s+25&&t.type!=="pow"&&(t.hit=!0,t.m.visible=!1);G.s>G.seg.L-20&&!G.seg.choice&&(G.seg.choice=G.seg.open[0],Y0(G.seg)),Zt&&(Zt.userData.handR.add(Jt),Jt.scale.setScalar(1.25),Jt.position.set(0,-.06,.04)),Qe("chaya")}}function tm(e,t){return e==="coins"?qe?.coins||0:e==="dist"?Math.floor(G.D):e==="jump"?qe?.jumps||0:e==="slide"?qe?.slides||0:e==="turns"?qe?.turns||0:e==="chaya"?qe?.chaya||0:e==="bridge"?qe?.bridge||0:e==="total"?se.tot:e==="bus"&&qe?.bus||0}function Pu(e){let t=E0[e],i=se.mis[e]||0;return i<t.length?t[i]:null}function bu(){let e=Object.keys(E0).filter(t=>Pu(t)!=null&&!se.act.includes(t));for(;se.act.length<3&&e.length;)se.act.push(e.splice(Ht()*e.length|0,1)[0])}function im(e){for(let t of[...se.act]){let i=Pu(t);if(i==null){se.act.splice(se.act.indexOf(t),1);continue}if(tm(t)>=i){se.mis[t]=(se.mis[t]||0)+1,se.act.splice(se.act.indexOf(t),1),se.mult=Math.min(30,se.mult+1);let r=100*se.mis[t];se.coins+=r,It==="run"&&(qr(it("misDone",{n:se.mult}),"+"+r+" \u{1FA99}"),Qe("mission")),bu()}}e&&bu()}function Lu(e){return se.act.map(t=>{let i=Pu(t);if(i==null)return"";let r=e||t==="total"?tm(t):0,n=Math.min(1,r/i);return`<div class="mis"><div style="flex:1">${it("m_"+t,{n:i})}</div><div class="pb"><i style="width:${n*100}%"></i></div></div>`}).join("")}function Cs(){ue("mCoins").textContent=se.coins.toLocaleString("en-IN"),ue("mBest").textContent=se.best.toLocaleString("en-IN"),ue("mDay").textContent=(se.day.d===ba()?se.day.best:0).toLocaleString("en-IN"),ue("mMult").textContent="x"+se.mult,document.querySelectorAll(".hero").forEach(e=>e.classList.toggle("on",+e.dataset.h===se.hero)),ue("bSnd").textContent=se.music?"\u{1F50A}":"\u{1F507}"}function rm(){ue("sCoins").textContent=se.coins.toLocaleString("en-IN");let e=[["chaya","\u{1F375}","upChaya","upChayaD"],["umb","\u2602\uFE0F","upUmb","upUmbD"],["mag","\u{1F9F2}","upMag","upMagD"],["head","\u{1F680}","upHead","upHeadD"]];ue("ups").innerHTML=e.map(([t,i,r,n])=>{let a=se.up[t]||0,s=v0[a];return`<div class="up"><div class="ic">${i}</div><div class="nm">${it(r)}<small>${it(n)}</small><div class="lv">${[0,1,2,3,4].map(o=>`<i class="${o<a?"on":""}"></i>`).join("")}</div></div>${s?`<button class="btn y" data-buy="${t}" ${se.coins<s?'style="opacity:.5"':""}><span class="coin"></span>${s.toLocaleString("en-IN")}</button>`:`<span class="pill">${it("max")}</span>`}</div>`}).join(""),ue("ups").querySelectorAll("[data-buy]").forEach(t=>t.onclick=()=>{let i=t.dataset.buy,r=v0[se.up[i]||0];if(!r||se.coins<r){Qe("click");return}se.coins-=r,se.up[i]=(se.up[i]||0)+1,An(),Qe("power"),rm(),Cs()})}function nm(){It="menu",cu(),ue("cOver").classList.add("hide"),ue("cPause").classList.add("hide"),ue("hud").classList.add("hide"),ue("pad").classList.add("hide"),ue("menu").classList.remove("hide"),ji=!1,qi=!1,Su(),Cr.visible=!1,W0(),Ru(),cr=2.2,Cs(),Q0(.016,0),Ms.copy(Tt.position)}var hu=0;function cS(e){hu+=e*.25,Zt&&fs(Zt,"idle",e,0,Aa.t);let t=Mi.position;Mi.rotation.y=0,Di.position.set(t.x+1.1,0,t.z+.6),Di.rotation.y=-2.4+Math.sin(hu*3)*.2+Math.PI,Di.visible=!0,ms(Wr,e,0);let i=Math.PI+Math.sin(hu)*.5,r=innerWidth<innerHeight,n=r?5.4:4;Tt.position.set(t.x+Math.sin(i)*n,r?1.6:1.5,t.z+Math.cos(i)*n),bn.set(t.x-Tt.position.x,0,t.z-Tt.position.z).normalize(),jr.crossVectors(bn,N0),Tt.lookAt(t.x-jr.x*(r?0:1.25),r?1.3:1.05,t.z-jr.z*(r?0:1.25))}function ul(){It==="run"&&(ji=!ji,ue("cPause").classList.toggle("hide",!ji),ue("pMis").innerHTML=Lu(!0),ji?cu():lu())}Ra(ue("bPlay"),()=>{It==="menu"&&(Ar(),Qe("click"),Ts())});Ra(ue("bAgain"),()=>{It==="dead"&&(Ar(),Qe("click"),Ts())});Ra(ue("bMenu"),()=>{Qe("click"),nm()});Ra(ue("bRevive"),()=>{It==="dead"&&lS()});Ra(ue("bPause"),()=>ul());Ra(ue("bResume"),()=>ul());ue("bQuit").onclick=()=>{hS()};function hS(){ji=!1,ue("cPause").classList.add("hide"),ws("crash",""),xs=1.7}ue("bPad").onclick=()=>{se.pad=il?0:1,An(),Iu()};ue("bLang").onclick=()=>{Mn=Mn==="en"?"ml":"en";try{localStorage.setItem("nv_lang",Mn)}catch{}T0(),Cs(),Qe("click")};ue("bSnd").onclick=()=>{se.music=se.music?0:1,se.sound=se.music,An(),Ar(),su(!!se.music),ou(!!se.sound),Cs()};ue("bShop").onclick=()=>{rm(),ue("cShop").classList.remove("hide"),Qe("click")};ue("bMis").onclick=()=>{ue("misL").innerHTML=Lu(!1),ue("cMis").classList.remove("hide"),Qe("click")};document.querySelectorAll("[data-close]").forEach(e=>e.onclick=()=>e.closest(".card").classList.add("hide"));document.querySelectorAll(".hero").forEach(e=>e.onclick=()=>{se.hero=+e.dataset.h,An(),Ru(),Cs(),Qe("click")});document.addEventListener("visibilitychange",()=>{document.hidden&&It==="run"&&!ji&&ul()});su(!!se.music);ou(!!se.sound);(async()=>{T0(),bu();let e=ue("loadBar"),t=10,i=setInterval(()=>{t=Math.min(92,t+4),e.style.width=t+"%"},120);try{y0=await Promise.race([Gf("../models/"),new Promise(r=>setTimeout(()=>r(!1),9e3))])}catch{y0=!1}clearInterval(i),e.style.width="100%",QM(),Ru(),nm();try{Yr.compile(ni,Tt)}catch{}ue("load").classList.add("hide"),window.__booted=1,(location.hash==="#play"||/[?&]autoplay/.test(location.search))&&Ts(),window.__mr={P:G,SV:se,segs:En,setTS:r=>V0=r,setD:r=>vu=r,get state(){return It},startRun:Ts,act:Ir,PW:yt,run:()=>qe,die:ws},requestAnimationFrame(r=>{gu=r,K0(r)})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
