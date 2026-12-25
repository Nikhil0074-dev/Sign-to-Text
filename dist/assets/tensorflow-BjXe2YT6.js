import{N as m,a as h,c as g,i as L,o as i,s as a}from"./tensorflow-CV_vzfGJ.js";import{$ as o,E as s,F as c,T as l,d as u,rt as d,v as f,z as p}from"./tensorflow-DjTFrkG_.js";import{$t as e,At as t,Ct as n,Dt as r,Et as v,Ft as y,Gt as b,Ht as x,It as S,Jt as C,Kt as w,Lt as T,Mt as E,Nt as D,Ot as ee,Pt as te,Qt as ne,Rt as re,St as ie,Tt as ae,Ut as oe,Vt as se,Wt as ce,Xt as le,Yt as ue,Zt as de,_t as ln,bt as tt,dt,en,ft as it,gt as at,ht as ut,jt as tn,kt as ct,mt as lt,ot,pt as nt,qt as rt,st,vt as nn,wt as rn,yt as an,zt as on}from"./tensorflow-C024Y6Jz.js";import{$,J,Q,Z as sn,a as cn,et,i as un,n as dn,o as er,r as tr,s as nr,tt as j}from"./tensorflow-B_Os-VEk.js";import{c as M,d as N,f as P,m as F,p as I}from"./tensorflow-DADESxL2.js";import{t as rr}from"./tensorflow-DoK1hfQo.js";import{n as ir}from"./tensorflow-KkBMPyPQ.js";import{_,f as ar,g as R,h as z,m as B,p as or}from"./tensorflow-XOoCb6wK.js";import{S as sr,h as cr,ot as lr,p as ur,w as dr}from"./tensorflow-BOzFFyRm.js";import{D as ei,a as ti,i as ni,n as ri,o as ii,r as ai,s as oi,t as si}from"./tensorflow-Dyss3zVz.js";import{A as ci,C as li,D as ui,E as di,M as ea,O as ta,S as na,T as ra,_ as ia,a as V,b as aa,c as H,g as oa,j as sa,k as ca,nt as U,o as W,r as G,s as K,v as la,w as ua,x as da,y as eo}from"./tensorflow-CRtHks2O.js";import{i as to,r as q}from"./tensorflow-CCJS3ks-.js";import{X as no,_ as ro,v as io}from"./tensorflow-CFP9_2_p.js";import{St as k,_t as ao,ot as oo,xt as so,yt as co}from"./tensorflow-D8PNs85N.js";import{i as lo,n as uo,r as es}from"./tensorflow-bxOn6Kgr.js";import{i as ts,m as ns,p as rs,r as is}from"./tensorflow-Det5C5tM.js";import{a as as,i as os,n as ss,r as cs,t as ls}from"./tensorflow-CNdWNzGG.js";function Y(e){let{inputs:t,backend:n}=e,{x:r}=t;return n.incRef(r.dataId),{dataId:r.dataId,shape:r.shape,dtype:r.dtype}}var us={kernelName:ct,backendName:`webgl`,kernelFunc:Y},ds=`return (a < 0.) ? b * a : a;`,ec=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`,tc={kernelName:y,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{alpha:a}=r,o=n.makeTensorInfo([],`float32`,f(a,`float32`)),s=m().getBool(`WEBGL_PACK_BINARY_OPERATIONS`)?new B(ec,i.shape,o.shape):new R(ds,i.shape,o.shape),c=n.runWebGLProgram(s,[i,o],`float32`);return n.disposeIntermediateTensorInfo(o),c}},nc=`return a * b;`;function X(e){let{inputs:t,backend:n}=e,{a:r,b:i}=t,a=u(r.dtype,i.dtype),o;if(r.dtype===`complex64`){let e=n.texData.get(r.dataId),t=n.texData.get(i.dataId),a=new ar(or.REAL,r.shape,i.shape),o=new ar(or.IMAG,r.shape,i.shape),s=[{dataId:e.complexTensorInfos.real.dataId,dtype:e.complexTensorInfos.real.dtype,shape:r.shape},{dataId:e.complexTensorInfos.imag.dataId,dtype:e.complexTensorInfos.imag.dtype,shape:r.shape},{dataId:t.complexTensorInfos.real.dataId,dtype:t.complexTensorInfos.real.dtype,shape:i.shape},{dataId:t.complexTensorInfos.imag.dataId,dtype:t.complexTensorInfos.imag.dtype,shape:i.shape}],c=n.runWebGLProgram(a,s,`float32`),l=n.runWebGLProgram(o,s,`float32`),u=no({inputs:{real:c,imag:l},backend:n});return n.disposeIntermediateTensorInfo(c),n.disposeIntermediateTensorInfo(l),u}if(n.shouldExecuteOnCPU([r,i])){let e=n.texData.get(r.dataId),t=n.texData.get(i.dataId),[o,s]=sa(r.shape,i.shape,e.values,t.values,a),c=n.makeTensorInfo(s,a),l=n.texData.get(c.dataId);return l.values=o,c}return o=m().getBool(`WEBGL_PACK_BINARY_OPERATIONS`)?new B(nc,r.shape,i.shape):new R(nc,r.shape,i.shape),n.runWebGLProgram(o,[r,i],a)}var rc={kernelName:en,backendName:`webgl`,kernelFunc:X};function Z(e){let{inputs:t,backend:n}=e,{input:r}=t;return Y({inputs:{x:n.texData.get(r.dataId).complexTensorInfos.imag},backend:n})}var ic={kernelName:t,backendName:`webgl`,kernelFunc:Z},ac={kernelName:ot,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{x:r}=t,i=[...r.shape,...r.shape],a=d(r.shape),o=k({inputs:{x:r},backend:n,attrs:{shape:[a]}}),s=new oi(a),c=n.runWebGLProgram(s,[o],o.dtype),l=k({inputs:{x:c},backend:n,attrs:{shape:i}});return n.disposeIntermediateTensorInfo(o),n.disposeIntermediateTensorInfo(c),l}},oc={kernelName:st,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,filter:a}=t,{strides:o,pad:s,dilations:c}=r,l=sn(i.shape,a.shape,o,s,`NHWC`,c),u,d=new ii(l);u=n.runWebGLProgram(d,[i,a],`float32`);let f=k({inputs:{x:u},backend:n,attrs:{shape:l.outShape}});return n.disposeIntermediateTensorInfo(u),f}},sc={kernelName:dt,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{equation:o}=r,s=t,{allDims:c,summedDims:u,idDims:d}=h(o,s.length);L(c.length,d,s);let{path:f,steps:p}=i(u,d),m=p.length,v=null,y=c.length,b=[];for(let e=0;e<m;++e){for(let t of p[e]){let{permutationIndices:e,expandDims:r}=a(y,d[t]),i;g(e)?i=s[t]:(i=ao({inputs:{x:s[t]},backend:n,attrs:{perm:e}}),b.push(i));let o=i.shape.slice();for(let e=0;e<r.length;++e)o.splice(r[e],0,1);l(i.shape,o)||(i=k({inputs:{x:i},backend:n,attrs:{shape:o}}),b.push(i)),v===null?v=i:(v=X({inputs:{a:i,b:v},backend:n}),b.push(v))}e<m-1&&(f[e]>=0&&(v=co({inputs:{x:v},backend:n,attrs:{axis:f[e]-(c.length-y),keepDims:!1}}),b.push(v)),y--)}for(let e of b)e!==v&&n.disposeIntermediateTensorInfo(e);return v}},cc={kernelName:`Elu`,backendName:`webgl`,kernelFunc:H({opSnippet:`return (x >= 0.0) ? x : (exp(x) - 1.0);`,packedOpSnippet:`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`})},lc=`return (b >= 0.0) ? a : a * (b + 1.0);`,uc=`
  vec4 bGTEZero = vec4(greaterThanEqual(b, vec4(0.)));
  return (bGTEZero * a) + ((vec4(1.0) - bGTEZero) * (a * (b + vec4(1.0))));
