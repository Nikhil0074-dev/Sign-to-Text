import{H as e}from"./tensorflow-DjTFrkG_.js";import"./tensorflow-C024Y6Jz.js";import{E as t}from"./tensorflow-Dyss3zVz.js";import{b}from"./tensorflow-Cgj5Oihq.js";import{o as r}from"./tensorflow-CCJS3ks-.js";var i=class{constructor(e,b,r,i=!1,a=!1,o=!1,s=null,c=!1,l=!1){this.variableNames=[`matrixA`,`matrixB`],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=r,this.enableShapeUniforms=t(this.outputShape.length);let u=i?e[1]:e[2],d=Math.ceil(u/2),f=i?`i * 2, rc.y`:`rc.y, i * 2`,p=a?`rc.z, i * 2`:`i * 2, rc.z`,m=i?[`a.xxyy`,`a.zzww`]:[`a.xxzz`,`a.yyww`],h=a?[`b.xzxz`,`b.ywyw`]:[`b.xyxy`,`b.zwzw`],g=``,_=``;s&&(g=c?`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${s}
        }`:l?`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${s}
        }`:`vec4 activation(vec4 x) {
          ${s}
        }`,_=`result = activation(result);`);let v=o?`result += getBiasAtOutCoords();`:``;o&&this.variableNames.push(`bias`),c&&this.variableNames.push(`preluActivationWeights`),l&&this.variableNames.push(`leakyreluAlpha`);let y=`rc.x`,n=`rc.x`;e[0]<b[0]?y=`imod(rc.x, ${e[0]})`:b[0]<e[0]&&(n=`imod(rc.x, ${b[0]})`),this.userCode=`
      ${g}
      // Don't use uniform for sharedDimensionPacked for performance.
      const float sharedDimension = ${d}.0;

      vec4 dot2x2ARowBCol(ivec3 rc) {
        vec4 result = vec4(0);
        int batchA = ${y};
        int batchB = ${n};
        for (int i = 0; i < ${d}; i++) {
          vec4 a = getMatrixA(batchA, ${f});
          vec4 b = getMatrixB(batchB, ${p});

          // These swizzled products need to be separately added.
          // See: https://github.com/tensorflow/tfjs/issues/1735
          result += (${m[0]} * ${h[0]});
          result += (${m[1]} * ${h[1]});
        }
        return result;
      }

      void main() {
        ivec3 rc = getOutputCoords();
        vec4 result = dot2x2ARowBCol(rc);

        ${v}

        ${_}

        setOutput(result);
      }
    `}},a=class{constructor(t,b){this.variableNames=[`x`];let{windowSize:r,batchSize:i,inSize:a,outSize:o}=t;this.outputShape=[i,o];let s=Math.floor(r/4)*4,c=r%4,l=`sumValue += dot(values, ones);`;if(b!=null){let t=1/b;l=`sumValue += dot(values * ${e(t)?t.toPrecision(2):t}, ones);`}let u=``;a%r>0&&(u=`
        if (inIdx < 0 || inIdx >= ${a}) {
          return 0.0;
        }
      `),this.userCode=`
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${u}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${r};

        float sumValue = 0.0;

        for (int i = 0; i < ${s}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${l}
        }

        int inIdx = inOffset + ${s};
        if (${c===1}) {
          vec4 values = vec4(getValue(batch, inIdx), 0.0, 0.0, 0.0);

          ${l}
        } else if (${c===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1), 0.0, 0.0);

          ${l}
        } else if (${c===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2), 0.0);

          ${l}
        }
        setOutput(sumValue);
      }
    `}},o=class{constructor(e,t,r){this.variableNames=[`x`],this.outputShape=t.map((t,b)=>t[0]+e[b]+t[1]);let i=e.length,a=b(i),o=t.map(e=>e[0]).join(`,`),s=t.map((t,b)=>t[0]+e[b]).join(`,`),c=[`coords[0]`,`coords[1]`,`coords[2]`,`coords[3]`].slice(0,i),l=r===`reflect`?0:1;this.userCode=i===1?`
        int start = ${o};
        int end = ${s};

        void main() {
          int outC = getOutputCoords();
          if (outC < start) {
            outC = start * 2 - outC - ${l};
          } else if(outC >= end) {
            outC = (end - 1) * 2 - outC + ${l};
          }
          setOutput(getX(outC - start));
        }
      `:`
      ${a} start = ${a}(${o});
      ${a} end = ${a}(${s});

      void main() {
        ${a} outC = getOutputCoords();
        for (int i = 0; i < ${i}; i++) {
          if (outC[i] < start[i]) {
            outC[i] = start[i] * 2 - outC[i] - ${l};
          } else if(outC[i] >= end[i]) {
            outC[i] = (end[i] - 1) * 2 - outC[i] + ${l};
          }
        }
        ${a} coords = outC - start;
        setOutput(getX(${c}));
      }
    `}},s=class{constructor(e,t,i){this.variableNames=[`x`],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t.map((t,b)=>t[0]+e[b]+t[1]);let a=e.length,o=b(a),s=t.map(e=>e[0]).join(`,`),c=t.map((t,b)=>t[0]+e[b]).join(`,`),l=r(`rc`,a),u=r(`source`,a),d=`${l[a-1]} < ${this.outputShape[a-1]}`,f=a===1?`source`:`vec2(${u.slice(-2).join()})`,p=i===`reflect`?0:1,m=``;if(a===1){let e=`
        ${o} source = rc;
        if (source < start) {
          source = start * 2 - source - ${p};
        } else if (source >= end) {
          source = (end - 1) * 2 - source + ${p};
        }
        source -= start;
      `;m=`
        ${o} rc = outputLoc;
        ${e}
        result[0] = getChannel(getX(${u.join()}), ${f});
        ${l[a-1]} += 1;
        if(${d}) {
          ${e}
          result[1] = getChannel(getX(${u.join()}), ${f});
        }
      `}else{let e=`
        ${o} source = rc;
        ${o} lt = ${o}(lessThan(source, start));
        ${o} gte = ${o}(greaterThanEqual(source, end));
        ${o} orig = 1 - (lt + gte);
        source = orig * source +
                lt * (start * 2 - source - ${p}) +
                gte * ((end - 1) * 2 - source + ${p});
        source -= start;
      `;m=`
        ${o} rc = outputLoc;
        ${e}
        result[0] = getChannel(getX(${u.join()}), ${f});
        ${l[a-1]} += 1;
        if(${d}) {
          ${e}
          result[1] = getChannel(getX(${u.join()}), ${f});
        }
        rc = outputLoc;
        ${l[a-2]} += 1;
        if(${l[a-2]} < ${this.outputShape[a-2]}) {
          ${e}
          result[2] = getChannel(getX(${u.join()}), ${f});
          ${l[a-1]} += 1;
          if(${d}) {
            ${e}
            result[3] = getChannel(getX(${u.join()}), ${f});
          }
        }
      `}this.userCode=`
      const ${o} start = ${o}(${s});
      const ${o} end = ${o}(${c});

      void main() {
        ${o} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${m}
        setOutput(result);
      }
    `}},c=class{constructor(e,t,b){this.variableNames=[`probs`],this.customUniforms=[{name:`seed`,type:`float`}],this.outputShape=[e,b],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];

        float r = random(seed);
        float cdf = 0.0;

        for (int i = 0; i < ${t-1}; i++) {
          cdf += getProbs(batch, i);

          if (r < cdf) {
            setOutput(float(i));
            return;
          }
        }

        // If no other event happened, last event happened.
        setOutput(float(${t-1}));
      }
    `}},l=class{constructor(e,t,b,r){this.variableNames=[`indices`],this.outputShape=[e,t],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int index = round(getIndices(coords.x));
        setOutput(mix(float(${r}), float(${b}),
                      float(index == coords.y)));
      }
    `}};export{a,o as i,c as n,i as o,s as r,l as t};