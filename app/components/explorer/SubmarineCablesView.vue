<script setup>
defineProps({ v: { type: Object, required: true } });
</script>
<template>
  <div
    style="
      min-height: 900px;
      padding: 8px;
      box-sizing: border-box;
      background: #0b0c0e;
      color: #eef0f2;
      color-scheme: dark;
      font-family: &quot;Instrument Sans&quot;, &quot;Segoe UI&quot;, system-ui, sans-serif;
      font-size: 16px;
      line-height: 1.5;
      display: flex;
      flex-direction: column;
      gap: 8px;
    "
  >
    <ExplorerMapHeader :v="v" />
    <div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: stretch">
      <div style="flex: 0 1 316px; display: flex; gap: 8px">
        <ExplorerPlayerNav :v="v" />
        <ExplorerLibrary :v="v" />
      </div>
      <main style="flex: 1000 1 600px; min-width: 0; display: flex; flex-direction: column; gap: 8px">
        <div style="display: flex; flex-wrap: wrap; gap: 8px">
          <section
            aria-label="Scene"
            style="flex: 1000 1 600px; min-width: 0; background: #131417; border-radius: 12px; overflow: hidden"
          >
            <div
              style="
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                gap: 8px 16px;
                min-height: 64px;
                box-sizing: border-box;
                padding: 8px 12px 8px 20px;
                border-bottom: 1px solid #24272c;
              "
            >
              <div style="flex: none; min-width: 80px">
                <div
                  style="
                    font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                    font-size: 22px;
                    line-height: 26px;
                    font-weight: 500;
                    white-space: nowrap;
                  "
                >
                  25<span style="font-size: 14px; color: #8a909a"> mm</span>
                </div>
                <div style="font-size: 13px; line-height: 16px; color: #8a909a">Width</div>
              </div>
              <div style="flex: none; min-width: 100px">
                <div
                  style="
                    font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                    font-size: 22px;
                    line-height: 26px;
                    font-weight: 500;
                    white-space: nowrap;
                  "
                >
                  1.4<span style="font-size: 14px; color: #8a909a"> t</span>
                </div>
                <div style="font-size: 13px; line-height: 16px; color: #8a909a">Per kilometre</div>
              </div>
              <div style="flex: none; min-width: 160px">
                <div
                  style="
                    font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                    font-size: 22px;
                    line-height: 26px;
                    font-weight: 500;
                    white-space: nowrap;
                  "
                >
                  ~200<span style="font-size: 14px; color: #8a909a" />
                </div>
                <div style="font-size: 13px; line-height: 16px; color: #8a909a">Faults a year, worldwide</div>
              </div>
              <div style="flex: none; min-width: 100px">
                <div
                  style="
                    font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                    font-size: 22px;
                    line-height: 26px;
                    font-weight: 500;
                    white-space: nowrap;
                  "
                >
                  {{ v.peeled }}/5<span style="font-size: 14px; color: #8a909a" />
                </div>
                <div style="font-size: 13px; line-height: 16px; color: #8a909a">Layers peeled</div>
              </div>
            </div>
            <div style="position: relative; height: 510px; overflow: hidden">
              <div style="position: absolute; left: 50%; top: 0; width: 784px; height: 536px; margin-left: -392px">
                <template v-if="v.n3"
                  ><svg
                    aria-hidden="true"
                    width="230"
                    height="190"
                    viewBox="544 117 230 190"
                    style="
                      position: absolute;
                      left: 544px;
                      top: 117px;
                      width: 230px;
                      height: 190px;
                      fill: none;
                      stroke-linecap: round;
                    "
                  >
                    <path d="M545 184C635 184 672 131.5 756 131.5" stroke="#08090a" stroke-width="9" />
                    <path d="M545 184C635 184 672 131.5 756 131.5" stroke="#4a8df0" stroke-width="6" />
                    <path
                      d="M545 184C635 184 672 131.5 756 131.5"
                      stroke="#fff6c2"
                      stroke-width="6"
                      stroke-dasharray="22 400"
                      :stroke-dashoffset="v.g0"
                      :opacity="v.lit"
                    />
                    <path d="M545 192C635 192 672 154.5 756 154.5" stroke="#08090a" stroke-width="9" />
                    <path d="M545 192C635 192 672 154.5 756 154.5" stroke="#f0923a" stroke-width="6" />
                    <path
                      d="M545 192C635 192 672 154.5 756 154.5"
                      stroke="#fff6c2"
                      stroke-width="6"
                      stroke-dasharray="22 400"
                      :stroke-dashoffset="v.g1"
                      :opacity="v.lit"
                    />
                    <path d="M545 200C635 200 672 177.5 756 177.5" stroke="#08090a" stroke-width="9" />
                    <path d="M545 200C635 200 672 177.5 756 177.5" stroke="#45b36e" stroke-width="6" />
                    <path
                      d="M545 200C635 200 672 177.5 756 177.5"
                      stroke="#fff6c2"
                      stroke-width="6"
                      stroke-dasharray="22 400"
                      :stroke-dashoffset="v.g2"
                      :opacity="v.lit"
                    />
                    <path d="M545 208C635 208 672 200.5 756 200.5" stroke="#08090a" stroke-width="9" />
                    <path d="M545 208C635 208 672 200.5 756 200.5" stroke="#a3714e" stroke-width="6" />
                    <path
                      d="M545 208C635 208 672 200.5 756 200.5"
                      stroke="#fff6c2"
                      stroke-width="6"
                      stroke-dasharray="22 400"
                      :stroke-dashoffset="v.g3"
                      :opacity="v.lit"
                    />
                    <path d="M545 216C635 216 672 223.5 756 223.5" stroke="#08090a" stroke-width="9" />
                    <path d="M545 216C635 216 672 223.5 756 223.5" stroke="#9aa4b0" stroke-width="6" />
                    <path
                      d="M545 216C635 216 672 223.5 756 223.5"
                      stroke="#fff6c2"
                      stroke-width="6"
                      stroke-dasharray="22 400"
                      :stroke-dashoffset="v.g4"
                      :opacity="v.lit"
                    />
                    <path d="M545 224C635 224 672 246.5 756 246.5" stroke="#08090a" stroke-width="9" />
                    <path d="M545 224C635 224 672 246.5 756 246.5" stroke="#ffffff" stroke-width="6" />
                    <path
                      d="M545 224C635 224 672 246.5 756 246.5"
                      stroke="#fff6c2"
                      stroke-width="6"
                      stroke-dasharray="22 400"
                      :stroke-dashoffset="v.g5"
                      :opacity="v.lit"
                    />
                    <path d="M545 232C635 232 672 269.5 756 269.5" stroke="#08090a" stroke-width="9" />
                    <path d="M545 232C635 232 672 269.5 756 269.5" stroke="#e2574c" stroke-width="6" />
                    <path
                      d="M545 232C635 232 672 269.5 756 269.5"
                      stroke="#fff6c2"
                      stroke-width="6"
                      stroke-dasharray="22 400"
                      :stroke-dashoffset="v.g6"
                      :opacity="v.lit"
                    />
                    <path d="M545 240C635 240 672 292.5 756 292.5" stroke="#08090a" stroke-width="9" />
                    <path d="M545 240C635 240 672 292.5 756 292.5" stroke="#565d69" stroke-width="6" />
                    <path
                      d="M545 240C635 240 672 292.5 756 292.5"
                      stroke="#fff6c2"
                      stroke-width="6"
                      stroke-dasharray="22 400"
                      :stroke-dashoffset="v.g7"
                      :opacity="v.lit"
                    /></svg
                ></template>
                <div
                  :style="`position: absolute; left: -40px; top: 168px; width: ${v.e3}; height: 88px; background: linear-gradient(rgba(255,255,255,.34), rgba(255,255,255,.06) 30%, rgba(0,0,0,.05) 52%, rgba(0,0,0,.55)); background-color: #e2d7a6; transition: width .9s cubic-bezier(.22,1,.36,1)`"
                >
                  <div
                    style="
                      position: absolute;
                      right: -11px;
                      top: 0;
                      width: 22px;
                      height: 88px;
                      border-radius: 50%;
                      background: linear-gradient(120deg, #f6f0d4, #b1ad99);
                    "
                  />
                </div>
                <div
                  :style="`position: absolute; left: -40px; top: 150px; width: ${v.e2}; height: 124px; background: linear-gradient(rgba(255,255,255,.34), rgba(255,255,255,.06) 30%, rgba(0,0,0,.05) 52%, rgba(0,0,0,.55)); background-color: #d08345; transition: width .9s cubic-bezier(.22,1,.36,1)`"
                >
                  <div
                    style="
                      position: absolute;
                      right: -16px;
                      top: 0;
                      width: 32px;
                      height: 124px;
                      border-radius: 50%;
                      background: linear-gradient(120deg, #eba974, #a97a54);
                    "
                  />
                </div>
                <div
                  :style="`position: absolute; left: -40px; top: 124px; width: ${v.e1}; height: 176px; background: linear-gradient(rgba(255,255,255,.34), rgba(255,255,255,.06) 30%, rgba(0,0,0,.05) 52%, rgba(0,0,0,.55)), repeating-linear-gradient(172deg, #d3d8df 0 9px, #878e9a 9px 11px); background-color: #b9bfc4; transition: width .9s cubic-bezier(.22,1,.36,1)`"
                >
                  <div
                    style="
                      position: absolute;
                      right: -23px;
                      top: 0;
                      width: 46px;
                      height: 176px;
                      border-radius: 50%;
                      background: linear-gradient(120deg, #e3e6ea, #a3a6a8);
                    "
                  />
                </div>
                <div
                  :style="`position: absolute; left: -40px; top: 100px; width: ${v.e0}; height: 224px; background: linear-gradient(rgba(255,255,255,.34), rgba(255,255,255,.06) 30%, rgba(0,0,0,.05) 52%, rgba(0,0,0,.55)); background-color: #24272c; transition: width .9s cubic-bezier(.22,1,.36,1)`"
                >
                  <div
                    style="
                      position: absolute;
                      right: -29px;
                      top: 0;
                      width: 58px;
                      height: 224px;
                      border-radius: 50%;
                      background: linear-gradient(120deg, #3a3f48, #2a2d34);
                    "
                  />
                </div>
                <template v-if="v.n0"
                  ><div
                    aria-hidden="true"
                    style="position: absolute; left: 100px; top: 64px; width: 1px; height: 30px; background: #8a909a"
                  />
                  <div
                    style="
                      position: absolute;
                      left: 40px;
                      top: 40px;
                      width: 121px;
                      text-align: center;
                      font-size: 15px;
                      line-height: 20px;
                      font-weight: 600;
                    "
                  >
                    Plastic
                  </div></template
                >
                <template v-if="v.n1"
                  ><div
                    aria-hidden="true"
                    style="position: absolute; left: 250px; top: 64px; width: 1px; height: 54px; background: #8a909a"
                  />
                  <div
                    style="
                      position: absolute;
                      left: 190px;
                      top: 40px;
                      width: 121px;
                      text-align: center;
                      font-size: 15px;
                      line-height: 20px;
                      font-weight: 600;
                    "
                  >
                    Steel
                  </div></template
                >
                <template v-if="v.n2"
                  ><div
                    aria-hidden="true"
                    style="position: absolute; left: 388px; top: 64px; width: 1px; height: 80px; background: #8a909a"
                  />
                  <div
                    style="
                      position: absolute;
                      left: 328px;
                      top: 40px;
                      width: 121px;
                      text-align: center;
                      font-size: 15px;
                      line-height: 20px;
                      font-weight: 600;
                    "
                  >
                    Copper
                  </div></template
                >
                <template v-if="v.n3"
                  ><div
                    aria-hidden="true"
                    style="position: absolute; left: 502px; top: 64px; width: 1px; height: 98px; background: #8a909a"
                  />
                  <div
                    style="
                      position: absolute;
                      left: 442px;
                      top: 40px;
                      width: 121px;
                      text-align: center;
                      font-size: 15px;
                      line-height: 20px;
                      font-weight: 600;
                    "
                  >
                    Gel
                  </div></template
                >
                <template v-if="v.n3"
                  ><div
                    aria-hidden="true"
                    style="position: absolute; left: 690px; top: 64px; width: 1px; height: 60px; background: #8a909a"
                  />
                  <div
                    style="
                      position: absolute;
                      left: 630px;
                      top: 40px;
                      width: 121px;
                      text-align: center;
                      font-size: 15px;
                      line-height: 20px;
                      font-weight: 600;
                    "
                  >
                    Glass
                  </div></template
                >
                <template v-if="v.s0"
                  ><div
                    aria-hidden="true"
                    style="
                      position: absolute;
                      left: 716px;
                      top: 100px;
                      width: 14px;
                      height: 224px;
                      box-sizing: border-box;
                      border: 1px solid #eef0f2;
                      border-left: 0;
                    "
                  />
                  <div
                    style="
                      position: absolute;
                      left: 640px;
                      top: 334px;
                      width: 130px;
                      text-align: right;
                      font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                      font-size: 16px;
                    "
                  >
                    25 mm
                  </div></template
                >
              </div>
              <div style="position: absolute; left: 24px; right: 24px; bottom: 24px">
                <template v-if="v.s0"
                  ><p
                    style="
                      margin: 0;
                      text-align: center;
                      font-size: 26px;
                      line-height: 32px;
                      font-weight: 600;
                      letter-spacing: -0.01em;
                      text-wrap: balance;
                    "
                  >
                    As wide as a garden hose
                  </p></template
                ><template v-if="v.s1"
                  ><p
                    style="
                      margin: 0;
                      text-align: center;
                      font-size: 26px;
                      line-height: 32px;
                      font-weight: 600;
                      letter-spacing: -0.01em;
                      text-wrap: balance;
                    "
                  >
                    Plastic keeps the sea out
                  </p></template
                ><template v-if="v.s2"
                  ><p
                    style="
                      margin: 0;
                      text-align: center;
                      font-size: 26px;
                      line-height: 32px;
                      font-weight: 600;
                      letter-spacing: -0.01em;
                      text-wrap: balance;
                    "
                  >
                    Steel takes the strain
                  </p></template
                ><template v-if="v.s3"
                  ><p
                    style="
                      margin: 0;
                      text-align: center;
                      font-size: 26px;
                      line-height: 32px;
                      font-weight: 600;
                      letter-spacing: -0.01em;
                      text-wrap: balance;
                    "
                  >
                    Copper carries the power
                  </p></template
                ><template v-if="v.s4"
                  ><p
                    style="
                      margin: 0;
                      text-align: center;
                      font-size: 26px;
                      line-height: 32px;
                      font-weight: 600;
                      letter-spacing: -0.01em;
                      text-wrap: balance;
                    "
                  >
                    Gel cushions the glass
                  </p></template
                ><template v-if="v.s5"
                  ><p
                    style="
                      margin: 0;
                      text-align: center;
                      font-size: 26px;
                      line-height: 32px;
                      font-weight: 600;
                      letter-spacing: -0.01em;
                      text-wrap: balance;
                    "
                  >
                    Glass carries every message
                  </p></template
                >
              </div>
            </div>
          </section>
          <section
            aria-label="Layers"
            style="
              flex: 1 0 300px;
              box-sizing: border-box;
              background: #131417;
              border-radius: 12px;
              padding: 12px 16px;
              display: flex;
              flex-direction: column;
            "
          >
            <h2 style="margin: 0; font-size: 20px; line-height: 40px; font-weight: 600">Sea cable</h2>
            <p style="margin: 2px 0 0; font-size: 14px; line-height: 20px; color: #b3b8c0">Deep-sea section</p>
            <div style="position: relative; height: 282px; margin-top: 14px">
              <button
                type="button"
                :style="`position: absolute; left: 0; top: 200px; width: 100%; height: 50px; z-index: 1; text-align: left; transform: translateX(${v.lx0}); transition: transform .2s cubic-bezier(.22,1,.36,1)`"
                @click="v.go1"
              >
                <svg
                  aria-hidden="true"
                  width="132"
                  height="82"
                  viewBox="0 0 132 82"
                  style="position: absolute; left: 0; top: -14px; width: 132px; height: 82px; pointer-events: none"
                >
                  <path d="M66 1 131 33.500 66 66 1 33.500z" :fill="v.lt0" />
                  <path d="M1 33.500 66 66v15L1 48.500z" :fill="v.ll0" />
                  <path d="M131 33.500 66 66v15l65-32.500z" :fill="v.lr0" /></svg
                ><span
                  :style="`position: absolute; left: 142px; right: 0; top: 2px; font-size: 15px; line-height: 20px; font-weight: 600; color: ${v.lb0}`"
                  >Plastic</span
                ><span
                  style="
                    position: absolute;
                    left: 142px;
                    right: 0;
                    top: 22px;
                    font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                    font-size: 12px;
                    line-height: 16px;
                    color: #8a909a;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                  "
                  >Polyethylene</span
                ></button
              ><button
                type="button"
                :style="`position: absolute; left: 0; top: 150px; width: 100%; height: 50px; z-index: 2; text-align: left; transform: translateX(${v.lx1}); transition: transform .2s cubic-bezier(.22,1,.36,1)`"
                @click="v.go2"
              >
                <svg
                  aria-hidden="true"
                  width="132"
                  height="82"
                  viewBox="0 0 132 82"
                  style="position: absolute; left: 0; top: -14px; width: 132px; height: 82px; pointer-events: none"
                >
                  <path d="M66 1 131 33.500 66 66 1 33.500z" :fill="v.lt1" />
                  <path d="M1 33.500 66 66v15L1 48.500z" :fill="v.ll1" />
                  <path d="M131 33.500 66 66v15l65-32.500z" :fill="v.lr1" /></svg
                ><span
                  :style="`position: absolute; left: 142px; right: 0; top: 2px; font-size: 15px; line-height: 20px; font-weight: 600; color: ${v.lb1}`"
                  >Steel</span
                ><span
                  style="
                    position: absolute;
                    left: 142px;
                    right: 0;
                    top: 22px;
                    font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                    font-size: 12px;
                    line-height: 16px;
                    color: #8a909a;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                  "
                  >Wires</span
                ></button
              ><button
                type="button"
                :style="`position: absolute; left: 0; top: 100px; width: 100%; height: 50px; z-index: 3; text-align: left; transform: translateX(${v.lx2}); transition: transform .2s cubic-bezier(.22,1,.36,1)`"
                @click="v.go3"
              >
                <svg
                  aria-hidden="true"
                  width="132"
                  height="82"
                  viewBox="0 0 132 82"
                  style="position: absolute; left: 0; top: -14px; width: 132px; height: 82px; pointer-events: none"
                >
                  <path d="M66 1 131 33.500 66 66 1 33.500z" :fill="v.lt2" />
                  <path d="M1 33.500 66 66v15L1 48.500z" :fill="v.ll2" />
                  <path d="M131 33.500 66 66v15l65-32.500z" :fill="v.lr2" /></svg
                ><span
                  :style="`position: absolute; left: 142px; right: 0; top: 2px; font-size: 15px; line-height: 20px; font-weight: 600; color: ${v.lb2}`"
                  >Copper</span
                ><span
                  style="
                    position: absolute;
                    left: 142px;
                    right: 0;
                    top: 22px;
                    font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                    font-size: 12px;
                    line-height: 16px;
                    color: #8a909a;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                  "
                  >Tube</span
                ></button
              ><button
                type="button"
                :style="`position: absolute; left: 0; top: 50px; width: 100%; height: 50px; z-index: 4; text-align: left; transform: translateX(${v.lx3}); transition: transform .2s cubic-bezier(.22,1,.36,1)`"
                @click="v.go4"
              >
                <svg
                  aria-hidden="true"
                  width="132"
                  height="82"
                  viewBox="0 0 132 82"
                  style="position: absolute; left: 0; top: -14px; width: 132px; height: 82px; pointer-events: none"
                >
                  <path d="M66 1 131 33.500 66 66 1 33.500z" :fill="v.lt3" />
                  <path d="M1 33.500 66 66v15L1 48.500z" :fill="v.ll3" />
                  <path d="M131 33.500 66 66v15l65-32.500z" :fill="v.lr3" /></svg
                ><span
                  :style="`position: absolute; left: 142px; right: 0; top: 2px; font-size: 15px; line-height: 20px; font-weight: 600; color: ${v.lb3}`"
                  >Gel</span
                ><span
                  style="
                    position: absolute;
                    left: 142px;
                    right: 0;
                    top: 22px;
                    font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                    font-size: 12px;
                    line-height: 16px;
                    color: #8a909a;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                  "
                  >Petroleum jelly</span
                ></button
              ><button
                type="button"
                :style="`position: absolute; left: 0; top: 0px; width: 100%; height: 50px; z-index: 5; text-align: left; transform: translateX(${v.lx4}); transition: transform .2s cubic-bezier(.22,1,.36,1)`"
                @click="v.go5"
              >
                <svg
                  aria-hidden="true"
                  width="132"
                  height="82"
                  viewBox="0 0 132 82"
                  style="position: absolute; left: 0; top: -14px; width: 132px; height: 82px; pointer-events: none"
                >
                  <path d="M66 1 131 33.500 66 66 1 33.500z" :fill="v.lt4" />
                  <path d="M1 33.500 66 66v15L1 48.500z" :fill="v.ll4" />
                  <path d="M131 33.500 66 66v15l65-32.500z" :fill="v.lr4" /></svg
                ><span
                  :style="`position: absolute; left: 142px; right: 0; top: 2px; font-size: 15px; line-height: 20px; font-weight: 600; color: ${v.lb4}`"
                  >Glass</span
                ><span
                  style="
                    position: absolute;
                    left: 142px;
                    right: 0;
                    top: 22px;
                    font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                    font-size: 12px;
                    line-height: 16px;
                    color: #8a909a;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                  "
                  >Thin as a hair</span
                >
              </button>
            </div>
            <template v-if="v.s0"
              ><dl style="margin: 0; border-top: 1px solid #24272c; padding-top: 8px">
                <div
                  style="
                    display: flex;
                    justify-content: space-between;
                    gap: 12px;
                    padding: 4px 0;
                    font-size: 14px;
                    line-height: 20px;
                  "
                >
                  <dt style="color: #8a909a">Width</dt>
                  <dd style="margin: 0; text-align: right">About 25 mm</dd>
                </div>
                <div
                  style="
                    display: flex;
                    justify-content: space-between;
                    gap: 12px;
                    padding: 4px 0;
                    font-size: 14px;
                    line-height: 20px;
                  "
                >
                  <dt style="color: #8a909a">Weight</dt>
                  <dd style="margin: 0; text-align: right">1.4 t per km</dd>
                </div>
              </dl></template
            ><template v-if="v.s1"
              ><dl style="margin: 0; border-top: 1px solid #24272c; padding-top: 8px">
                <div
                  style="
                    display: flex;
                    justify-content: space-between;
                    gap: 12px;
                    padding: 4px 0;
                    font-size: 14px;
                    line-height: 20px;
                  "
                >
                  <dt style="color: #8a909a">Made of</dt>
                  <dd style="margin: 0; text-align: right">Polyethylene</dd>
                </div>
              </dl></template
            ><template v-if="v.s2"
              ><dl style="margin: 0; border-top: 1px solid #24272c; padding-top: 8px">
                <div
                  style="
                    display: flex;
                    justify-content: space-between;
                    gap: 12px;
                    padding: 4px 0;
                    font-size: 14px;
                    line-height: 20px;
                  "
                >
                  <dt style="color: #8a909a">Made of</dt>
                  <dd style="margin: 0; text-align: right">Steel wire</dd>
                </div>
                <div
                  style="
                    display: flex;
                    justify-content: space-between;
                    gap: 12px;
                    padding: 4px 0;
                    font-size: 14px;
                    line-height: 20px;
                  "
                >
                  <dt style="color: #8a909a">Main threat</dt>
                  <dd style="margin: 0; text-align: right">Fishing, anchors</dd>
                </div>
              </dl></template
            ><template v-if="v.s3"
              ><dl style="margin: 0; border-top: 1px solid #24272c; padding-top: 8px">
                <div
                  style="
                    display: flex;
                    justify-content: space-between;
                    gap: 12px;
                    padding: 4px 0;
                    font-size: 14px;
                    line-height: 20px;
                  "
                >
                  <dt style="color: #8a909a">Made of</dt>
                  <dd style="margin: 0; text-align: right">Copper or aluminium</dd>
                </div>
                <div
                  style="
                    display: flex;
                    justify-content: space-between;
                    gap: 12px;
                    padding: 4px 0;
                    font-size: 14px;
                    line-height: 20px;
                  "
                >
                  <dt style="color: #8a909a">Powers</dt>
                  <dd style="margin: 0; text-align: right">Repeaters</dd>
                </div>
              </dl></template
            ><template v-if="v.s4"
              ><dl style="margin: 0; border-top: 1px solid #24272c; padding-top: 8px">
                <div
                  style="
                    display: flex;
                    justify-content: space-between;
                    gap: 12px;
                    padding: 4px 0;
                    font-size: 14px;
                    line-height: 20px;
                  "
                >
                  <dt style="color: #8a909a">Made of</dt>
                  <dd style="margin: 0; text-align: right">Petroleum jelly</dd>
                </div>
              </dl></template
            ><template v-if="v.s5"
              ><dl style="margin: 0; border-top: 1px solid #24272c; padding-top: 8px">
                <div
                  style="
                    display: flex;
                    justify-content: space-between;
                    gap: 12px;
                    padding: 4px 0;
                    font-size: 14px;
                    line-height: 20px;
                  "
                >
                  <dt style="color: #8a909a">Made of</dt>
                  <dd style="margin: 0; text-align: right">Glass</dd>
                </div>
                <div
                  style="
                    display: flex;
                    justify-content: space-between;
                    gap: 12px;
                    padding: 4px 0;
                    font-size: 14px;
                    line-height: 20px;
                  "
                >
                  <dt style="color: #8a909a">Direction</dt>
                  <dd style="margin: 0; text-align: right">One fibre each way</dd>
                </div>
              </dl></template
            ><a
              href="https://www2.telegeography.com/submarine-cable-faqs-frequently-asked-questions"
              style="
                margin-top: auto;
                display: flex;
                align-items: center;
                height: 32px;
                font-size: 13px;
                color: #b3b8c0;
              "
              >Source: TeleGeography</a
            >
          </section>
        </div>
        <section aria-label="Timeline" style="background: #131417; border-radius: 12px; padding: 12px 16px 12px">
          <div
            style="
              display: flex;
              flex-wrap: wrap;
              align-items: center;
              justify-content: space-between;
              gap: 8px 16px;
              margin-bottom: 14px;
            "
          >
            <div style="display: flex; gap: 4px">
              <button
                type="button"
                aria-label="Previous step"
                style="
                  flex: none;
                  width: 40px;
                  height: 40px;
                  border-radius: 8px;
                  background: #1c1e22;
                  color: #eef0f2;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                "
                @click="v.back"
              >
                <svg
                  aria-hidden="true"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  style="
                    flex: none;
                    fill: none;
                    stroke: currentColor;
                    stroke-width: 1.6;
                    stroke-linecap: round;
                    stroke-linejoin: round;
                  "
                >
                  <path d="M14.500 5v10L7.500 10z" fill="currentColor" />
                  <path d="M5 5v10" />
                </svg></button
              ><button
                type="button"
                aria-label="Play or pause"
                style="
                  flex: none;
                  width: 56px;
                  height: 40px;
                  border-radius: 8px;
                  background: #eef0f2;
                  color: #0e0f11;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                "
                @click="v.toggle"
              >
                <template v-if="v.paused"
                  ><svg
                    aria-hidden="true"
                    width="22"
                    height="22"
                    viewBox="0 0 20 20"
                    style="
                      flex: none;
                      fill: none;
                      stroke: currentColor;
                      stroke-width: 1.6;
                      stroke-linecap: round;
                      stroke-linejoin: round;
                    "
                  >
                    <path d="M6 4.2v11.600L15.500 10z" fill="currentColor" /></svg></template
                ><template v-if="v.playing"
                  ><svg
                    aria-hidden="true"
                    width="22"
                    height="22"
                    viewBox="0 0 20 20"
                    style="
                      flex: none;
                      fill: none;
                      stroke: currentColor;
                      stroke-width: 1.6;
                      stroke-linecap: round;
                      stroke-linejoin: round;
                    "
                  >
                    <path d="M7 4.500v11M13 4.500v11" stroke-width="3" /></svg
                ></template></button
              ><button
                type="button"
                aria-label="Next step"
                style="
                  flex: none;
                  width: 40px;
                  height: 40px;
                  border-radius: 8px;
                  background: #1c1e22;
                  color: #eef0f2;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                "
                @click="v.next"
              >
                <svg
                  aria-hidden="true"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  style="
                    flex: none;
                    fill: none;
                    stroke: currentColor;
                    stroke-width: 1.6;
                    stroke-linecap: round;
                    stroke-linejoin: round;
                  "
                >
                  <path d="M5.500 5v10l7-5z" fill="currentColor" />
                  <path d="M15 5v10" />
                </svg></button
              ><button
                type="button"
                aria-label="Speed"
                style="
                  flex: none;
                  width: 48px;
                  height: 40px;
                  border-radius: 8px;
                  background: #1c1e22;
                  font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                  font-size: 14px;
                "
                @click="v.setSpeed"
              >
                {{ v.speed }}×
              </button>
            </div>
            <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px" />
          </div>
          <div style="overflow-x: auto; overflow-y: hidden; scrollbar-width: thin">
            <div style="min-width: 880px">
              <div style="display: flex; gap: 12px">
                <div style="flex: none; width: 72px; padding-top: 40px">
                  <div
                    style="
                      height: 25.6px;
                      box-sizing: border-box;
                      border-top: 1px solid #24272c;
                      display: flex;
                      align-items: center;
                      gap: 8px;
                      font-size: 13px;
                      font-weight: 500;
                      color: #b3b8c0;
                    "
                  >
                    <span
                      aria-hidden="true"
                      style="flex: none; width: 8px; height: 8px; border-radius: 2px; background: #a4abb5"
                    />Plastic
                  </div>
                  <div
                    style="
                      height: 25.6px;
                      box-sizing: border-box;
                      border-top: 1px solid #24272c;
                      display: flex;
                      align-items: center;
                      gap: 8px;
                      font-size: 13px;
                      font-weight: 500;
                      color: #b3b8c0;
                    "
                  >
                    <span
                      aria-hidden="true"
                      style="flex: none; width: 8px; height: 8px; border-radius: 2px; background: #d3d8df"
                    />Steel
                  </div>
                  <div
                    style="
                      height: 25.6px;
                      box-sizing: border-box;
                      border-top: 1px solid #24272c;
                      display: flex;
                      align-items: center;
                      gap: 8px;
                      font-size: 13px;
                      font-weight: 500;
                      color: #b3b8c0;
                    "
                  >
                    <span
                      aria-hidden="true"
                      style="flex: none; width: 8px; height: 8px; border-radius: 2px; background: #e39a5f"
                    />Copper
                  </div>
                  <div
                    style="
                      height: 25.6px;
                      box-sizing: border-box;
                      border-top: 1px solid #24272c;
                      display: flex;
                      align-items: center;
                      gap: 8px;
                      font-size: 13px;
                      font-weight: 500;
                      color: #b3b8c0;
                    "
                  >
                    <span
                      aria-hidden="true"
                      style="flex: none; width: 8px; height: 8px; border-radius: 2px; background: #e9dfb4"
                    />Gel
                  </div>
                  <div
                    style="
                      height: 25.6px;
                      box-sizing: border-box;
                      border-top: 1px solid #24272c;
                      display: flex;
                      align-items: center;
                      gap: 8px;
                      font-size: 13px;
                      font-weight: 500;
                      color: #b3b8c0;
                    "
                  >
                    <span
                      aria-hidden="true"
                      style="flex: none; width: 8px; height: 8px; border-radius: 2px; background: #74a9ff"
                    />Glass
                  </div>
                </div>
                <div style="position: relative; flex: 1; min-width: 0">
                  <div style="position: relative; height: 32px; margin-bottom: 8px">
                    <button
                      type="button"
                      aria-label="Go to step 1, Whole"
                      style="
                        position: absolute;
                        left: 0%;
                        width: calc(16.67% - 2px);
                        top: 0;
                        height: 32px;
                        border-radius: 6px;
                        background: #1c1e22;
                        overflow: hidden;
                        text-align: left;
                      "
                      @click="v.go0"
                    >
                      <span
                        aria-hidden="true"
                        :style="`position: absolute; left: 0; top: 0; bottom: 0; width: ${v.f0}; background: #343840`"
                      /><span
                        :style="`position: absolute; left: 10px; right: 0; top: 7px; font-size: 14px; line-height: 18px; font-weight: 500; font-stretch: 92%; white-space: nowrap; color: ${v.fc0}; text-decoration: ${v.fd0}`"
                        >Whole</span
                      ></button
                    ><button
                      type="button"
                      aria-label="Go to step 2, Plastic"
                      style="
                        position: absolute;
                        left: 16.67%;
                        width: calc(16.67% - 2px);
                        top: 0;
                        height: 32px;
                        border-radius: 6px;
                        background: #1c1e22;
                        overflow: hidden;
                        text-align: left;
                      "
                      @click="v.go1"
                    >
                      <span
                        aria-hidden="true"
                        :style="`position: absolute; left: 0; top: 0; bottom: 0; width: ${v.f1}; background: #343840`"
                      /><span
                        :style="`position: absolute; left: 10px; right: 0; top: 7px; font-size: 14px; line-height: 18px; font-weight: 500; font-stretch: 92%; white-space: nowrap; color: ${v.fc1}; text-decoration: ${v.fd1}`"
                        >Plastic</span
                      ></button
                    ><button
                      type="button"
                      aria-label="Go to step 3, Steel"
                      style="
                        position: absolute;
                        left: 33.33%;
                        width: calc(16.67% - 2px);
                        top: 0;
                        height: 32px;
                        border-radius: 6px;
                        background: #1c1e22;
                        overflow: hidden;
                        text-align: left;
                      "
                      @click="v.go2"
                    >
                      <span
                        aria-hidden="true"
                        :style="`position: absolute; left: 0; top: 0; bottom: 0; width: ${v.f2}; background: #343840`"
                      /><span
                        :style="`position: absolute; left: 10px; right: 0; top: 7px; font-size: 14px; line-height: 18px; font-weight: 500; font-stretch: 92%; white-space: nowrap; color: ${v.fc2}; text-decoration: ${v.fd2}`"
                        >Steel</span
                      ></button
                    ><button
                      type="button"
                      aria-label="Go to step 4, Copper"
                      style="
                        position: absolute;
                        left: 50%;
                        width: calc(16.67% - 2px);
                        top: 0;
                        height: 32px;
                        border-radius: 6px;
                        background: #1c1e22;
                        overflow: hidden;
                        text-align: left;
                      "
                      @click="v.go3"
                    >
                      <span
                        aria-hidden="true"
                        :style="`position: absolute; left: 0; top: 0; bottom: 0; width: ${v.f3}; background: #343840`"
                      /><span
                        :style="`position: absolute; left: 10px; right: 0; top: 7px; font-size: 14px; line-height: 18px; font-weight: 500; font-stretch: 92%; white-space: nowrap; color: ${v.fc3}; text-decoration: ${v.fd3}`"
                        >Copper</span
                      ></button
                    ><button
                      type="button"
                      aria-label="Go to step 5, Gel"
                      style="
                        position: absolute;
                        left: 66.67%;
                        width: calc(16.67% - 2px);
                        top: 0;
                        height: 32px;
                        border-radius: 6px;
                        background: #1c1e22;
                        overflow: hidden;
                        text-align: left;
                      "
                      @click="v.go4"
                    >
                      <span
                        aria-hidden="true"
                        :style="`position: absolute; left: 0; top: 0; bottom: 0; width: ${v.f4}; background: #343840`"
                      /><span
                        :style="`position: absolute; left: 10px; right: 0; top: 7px; font-size: 14px; line-height: 18px; font-weight: 500; font-stretch: 92%; white-space: nowrap; color: ${v.fc4}; text-decoration: ${v.fd4}`"
                        >Gel</span
                      ></button
                    ><button
                      type="button"
                      aria-label="Go to step 6, Glass"
                      style="
                        position: absolute;
                        left: 83.33%;
                        width: calc(16.67% - 2px);
                        top: 0;
                        height: 32px;
                        border-radius: 6px;
                        background: #1c1e22;
                        overflow: hidden;
                        text-align: left;
                      "
                      @click="v.go5"
                    >
                      <span
                        aria-hidden="true"
                        :style="`position: absolute; left: 0; top: 0; bottom: 0; width: ${v.f5}; background: #343840`"
                      /><span
                        :style="`position: absolute; left: 10px; right: 0; top: 7px; font-size: 14px; line-height: 18px; font-weight: 500; font-stretch: 92%; white-space: nowrap; color: ${v.fc5}; text-decoration: ${v.fd5}`"
                        >Glass</span
                      >
                    </button>
                  </div>
                  <div style="position: relative">
                    <div
                      aria-hidden="true"
                      style="
                        position: absolute;
                        left: 16.67%;
                        top: 0;
                        bottom: 0;
                        width: 1px;
                        margin-left: -1.5px;
                        background: #24272c;
                      "
                    />
                    <div
                      aria-hidden="true"
                      style="
                        position: absolute;
                        left: 33.33%;
                        top: 0;
                        bottom: 0;
                        width: 1px;
                        margin-left: -1.5px;
                        background: #24272c;
                      "
                    />
                    <div
                      aria-hidden="true"
                      style="
                        position: absolute;
                        left: 50%;
                        top: 0;
                        bottom: 0;
                        width: 1px;
                        margin-left: -1.5px;
                        background: #24272c;
                      "
                    />
                    <div
                      aria-hidden="true"
                      style="
                        position: absolute;
                        left: 66.67%;
                        top: 0;
                        bottom: 0;
                        width: 1px;
                        margin-left: -1.5px;
                        background: #24272c;
                      "
                    />
                    <div
                      aria-hidden="true"
                      style="
                        position: absolute;
                        left: 83.33%;
                        top: 0;
                        bottom: 0;
                        width: 1px;
                        margin-left: -1.5px;
                        background: #24272c;
                      "
                    />
                    <div
                      style="position: relative; height: 25.6px; box-sizing: border-box; border-top: 1px solid #24272c"
                    >
                      <button
                        type="button"
                        :style="`position: absolute; z-index: 1; left: 16.97%; width: 16.07%; top: 2px; height: 20px; border-radius: 5px; background: ${v.cb0}; color: ${v.cc0}; box-shadow: ${v.cr0}; font-size: 13px; line-height: 20px; font-weight: 600; font-stretch: 84%; white-space: nowrap; overflow: hidden`"
                        @click="v.go1"
                      >
                        Keeps the sea out
                      </button>
                    </div>
                    <div
                      style="position: relative; height: 25.6px; box-sizing: border-box; border-top: 1px solid #24272c"
                    >
                      <button
                        type="button"
                        :style="`position: absolute; z-index: 1; left: 33.63%; width: 16.07%; top: 2px; height: 20px; border-radius: 5px; background: ${v.cb1}; color: ${v.cc1}; box-shadow: ${v.cr1}; font-size: 13px; line-height: 20px; font-weight: 600; font-stretch: 84%; white-space: nowrap; overflow: hidden`"
                        @click="v.go2"
                      >
                        Takes the strain
                      </button>
                    </div>
                    <div
                      style="position: relative; height: 25.6px; box-sizing: border-box; border-top: 1px solid #24272c"
                    >
                      <button
                        type="button"
                        :style="`position: absolute; z-index: 1; left: 50.30%; width: 16.07%; top: 2px; height: 20px; border-radius: 5px; background: ${v.cb2}; color: ${v.cc2}; box-shadow: ${v.cr2}; font-size: 13px; line-height: 20px; font-weight: 600; font-stretch: 84%; white-space: nowrap; overflow: hidden`"
                        @click="v.go3"
                      >
                        Carries the power
                      </button>
                    </div>
                    <div
                      style="position: relative; height: 25.6px; box-sizing: border-box; border-top: 1px solid #24272c"
                    >
                      <button
                        type="button"
                        :style="`position: absolute; z-index: 1; left: 66.97%; width: 16.07%; top: 2px; height: 20px; border-radius: 5px; background: ${v.cb3}; color: ${v.cc3}; box-shadow: ${v.cr3}; font-size: 13px; line-height: 20px; font-weight: 600; font-stretch: 84%; white-space: nowrap; overflow: hidden`"
                        @click="v.go4"
                      >
                        Cushions the glass
                      </button>
                    </div>
                    <div
                      style="position: relative; height: 25.6px; box-sizing: border-box; border-top: 1px solid #24272c"
                    >
                      <button
                        type="button"
                        :style="`position: absolute; z-index: 1; left: 83.63%; width: 16.07%; top: 2px; height: 20px; border-radius: 5px; background: ${v.cb4}; color: ${v.cc4}; box-shadow: ${v.cr4}; font-size: 13px; line-height: 20px; font-weight: 600; font-stretch: 84%; white-space: nowrap; overflow: hidden`"
                        @click="v.go5"
                      >
                        Carries the light
                      </button>
                    </div>
                  </div>
                  <div
                    aria-hidden="true"
                    :style="`position: absolute; left: ${v.head}; top: 32px; bottom: 0; width: 2px; margin-left: -1px; background: #eef0f2; pointer-events: none`"
                  >
                    <span
                      style="
                        position: absolute;
                        left: -5px;
                        top: 0;
                        width: 12px;
                        height: 7px;
                        border-radius: 2px 2px 6px 6px;
                        background: #eef0f2;
                      "
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  </div>
</template>