`,dc={kernelName:it,backendName:`webgl`,kernelFunc:e=>{let{inputs:t,backend:n}=e,{dy:r,y:i}=t,a=m().getBool(`WEBGL_PACK_BINARY_OPERATIONS`)?new B(uc,r.shape,i.shape):new R(lc,r.shape,i.shape);return n.runWebGLProgram(a,[r,i],r.dtype)}},el=W({opSnippet:`return float(a == b);`,packedOpSnippet:`
  return vec4(equal(a, b));
`,dtype:`bool`,cpuKernelImpl:oa}),tl={kernelName:nt,backendName:`webgl`,kernelFunc:el},nl=`
  // Error function is calculated approximately with elementary function.
  // See "Handbook of Mathematical Functions with Formulas,
  // Graphs, and Mathematical Tables", Abramowitz and Stegun.
  float p = ${nr};
  float a1 = ${dn};
  float a2 = ${tr};
  float a3 = ${un};
  float a4 = ${cn};
  float a5 = ${er};

  float sign = sign(x);
  x = abs(x);
  float t = 1.0 / (1.0 + p * x);
  return sign * (1.0 - (((((a5*t + a4)*t) + a3)*t + a2)*t + a1)*t*exp(-x*x));
`,rl={kernelName:`Erf`,backendName:`webgl`,kernelFunc:H({opSnippet:nl})},il=V+`
  return exp(x);
