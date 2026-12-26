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
    <ExplorerPlayerHeader :v="v" />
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
            ><template v-if="v.isPacket"><ExplorerPacketHeader :v="v" /></template><template v-else>
              <div style="flex: none; min-width: 84px">
                <div
                  style="
                    font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                    font-size: 22px;
                    line-height: 26px;
                    font-weight: 500;
                    white-space: nowrap;
                  "
                >
                  {{ v.clock }}<span style="font-size: 14px; color: #8a909a"> ms</span>
                </div>
                <div style="font-size: 13px; line-height: 16px; color: #8a909a">Elapsed</div>
              </div>
              <div style="flex: none; min-width: 78px">
                <div
                  style="
                    font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                    font-size: 22px;
                    line-height: 26px;
                    font-weight: 500;
                    white-space: nowrap;
                  "
                >
                  {{ v.done }}/{{ v.all }}<span style="font-size: 14px; color: #8a909a" />
                </div>
                <div style="font-size: 13px; line-height: 16px; color: #8a909a">Messages</div>
              </div>
              <div style="flex: none; min-width: 84px">
                <div
                  style="
                    font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                    font-size: 22px;
                    line-height: 26px;
                    font-weight: 500;
                    white-space: nowrap;
                  "
                >
                  {{ v.got }}<span style="font-size: 14px; color: #8a909a"> {{ v.unit }}</span>
                </div>
                <div style="font-size: 13px; line-height: 16px; color: #8a909a">Data moved</div>
              </div>
              <div style="flex: 1 1 130px; min-width: 0">
                <div style="display: flex; gap: 2px; height: 24px; border-radius: 6px; overflow: hidden">
                  <div
                    :style="`flex: ${v.w0} 1 0; min-width: 0; overflow: hidden; white-space: nowrap; background: #74a9ff; color: #0e0f11; font-size: 12px; line-height: 24px; font-weight: 600; font-stretch: 80%; text-align: center`"
                  >
                    <div style="display: flex; flex-wrap: wrap; justify-content: center; column-gap: 4px; height: 24px">
                      <span>Ask</span><span>12</span>
                    </div>
                  </div>
                  <div
                    :style="`flex: ${v.w1} 1 0; min-width: 0; overflow: hidden; white-space: nowrap; background: #74a9ff; color: #0e0f11; font-size: 12px; line-height: 24px; font-weight: 600; font-stretch: 80%; text-align: center`"
                  >
                    10
                  </div>
                  <div
                    :style="`flex: ${v.w2} 1 0; min-width: 0; overflow: hidden; white-space: nowrap; background: #74a9ff; color: #0e0f11; font-size: 12px; line-height: 24px; font-weight: 600; font-stretch: 80%; text-align: center`"
                  >
                    <div style="display: flex; flex-wrap: wrap; justify-content: center; column-gap: 4px; height: 24px">
                      <span>.com</span><span>20</span>
                    </div>
                  </div>
                  <div
                    :style="`flex: ${v.w3} 1 0; min-width: 0; overflow: hidden; white-space: nowrap; background: #74a9ff; color: #0e0f11; font-size: 12px; line-height: 24px; font-weight: 600; font-stretch: 80%; text-align: center`"
                  >
                    <div style="display: flex; flex-wrap: wrap; justify-content: center; column-gap: 4px; height: 24px">
                      <span>Domain</span><span>40</span>
                    </div>
                  </div>
                </div>
                <div style="margin-top: 2px; font-size: 13px; line-height: 16px; color: #8a909a">
                  Where {{ v.sum }} ms go
                </div>
              </div>
              </template><div style="display: flex; background: #1c1e22; border-radius: 8px; padding: 2px">
                <button
                  type="button"
                  :aria-pressed="v.sceneOn"
                  :style="`height: 32px; padding: 0 12px; border-radius: 6px; font-size: 14px; font-weight: 500; background: ${v.sceneBg}; color: ${v.sceneCo}`"
                  @click="v.setScene"
                >
                  Scene</button
                ><button
                  type="button"
                  :aria-pressed="v.listOn"
                  :style="`height: 32px; padding: 0 12px; border-radius: 6px; font-size: 14px; font-weight: 500; background: ${v.listBg}; color: ${v.listCo}`"
                  @click="v.setList"
                >
                  List
                </button><button type="button" :aria-pressed="v.packetOn" :style="`height: 32px; padding: 0 12px; border-radius: 6px; font-size: 14px; font-weight: 500; background: ${v.packetBg}; color: ${v.packetCo}`" @click="v.setPacket">Packet</button>
              </div>
            </div>
            <ExplorerPacketView v-if="v.isPacket" :v="v" /><template v-if="v.isScene"
              ><div style="position: relative; height: 510px; overflow: hidden">
                <div style="position: absolute; left: 50%; top: 0; width: 784px; height: 536px; margin-left: -392px">
                  <svg
                    aria-hidden="true"
                    width="306"
                    height="166"
                    viewBox="1 191 306 166"
                    style="
                      position: absolute;
                      left: 1px;
                      top: 191px;
                      width: 306px;
                      height: 166px;
                      filter: brightness(1);
                      transition: filter 0.3s;
                    "
                  >
                    <polygon points="3.3,275.9 159.7,354.1 159.7,343.6 3.3,265.4" fill="#15171b" />
                    <polygon points="304.6,281.7 159.7,354.1 159.7,343.6 304.6,271.2" fill="#101215" />
                    <polygon points="148.2,193 304.6,271.2 159.7,343.6 3.3,265.4" fill="#1b1d22" />
                    <polyline
                      points="3.3,265.4 159.7,343.6 304.6,271.2"
                      fill="none"
                      stroke="#3a3f48"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="159.7,343.6 159.7,354.1"
                      fill="none"
                      stroke="#3a3f48"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      opacity="0.5"
                    />
                    <polyline
                      points="148.2,199.9 290.8,271.2 159.7,336.8 17.1,265.4 148.2,199.9"
                      fill="none"
                      stroke="#2b2f36"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                  <svg
                    aria-hidden="true"
                    width="168"
                    height="97"
                    viewBox="337 88 168 97"
                    style="
                      position: absolute;
                      left: 337px;
                      top: 88px;
                      width: 168px;
                      height: 97px;
                      filter: brightness(1);
                      transition: filter 0.3s;
                    "
                  >
                    <polygon points="339.1,140.2 424.2,182.8 424.2,172.3 339.1,129.8" fill="#15171b" />
                    <polygon points="502.4,143.7 424.2,182.8 424.2,172.3 502.4,133.2" fill="#101215" />
                    <polygon points="417.3,90.7 502.4,133.2 424.2,172.3 339.1,129.8" fill="#1b1d22" />
                    <polyline
                      points="339.1,129.8 424.2,172.3 502.4,133.2"
                      fill="none"
                      stroke="#3a3f48"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="424.2,172.3 424.2,182.8"
                      fill="none"
                      stroke="#3a3f48"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      opacity="0.5"
                    />
                    <polyline
                      points="417.3,97.5 488.6,133.2 424.2,165.4 352.9,129.8 417.3,97.5"
                      fill="none"
                      stroke="#2b2f36"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                  <svg
                    aria-hidden="true"
                    width="168"
                    height="97"
                    viewBox="583 186 168 97"
                    style="
                      position: absolute;
                      left: 583px;
                      top: 186px;
                      width: 168px;
                      height: 97px;
                      filter: brightness(1);
                      transition: filter 0.3s;
                    "
                  >
                    <polygon points="585.2,238 670.3,280.6 670.3,270.1 585.2,227.5" fill="#15171b" />
                    <polygon points="748.5,241.5 670.3,280.6 670.3,270.1 748.5,231" fill="#101215" />
                    <polygon points="663.4,188.4 748.5,231 670.3,270.1 585.2,227.5" fill="#1b1d22" />
                    <polyline
                      points="585.2,227.5 670.3,270.1 748.5,231"
                      fill="none"
                      stroke="#3a3f48"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="670.3,270.1 670.3,280.6"
                      fill="none"
                      stroke="#3a3f48"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      opacity="0.5"
                    />
                    <polyline
                      points="663.4,195.3 734.7,231 670.3,263.2 599,227.5 663.4,195.3"
                      fill="none"
                      stroke="#2b2f36"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                  <svg
                    aria-hidden="true"
                    width="175"
                    height="101"
                    viewBox="311 226 175 101"
                    style="
                      position: absolute;
                      left: 311px;
                      top: 226px;
                      width: 175px;
                      height: 101px;
                      filter: brightness(1);
                      transition: filter 0.3s;
                    "
                  >
                    <polygon points="313.8,281.7 398.9,324.2 398.9,313.8 313.8,271.2" fill="#15171b" />
                    <polygon points="484,281.7 398.9,324.2 398.9,313.8 484,271.2" fill="#101215" />
                    <polygon points="398.9,228.7 484,271.2 398.9,313.8 313.8,271.2" fill="#1b1d22" />
                    <polyline
                      points="313.8,271.2 398.9,313.8 484,271.2"
                      fill="none"
                      stroke="#3a3f48"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="398.9,313.8 398.9,324.2"
                      fill="none"
                      stroke="#3a3f48"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      opacity="0.5"
                    />
                    <polyline
                      points="398.9,235.6 470.2,271.2 398.9,306.9 327.6,271.2 398.9,235.6"
                      fill="none"
                      stroke="#2b2f36"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                  <svg
                    aria-hidden="true"
                    width="168"
                    height="97"
                    viewBox="484 318 168 97"
                    style="
                      position: absolute;
                      left: 484px;
                      top: 318px;
                      width: 168px;
                      height: 97px;
                      filter: brightness(1);
                      transition: filter 0.3s;
                    "
                  >
                    <polygon points="486.3,370.2 571.4,412.8 571.4,402.3 486.3,359.8" fill="#15171b" />
                    <polygon points="649.6,373.7 571.4,412.8 571.4,402.3 649.6,363.2" fill="#101215" />
                    <polygon points="564.5,320.6 649.6,363.2 571.4,402.3 486.3,359.8" fill="#1b1d22" />
                    <polyline
                      points="486.3,359.8 571.4,402.3 649.6,363.2"
                      fill="none"
                      stroke="#3a3f48"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="571.4,402.3 571.4,412.8"
                      fill="none"
                      stroke="#3a3f48"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      opacity="0.5"
                    />
                    <polyline
                      points="564.5,327.6 635.8,363.2 571.4,395.4 500.1,359.8 564.5,327.6"
                      fill="none"
                      stroke="#2b2f36"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                  <svg
                    aria-hidden="true"
                    width="204"
                    height="89"
                    viewBox="180 273 204 89"
                    style="
                      position: absolute;
                      left: 180px;
                      top: 273px;
                      width: 204px;
                      height: 89px;
                      fill: none;
                      stroke-linecap: round;
                      stroke-linejoin: round;
                    "
                  >
                    <path
                      d="M186.2 318.8L235 350.8Q242.5 355.8 250.5 351.7L342.6 305.7Q350.6 301.7 357.5 295.9L377.1 279.7"
                      stroke="#08090a"
                      stroke-width="8"
                    />
                    <path
                      d="M186.2 318.8L235 350.8Q242.5 355.8 250.5 351.7L342.6 305.7Q350.6 301.7 357.5 295.9L377.1 279.7"
                      stroke="#565d69"
                      stroke-width="4.5"
                    />
                    <path
                      d="M186.2 318.8L235 350.8Q242.5 355.8 250.5 351.7L342.6 305.7Q350.6 301.7 357.5 295.9L377.1 279.7"
                      stroke="#8b929e"
                      stroke-width="1.2"
                      transform="translate(-.6 -1)"
                    />
                  </svg>
                  <svg
                    aria-hidden="true"
                    width="141"
                    height="117"
                    viewBox="400 140 141 117"
                    style="
                      position: absolute;
                      left: 400px;
                      top: 140px;
                      width: 141px;
                      height: 117px;
                      fill: none;
                      stroke-linecap: round;
                      stroke-linejoin: round;
                    "
                  >
                    <path
                      d="M406.9 251L526.3 199.5Q534.6 195.9 526.6 191.9L475.9 166.6Q467.9 162.6 461.9 155.8L454.1 146.9"
                      stroke="#08090a"
                      stroke-width="8"
                    />
                    <path
                      d="M406.9 251L526.3 199.5Q534.6 195.9 526.6 191.9L475.9 166.6Q467.9 162.6 461.9 155.8L454.1 146.9"
                      stroke="#565d69"
                      stroke-width="4.5"
                    />
                    <path
                      d="M406.9 251L526.3 199.5Q534.6 195.9 526.6 191.9L475.9 166.6Q467.9 162.6 461.9 155.8L454.1 146.9"
                      stroke="#8b929e"
                      stroke-width="1.2"
                      transform="translate(-.6 -1)"
                    />
                  </svg>
                  <svg
                    aria-hidden="true"
                    width="209"
                    height="81"
                    viewBox="433 193 209 81"
                    style="
                      position: absolute;
                      left: 433px;
                      top: 193px;
                      width: 209px;
                      height: 81px;
                      fill: none;
                      stroke-linecap: round;
                      stroke-linejoin: round;
                    "
                  >
                    <path
                      d="M439.1 267.1L583.9 203Q592.1 199.3 600.1 203.4L614 210.3Q622 214.3 628.9 213.4L635.8 212.4"
                      stroke="#08090a"
                      stroke-width="8"
                    />
                    <path
                      d="M439.1 267.1L583.9 203Q592.1 199.3 600.1 203.4L614 210.3Q622 214.3 628.9 213.4L635.8 212.4"
                      stroke="#565d69"
                      stroke-width="4.5"
                    />
                    <path
                      d="M439.1 267.1L583.9 203Q592.1 199.3 600.1 203.4L614 210.3Q622 214.3 628.9 213.4L635.8 212.4"
                      stroke="#8b929e"
                      stroke-width="1.2"
                      transform="translate(-.6 -1)"
                    />
                  </svg>
                  <svg
                    aria-hidden="true"
                    width="125"
                    height="71"
                    viewBox="418 282 125 71"
                    style="
                      position: absolute;
                      left: 418px;
                      top: 282px;
                      width: 125px;
                      height: 71px;
                      fill: none;
                      stroke-linecap: round;
                      stroke-linejoin: round;
                    "
                  >
                    <path
                      d="M424.2 288.4L515.3 342Q523.1 346.6 530 345.6L536.9 344.7"
                      stroke="#08090a"
                      stroke-width="8"
                    />
                    <path
                      d="M424.2 288.4L515.3 342Q523.1 346.6 530 345.6L536.9 344.7"
                      stroke="#565d69"
                      stroke-width="4.5"
                    />
                    <path
                      d="M424.2 288.4L515.3 342Q523.1 346.6 530 345.6L536.9 344.7"
                      stroke="#8b929e"
                      stroke-width="1.2"
                      transform="translate(-.6 -1)"
                    />
                  </svg>
                  <svg
                    aria-hidden="true"
                    width="109"
                    height="140"
                    viewBox="367 18 109 140"
                    :style="`position: absolute; left: 367px; top: 18px; width: 109px; height: 140px; filter: brightness(${v.o_root}); transition: filter .3s`"
                  >
                    <polygon points="369,121.7 402.4,138.4 402.4,55.9 369,39.2" fill="#2c3037" />
                    <polygon points="439.2,120 402.4,138.4 402.4,55.9 439.2,37.5" fill="#1a1c20" />
                    <polygon points="405.8,20.8 439.2,37.5 402.4,55.9 369,39.2" fill="#4a4f59" />
                    <polyline
                      points="369,39.2 402.4,55.9 439.2,37.5"
                      fill="none"
                      stroke="#6a717d"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="402.4,55.9 402.4,138.4"
                      fill="none"
                      stroke="#6a717d"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      opacity="0.5"
                    />
                    <polygon points="371.3,118.3 400.1,132.7 400.1,58.7 371.3,44.4" fill="#0f1013" />
                    <polygon points="372.9,117.2 398.4,129.9 398.4,122.7 372.9,110" fill="#3b404a" />
                    <polyline
                      points="375.9,115.1 388.3,121.3"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="394.1" cy="124.1" r="1.7" fill="#f0ab4c" />
                    <circle cx="389" cy="121.6" r="1.3" fill="#6a717d" />
                    <polygon points="372.9,107.2 398.4,119.9 398.4,112.7 372.9,100" fill="#2f333b" />
                    <polyline
                      points="375.9,105.1 388.3,111.3"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="394.1" cy="114.1" r="1.7" fill="#74a9ff" />
                    <circle cx="389" cy="111.6" r="1.3" fill="#6a717d" />
                    <polygon points="372.9,97.2 398.4,109.9 398.4,102.7 372.9,90" fill="#2f333b" />
                    <polyline
                      points="375.9,95.1 388.3,101.3"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="394.1" cy="104.1" r="1.7" fill="#74a9ff" />
                    <circle cx="389" cy="101.6" r="1.3" fill="#6a717d" />
                    <polygon points="372.9,87.2 398.4,99.9 398.4,92.7 372.9,80" fill="#2f333b" />
                    <polyline
                      points="375.9,85.1 388.3,91.3"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="394.1" cy="94.1" r="1.7" fill="#74a9ff" />
                    <circle cx="389" cy="91.6" r="1.3" fill="#6a717d" />
                    <polygon points="372.9,77.2 398.4,89.9 398.4,82.7 372.9,70" fill="#3b404a" />
                    <polyline
                      points="375.9,75.1 388.3,81.3"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="394.1" cy="84.1" r="1.7" fill="#74a9ff" />
                    <circle cx="389" cy="81.6" r="1.3" fill="#6a717d" />
                    <polygon points="372.9,67.2 398.4,79.9 398.4,72.7 372.9,60" fill="#2f333b" />
                    <polyline
                      points="375.9,65.1 388.3,71.3"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="394.1" cy="74.1" r="1.7" fill="#f0ab4c" />
                    <circle cx="389" cy="71.6" r="1.3" fill="#6a717d" />
                    <polygon points="372.9,57.2 398.4,69.9 398.4,62.7 372.9,50" fill="#2f333b" />
                    <polyline
                      points="375.9,55 388.3,61.3"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="394.1" cy="64.1" r="1.7" fill="#74a9ff" />
                    <circle cx="389" cy="61.6" r="1.3" fill="#6a717d" />
                    <polyline
                      points="431.1,52.8 431.1,111.5"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="421.4,57.6 421.4,116.3"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="411.8,62.4 411.8,121.2"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polygon points="403.5,138.9 436.9,155.6 436.9,73.1 403.5,56.4" fill="#2c3037" />
                    <polygon points="473.7,137.2 436.9,155.6 436.9,73.1 473.7,54.7" fill="#1a1c20" />
                    <polygon points="440.3,38 473.7,54.7 436.9,73.1 403.5,56.4" fill="#4a4f59" />
                    <polyline
                      points="403.5,56.4 436.9,73.1 473.7,54.7"
                      fill="none"
                      stroke="#6a717d"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="436.9,73.1 436.9,155.6"
                      fill="none"
                      stroke="#6a717d"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      opacity="0.5"
                    />
                    <polygon points="405.8,135.6 434.6,150 434.6,76 405.8,61.6" fill="#0f1013" />
                    <polygon points="407.4,134.4 432.9,147.2 432.9,140 407.4,127.2" fill="#2f333b" />
                    <polyline
                      points="410.4,132.3 422.8,138.5"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="428.6" cy="141.4" r="1.7" fill="#74a9ff" />
                    <circle cx="423.5" cy="138.9" r="1.3" fill="#6a717d" />
                    <polygon points="407.4,124.4 432.9,137.2 432.9,130 407.4,117.2" fill="#2f333b" />
                    <polyline
                      points="410.4,122.3 422.8,128.5"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="428.6" cy="131.4" r="1.7" fill="#74a9ff" />
                    <circle cx="423.5" cy="128.9" r="1.3" fill="#6a717d" />
                    <polygon points="407.4,114.4 432.9,127.2 432.9,120 407.4,107.2" fill="#2f333b" />
                    <polyline
                      points="410.4,112.3 422.8,118.5"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="428.6" cy="121.4" r="1.7" fill="#74a9ff" />
                    <circle cx="423.5" cy="118.9" r="1.3" fill="#6a717d" />
                    <polygon points="407.4,104.4 432.9,117.2 432.9,110 407.4,97.2" fill="#3b404a" />
                    <polyline
                      points="410.4,102.3 422.8,108.5"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="428.6" cy="111.4" r="1.7" fill="#f0ab4c" />
                    <circle cx="423.5" cy="108.9" r="1.3" fill="#6a717d" />
                    <polygon points="407.4,94.4 432.9,107.2 432.9,100 407.4,87.2" fill="#2f333b" />
                    <polyline
                      points="410.4,92.3 422.8,98.5"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="428.6" cy="101.4" r="1.7" fill="#74a9ff" />
                    <circle cx="423.5" cy="98.9" r="1.3" fill="#6a717d" />
                    <polygon points="407.4,84.4 432.9,97.2 432.9,90 407.4,77.2" fill="#2f333b" />
                    <polyline
                      points="410.4,82.3 422.8,88.5"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="428.6" cy="91.4" r="1.7" fill="#74a9ff" />
                    <circle cx="423.5" cy="88.9" r="1.3" fill="#6a717d" />
                    <polygon points="407.4,74.4 432.9,87.2 432.9,80 407.4,67.2" fill="#2f333b" />
                    <polyline
                      points="410.4,72.3 422.8,78.5"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="428.6" cy="81.4" r="1.7" fill="#74a9ff" />
                    <circle cx="423.5" cy="78.9" r="1.3" fill="#6a717d" />
                    <polyline
                      points="465.6,70 465.6,128.8"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="455.9,74.8 455.9,133.6"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="446.3,79.7 446.3,138.4"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                  <svg
                    aria-hidden="true"
                    width="109"
                    height="140"
                    viewBox="613 116 109 140"
                    :style="`position: absolute; left: 613px; top: 116px; width: 109px; height: 140px; filter: brightness(${v.o_tld}); transition: filter .3s`"
                  >
                    <polygon points="615.1,219.4 648.5,236.1 648.5,153.6 615.1,136.9" fill="#2c3037" />
                    <polygon points="685.2,217.7 648.5,236.1 648.5,153.6 685.2,135.2" fill="#1a1c20" />
                    <polygon points="651.9,118.5 685.2,135.2 648.5,153.6 615.1,136.9" fill="#4a4f59" />
                    <polyline
                      points="615.1,136.9 648.5,153.6 685.2,135.2"
                      fill="none"
                      stroke="#6a717d"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="648.5,153.6 648.5,236.1"
                      fill="none"
                      stroke="#6a717d"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      opacity="0.5"
                    />
                    <polygon points="617.4,216.1 646.1,230.5 646.1,156.5 617.4,142.1" fill="#0f1013" />
                    <polygon points="619,214.9 644.5,227.7 644.5,220.5 619,207.7" fill="#2f333b" />
                    <polyline
                      points="622,212.8 634.4,219"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="640.2" cy="221.9" r="1.7" fill="#74a9ff" />
                    <circle cx="635.1" cy="219.4" r="1.3" fill="#6a717d" />
                    <polygon points="619,204.9 644.5,217.7 644.5,210.5 619,197.7" fill="#2f333b" />
                    <polyline
                      points="622,202.8 634.4,209"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="640.2" cy="211.9" r="1.7" fill="#f0ab4c" />
                    <circle cx="635.1" cy="209.4" r="1.3" fill="#6a717d" />
                    <polygon points="619,194.9 644.5,207.7 644.5,200.5 619,187.7" fill="#3b404a" />
                    <polyline
                      points="622,192.8 634.4,199"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="640.2" cy="201.9" r="1.7" fill="#74a9ff" />
                    <circle cx="635.1" cy="199.4" r="1.3" fill="#6a717d" />
                    <polygon points="619,184.9 644.5,197.7 644.5,190.5 619,177.7" fill="#2f333b" />
                    <polyline
                      points="622,182.8 634.4,189"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="640.2" cy="191.9" r="1.7" fill="#74a9ff" />
                    <circle cx="635.1" cy="189.4" r="1.3" fill="#6a717d" />
                    <polygon points="619,174.9 644.5,187.7 644.5,180.5 619,167.7" fill="#2f333b" />
                    <polyline
                      points="622,172.8 634.4,179"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="640.2" cy="181.9" r="1.7" fill="#74a9ff" />
                    <circle cx="635.1" cy="179.4" r="1.3" fill="#6a717d" />
                    <polygon points="619,164.9 644.5,177.7 644.5,170.5 619,157.7" fill="#2f333b" />
                    <polyline
                      points="622,162.8 634.4,169"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="640.2" cy="171.9" r="1.7" fill="#74a9ff" />
                    <circle cx="635.1" cy="169.4" r="1.3" fill="#6a717d" />
                    <polygon points="619,154.9 644.5,167.7 644.5,160.5 619,147.7" fill="#3b404a" />
                    <polyline
                      points="622,152.8 634.4,159"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="640.2" cy="161.9" r="1.7" fill="#f0ab4c" />
                    <circle cx="635.1" cy="159.4" r="1.3" fill="#6a717d" />
                    <polyline
                      points="677.2,150.5 677.2,209.2"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="667.5,155.3 667.5,214.1"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="657.9,160.2 657.9,218.9"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polygon points="649.6,236.7 683,253.4 683,170.9 649.6,154.2" fill="#2c3037" />
                    <polygon points="719.8,235 683,253.4 683,170.9 719.8,152.5" fill="#1a1c20" />
                    <polygon points="686.4,135.8 719.8,152.5 683,170.9 649.6,154.2" fill="#4a4f59" />
                    <polyline
                      points="649.6,154.2 683,170.9 719.8,152.5"
                      fill="none"
                      stroke="#6a717d"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="683,170.9 683,253.4"
                      fill="none"
                      stroke="#6a717d"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      opacity="0.5"
                    />
                    <polygon points="651.9,233.3 680.7,247.7 680.7,173.7 651.9,159.4" fill="#0f1013" />
                    <polygon points="653.5,232.2 679,244.9 679,237.7 653.5,225" fill="#2f333b" />
                    <polyline
                      points="656.5,230 668.9,236.3"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="674.7" cy="239.1" r="1.7" fill="#74a9ff" />
                    <circle cx="669.6" cy="236.6" r="1.3" fill="#6a717d" />
                    <polygon points="653.5,222.2 679,234.9 679,227.7 653.5,215" fill="#3b404a" />
                    <polyline
                      points="656.5,220 668.9,226.3"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="674.7" cy="229.1" r="1.7" fill="#74a9ff" />
                    <circle cx="669.6" cy="226.6" r="1.3" fill="#6a717d" />
                    <polygon points="653.5,212.2 679,224.9 679,217.7 653.5,205" fill="#2f333b" />
                    <polyline
                      points="656.5,210 668.9,216.3"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="674.7" cy="219.1" r="1.7" fill="#74a9ff" />
                    <circle cx="669.6" cy="216.6" r="1.3" fill="#6a717d" />
                    <polygon points="653.5,202.2 679,214.9 679,207.7 653.5,195" fill="#2f333b" />
                    <polyline
                      points="656.5,200 668.9,206.3"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="674.7" cy="209.1" r="1.7" fill="#74a9ff" />
                    <circle cx="669.6" cy="206.6" r="1.3" fill="#6a717d" />
                    <polygon points="653.5,192.2 679,204.9 679,197.7 653.5,185" fill="#2f333b" />
                    <polyline
                      points="656.5,190 668.9,196.3"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="674.7" cy="199.1" r="1.7" fill="#f0ab4c" />
                    <circle cx="669.6" cy="196.6" r="1.3" fill="#6a717d" />
                    <polygon points="653.5,182.2 679,194.9 679,187.7 653.5,175" fill="#3b404a" />
                    <polyline
                      points="656.5,180 668.9,186.3"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="674.7" cy="189.1" r="1.7" fill="#74a9ff" />
                    <circle cx="669.6" cy="186.6" r="1.3" fill="#6a717d" />
                    <polygon points="653.5,172.2 679,184.9 679,177.7 653.5,165" fill="#2f333b" />
                    <polyline
                      points="656.5,170 668.9,176.3"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="674.7" cy="179.1" r="1.7" fill="#74a9ff" />
                    <circle cx="669.6" cy="176.6" r="1.3" fill="#6a717d" />
                    <polyline
                      points="711.7,167.8 711.7,226.5"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="702,172.6 702,231.3"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="692.4,177.4 692.4,236.2"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                  <svg
                    aria-hidden="true"
                    width="109"
                    height="140"
                    viewBox="346 157 109 140"
                    :style="`position: absolute; left: 346px; top: 157px; width: 109px; height: 140px; filter: brightness(${v.o_resolver}); transition: filter .3s`"
                  >
                    <polygon points="348.3,260.9 381.6,277.5 381.6,195 348.3,178.4" fill="#2c3037" />
                    <polygon points="418.4,259.1 381.6,277.5 381.6,195 418.4,176.6" fill="#1a1c20" />
                    <polygon points="385.1,159.9 418.4,176.6 381.6,195 348.3,178.4" fill="#4a4f59" />
                    <polyline
                      points="348.3,178.4 381.6,195 418.4,176.6"
                      fill="none"
                      stroke="#6a717d"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="381.6,195 381.6,277.5"
                      fill="none"
                      stroke="#6a717d"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      opacity="0.5"
                    />
                    <polygon points="350.6,257.5 379.4,271.9 379.4,197.9 350.6,183.5" fill="#0f1013" />
                    <polygon points="352.2,256.3 377.7,269.1 377.7,261.9 352.2,249.1" fill="#2f333b" />
                    <polyline
                      points="355.2,254.2 367.6,260.4"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="373.4" cy="263.3" r="1.7" fill="#74a9ff" />
                    <circle cx="368.3" cy="260.8" r="1.3" fill="#6a717d" />
                    <polygon points="352.2,246.3 377.7,259.1 377.7,251.9 352.2,239.1" fill="#2f333b" />
                    <polyline
                      points="355.2,244.2 367.6,250.4"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="373.4" cy="253.3" r="1.7" fill="#74a9ff" />
                    <circle cx="368.3" cy="250.8" r="1.3" fill="#6a717d" />
                    <polygon points="352.2,236.3 377.7,249.1 377.7,241.9 352.2,229.1" fill="#2f333b" />
                    <polyline
                      points="355.2,234.2 367.6,240.4"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="373.4" cy="243.3" r="1.7" fill="#74a9ff" />
                    <circle cx="368.3" cy="240.8" r="1.3" fill="#6a717d" />
                    <polygon points="352.2,226.3 377.7,239.1 377.7,231.9 352.2,219.1" fill="#3b404a" />
                    <polyline
                      points="355.2,224.2 367.6,230.4"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="373.4" cy="233.3" r="1.7" fill="#f0ab4c" />
                    <circle cx="368.3" cy="230.8" r="1.3" fill="#6a717d" />
                    <polygon points="352.2,216.3 377.7,229.1 377.7,221.9 352.2,209.1" fill="#2f333b" />
                    <polyline
                      points="355.2,214.2 367.6,220.4"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="373.4" cy="223.3" r="1.7" fill="#74a9ff" />
                    <circle cx="368.3" cy="220.8" r="1.3" fill="#6a717d" />
                    <polygon points="352.2,206.3 377.7,219.1 377.7,211.9 352.2,199.1" fill="#2f333b" />
                    <polyline
                      points="355.2,204.2 367.6,210.4"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="373.4" cy="213.3" r="1.7" fill="#74a9ff" />
                    <circle cx="368.3" cy="210.8" r="1.3" fill="#6a717d" />
                    <polygon points="352.2,196.3 377.7,209.1 377.7,201.9 352.2,189.1" fill="#2f333b" />
                    <polyline
                      points="355.2,194.2 367.6,200.4"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="373.4" cy="203.3" r="1.7" fill="#74a9ff" />
                    <circle cx="368.3" cy="200.8" r="1.3" fill="#6a717d" />
                    <polyline
                      points="410.4,191.9 410.4,250.6"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="400.7,196.7 400.7,255.5"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="391.1,201.6 391.1,260.3"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polygon points="382.8,278.1 416.1,294.8 416.1,212.3 382.8,195.6" fill="#2c3037" />
                    <polygon points="452.9,276.4 416.1,294.8 416.1,212.3 452.9,193.9" fill="#1a1c20" />
                    <polygon points="419.6,177.2 452.9,193.9 416.1,212.3 382.8,195.6" fill="#4a4f59" />
                    <polyline
                      points="382.8,195.6 416.1,212.3 452.9,193.9"
                      fill="none"
                      stroke="#6a717d"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="416.1,212.3 416.1,294.8"
                      fill="none"
                      stroke="#6a717d"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      opacity="0.5"
                    />
                    <polygon points="385.1,274.8 413.9,289.1 413.9,215.1 385.1,200.8" fill="#0f1013" />
                    <polygon points="386.7,273.6 412.2,286.3 412.2,279.1 386.7,266.4" fill="#2f333b" />
                    <polyline
                      points="389.7,271.4 402.1,277.7"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="407.9" cy="280.5" r="1.7" fill="#74a9ff" />
                    <circle cx="402.8" cy="278" r="1.3" fill="#6a717d" />
                    <polygon points="386.7,263.6 412.2,276.3 412.2,269.1 386.7,256.4" fill="#2f333b" />
                    <polyline
                      points="389.7,261.4 402.1,267.7"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="407.9" cy="270.5" r="1.7" fill="#f0ab4c" />
                    <circle cx="402.8" cy="268" r="1.3" fill="#6a717d" />
                    <polygon points="386.7,253.6 412.2,266.3 412.2,259.1 386.7,246.4" fill="#3b404a" />
                    <polyline
                      points="389.7,251.5 402.1,257.7"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="407.9" cy="260.5" r="1.7" fill="#74a9ff" />
                    <circle cx="402.8" cy="258" r="1.3" fill="#6a717d" />
                    <polygon points="386.7,243.6 412.2,256.3 412.2,249.1 386.7,236.4" fill="#2f333b" />
                    <polyline
                      points="389.7,241.5 402.1,247.7"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="407.9" cy="250.5" r="1.7" fill="#74a9ff" />
                    <circle cx="402.8" cy="248" r="1.3" fill="#6a717d" />
                    <polygon points="386.7,233.6 412.2,246.3 412.2,239.1 386.7,226.4" fill="#2f333b" />
                    <polyline
                      points="389.7,231.5 402.1,237.7"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="407.9" cy="240.5" r="1.7" fill="#74a9ff" />
                    <circle cx="402.8" cy="238" r="1.3" fill="#6a717d" />
                    <polygon points="386.7,223.6 412.2,236.3 412.2,229.1 386.7,216.4" fill="#2f333b" />
                    <polyline
                      points="389.7,221.5 402.1,227.7"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="407.9" cy="230.5" r="1.7" fill="#74a9ff" />
                    <circle cx="402.8" cy="228" r="1.3" fill="#6a717d" />
                    <polygon points="386.7,213.6 412.2,226.3 412.2,219.1 386.7,206.4" fill="#3b404a" />
                    <polyline
                      points="389.7,211.4 402.1,217.7"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="407.9" cy="220.5" r="1.7" fill="#f0ab4c" />
                    <circle cx="402.8" cy="218" r="1.3" fill="#6a717d" />
                    <polyline
                      points="444.9,209.1 444.9,267.9"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="435.2,214 435.2,272.7"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="425.6,218.8 425.6,277.6"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                  <svg
                    aria-hidden="true"
                    width="109"
                    height="140"
                    viewBox="514 248 109 140"
                    :style="`position: absolute; left: 514px; top: 248px; width: 109px; height: 140px; filter: brightness(${v.o_auth}); transition: filter .3s`"
                  >
                    <polygon points="516.2,351.7 549.5,368.4 549.5,285.9 516.2,269.2" fill="#2c3037" />
                    <polygon points="586.4,350 549.5,368.4 549.5,285.9 586.4,267.5" fill="#1a1c20" />
                    <polygon points="553,250.8 586.4,267.5 549.5,285.9 516.2,269.2" fill="#4a4f59" />
                    <polyline
                      points="516.2,269.2 549.5,285.9 586.4,267.5"
                      fill="none"
                      stroke="#6a717d"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="549.5,285.9 549.5,368.4"
                      fill="none"
                      stroke="#6a717d"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      opacity="0.5"
                    />
                    <polygon points="518.5,348.4 547.2,362.7 547.2,288.7 518.5,274.4" fill="#0f1013" />
                    <polygon points="520.1,347.2 545.6,359.9 545.6,352.7 520.1,340" fill="#3b404a" />
                    <polyline
                      points="523.1,345 535.5,351.3"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="541.3" cy="354.1" r="1.7" fill="#74a9ff" />
                    <circle cx="536.2" cy="351.6" r="1.3" fill="#6a717d" />
                    <polygon points="520.1,337.2 545.6,349.9 545.6,342.7 520.1,330" fill="#2f333b" />
                    <polyline
                      points="523.1,335 535.5,341.3"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="541.3" cy="344.1" r="1.7" fill="#74a9ff" />
                    <circle cx="536.2" cy="341.6" r="1.3" fill="#6a717d" />
                    <polygon points="520.1,327.2 545.6,339.9 545.6,332.7 520.1,320" fill="#2f333b" />
                    <polyline
                      points="523.1,325 535.5,331.3"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="541.3" cy="334.1" r="1.7" fill="#f0ab4c" />
                    <circle cx="536.2" cy="331.6" r="1.3" fill="#6a717d" />
                    <polygon points="520.1,317.2 545.6,329.9 545.6,322.7 520.1,310" fill="#2f333b" />
                    <polyline
                      points="523.1,315 535.5,321.3"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="541.3" cy="324.1" r="1.7" fill="#74a9ff" />
                    <circle cx="536.2" cy="321.6" r="1.3" fill="#6a717d" />
                    <polygon points="520.1,307.2 545.6,319.9 545.6,312.7 520.1,300" fill="#3b404a" />
                    <polyline
                      points="523.1,305 535.5,311.3"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="541.3" cy="314.1" r="1.7" fill="#74a9ff" />
                    <circle cx="536.2" cy="311.6" r="1.3" fill="#6a717d" />
                    <polygon points="520.1,297.2 545.6,309.9 545.6,302.7 520.1,290" fill="#2f333b" />
                    <polyline
                      points="523.1,295 535.5,301.3"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="541.3" cy="304.1" r="1.7" fill="#74a9ff" />
                    <circle cx="536.2" cy="301.6" r="1.3" fill="#6a717d" />
                    <polygon points="520.1,287.2 545.6,299.9 545.6,292.7 520.1,280" fill="#2f333b" />
                    <polyline
                      points="523.1,285 535.5,291.3"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="541.3" cy="294.1" r="1.7" fill="#74a9ff" />
                    <circle cx="536.2" cy="291.6" r="1.3" fill="#6a717d" />
                    <polyline
                      points="578.3,282.8 578.3,341.5"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="568.6,287.6 568.6,346.3"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="559,292.4 559,351.2"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polygon points="550.7,368.9 584,385.6 584,303.1 550.7,286.4" fill="#2c3037" />
                    <polygon points="620.9,367.2 584,385.6 584,303.1 620.9,284.7" fill="#1a1c20" />
                    <polygon points="587.5,268.1 620.9,284.7 584,303.1 550.7,286.4" fill="#4a4f59" />
                    <polyline
                      points="550.7,286.4 584,303.1 620.9,284.7"
                      fill="none"
                      stroke="#6a717d"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="584,303.1 584,385.6"
                      fill="none"
                      stroke="#6a717d"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      opacity="0.5"
                    />
                    <polygon points="553,365.6 581.8,380 581.8,306 553,291.6" fill="#0f1013" />
                    <polygon points="554.6,364.4 580.1,377.2 580.1,370 554.6,357.2" fill="#2f333b" />
                    <polyline
                      points="557.6,362.3 570,368.5"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="575.8" cy="371.4" r="1.7" fill="#f0ab4c" />
                    <circle cx="570.7" cy="368.9" r="1.3" fill="#6a717d" />
                    <polygon points="554.6,354.4 580.1,367.2 580.1,360 554.6,347.2" fill="#2f333b" />
                    <polyline
                      points="557.6,352.3 570,358.5"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="575.8" cy="361.4" r="1.7" fill="#74a9ff" />
                    <circle cx="570.7" cy="358.9" r="1.3" fill="#6a717d" />
                    <polygon points="554.6,344.4 580.1,357.2 580.1,350 554.6,337.2" fill="#2f333b" />
                    <polyline
                      points="557.6,342.3 570,348.5"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="575.8" cy="351.4" r="1.7" fill="#74a9ff" />
                    <circle cx="570.7" cy="348.9" r="1.3" fill="#6a717d" />
                    <polygon points="554.6,334.4 580.1,347.2 580.1,340 554.6,327.2" fill="#3b404a" />
                    <polyline
                      points="557.6,332.3 570,338.5"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="575.8" cy="341.4" r="1.7" fill="#74a9ff" />
                    <circle cx="570.7" cy="338.9" r="1.3" fill="#6a717d" />
                    <polygon points="554.6,324.4 580.1,337.2 580.1,330 554.6,317.2" fill="#2f333b" />
                    <polyline
                      points="557.6,322.3 570,328.5"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="575.8" cy="331.4" r="1.7" fill="#74a9ff" />
                    <circle cx="570.7" cy="328.9" r="1.3" fill="#6a717d" />
                    <polygon points="554.6,314.4 580.1,327.2 580.1,320 554.6,307.2" fill="#2f333b" />
                    <polyline
                      points="557.6,312.3 570,318.5"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="575.8" cy="321.4" r="1.7" fill="#f0ab4c" />
                    <circle cx="570.7" cy="318.9" r="1.3" fill="#6a717d" />
                    <polygon points="554.6,304.4 580.1,317.2 580.1,310 554.6,297.2" fill="#2f333b" />
                    <polyline
                      points="557.6,302.3 570,308.5"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="575.8" cy="311.4" r="1.7" fill="#74a9ff" />
                    <circle cx="570.7" cy="308.9" r="1.3" fill="#6a717d" />
                    <polyline
                      points="612.8,300 612.8,358.8"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="603.1,304.8 603.1,363.6"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="593.5,309.7 593.5,368.4"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                  <svg
                    aria-hidden="true"
                    width="186"
                    height="179"
                    viewBox="72 121 186 179"
                    style="
                      position: absolute;
                      left: 72px;
                      top: 121px;
                      width: 186px;
                      height: 179px;
                      filter: brightness(1);
                      transition: filter 0.3s;
                    "
                  >
                    <polygon points="74.6,243.6 182.7,297.6 182.7,293.6 74.6,239.6" fill="#5c636e" />
                    <polygon points="251.7,263.1 182.7,297.6 182.7,293.6 251.7,259.1" fill="#474d56" />
                    <polygon points="143.6,205.1 251.7,259.1 182.7,293.6 74.6,239.6" fill="#8d95a1" />
                    <polyline
                      points="74.6,239.6 182.7,293.6 251.7,259.1"
                      fill="none"
                      stroke="#c4cad3"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="182.7,293.6 182.7,297.6"
                      fill="none"
                      stroke="#c4cad3"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      opacity="0.5"
                    />
                    <polygon points="145.9,214.3 233.3,258 201.1,274.1 113.7,230.4" fill="#24272d" />
                    <polygon points="146.4,216.1 152.3,219.1 146.8,221.9 140.8,218.9" fill="#3d424b" />
                    <polygon points="154.1,220 160,223 154.5,225.7 148.5,222.7" fill="#3d424b" />
                    <polygon points="161.8,223.8 167.8,226.8 162.2,229.6 156.2,226.6" fill="#3d424b" />
                    <polygon points="169.5,227.7 175.5,230.7 169.9,233.4 164,230.4" fill="#3d424b" />
                    <polygon points="177.2,231.5 183.2,234.5 177.6,237.3 171.7,234.3" fill="#3d424b" />
                    <polygon points="184.9,235.4 190.9,238.4 185.3,241.1 179.4,238.1" fill="#3d424b" />
                    <polygon points="192.6,239.2 198.6,242.2 193,245 187.1,242" fill="#3d424b" />
                    <polygon points="200.3,243.1 206.3,246.1 200.8,248.8 194.8,245.8" fill="#3d424b" />
                    <polygon points="208,246.9 214,249.9 208.5,252.7 202.5,249.7" fill="#3d424b" />
                    <polygon points="215.7,250.8 221.7,253.8 216.2,256.5 210.2,253.6" fill="#3d424b" />
                    <polygon points="223.4,254.6 229.4,257.6 223.9,260.4 217.9,257.4" fill="#3d424b" />
                    <polygon points="139,219.8 145,222.8 139.5,225.5 133.5,222.6" fill="#3d424b" />
                    <polygon points="146.7,223.7 152.7,226.6 147.2,229.4 141.2,226.4" fill="#3d424b" />
                    <polygon points="154.4,227.5 160.4,230.5 154.9,233.3 148.9,230.3" fill="#3d424b" />
                    <polygon points="162.1,231.4 168.1,234.3 162.6,237.1 156.6,234.1" fill="#3d424b" />
                    <polygon points="169.8,235.2 175.8,238.2 170.3,241 164.3,238" fill="#3d424b" />
                    <polygon points="177.5,239.1 183.5,242.1 178,244.8 172,241.8" fill="#3d424b" />
                    <polygon points="185.2,242.9 191.2,245.9 185.7,248.7 179.7,245.7" fill="#3d424b" />
                    <polygon points="192.9,246.8 198.9,249.8 193.4,252.5 187.4,249.5" fill="#3d424b" />
                    <polygon points="200.6,250.6 206.6,253.6 201.1,256.4 195.1,253.4" fill="#3d424b" />
                    <polygon points="208.3,254.5 214.3,257.5 208.8,260.2 202.8,257.2" fill="#3d424b" />
                    <polygon points="216,258.3 222,261.3 216.5,264.1 210.5,261.1" fill="#3d424b" />
                    <polygon points="131.6,223.5 137.6,226.5 132.1,229.2 126.1,226.2" fill="#3d424b" />
                    <polygon points="139.3,227.3 145.3,230.3 139.8,233.1 133.8,230.1" fill="#3d424b" />
                    <polygon points="147,231.2 153,234.2 147.5,236.9 141.5,233.9" fill="#3d424b" />
                    <polygon points="154.8,235 160.7,238 155.2,240.8 149.2,237.8" fill="#3d424b" />
                    <polygon points="162.5,238.9 168.4,241.9 162.9,244.6 156.9,241.7" fill="#3d424b" />
                    <polygon points="170.2,242.7 176.1,245.7 170.6,248.5 164.6,245.5" fill="#3d424b" />
                    <polygon points="177.9,246.6 183.8,249.6 178.3,252.3 172.3,249.4" fill="#3d424b" />
                    <polygon points="185.6,250.4 191.6,253.4 186,256.2 180.1,253.2" fill="#3d424b" />
                    <polygon points="193.3,254.3 199.3,257.3 193.7,260.1 187.8,257.1" fill="#3d424b" />
                    <polygon points="201,258.2 207,261.1 201.4,263.9 195.5,260.9" fill="#3d424b" />
                    <polygon points="208.7,262 214.7,265 209.2,267.8 203.2,264.8" fill="#3d424b" />
                    <polygon points="124.3,227.2 130.3,230.2 124.7,232.9 118.8,229.9" fill="#3d424b" />
                    <polygon points="132,231 138,234 132.4,236.8 126.5,233.8" fill="#3d424b" />
                    <polygon points="139.7,234.9 145.7,237.9 140.1,240.6 134.2,237.6" fill="#3d424b" />
                    <polygon points="147.4,238.7 153.4,241.7 147.9,244.5 141.9,241.5" fill="#3d424b" />
                    <polygon points="155.1,242.6 161.1,245.6 155.6,248.3 149.6,245.3" fill="#3d424b" />
                    <polygon points="162.8,246.4 168.8,249.4 163.3,252.2 157.3,249.2" fill="#3d424b" />
                    <polygon points="170.5,250.3 176.5,253.3 171,256 165,253" fill="#3d424b" />
                    <polygon points="178.2,254.1 184.2,257.1 178.7,259.9 172.7,256.9" fill="#3d424b" />
                    <polygon points="185.9,258 191.9,261 186.4,263.7 180.4,260.7" fill="#3d424b" />
                    <polygon points="193.6,261.8 199.6,264.8 194.1,267.6 188.1,264.6" fill="#3d424b" />
                    <polygon points="201.3,265.7 207.3,268.7 201.8,271.4 195.8,268.4" fill="#3d424b" />
                    <polygon points="134.9,246 169.4,263.3 151.7,272.1 117.2,254.9" fill="#7d8591" />
                    <polygon points="143.6,206.6 251.7,260.6 251.7,179.4 143.6,125.3" fill="#1a1c20" />
                    <polygon points="255.4,258.8 251.7,260.6 251.7,179.4 255.4,177.6" fill="#6d7480" />
                    <polygon points="147.3,123.5 255.4,177.6 251.7,179.4 143.6,125.3" fill="#aab1bc" />
                    <polyline
                      points="143.6,125.3 251.7,179.4 255.4,177.6"
                      fill="none"
                      stroke="#c4cad3"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="251.7,179.4 251.7,260.6"
                      fill="none"
                      stroke="#c4cad3"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      opacity="0.5"
                    />
                    <polygon points="146.8,200.2 248.5,251 248.5,181.3 146.8,130.5" fill="#f4f5f6" />
                  </svg>
                  <div
                    style="
                      position: absolute;
                      left: 146.8px;
                      top: 130.5px;
                      width: 102px;
                      height: 70px;
                      overflow: hidden;
                      background: #f4f5f6;
                      transform: matrix(1, 0.5, 0, 1, 0, 0);
                      transform-origin: 0 0;
                    "
                  >
                    <template v-if="v.s0"
                      ><div style="height: 17px; box-sizing: border-box; padding: 2px 4px; background: #d9dce0">
                        <div
                          style="
                            height: 13px;
                            border-radius: 3px;
                            background: #ffffff;
                            padding: 0 4px;
                            font-size: 9.5px;
                            line-height: 13px;
                            white-space: nowrap;
                            overflow: hidden;
                            color: #131417;
                          "
                        >
                          {{ v.host }}
                        </div>
                      </div>
                      <div
                        style="
                          padding-top: 14px;
                          text-align: center;
                          font-size: 12px;
                          line-height: 16px;
                          font-weight: 600;
                          color: #131417;
                        "
                      >
                        Looking up
                      </div></template
                    ><template v-if="v.s1"
                      ><div style="height: 17px; box-sizing: border-box; padding: 2px 4px; background: #d9dce0">
                        <div
                          style="
                            height: 13px;
                            border-radius: 3px;
                            background: #ffffff;
                            padding: 0 4px;
                            font-size: 9.5px;
                            line-height: 13px;
                            white-space: nowrap;
                            overflow: hidden;
                            color: #131417;
                          "
                        >
                          {{ v.host }}
                        </div>
                      </div>
                      <div
                        style="
                          padding-top: 14px;
                          text-align: center;
                          font-size: 12px;
                          line-height: 16px;
                          font-weight: 600;
                          color: #131417;
                        "
                      >
                        Looking up
                      </div></template
                    ><template v-if="v.s2"
                      ><div style="height: 17px; box-sizing: border-box; padding: 2px 4px; background: #d9dce0">
                        <div
                          style="
                            height: 13px;
                            border-radius: 3px;
                            background: #ffffff;
                            padding: 0 4px;
                            font-size: 9.5px;
                            line-height: 13px;
                            white-space: nowrap;
                            overflow: hidden;
                            color: #131417;
                          "
                        >
                          {{ v.host }}
                        </div>
                      </div>
                      <div
                        style="
                          padding-top: 14px;
                          text-align: center;
                          font-size: 12px;
                          line-height: 16px;
                          font-weight: 600;
                          color: #131417;
                        "
                      >
                        Looking up
                      </div></template
                    ><template v-if="v.s3"
                      ><div style="height: 17px; box-sizing: border-box; padding: 2px 4px; background: #d9dce0">
                        <div
                          style="
                            height: 13px;
                            border-radius: 3px;
                            background: #ffffff;
                            padding: 0 4px;
                            font-size: 9.5px;
                            line-height: 13px;
                            white-space: nowrap;
                            overflow: hidden;
                            color: #131417;
                          "
                        >
                          {{ v.host }}
                        </div>
                      </div>
                      <div
                        style="
                          padding-top: 14px;
                          text-align: center;
                          font-size: 12px;
                          line-height: 16px;
                          font-weight: 600;
                          color: #131417;
                        "
                      >
                        Looking up
                      </div></template
                    ><template v-if="v.s4"
                      ><div style="height: 17px; box-sizing: border-box; padding: 2px 4px; background: #d9dce0">
                        <div
                          style="
                            height: 13px;
                            border-radius: 3px;
                            background: #ffffff;
                            padding: 0 4px;
                            font-size: 9.5px;
                            line-height: 13px;
                            white-space: nowrap;
                            overflow: hidden;
                            color: #131417;
                          "
                        >
                          {{ v.host }}
                        </div>
                      </div>
                      <div
                        style="
                          padding-top: 14px;
                          text-align: center;
                          font-size: 12px;
                          line-height: 16px;
                          font-weight: 600;
                          color: #131417;
                        "
                      >
                        Found
                      </div></template
                    >
                  </div>
                  <svg
                    aria-hidden="true"
                    width="71"
                    height="84"
                    viewBox="133 246 71 84"
                    :style="`position: absolute; left: 133px; top: 246px; width: 71px; height: 84px; filter: brightness(${v.o_router}); transition: filter .3s`"
                  >
                    <polyline
                      points="167.8,288.2 167.8,248.2"
                      fill="none"
                      stroke="#878e9a"
                      stroke-width="3.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="188.5,298.6 188.5,258.6"
                      fill="none"
                      stroke="#878e9a"
                      stroke-width="3.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polygon points="135.6,309.7 171.2,327.6 171.2,316.3 135.6,298.5" fill="#a4abb5" />
                    <polygon points="201.1,312.6 171.2,327.6 171.2,316.3 201.1,301.4" fill="#7b828d" />
                    <polygon points="165.5,283.5 201.1,301.4 171.2,316.3 135.6,298.5" fill="#dfe2e6" />
                    <polyline
                      points="135.6,298.5 171.2,316.3 201.1,301.4"
                      fill="none"
                      stroke="#ffffff"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="171.2,316.3 171.2,327.6"
                      fill="none"
                      stroke="#ffffff"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      opacity="0.5"
                    />
                    <circle cx="142.5" cy="307.4" r="1.8" fill="#56c98d" />
                    <circle cx="149.3" cy="310.9" r="1.8" fill="#56c98d" />
                    <circle cx="156.2" cy="314.3" r="1.8" fill="#f0ab4c" />
                    <circle cx="163.2" cy="317.8" r="1.8" fill="#56c98d" />
                  </svg>
                  <div
                    style="
                      position: absolute;
                      left: 83px;
                      top: 358px;
                      width: 150px;
                      text-align: center;
                      font-size: 14px;
                      line-height: 18px;
                      font-weight: 600;
                      color: #eef0f2;
                    "
                  >
                    Laptop<br ><span
                      style="
                        font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                        font-size: 12px;
                        font-weight: 400;
                        color: #8a909a;
                      "
                      >192.168.1.10</span
                    >
                  </div>
                  <div
                    style="
                      position: absolute;
                      left: 206px;
                      top: 68px;
                      width: 150px;
                      text-align: right;
                      font-size: 14px;
                      line-height: 18px;
                      font-weight: 600;
                      color: #eef0f2;
                    "
                  >
                    Root<br ><span
                      style="
                        font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                        font-size: 12px;
                        font-weight: 400;
                        color: #8a909a;
                      "
                      >198.41.0.4</span
                    >
                  </div>
                  <div
                    style="
                      position: absolute;
                      left: 609px;
                      top: 286px;
                      width: 150px;
                      text-align: center;
                      font-size: 14px;
                      line-height: 18px;
                      font-weight: 600;
                      color: #eef0f2;
                    "
                  >
                    .com<br ><span
                      style="
                        font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                        font-size: 12px;
                        font-weight: 400;
                        color: #8a909a;
                      "
                      >192.5.6.30</span
                    >
                  </div>
                  <div
                    style="
                      position: absolute;
                      left: 230px;
                      top: 196px;
                      width: 90px;
                      text-align: right;
                      font-size: 14px;
                      line-height: 18px;
                      font-weight: 600;
                      color: #eef0f2;
                    "
                  >
                    Resolver<br ><span
                      style="
                        font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                        font-size: 12px;
                        font-weight: 400;
                        color: #8a909a;
                      "
                      >8.8.8.8</span
                    >
                  </div>
                  <div
                    style="
                      position: absolute;
                      left: 664px;
                      top: 372px;
                      width: 110px;
                      text-align: left;
                      font-size: 14px;
                      line-height: 18px;
                      font-weight: 600;
                      color: #eef0f2;
                    "
                  >
                    Domain<br ><span
                      style="
                        font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                        font-size: 12px;
                        font-weight: 400;
                        color: #8a909a;
                      "
                      >198.51.100.53</span
                    >
                  </div>
                  <svg
                    aria-hidden="true"
                    width="784"
                    height="536"
                    viewBox="0 0 784 536"
                    :style="`position: absolute; left: 0; top: 0; width: 784px; height: 536px; pointer-events: none; opacity: ${v.trailOn}`"
                  >
                    <path :d="v.trailD" fill="none" :stroke="v.trailCo" stroke-width="2" stroke-opacity=".5" />
                    <path
                      :d="v.trailD"
                      fill="none"
                      :stroke="v.trailCo"
                      stroke-width="5"
                      stroke-linecap="round"
                      :stroke-dasharray="v.trailDash"
                      :stroke-dashoffset="v.trailOff"
                    />
                  </svg>
                  <template v-if="v.pkOn"
                    ><div
                      :style="`position: absolute; left: ${v.pkX}; top: ${v.pkY}; width: 0; height: 0; pointer-events: none`"
                    >
                      <svg
                        aria-hidden="true"
                        width="28"
                        height="30"
                        viewBox="0 0 28 30"
                        style="position: absolute; left: -14px; top: -19px; width: 28px; height: 30px"
                      >
                        <path d="M14 1 27 7.500 14 14 1 7.500z" :fill="v.pkT" />
                        <path d="M1 7.500 14 14v15L1 22.500z" :fill="v.pkL" />
                        <path d="M27 7.500 14 14v15l13-6.500z" :fill="v.pkR" />
                      </svg>
                      <div
                        style="
                          position: absolute;
                          left: 0;
                          top: -52px;
                          transform: translateX(-50%);
                          display: flex;
                          align-items: center;
                          gap: 4px;
                          height: 26px;
                          padding: 0 9px;
                          border-radius: 6px;
                          background: #eef0f2;
                          color: #0e0f11;
                          font-size: 14px;
                          font-weight: 600;
                          white-space: nowrap;
                        "
                      >
                        <template v-if="v.pkLock"
                          ><svg
                            aria-hidden="true"
                            width="15"
                            height="15"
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
                            <rect x="4.500" y="9" width="11" height="7.500" rx="1.800" />
                            <path d="M7 9V6.500a3 3 0 0 1 6 0V9" /></svg></template
                        ><span>{{ v.pkName }}</span>
                      </div>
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
                      Ask the resolver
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
                      Root knows who runs .com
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
                      .com knows who runs example.com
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
                      The domain server has the address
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
                      Answer saved for next time
                    </p></template
                  >
                </div>
              </div></template
            ><template v-if="v.isList"
              ><div style="height: 510px; overflow-y: auto; scrollbar-width: thin">
                <table style="width: 100%; table-layout: fixed; border-collapse: separate; border-spacing: 0">
                  <thead>
                    <tr>
                      <th
                        scope="col"
                        style="
                          width: 11%;
                          height: 36px;
                          padding: 0 12px;
                          font-size: 13px;
                          font-weight: 500;
                          color: #8a909a;
                          text-align: right;
                        "
                      >
                        ms
                      </th>
                      <th
                        scope="col"
                        style="
                          width: 23%;
                          height: 36px;
                          padding: 0 12px;
                          font-size: 13px;
                          font-weight: 500;
                          color: #8a909a;
                          text-align: left;
                        "
                      >
                        Message
                      </th>
                      <th
                        scope="col"
                        style="
                          width: 18%;
                          height: 36px;
                          padding: 0 12px;
                          font-size: 13px;
                          font-weight: 500;
                          color: #8a909a;
                          text-align: left;
                        "
                      >
                        From
                      </th>
                      <th
                        scope="col"
                        style="
                          width: 18%;
                          height: 36px;
                          padding: 0 12px;
                          font-size: 13px;
                          font-weight: 500;
                          color: #8a909a;
                          text-align: left;
                        "
                      >
                        To
                      </th>
                      <th
                        scope="col"
                        style="
                          width: 14%;
                          height: 36px;
                          padding: 0 12px;
                          font-size: 13px;
                          font-weight: 500;
                          color: #8a909a;
                          text-align: right;
                        "
                      >
                        Bytes
                      </th>
                      <th
                        scope="col"
                        style="
                          width: 16%;
                          height: 36px;
                          padding: 0 12px;
                          font-size: 13px;
                          font-weight: 500;
                          color: #8a909a;
                          text-align: left;
                        "
                      >
                        Sealed
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb0}; font-family: 'IBM Plex Mono', Consolas, monospace; font-size: 13px; text-align: right; color: #b3b8c0`"
                      >
                        0
                      </td>
                      <th
                        scope="row"
                        :style="`height: 36px; box-sizing: border-box; padding: 0 4px; border-top: 1px solid #24272c; background: ${v.rb0}; text-align: left`"
                      >
                        <button
                          type="button"
                          :style="`display: flex; align-items: center; gap: 8px; width: 100%; height: 32px; padding: 0 8px; border-radius: 6px; font-size: 14px; font-weight: 600; opacity: ${v.ro0}`"
                          @click="v.pick0"
                        >
                          <span
                            aria-hidden="true"
                            style="width: 8px; height: 8px; border-radius: 2px; background: #74a9ff"
                          />Query
                        </button>
                      </th>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb0}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Laptop
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb0}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Resolver
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb0}; font-family: 'IBM Plex Mono', Consolas, monospace; font-size: 13px; text-align: right; color: #b3b8c0`"
                      >
                        75
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb0}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        No
                      </td>
                    </tr>
                    <tr>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb1}; font-family: 'IBM Plex Mono', Consolas, monospace; font-size: 13px; text-align: right; color: #b3b8c0`"
                      >
                        12
                      </td>
                      <th
                        scope="row"
                        :style="`height: 36px; box-sizing: border-box; padding: 0 4px; border-top: 1px solid #24272c; background: ${v.rb1}; text-align: left`"
                      >
                        <button
                          type="button"
                          :style="`display: flex; align-items: center; gap: 8px; width: 100%; height: 32px; padding: 0 8px; border-radius: 6px; font-size: 14px; font-weight: 600; opacity: ${v.ro1}`"
                          @click="v.pick1"
                        >
                          <span
                            aria-hidden="true"
                            style="width: 8px; height: 8px; border-radius: 2px; background: #74a9ff"
                          />Query
                        </button>
                      </th>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb1}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Resolver
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb1}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Root
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb1}; font-family: 'IBM Plex Mono', Consolas, monospace; font-size: 13px; text-align: right; color: #b3b8c0`"
                      >
                        86
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb1}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        No
                      </td>
                    </tr>
                    <tr>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb2}; font-family: 'IBM Plex Mono', Consolas, monospace; font-size: 13px; text-align: right; color: #b3b8c0`"
                      >
                        17
                      </td>
                      <th
                        scope="row"
                        :style="`height: 36px; box-sizing: border-box; padding: 0 4px; border-top: 1px solid #24272c; background: ${v.rb2}; text-align: left`"
                      >
                        <button
                          type="button"
                          :style="`display: flex; align-items: center; gap: 8px; width: 100%; height: 32px; padding: 0 8px; border-radius: 6px; font-size: 14px; font-weight: 600; opacity: ${v.ro2}`"
                          @click="v.pick2"
                        >
                          <span
                            aria-hidden="true"
                            style="width: 8px; height: 8px; border-radius: 2px; background: #74a9ff"
                          />Ask .com
                        </button>
                      </th>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb2}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Root
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb2}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Resolver
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb2}; font-family: 'IBM Plex Mono', Consolas, monospace; font-size: 13px; text-align: right; color: #b3b8c0`"
                      >
                        137
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb2}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        No
                      </td>
                    </tr>
                    <tr>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb3}; font-family: 'IBM Plex Mono', Consolas, monospace; font-size: 13px; text-align: right; color: #b3b8c0`"
                      >
                        22
                      </td>
                      <th
                        scope="row"
                        :style="`height: 36px; box-sizing: border-box; padding: 0 4px; border-top: 1px solid #24272c; background: ${v.rb3}; text-align: left`"
                      >
                        <button
                          type="button"
                          :style="`display: flex; align-items: center; gap: 8px; width: 100%; height: 32px; padding: 0 8px; border-radius: 6px; font-size: 14px; font-weight: 600; opacity: ${v.ro3}`"
                          @click="v.pick3"
                        >
                          <span
                            aria-hidden="true"
                            style="width: 8px; height: 8px; border-radius: 2px; background: #74a9ff"
                          />Query
                        </button>
                      </th>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb3}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Resolver
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb3}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        .com
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb3}; font-family: 'IBM Plex Mono', Consolas, monospace; font-size: 13px; text-align: right; color: #b3b8c0`"
                      >
                        86
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb3}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        No
                      </td>
                    </tr>
                    <tr>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb4}; font-family: 'IBM Plex Mono', Consolas, monospace; font-size: 13px; text-align: right; color: #b3b8c0`"
                      >
                        32
                      </td>
                      <th
                        scope="row"
                        :style="`height: 36px; box-sizing: border-box; padding: 0 4px; border-top: 1px solid #24272c; background: ${v.rb4}; text-align: left`"
                      >
                        <button
                          type="button"
                          :style="`display: flex; align-items: center; gap: 8px; width: 100%; height: 32px; padding: 0 8px; border-radius: 6px; font-size: 14px; font-weight: 600; opacity: ${v.ro4}`"
                          @click="v.pick4"
                        >
                          <span
                            aria-hidden="true"
                            style="width: 8px; height: 8px; border-radius: 2px; background: #74a9ff"
                          />Ask domain
                        </button>
                      </th>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb4}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        .com
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb4}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Resolver
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb4}; font-family: 'IBM Plex Mono', Consolas, monospace; font-size: 13px; text-align: right; color: #b3b8c0`"
                      >
                        154
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb4}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        No
                      </td>
                    </tr>
                    <tr>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb5}; font-family: 'IBM Plex Mono', Consolas, monospace; font-size: 13px; text-align: right; color: #b3b8c0`"
                      >
                        42
                      </td>
                      <th
                        scope="row"
                        :style="`height: 36px; box-sizing: border-box; padding: 0 4px; border-top: 1px solid #24272c; background: ${v.rb5}; text-align: left`"
                      >
                        <button
                          type="button"
                          :style="`display: flex; align-items: center; gap: 8px; width: 100%; height: 32px; padding: 0 8px; border-radius: 6px; font-size: 14px; font-weight: 600; opacity: ${v.ro5}`"
                          @click="v.pick5"
                        >
                          <span
                            aria-hidden="true"
                            style="width: 8px; height: 8px; border-radius: 2px; background: #74a9ff"
                          />Query
                        </button>
                      </th>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb5}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Resolver
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb5}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Domain
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb5}; font-family: 'IBM Plex Mono', Consolas, monospace; font-size: 13px; text-align: right; color: #b3b8c0`"
                      >
                        86
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb5}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        No
                      </td>
                    </tr>
                    <tr>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb6}; font-family: 'IBM Plex Mono', Consolas, monospace; font-size: 13px; text-align: right; color: #b3b8c0`"
                      >
                        62
                      </td>
                      <th
                        scope="row"
                        :style="`height: 36px; box-sizing: border-box; padding: 0 4px; border-top: 1px solid #24272c; background: ${v.rb6}; text-align: left`"
                      >
                        <button
                          type="button"
                          :style="`display: flex; align-items: center; gap: 8px; width: 100%; height: 32px; padding: 0 8px; border-radius: 6px; font-size: 14px; font-weight: 600; opacity: ${v.ro6}`"
                          @click="v.pick6"
                        >
                          <span
                            aria-hidden="true"
                            style="width: 8px; height: 8px; border-radius: 2px; background: #74a9ff"
                          />Address
                        </button>
                      </th>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb6}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Domain
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb6}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Resolver
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb6}; font-family: 'IBM Plex Mono', Consolas, monospace; font-size: 13px; text-align: right; color: #b3b8c0`"
                      >
                        102
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb6}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        No
                      </td>
                    </tr>
                    <tr>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb7}; font-family: 'IBM Plex Mono', Consolas, monospace; font-size: 13px; text-align: right; color: #b3b8c0`"
                      >
                        82
                      </td>
                      <th
                        scope="row"
                        :style="`height: 36px; box-sizing: border-box; padding: 0 4px; border-top: 1px solid #24272c; background: ${v.rb7}; text-align: left`"
                      >
                        <button
                          type="button"
                          :style="`display: flex; align-items: center; gap: 8px; width: 100%; height: 32px; padding: 0 8px; border-radius: 6px; font-size: 14px; font-weight: 600; opacity: ${v.ro7}`"
                          @click="v.pick7"
                        >
                          <span
                            aria-hidden="true"
                            style="width: 8px; height: 8px; border-radius: 2px; background: #74a9ff"
                          />Address
                        </button>
                      </th>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb7}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Resolver
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb7}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Laptop
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb7}; font-family: 'IBM Plex Mono', Consolas, monospace; font-size: 13px; text-align: right; color: #b3b8c0`"
                      >
                        91
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb7}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        No
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div></template
            >
          </section>
          <section v-if="!v.isPacket"
            aria-label="Message"
            style="
              flex: 1 0 300px;
              box-sizing: border-box;
              background: #131417;
              border-radius: 12px;
              padding: 12px 16px;
              overflow: hidden;
            "
          >
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 40px">
              <h2
                style="
                  margin: 0;
                  display: flex;
                  align-items: center;
                  gap: 8px;
                  font-size: 20px;
                  line-height: 26px;
                  font-weight: 600;
                "
              >
                <span
                  aria-hidden="true"
                  :style="`width: 10px; height: 10px; border-radius: 2px; background: ${v.inCo}`"
                />{{ v.inName }}
              </h2>
              <button
                type="button"
                :aria-pressed="v.spyOn"
                style="
                  display: flex;
                  align-items: center;
                  gap: 8px;
                  height: 36px;
                  padding: 0 8px;
                  border-radius: 8px;
                  color: #b3b8c0;
                  font-size: 14px;
                  white-space: nowrap;
                "
                @click="v.tSpy"
              >
                <span
                  aria-hidden="true"
                  :style="`position: relative; flex: none; width: 36px; height: 20px; border-radius: 10px; background: ${v.spyTr}; transition: background-color .15s`"
                  ><span
                    :style="`position: absolute; left: 3px; top: 3px; width: 14px; height: 14px; border-radius: 7px; background: ${v.spyKn}; transform: translateX(${v.spyX}); transition: transform .15s`"
                  /></span
                >Spy view
              </button>
            </div>
            <div
              style="
                display: flex;
                align-items: center;
                gap: 8px;
                margin-top: 2px;
                font-size: 14px;
                line-height: 20px;
                color: #b3b8c0;
              "
            >
              <span>{{ v.inFrom }}</span
              ><svg
                aria-hidden="true"
                width="16"
                height="16"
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
                <path d="M4 10h12M11.500 5.500 16 10l-4.500 4.500" /></svg
              ><span>{{ v.inTo }}</span
              ><span
                style="margin-left: auto; font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace; font-size: 13px"
                >{{ v.inBytes }} B</span
              ><template v-if="v.inLock"
                ><span style="display: flex; align-items: center; gap: 4px; color: #56c98d"
                  ><svg
                    aria-hidden="true"
                    width="16"
                    height="16"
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
                    <rect x="4.500" y="9" width="11" height="7.500" rx="1.800" />
                    <path d="M7 9V6.500a3 3 0 0 1 6 0V9" /></svg
                  >Sealed</span
                ></template
              ><template v-if="v.inOpen"
                ><span style="display: flex; align-items: center; gap: 4px; color: #f0ab4c"
                  ><svg
                    aria-hidden="true"
                    width="16"
                    height="16"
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
                    <rect x="4.500" y="9" width="11" height="7.500" rx="1.800" />
                    <path d="M7 9V6.500a3 3 0 0 1 5.800-1.100" /></svg
                  >Open</span
                ></template
              >
            </div>
            <div style="position: relative; height: 282px; margin-top: 14px">
              <div
                :style="`position: absolute; left: 0; right: 0; top: 0; height: 100%; transform: translateY(${v.stackY})`"
              >
                <button
                  type="button"
                  :style="`position: absolute; left: 0; top: 200px; width: 100%; height: 50px; z-index: 1; text-align: left; transform: translateX(${v.lx0}); transition: transform .2s cubic-bezier(.22,1,.36,1)`"
                  @click="v.pl0"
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
                    >{{ v.nm0 }}</span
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
                    >{{ v.vl0 }}</span
                  ></button
                ><button
                  type="button"
                  :style="`position: absolute; left: 0; top: 150px; width: 100%; height: 50px; z-index: 2; text-align: left; transform: translateX(${v.lx1}); transition: transform .2s cubic-bezier(.22,1,.36,1)`"
                  @click="v.pl1"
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
                    >{{ v.nm1 }}</span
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
                    >{{ v.vl1 }}</span
                  ></button
                ><button
                  type="button"
                  :style="`position: absolute; left: 0; top: 100px; width: 100%; height: 50px; z-index: 3; text-align: left; transform: translateX(${v.lx2}); transition: transform .2s cubic-bezier(.22,1,.36,1)`"
                  @click="v.pl2"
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
                    >{{ v.nm2 }}</span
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
                    >{{ v.vl2 }}</span
                  ></button
                ><template v-if="v.has3"
                  ><button
                    type="button"
                    :style="`position: absolute; left: 0; top: 50px; width: 100%; height: 50px; z-index: 4; text-align: left; transform: translateX(${v.lx3}); transition: transform .2s cubic-bezier(.22,1,.36,1)`"
                    @click="v.pl3"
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
                      >{{ v.nm3 }}</span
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
                      >{{ v.vl3 }}</span
                    >
                  </button></template
                ><template v-if="v.has4"
                  ><button
                    type="button"
                    :style="`position: absolute; left: 0; top: 0px; width: 100%; height: 50px; z-index: 5; text-align: left; transform: translateX(${v.lx4}); transition: transform .2s cubic-bezier(.22,1,.36,1)`"
                    @click="v.pl4"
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
                      >{{ v.nm4 }}</span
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
                      >{{ v.vl4 }}</span
                    >
                  </button></template
                >
              </div>
            </div>
            <dl style="margin: 0; border-top: 1px solid #24272c; padding-top: 8px">
              <template v-for="(x, index) in v.fields" :key="index"
                ><div
                  style="
                    display: flex;
                    justify-content: space-between;
                    gap: 12px;
                    padding: 4px 0;
                    font-size: 13px;
                    line-height: 18px;
                  "
                >
                  <dt style="flex: none; color: #8a909a">{{ x.k }}</dt>
                  <dd
                    style="
                      margin: 0;
                      text-align: right;
                      font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                      min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
                    "
                  >
                    {{ x.v }}
                  </dd>
                </div></template
              >
            </dl><button type="button" style="margin-top: 12px; width: 100%; height: 40px; border-radius: 8px; background: #1c1e22; color: #eef0f2; font-size: 14px; font-weight: 600" @click="v.setPacket">Open packet</button>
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
            <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px">
              <span style="font-size: 14px; color: #8a909a">What if</span
              ><button
                type="button"
                :aria-pressed="v.cacheOn"
                style="
                  display: flex;
                  align-items: center;
                  gap: 8px;
                  height: 40px;
                  padding: 0 8px;
                  border-radius: 8px;
                  color: #b3b8c0;
                  font-size: 14px;
                  white-space: nowrap;
                "
                @click="v.tCache"
              >
                <span
                  aria-hidden="true"
                  :style="`position: relative; flex: none; width: 36px; height: 20px; border-radius: 10px; background: ${v.cacheTr}; transition: background-color .15s`"
                  ><span
                    :style="`position: absolute; left: 3px; top: 3px; width: 14px; height: 14px; border-radius: 7px; background: ${v.cacheKn}; transform: translateX(${v.cacheX}); transition: transform .15s`"
                  /></span
                >Answer cached
              </button>
            </div>
          </div>
          <div style="overflow-x: auto; overflow-y: hidden; scrollbar-width: thin">
            <div style="min-width: 880px">
              <div style="display: flex; gap: 12px">
                <div style="flex: none; width: 72px; padding-top: 40px">
                  <div
                    style="
                      height: 32px;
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
                    />You
                  </div>
                  <div
                    style="
                      height: 32px;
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
                    />Root
                  </div>
                  <div
                    style="
                      height: 32px;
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
                    />.com
                  </div>
                  <div
                    style="
                      height: 32px;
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
                    />Domain
                  </div>
                </div>
                <div style="position: relative; flex: 1; min-width: 0">
                  <div style="position: relative; height: 32px; margin-bottom: 8px">
                    <button
                      type="button"
                      aria-label="Go to step 1, Ask"
                      style="
                        position: absolute;
                        left: 0%;
                        width: calc(13.91% - 2px);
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
                        >Ask</span
                      ></button
                    ><button
                      type="button"
                      aria-label="Go to step 2, Root"
                      style="
                        position: absolute;
                        left: 13.91%;
                        width: calc(24.06% - 2px);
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
                        >Root</span
                      ></button
                    ><button
                      type="button"
                      aria-label="Go to step 3, .com"
                      style="
                        position: absolute;
                        left: 37.97%;
                        width: calc(24.06% - 2px);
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
                        >.com</span
                      ></button
                    ><button
                      type="button"
                      aria-label="Go to step 4, Domain"
                      style="
                        position: absolute;
                        left: 62.03%;
                        width: calc(24.06% - 2px);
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
                        >Domain</span
                      ></button
                    ><button
                      type="button"
                      aria-label="Go to step 5, Answer"
                      style="
                        position: absolute;
                        left: 86.09%;
                        width: calc(13.91% - 2px);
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
                        >Answer</span
                      >
                    </button>
                  </div>
                  <div style="position: relative">
                    <div
                      aria-hidden="true"
                      style="
                        position: absolute;
                        left: 13.91%;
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
                        left: 37.97%;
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
                        left: 62.03%;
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
                        left: 86.09%;
                        top: 0;
                        bottom: 0;
                        width: 1px;
                        margin-left: -1.5px;
                        background: #24272c;
                      "
                    />
                    <div
                      style="position: relative; height: 32px; box-sizing: border-box; border-top: 1px solid #24272c"
                    >
                      <button
                        type="button"
                        aria-label="Open message 1, Query"
                        :style="`position: absolute; z-index: 1; left: 2.16%; width: 9.28%; top: 3px; height: 24px; border-radius: 5px; background: ${v.cb0}; color: ${v.cc0}; box-shadow: ${v.cr0}; font-size: 12.5px; line-height: 24px; font-weight: 600; font-stretch: 78%; text-align: center; white-space: nowrap; overflow: hidden`"
                        @click="v.pick0"
                      >
                        Query</button
                      ><button
                        type="button"
                        aria-label="Open message 8, Address"
                        :style="`position: absolute; z-index: 1; left: 88.25%; width: 9.28%; top: 3px; height: 24px; border-radius: 5px; background: ${v.cb7}; color: ${v.cc7}; box-shadow: ${v.cr7}; font-size: 12.5px; line-height: 24px; font-weight: 600; font-stretch: 78%; text-align: center; white-space: nowrap; overflow: hidden`"
                        @click="v.pick7"
                      >
                        Address
                      </button>
                    </div>
                    <div
                      style="position: relative; height: 32px; box-sizing: border-box; border-top: 1px solid #24272c"
                    >
                      <button
                        type="button"
                        aria-label="Open message 2, Query"
                        :style="`position: absolute; z-index: 1; left: 16.08%; width: 9.28%; top: 3px; height: 24px; border-radius: 5px; background: ${v.cb1}; color: ${v.cc1}; box-shadow: ${v.cr1}; font-size: 12.5px; line-height: 24px; font-weight: 600; font-stretch: 78%; text-align: center; white-space: nowrap; overflow: hidden`"
                        @click="v.pick1"
                      >
                        Query</button
                      ><button
                        type="button"
                        aria-label="Open message 3, Ask .com"
                        :style="`position: absolute; z-index: 1; left: 26.22%; width: 9.28%; top: 3px; height: 24px; border-radius: 5px; background: ${v.cb2}; color: ${v.cc2}; box-shadow: ${v.cr2}; font-size: 12.5px; line-height: 24px; font-weight: 600; font-stretch: 78%; text-align: center; white-space: nowrap; overflow: hidden`"
                        @click="v.pick2"
                      >
                        Ask .com
                      </button>
                    </div>
                    <div
                      style="position: relative; height: 32px; box-sizing: border-box; border-top: 1px solid #24272c"
                    >
                      <button
                        type="button"
                        aria-label="Open message 4, Query"
                        :style="`position: absolute; z-index: 1; left: 40.14%; width: 9.28%; top: 3px; height: 24px; border-radius: 5px; background: ${v.cb3}; color: ${v.cc3}; box-shadow: ${v.cr3}; font-size: 12.5px; line-height: 24px; font-weight: 600; font-stretch: 78%; text-align: center; white-space: nowrap; overflow: hidden`"
                        @click="v.pick3"
                      >
                        Query</button
                      ><button
                        type="button"
                        aria-label="Open message 5, Ask domain"
                        :style="`position: absolute; z-index: 1; left: 50.28%; width: 9.28%; top: 3px; height: 24px; border-radius: 5px; background: ${v.cb4}; color: ${v.cc4}; box-shadow: ${v.cr4}; font-size: 12.5px; line-height: 24px; font-weight: 600; font-stretch: 78%; text-align: center; white-space: nowrap; overflow: hidden`"
                        @click="v.pick4"
                      >
                        Ask domain
                      </button>
                    </div>
                    <div
                      style="position: relative; height: 32px; box-sizing: border-box; border-top: 1px solid #24272c"
                    >
                      <button
                        type="button"
                        aria-label="Open message 6, Query"
                        :style="`position: absolute; z-index: 1; left: 64.19%; width: 9.28%; top: 3px; height: 24px; border-radius: 5px; background: ${v.cb5}; color: ${v.cc5}; box-shadow: ${v.cr5}; font-size: 12.5px; line-height: 24px; font-weight: 600; font-stretch: 78%; text-align: center; white-space: nowrap; overflow: hidden`"
                        @click="v.pick5"
                      >
                        Query</button
                      ><button
                        type="button"
                        aria-label="Open message 7, Address"
                        :style="`position: absolute; z-index: 1; left: 74.34%; width: 9.28%; top: 3px; height: 24px; border-radius: 5px; background: ${v.cb6}; color: ${v.cc6}; box-shadow: ${v.cr6}; font-size: 12.5px; line-height: 24px; font-weight: 600; font-stretch: 78%; text-align: center; white-space: nowrap; overflow: hidden`"
                        @click="v.pick6"
                      >
                        Address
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