`,al=H({opSnippet:il,packedOpSnippet:`
  vec4 result = exp(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,cpuKernelImpl:ia,dtype:`float32`}),ol={kernelName:`Exp`,backendName:`webgl`,kernelFunc:al};function sl(e){let{inputs:t,attrs:n,backend:r}=e,{dim:i}=n,{input:a}=t,o=a.shape.length,c=a.shape.slice(),l=i;return i<0&&(s(-(o+1)<=i,()=>`Axis must be in the interval [${-(o+1)}, ${o}]`),l=o+i+1),c.splice(l,0,1),k({inputs:{x:a},backend:r,attrs:{shape:c}})}var cl={kernelName:lt,backendName:`webgl`,kernelFunc:sl},ll=`return exp(x) - 1.0;`,ul=H({opSnippet:ll,packedOpSnippet:ll,cpuKernelImpl:la}),dl={kernelName:ut,backendName:`webgl`,kernelFunc:ul};function eu(e,t,n){let r=n.texData.get(e.dataId),i=d(e.shape),a=e.shape[e.shape.length-1],o=i/a,s=k({inputs:{x:e},backend:n,attrs:{shape:[o,a]}}),c=s.shape,l=new ti(`real`,c,t),u=new ti(`imag`,c,t),f=[{dataId:r.complexTensorInfos.real.dataId,dtype:r.complexTensorInfos.real.dtype,shape:c},{dataId:r.complexTensorInfos.imag.dataId,dtype:r.complexTensorInfos.imag.dtype,shape:c}],p=n.runWebGLProgram(l,f,`float32`),m=n.runWebGLProgram(u,f,`float32`),h=no({inputs:{real:p,imag:m},backend:n});n.disposeIntermediateTensorInfo(p),n.disposeIntermediateTensorInfo(m);let g=k({inputs:{x:h},backend:n,attrs:{shape:e.shape}});return n.disposeIntermediateTensorInfo(s),n.disposeIntermediateTensorInfo(h),g}var tu={kernelName:`FFT`,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{input:r}=t;return eu(r,!1,n)}};function nu(e){let{backend:t,attrs:n}=e,{shape:r,value:i}=n,{dtype:a}=n;if((a||=p(i))===`string`){let e=c(a,d(r));return e.fill(i),t.makeTensorInfo(r,a,e)}{let e=new ni(r,i),n=[[i]];return t.runWebGLProgram(e,[],a,n)}}var ru={kernelName:at,backendName:`webgl`,kernelFunc:nu},iu={kernelName:ln,backendName:`webgl`,kernelFunc:({inputs:e,backend:t})=>{let{image:n}=e,r=new ai(n.shape);return t.runWebGLProgram(r,[n],n.dtype)}},au=`return floor(x);`,ou=H({opSnippet:au,packedOpSnippet:au,cpuKernelImpl:eo}),su={kernelName:nn,backendName:`webgl`,kernelFunc:ou},cu=W({opSnippet:`
  float s = sign(a) * sign(b);
  int ia = round(a);
  int ib = round(b);
  if (ib != 0) {
    // Windows (D3D) wants guaranteed non-zero int division at compile-time.
    return float(idiv(ia, ib, s));
  } else {
    return NAN;
  }
`,packedOpSnippet:`
  ivec4 ia = round(a);
  ivec4 ib = round(b);
  bvec4 cond = notEqual(ib, ivec4(0));
  ivec4 result = ivec4(0);
  vec4 s = sign(a) * sign(b);

  // Windows (D3D) wants guaranteed non-zero int division at compile-time.
  if (cond[0]) {
    result[0] = idiv(ia[0], ib[0], s[0]);
  }
  if (cond[1]) {
    result[1] = idiv(ia[1], ib[1], s[1]);
  }
  if (cond[2]) {
    result[2] = idiv(ia[2], ib[2], s[2]);
  }
  if (cond[3]) {
    result[3] = idiv(ia[3], ib[3], s[3]);
  }
  return vec4(result);
`,dtype:`int32`}),lu={kernelName:an,backendName:`webgl`,kernelFunc:cu},uu=class{constructor(e){this.variableNames=[`A`];let t=ei(),[n,r]=e;this.outputShape=e,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${r}.0, ${n}.0);

        vec4 values = ${t.texture2D}(A, uv);
        float value;
        if (depth == 0) {
          value = values.r;
        } else if (depth == 1) {
          value = values.g;
        } else if (depth == 2) {
          value = values.b;
        } else if (depth == 3) {
          value = values.a;
        }

        setOutput(floor(value * 255.0 + 0.5));
      }
    `}},du=class{constructor(e){this.variableNames=[`A`],this.packedInputs=!1,this.packedOutput=!0;let t=ei(),[n,r]=e;this.outputShape=e,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];

        vec4 result = vec4(0.);

        for(int row=0; row<=1; row++) {
          for(int col=0; col<=1; col++) {
            texC = coords[1] + row;
            depth = coords[2] + col;

            vec2 uv = (vec2(texC, texR) + halfCR) /
                       vec2(${r}.0, ${n}.0);
            vec4 values = ${t.texture2D}(A, uv);
            float value;
            if (depth == 0) {
              value = values.r;
            } else if (depth == 1) {
              value = values.g;
            } else if (depth == 2) {
              value = values.b;
            } else if (depth == 3) {
              value = values.a;
            }

            result[row * 2 + col] = floor(value * 255.0 + 0.5);
          }
        }

        ${t.output} = result;
      }
    `}},ed={kernelName:tt,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{pixels:i}=t,{numChannels:a}=r,o=typeof HTMLVideoElement<`u`&&i instanceof HTMLVideoElement,s=typeof HTMLImageElement<`u`&&i instanceof HTMLImageElement,[c,l]=o?[i.videoWidth,i.videoHeight]:[i.width,i.height],u=[l,c],d=[l,c,a];if(s||o){let e=m().getBool(`CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU`);(A==null||e!==O)&&(O=e,A=document.createElement(`canvas`).getContext(`2d`,{willReadFrequently:O})),A.canvas.width=c,A.canvas.height=l,A.drawImage(i,0,0,c,l),i=A.canvas}let f=n.makeTensorInfo(u,`int32`);n.texData.get(f.dataId).usage=lr.PIXELS,n.gpgpu.uploadPixelDataToTexture(n.getTexture(f.dataId),i);let p=m().getBool(`WEBGL_PACK`)?new du(d):new uu(d),h=n.runWebGLProgram(p,[f],`int32`);return n.disposeData(f.dataId),h}},A,O=m().getBool(`CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU`),td={kernelName:ie,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,filter:a,bias:o,preluActivationWeights:s}=t,{strides:c,pad:l,dataFormat:u,dilations:d,dimRoundingMode:p,activation:h,leakyreluAlpha:g}=r,L=et(u),v=J(i.shape,a.shape,c,d,l,p,!1,L),y,b=[],x=o!=null,S=s!=null,C=h===`leakyrelu`,w=()=>{let e=[i,a],t=(e,t)=>{if(t===`NCHW`&&e.shape.length===1&&e.shape[0]!==1){let t=k({inputs:{x:e},backend:n,attrs:{shape:[e.shape[0],1,1]}});return b.push(t),t}return e};if(x&&e.push(t(o,u)),S&&e.push(t(s,u)),C){let t=n.makeTensorInfo([],`float32`,f(g,`float32`));e.push(t),b.push(t)}return e};if(v.filterHeight===1&&v.filterWidth===1&&v.dilationHeight===1&&v.dilationWidth===1&&v.strideHeight===1&&v.strideWidth===1&&(v.padInfo.type===`SAME`||v.padInfo.type===`VALID`))y=ro({x:i,filter:a,convInfo:v,backend:n,bias:o,activation:h,preluActivationWeights:s,leakyreluAlpha:g});else if(v.strideWidth<=2&&L===`channelsLast`&&m().getBool(`WEBGL_EXP_CONV`)){let e=h?K(h,!0):null,t=new rs(v,x,e,S,C),r=[[v.padInfo.top,v.padInfo.left],[v.strideHeight,v.strideWidth],[v.dilationHeight,v.dilationWidth],[v.inHeight,v.inWidth]],i=w();y=n.runWebGLProgram(t,i,`float32`,r)}else if(m().getBool(`WEBGL_CONV_IM2COL`))y=io({x:i,filter:a,convInfo:v,backend:n,bias:o,activation:h,preluActivationWeights:s,leakyreluAlpha:g});else{let e=h?K(h,!1):null,t=new ns(v,x,e,S,C),r=w();y=n.runWebGLProgram(t,r,`float32`)}let T=k({inputs:{x:y},backend:n,attrs:{shape:v.outShape}});return b.push(y),b.forEach(e=>n.disposeIntermediateTensorInfo(e)),T}},nd={kernelName:n,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,filter:a,bias:o,preluActivationWeights:c}=t,{strides:l,pad:u,dilations:d,dimRoundingMode:p,activation:h,leakyreluAlpha:g}=r,L=[],v=d;v??=[1,1],s(j(l,v),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${l} and dilations '${v}'`);let y=J(i.shape,a.shape,l,v,u,p,!0),b=m().getBool(`WEBGL_PACK_DEPTHWISECONV`)&&y.strideWidth<=2&&y.outChannels/y.inChannels===1,x=h?K(h,b):null,S=[i,a],C=o!=null,w=c!=null,T=h===`leakyrelu`,E;if(C&&S.push(o),w&&S.push(c),T){let e=n.makeTensorInfo([],`float32`,f(g,`float32`));S.push(e),L.push(e)}E=b?new is(y,C,x,w,T):new ts(y,C,x,w,T);let D=[[y.padInfo.top,y.padInfo.left],[y.strideHeight,y.strideWidth],[y.dilationHeight,y.dilationWidth],[y.inHeight,y.inWidth]],ee=n.runWebGLProgram(E,S,`float32`,D);return L.forEach(e=>n.disposeIntermediateTensorInfo(e)),ee}},rd={kernelName:rn,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{params:r,indices:i}=t,a=i.shape,o=a[a.length-1],s=d(r.shape),[c,l,u,f]=ir(r,i),p=k({inputs:{x:i},backend:n,attrs:{shape:[l,o]}}),m=k({inputs:{x:r},backend:n,attrs:{shape:[d(r.shape)/u,u]}});if(n.shouldExecuteOnCPU([r,i])||r.dtype===`string`){let e=n.readSync(i.dataId),t=n.bufferSync(r),a=aa(e,t,r.dtype,l,o,u,f,r.shape,s);return n.makeTensorInfo(c,r.dtype,a.values)}let h=new ri(o,f,[l,u],r.shape),g=n.runWebGLProgram(h,[m,p],m.dtype),L=k({inputs:{x:g},backend:n,attrs:{shape:c}});return n.disposeIntermediateTensorInfo(p),n.disposeIntermediateTensorInfo(m),n.disposeIntermediateTensorInfo(g),L}};function id(e){let{inputs:t,backend:n,attrs:r}=e,{x:i,indices:a}=t,{axis:c,batchDims:l}=r,u=o(c,i.shape)[0];if(m().get(`DEBUG`)){let e=n.readSync(a.dataId),t=i.shape[u];for(let n=0;n<e.length;++n){let r=e[n];s(r<=t-1&&r>=0,()=>`GatherV2: the index value ${r} is not in [0, ${t-1}]`)}}let f=rr(i,a,u,l),p=d(a.shape),h=[],g=k({inputs:{x:i},backend:n,attrs:{shape:[f.batchSize,f.outerSize,f.dimSize,f.sliceSize]}}),L=k({inputs:{x:a},backend:n,attrs:{shape:[f.batchSize,p/f.batchSize]}});h.push(g),h.push(L);let v=[f.batchSize,f.outerSize,p/f.batchSize,f.sliceSize];if(n.shouldExecuteOnCPU([i,a])||i.dtype===`string`){let e=n.bufferSync(L),t=n.bufferSync(g),r=da(t,e,v);return h.forEach(e=>n.disposeIntermediateTensorInfo(e)),n.makeTensorInfo(f.outputShape,r.dtype,r.values)}let y=new si(g.shape,v),b=n.runWebGLProgram(y,[g,L],g.dtype);h.push(b);let x=k({inputs:{x:b},backend:n,attrs:{shape:f.outputShape}});return h.forEach(e=>n.disposeIntermediateTensorInfo(e)),x}var ad={kernelName:ae,backendName:`webgl`,kernelFunc:id},od=W({opSnippet:`return float(a > b);`,packedOpSnippet:`
  return vec4(greaterThan(a, b));
`,cpuKernelImpl:li,dtype:`bool`}),sd={kernelName:v,backendName:`webgl`,kernelFunc:od},cd=W({opSnippet:`return float(a >= b);`,packedOpSnippet:`
  return vec4(greaterThanEqual(a, b));
`,dtype:`bool`,cpuKernelImpl:na}),ld={kernelName:r,backendName:`webgl`,kernelFunc:cd},ud={kernelName:ee,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{input:r}=t;return eu(r,!0,n)}},dd=H({opSnippet:`return float(!isnan(x) && !isinf(x));`,dtype:`bool`}),ef={kernelName:tn,backendName:`webgl`,kernelFunc:dd},tf=H({opSnippet:`return float(isinf(x));`,dtype:`bool`}),nf={kernelName:E,backendName:`webgl`,kernelFunc:tf},rf=H({opSnippet:`return float(isnan(x));`,dtype:`bool`}),af={kernelName:D,backendName:`webgl`,kernelFunc:rf},of=W({opSnippet:`return float(a < b);`,packedOpSnippet:`
  return vec4(lessThan(a, b));
`,cpuKernelImpl:ra,dtype:`bool`}),sf={kernelName:S,backendName:`webgl`,kernelFunc:of},cf=W({opSnippet:`return float(a <= b);`,packedOpSnippet:`
  return vec4(lessThanEqual(a, b));
`,cpuKernelImpl:ua,dtype:`bool`}),lf={kernelName:T,backendName:`webgl`,kernelFunc:cf},uf={kernelName:re,backendName:`webgl`,kernelFunc:function(e){let{backend:t,attrs:n}=e,{start:r,stop:i,num:a}=n,o=di(r,i,a);return t.makeTensorInfo([o.length],`float32`,o)}},df=V+`
  return x < 0.0 ? 0./0. : log(x);
`,ep={kernelName:`Log`,backendName:`webgl`,kernelFunc:H({opSnippet:df,packedOpSnippet:`
  vec4 result = log(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : (x.r < 0.0 ? 0./0. : result.r);
  result.g = isNaN.g ? x.g : (x.g < 0.0 ? 0./0. : result.g);
  result.b = isNaN.b ? x.b : (x.b < 0.0 ? 0./0. : result.b);
  result.a = isNaN.a ? x.a : (x.a < 0.0 ? 0./0. : result.a);
  return result;
`,cpuKernelImpl:ui})},tp=V+`
  return log(1.0 + x);
`,np=H({opSnippet:tp}),rp={kernelName:on,backendName:`webgl`,kernelFunc:np},ip=W({opSnippet:`return float(a >= 1.0 && b >= 1.0);`,packedOpSnippet:`
  return vec4(
    vec4(greaterThanEqual(a, vec4(1.0))) *
    vec4(greaterThanEqual(b, vec4(1.0))));
`,dtype:`bool`}),ap={kernelName:se,backendName:`webgl`,kernelFunc:ip},op=H({opSnippet:`return float(!(x >= 1.0));`}),sp={kernelName:x,backendName:`webgl`,kernelFunc:op},cp=W({opSnippet:`return float(a >= 1.0 || b >= 1.0);`,packedOpSnippet:`
  return min(
    vec4(greaterThanEqual(a, vec4(1.0))) +
    vec4(greaterThanEqual(b, vec4(1.0))),
    vec4(1.0));
`,dtype:`bool`}),lp={kernelName:oe,backendName:`webgl`,kernelFunc:cp},up={kernelName:`LRN`,backendName:`webgl`,kernelFunc:e=>{let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{depthRadius:a,bias:o,alpha:s,beta:c}=r,l=m().getBool(`WEBGL_PACK_NORMALIZATION`)?new os(i.shape,a,o,s,c):new as(i.shape,a,o,s,c);return n.runWebGLProgram(l,[i],i.dtype)}},dp={kernelName:te,backendName:`webgl`,kernelFunc:e=>{let{inputs:t,backend:n,attrs:r}=e,{x:i,y:a,dy:o}=t,{depthRadius:s,bias:c,alpha:l,beta:u}=r,d=new cs(i.shape,s,c,l,u);return n.runWebGLProgram(d,[i,a,o],i.dtype)}};function em(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{reductionIndices:a,keepDims:s}=r,c=i.shape.length,l=o(a,i.shape),u=l,f=I(u,c),p=f!=null,m=n.shouldExecuteOnCPU([i]),h=i;if(p){if(m){let e=n.texData.get(h.dataId).values,t=Array(c);for(let e=0;e<t.length;e++)t[e]=i.shape[f[e]];let r=U(e,i.shape,i.dtype,f,t);h=n.makeTensorInfo(t,i.dtype);let a=n.texData.get(h.dataId);a.values=r}else h=so(i,f,n);u=F(u.length,c)}M(`max`,u,c);let[g,L]=N(h.shape,u),v=g,y;if(s&&(v=P(g,l)),m){let e=n.texData.get(h.dataId).values,t=ta(e,d(L),v,i.dtype);y=n.makeTensorInfo(v,i.dtype);let r=n.texData.get(y.dataId);r.values=t}else y=function(e,t,n,r){let i=d(t),a=d(e.shape)/i,o=k({inputs:{x:e},attrs:{shape:[a,i]},backend:r}),s=G(o,e.dtype,`max`,r),c=k({inputs:{x:s},attrs:{shape:n},backend:r});return r.disposeIntermediateTensorInfo(o),r.disposeIntermediateTensorInfo(s),c}(h,L,v,n);return p&&n.disposeIntermediateTensorInfo(h),y}var tm={kernelName:`Max`,backendName:`webgl`,kernelFunc:em},nm=_+`
  return max(a, b);
`,rm=`
  vec4 result = vec4(max(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+z+`
  return result;
`,im=W({opSnippet:nm,packedOpSnippet:rm,cpuKernelImpl:ca}),am={kernelName:ue,backendName:`webgl`,kernelFunc:im},om={kernelName:ce,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t;dr(i,`maxPool`);let{filterSize:a,strides:o,pad:c,dimRoundingMode:u}=r;s(j(o,1),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${o} and dilations '1'`);let d=Q(i.shape,a,o,1,c,u);if(d.filterWidth===1&&d.filterHeight===1&&l(d.inShape,d.outShape))return Y({inputs:{x:i},backend:n});let f=new q(d,`max`,!1);return n.runWebGLProgram(f,[i],i.dtype)}},sm={kernelName:b,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{filterSize:a,strides:o,pad:s,dataFormat:c,dimRoundingMode:l}=r,u=$(i.shape,a,o,[1,1,1],s,l,c),d=new to(u,`max`,!1);return n.runWebGLProgram(d,[i],i.dtype)}},cm={kernelName:w,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{dy:i,input:a}=t,o=a,{filterSize:s,strides:c,pad:l,dimRoundingMode:u}=r,d=$(o.shape,s,c,[1,1,1],l,u),f=new to(d,`max`,!0),p=n.runWebGLProgram(f,[o],o.dtype),m=new ss(d),h=n.runWebGLProgram(m,[i,p],o.dtype);return n.disposeIntermediateTensorInfo(p),h}},lm={kernelName:rt,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{dy:i,input:a,output:o}=t,s=a;dr([a,o],`maxPoolGrad`);let{filterSize:c,strides:l,pad:u,dimRoundingMode:d}=r,f=Q(s.shape,c,l,1,u,d),p=new q(f,`max`,!0),m=n.runWebGLProgram(p,[s],s.dtype),h=new ls(f),g=n.runWebGLProgram(h,[i,m],s.dtype);return n.disposeIntermediateTensorInfo(m),g}},um={kernelName:C,backendName:`webgl`,kernelFunc:({inputs:e,attrs:t,backend:n})=>{let{x:r}=e,{filterSize:i,strides:a,pad:o,includeBatchInIndex:c}=t;s(r.shape.length===4,()=>`Error in maxPool: input must be rank 4 but got rank ${r.shape.length}.`);let l=[1,1];s(j(a,l),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${l}'`);let[u,d]=function(e,t,n,r){let i=new q(n,`max`,!1),a=r.runWebGLProgram(i,[e],`float32`);return i=new q(n,`max`,!0,!0,t),[a,r.runWebGLProgram(i,[e],`float32`)]}(r,c,Q(r.shape,i,a,l,o),n);return[u,d]}},dm={kernelName:le,backendName:`webgl`,kernelFunc:({inputs:e,attrs:t,backend:n})=>{let{x:r}=e,{keepDims:i,axis:a}=t,s=r.shape.length,c=o(a,r.shape),l=c,u=I(l,s),f=u!=null,p=n.shouldExecuteOnCPU([r]),m=[],h=r;if(f){if(p){let e=n.texData.get(h.dataId).values,t=Array(s);for(let e=0;e<t.length;e++)t[e]=r.shape[u[e]];let i=U(e,r.shape,r.dtype,u,t);h=n.makeTensorInfo(t,r.dtype);let a=n.texData.get(h.dataId);a.values=i}else h=so(r,u,n);m.push(h),l=F(l.length,s)}M(`sum`,l,s);let[g,L]=N(h.shape,l),v=g;i&&(v=P(g,c));let y=function(e,t,n,r){let i=d(t),a=d(e.shape)/i,o=k({inputs:{x:e},attrs:{shape:[a,i]},backend:r}),s=G(o,`float32`,`mean`,r),c=k({inputs:{x:s},attrs:{shape:n},backend:r});return r.disposeIntermediateTensorInfo(o),r.disposeIntermediateTensorInfo(s),c}(h,L,v,n);for(let e of m)n.disposeIntermediateTensorInfo(e);return y}},eh={kernelName:`Min`,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{x:i}=t,{axis:a,keepDims:s}=r,c=i.shape.length,l=o(a,i.shape),u=l,f=I(u,c),p=i;f!=null&&(p=ao({inputs:{x:i},backend:n,attrs:{perm:f}}),u=F(u.length,i.shape.length)),M(`min`,u,c);let[m,h]=N(p.shape,u),g=d(h),L=k({inputs:{x:p},backend:n,attrs:{shape:[-1,g]}}),v=G(L,L.dtype,`min`,n),y;if(s){let e=P(m,l);y=k({inputs:{x:v},backend:n,attrs:{shape:e}})}else y=k({inputs:{x:v},backend:n,attrs:{shape:m}});return n.disposeIntermediateTensorInfo(L),n.disposeIntermediateTensorInfo(v),f!=null&&n.disposeIntermediateTensorInfo(p),y}},th=_+`
  return min(a, b);
`,nh=`
  vec4 result = vec4(min(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+z+`
  return result;
`,rh=W({opSnippet:th,packedOpSnippet:nh,cpuKernelImpl:ci}),ih={kernelName:de,backendName:`webgl`,kernelFunc:rh},ah={kernelName:ne,backendName:`webgl`,kernelFunc:({inputs:e,backend:t,attrs:n})=>{let{x:r}=e,{paddings:i,mode:a}=n,o=m().getBool(`WEBGL_PACK_ARRAY_OPERATIONS`)?new es(r.shape,i,a):new lo(r.shape,i,a);return t.runWebGLProgram(o,[r],r.dtype)}},oh=`
  vec4 result = mod(a, b);
  bvec4 isNaN = equal(b, vec4(0.0));
  `+z+`
  return result;
`,sh={kernelName:`Mod`,backendName:`webgl`,kernelFunc:W({opSnippet:`if (b == 0.0) return NAN;
  return mod(a, b);`,packedOpSnippet:oh})},ch={kernelName:e,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n,attrs:r}=e,{logits:i}=t,{numSamples:a,seed:o,normalized:s}=r,c=s?i:oo({inputs:{logits:i},backend:n,attrs:{dim:i.shape.length-1}}),l=c.shape[0],u=c.shape[1],d=new uo(l,u,a),f=[[o]],p=n.runWebGLProgram(d,[c],`int32`,f);return s||n.disposeIntermediateTensorInfo(c),p}},lh=cr+`
  return -x;
`,uh={kernelName:`Neg`,backendName:`webgl`,kernelFunc:function(e){let{inputs:t,backend:n}=e,{x:r}=t,i;if(n.shouldExecuteOnCPU([r])){let e=n.texData.get(r.dataId),[t,i]=ea(e.values,r.shape,r.dtype);return n.makeTensorInfo(i,r.dtype,t)}return i=m().getBool(`WEBGL_PACK_UNARY_OPERATIONS`)?new ur(r.shape,`
  vec4 result = -x;
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`):new sr(r.shape,lh),n.runWebGLProgram(i,[r],r.dtype)}};export{sc as $,ld as A,iu as B,uf as C,nf as D,af as E,nd as F,sl as G,ru as H,td as I,ol as J,cl as K,ed as L,id as M,ad as N,ef as O,rd as P,cc as Q,lu as R,ep as S,sf as T,tu as U,nu as V,dl as W,tl as X,rl as Y,dc as Z,up as _,ih as a,rc as at,ap as b,um as c,tc as ct,sm as d,oc as et,om as f,dp as g,tm as h,ah as i,X as it,sd as j,ud as k,lm as l,Y as lt,em as m,ch as n,Z as nt,eh as o,ds as ot,am as p,al as q,sh as r,ic as rt,dm as s,ec as st,uh as t,ac as tt,cm as u,us as ut,lp as v,lf as w,rp as x,sp as y,su as z};