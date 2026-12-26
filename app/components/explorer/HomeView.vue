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
                    :style="`flex: ${v.w1} 1 0; min-width: 0; overflow: hidden; white-space: nowrap; background: #74a9ff; color: #0e0f11; font-size: 12px; line-height: 24px; font-weight: 600; font-stretch: 80%; text-align: center`"
                  >
                    <div style="display: flex; flex-wrap: wrap; justify-content: center; column-gap: 4px; height: 24px">
                      <span>DNS</span><span>24</span>
                    </div>
                  </div>
                  <div
                    :style="`flex: ${v.w2} 1 0; min-width: 0; overflow: hidden; white-space: nowrap; background: #f0ab4c; color: #0e0f11; font-size: 12px; line-height: 24px; font-weight: 600; font-stretch: 80%; text-align: center`"
                  >
                    <div style="display: flex; flex-wrap: wrap; justify-content: center; column-gap: 4px; height: 24px">
                      <span>TCP</span><span>34</span>
                    </div>
                  </div>
                  <div
                    :style="`flex: ${v.w3} 1 0; min-width: 0; overflow: hidden; white-space: nowrap; background: #56c98d; color: #0e0f11; font-size: 12px; line-height: 24px; font-weight: 600; font-stretch: 80%; text-align: center`"
                  >
                    <div style="display: flex; flex-wrap: wrap; justify-content: center; column-gap: 4px; height: 24px">
                      <span>TLS</span><span>36</span>
                    </div>
                  </div>
                  <div
                    :style="`flex: ${v.w4} 1 0; min-width: 0; overflow: hidden; white-space: nowrap; background: #f58fb8; color: #0e0f11; font-size: 12px; line-height: 24px; font-weight: 600; font-stretch: 80%; text-align: center`"
                  >
                    <div style="display: flex; flex-wrap: wrap; justify-content: center; column-gap: 4px; height: 24px">
                      <span>HTTP</span><span>18</span>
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
                    width="283"
                    height="155"
                    viewBox="500 158 283 155"
                    style="
                      position: absolute;
                      left: 500px;
                      top: 158px;
                      width: 283px;
                      height: 155px;
                      filter: brightness(1);
                      transition: filter 0.3s;
                    "
                  >
                    <polygon points="502.4,242.6 638.1,310.4 638.1,299.9 502.4,232.1" fill="#15171b" />
                    <polygon points="780.7,239.2 638.1,310.4 638.1,299.9 780.7,228.7" fill="#101215" />
                    <polygon points="645,160.8 780.7,228.7 638.1,299.9 502.4,232.1" fill="#1b1d22" />
                    <polyline
                      points="502.4,232.1 638.1,299.9 780.7,228.7"
                      fill="none"
                      stroke="#3a3f48"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="638.1,299.9 638.1,310.4"
                      fill="none"
                      stroke="#3a3f48"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      opacity="0.5"
                    />
                    <polyline
                      points="645,167.7 766.9,228.7 638.1,293.1 516.2,232.1 645,167.7"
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
                    width="178"
                    height="134"
                    viewBox="404 273 178 134"
                    style="
                      position: absolute;
                      left: 404px;
                      top: 273px;
                      width: 178px;
                      height: 134px;
                      filter: brightness(1);
                      transition: filter 0.3s;
                    "
                  >
                    <polygon points="512.8,317.8 579.5,351.2 473.6,404.1 406.9,370.7" fill="#0e2f36" />
                    <polygon points="512.8,317.8 406.9,370.7 406.9,328.2 512.8,275.3" fill="#0f3b43" />
                    <polygon points="512.8,317.8 579.5,351.2 579.5,308.7 512.8,275.3" fill="#123f48" />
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
                    height="119"
                    viewBox="400 140 141 119"
                    style="
                      position: absolute;
                      left: 400px;
                      top: 140px;
                      width: 141px;
                      height: 119px;
                      fill: none;
                      stroke-linecap: round;
                      stroke-linejoin: round;
                    "
                  >
                    <path
                      d="M406.9 251L414.4 251.6Q421.9 252.2 429.9 248.2L526.6 199.9Q534.6 195.9 526.6 191.9L475.9 166.6Q467.9 162.6 461.9 155.8L454.1 146.9"
                      stroke="#08090a"
                      stroke-width="8"
                    />
                    <path
                      d="M406.9 251L414.4 251.6Q421.9 252.2 429.9 248.2L526.6 199.9Q534.6 195.9 526.6 191.9L475.9 166.6Q467.9 162.6 461.9 155.8L454.1 146.9"
                      stroke="#565d69"
                      stroke-width="4.5"
                    />
                    <path
                      d="M406.9 251L414.4 251.6Q421.9 252.2 429.9 248.2L526.6 199.9Q534.6 195.9 526.6 191.9L475.9 166.6Q467.9 162.6 461.9 155.8L454.1 146.9"
                      stroke="#8b929e"
                      stroke-width="1.2"
                      transform="translate(-.6 -1)"
                    />
                  </svg>
                  <svg
                    aria-hidden="true"
                    width="248"
                    height="100"
                    viewBox="412 277 248 100"
                    style="
                      position: absolute;
                      left: 412px;
                      top: 277px;
                      width: 248px;
                      height: 100px;
                      fill: none;
                      stroke-linecap: round;
                      stroke-linejoin: round;
                    "
                  >
                    <path
                      d="M418.4 283.2L429.4 294.2Q435.7 300.6 442.9 306L448.1 309.9Q455.2 315.3 458 323.9L462.9 339.4Q465.6 348 473.6 352L503.6 367Q511.6 371 515.4 362.8L518.2 356.8Q522 348.7 530 350.2L530 350.2Q538 351.7 546.1 347.7L622 309.7Q630 305.7 636.8 299.8L653 285.5"
                      stroke="#08090a"
                      stroke-width="8"
                    />
                    <path
                      d="M418.4 283.2L429.4 294.2Q435.7 300.6 442.9 306L448.1 309.9Q455.2 315.3 458 323.9L462.9 339.4Q465.6 348 473.6 352L503.6 367Q511.6 371 515.4 362.8L518.2 356.8Q522 348.7 530 350.2L530 350.2Q538 351.7 546.1 347.7L622 309.7Q630 305.7 636.8 299.8L653 285.5"
                      stroke="#565d69"
                      stroke-width="4.5"
                    />
                    <path
                      d="M418.4 283.2L429.4 294.2Q435.7 300.6 442.9 306L448.1 309.9Q455.2 315.3 458 323.9L462.9 339.4Q465.6 348 473.6 352L503.6 367Q511.6 371 515.4 362.8L518.2 356.8Q522 348.7 530 350.2L530 350.2Q538 351.7 546.1 347.7L622 309.7Q630 305.7 636.8 299.8L653 285.5"
                      stroke="#8b929e"
                      stroke-width="1.2"
                      transform="translate(-.6 -1)"
                    />
                  </svg>
                  <svg
                    aria-hidden="true"
                    width="178"
                    height="134"
                    viewBox="404 273 178 134"
                    style="
                      position: absolute;
                      left: 404px;
                      top: 273px;
                      width: 178px;
                      height: 134px;
                      filter: brightness(1);
                      transition: filter 0.3s;
                    "
                  >
                    <polygon
                      points="406.9,370.7 473.6,404.1 473.6,361.6 406.9,328.2"
                      fill="#2b8c99"
                      opacity="0.5"
                    />
                    <polygon
                      points="579.5,351.2 473.6,404.1 473.6,361.6 579.5,308.7"
                      fill="#1f6d79"
                      opacity="0.5"
                    />
                    <polygon
                      points="512.8,275.3 579.5,308.7 473.6,361.6 406.9,328.2"
                      fill="#3aa5b3"
                      opacity="0.34"
                    />
                    <polyline
                      points="406.9,328.2 473.6,361.6 579.5,308.7 512.8,275.3 406.9,328.2"
                      fill="none"
                      stroke="#8fe0ea"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      opacity="0.75"
                    />
                    <polyline
                      points="473.6,361.6 473.6,404.1"
                      fill="none"
                      stroke="#8fe0ea"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      opacity="0.4"
                    />
                    <polyline
                      points="502.4,290.9 523.1,301.2"
                      fill="none"
                      stroke="#c9f3f8"
                      stroke-width="1.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      opacity="0.6"
                    />
                    <polyline
                      points="504.7,312.7 527.7,324.2"
                      fill="none"
                      stroke="#c9f3f8"
                      stroke-width="1.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      opacity="0.6"
                    />
                    <polyline
                      points="438,325.4 456.4,334.6"
                      fill="none"
                      stroke="#c9f3f8"
                      stroke-width="1.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      opacity="0.6"
                    />
                    <polyline
                      points="541.5,301.2 557.6,309.2"
                      fill="none"
                      stroke="#c9f3f8"
                      stroke-width="1.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      opacity="0.6"
                    />
                    <polygon points="447.9,326.1 488.1,346.2 501,335 488.1,338 443.3,315.6" fill="#a83a31" />
                    <polygon
                      points="459.9,307.3 502.4,328.6 502.2,336.7 485.8,336.8 443.3,315.6"
                      fill="#d9dde2"
                    />
                    <polygon points="450.6,316.5 464.4,323.4 464.4,307.9 450.6,301" fill="#c3c9d1" />
                    <polygon points="475.5,317.9 464.4,323.4 464.4,307.9 475.5,302.4" fill="#9aa1ac" />
                    <polygon points="461.7,295.5 475.5,302.4 464.4,307.9 450.6,301" fill="#ffffff" />
                    <polygon points="470.7,326 482.2,331.8 482.2,325.3 470.7,319.5" fill="#c98a35" />
                    <polygon points="492.3,326.7 482.2,331.8 482.2,325.3 492.3,320.2" fill="#a06d28" />
                    <polygon points="480.8,314.5 492.3,320.2 482.2,325.3 470.7,319.5" fill="#f0ab4c" />
                  </svg>
                  <svg
                    aria-hidden="true"
                    width="109"
                    height="140"
                    viewBox="367 18 109 140"
                    :style="`position: absolute; left: 367px; top: 18px; width: 109px; height: 140px; filter: brightness(${v.o_dns}); transition: filter .3s`"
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
                    width="219"
                    height="200"
                    viewBox="533 86 219 200"
                    :style="`position: absolute; left: 533px; top: 86px; width: 219px; height: 200px; filter: brightness(${v.o_web}); transition: filter .3s`"
                  >
                    <polygon points="604.8,193.6 640.4,211.4 640.4,123.9 604.8,106.1" fill="#2c3037" />
                    <polygon points="674.9,194.2 640.4,211.4 640.4,123.9 674.9,106.7" fill="#1a1c20" />
                    <polygon points="639.2,88.8 674.9,106.7 640.4,123.9 604.8,106.1" fill="#4a4f59" />
                    <polyline
                      points="604.8,106.1 640.4,123.9 674.9,106.7"
                      fill="none"
                      stroke="#6a717d"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="640.4,123.9 640.4,211.4"
                      fill="none"
                      stroke="#6a717d"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      opacity="0.5"
                    />
                    <polygon points="607,190.2 638.1,205.8 638.1,126.8 607,111.2" fill="#0f1013" />
                    <polygon points="608.7,189 636.5,202.9 636.5,195.2 608.7,181.3" fill="#3b404a" />
                    <polyline
                      points="611.6,186.7 625.4,193.6"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="632.1" cy="196.9" r="1.7" fill="#f0ab4c" />
                    <circle cx="627.1" cy="194.4" r="1.3" fill="#6a717d" />
                    <polygon points="608.7,178.3 636.5,192.2 636.5,184.5 608.7,170.6" fill="#2f333b" />
                    <polyline
                      points="611.6,176 625.4,182.8"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="632.1" cy="186.2" r="1.7" fill="#56c98d" />
                    <circle cx="627.1" cy="183.7" r="1.3" fill="#6a717d" />
                    <polygon points="608.7,167.6 636.5,181.5 636.5,173.8 608.7,159.9" fill="#2f333b" />
                    <polyline
                      points="611.6,165.2 625.4,172.1"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="632.1" cy="175.5" r="1.7" fill="#56c98d" />
                    <circle cx="627.1" cy="172.9" r="1.3" fill="#6a717d" />
                    <polygon points="608.7,156.9 636.5,170.8 636.5,163.1 608.7,149.2" fill="#2f333b" />
                    <polyline
                      points="611.6,154.5 625.4,161.4"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="632.1" cy="164.8" r="1.7" fill="#56c98d" />
                    <circle cx="627.1" cy="162.2" r="1.3" fill="#6a717d" />
                    <polygon points="608.7,146.2 636.5,160.1 636.5,152.4 608.7,138.5" fill="#3b404a" />
                    <polyline
                      points="611.6,143.8 625.4,150.7"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="632.1" cy="154" r="1.7" fill="#56c98d" />
                    <circle cx="627.1" cy="151.5" r="1.3" fill="#6a717d" />
                    <polygon points="608.7,135.5 636.5,149.4 636.5,141.7 608.7,127.7" fill="#2f333b" />
                    <polyline
                      points="611.6,133.1 625.4,140"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="632.1" cy="143.3" r="1.7" fill="#f0ab4c" />
                    <circle cx="627.1" cy="140.8" r="1.3" fill="#6a717d" />
                    <polygon points="608.7,124.7 636.5,138.7 636.5,130.9 608.7,117" fill="#2f333b" />
                    <polyline
                      points="611.6,122.4 625.4,129.3"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="632.1" cy="132.6" r="1.7" fill="#56c98d" />
                    <circle cx="627.1" cy="130.1" r="1.3" fill="#6a717d" />
                    <polyline
                      points="666.8,121.9 666.8,185.7"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="657.2,126.8 657.2,190.5"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="647.5,131.6 647.5,195.3"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polygon points="642,212.2 677.7,230 677.7,142.5 642,124.7" fill="#2c3037" />
                    <polygon points="712.2,212.8 677.7,230 677.7,142.5 712.2,125.3" fill="#1a1c20" />
                    <polygon points="676.5,107.5 712.2,125.3 677.7,142.5 642,124.7" fill="#4a4f59" />
                    <polyline
                      points="642,124.7 677.7,142.5 712.2,125.3"
                      fill="none"
                      stroke="#6a717d"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="677.7,142.5 677.7,230"
                      fill="none"
                      stroke="#6a717d"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      opacity="0.5"
                    />
                    <polygon points="644.3,208.9 675.4,224.4 675.4,145.4 644.3,129.9" fill="#0f1013" />
                    <polygon points="645.9,207.7 673.8,221.6 673.8,213.9 645.9,199.9" fill="#2f333b" />
                    <polyline
                      points="648.9,205.3 662.7,212.2"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="669.4" cy="215.5" r="1.7" fill="#56c98d" />
                    <circle cx="664.3" cy="213" r="1.3" fill="#6a717d" />
                    <polygon points="645.9,196.9 673.8,210.9 673.8,203.1 645.9,189.2" fill="#2f333b" />
                    <polyline
                      points="648.9,194.6 662.7,201.5"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="669.4" cy="204.8" r="1.7" fill="#56c98d" />
                    <circle cx="664.3" cy="202.3" r="1.3" fill="#6a717d" />
                    <polygon points="645.9,186.2 673.8,200.1 673.8,192.4 645.9,178.5" fill="#2f333b" />
                    <polyline
                      points="648.9,183.9 662.7,190.8"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="669.4" cy="194.1" r="1.7" fill="#56c98d" />
                    <circle cx="664.3" cy="191.6" r="1.3" fill="#6a717d" />
                    <polygon points="645.9,175.5 673.8,189.4 673.8,181.7 645.9,167.8" fill="#3b404a" />
                    <polyline
                      points="648.9,173.2 662.7,180"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="669.4" cy="183.4" r="1.7" fill="#f0ab4c" />
                    <circle cx="664.3" cy="180.9" r="1.3" fill="#6a717d" />
                    <polygon points="645.9,164.8 673.8,178.7 673.8,171 645.9,157.1" fill="#2f333b" />
                    <polyline
                      points="648.9,162.4 662.7,169.3"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="669.4" cy="172.7" r="1.7" fill="#56c98d" />
                    <circle cx="664.3" cy="170.1" r="1.3" fill="#6a717d" />
                    <polygon points="645.9,154.1 673.8,168 673.8,160.3 645.9,146.4" fill="#2f333b" />
                    <polyline
                      points="648.9,151.7 662.7,158.6"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="669.4" cy="162" r="1.7" fill="#56c98d" />
                    <circle cx="664.3" cy="159.4" r="1.3" fill="#6a717d" />
                    <polygon points="645.9,143.4 673.8,157.3 673.8,149.6 645.9,135.7" fill="#2f333b" />
                    <polyline
                      points="648.9,141 662.7,147.9"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="669.4" cy="151.2" r="1.7" fill="#56c98d" />
                    <circle cx="664.3" cy="148.7" r="1.3" fill="#6a717d" />
                    <polyline
                      points="704.1,140.6 704.1,204.3"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="694.5,145.4 694.5,209.1"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="684.8,150.2 684.8,214"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polygon points="679.3,230.8 714.9,248.7 714.9,161.2 679.3,143.3" fill="#2c3037" />
                    <polygon points="749.4,231.4 714.9,248.7 714.9,161.2 749.4,143.9" fill="#1a1c20" />
                    <polygon points="713.8,126.1 749.4,143.9 714.9,161.2 679.3,143.3" fill="#4a4f59" />
                    <polyline
                      points="679.3,143.3 714.9,161.2 749.4,143.9"
                      fill="none"
                      stroke="#6a717d"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="714.9,161.2 714.9,248.7"
                      fill="none"
                      stroke="#6a717d"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      opacity="0.5"
                    />
                    <polygon points="681.6,227.5 712.6,243 712.6,164 681.6,148.5" fill="#0f1013" />
                    <polygon points="683.2,226.3 711,240.2 711,232.5 683.2,218.6" fill="#2f333b" />
                    <polyline
                      points="686.2,223.9 699.9,230.8"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="706.6" cy="234.2" r="1.7" fill="#56c98d" />
                    <circle cx="701.6" cy="231.6" r="1.3" fill="#6a717d" />
                    <polygon points="683.2,215.6 711,229.5 711,221.8 683.2,207.9" fill="#2f333b" />
                    <polyline
                      points="686.2,213.2 699.9,220.1"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="706.6" cy="223.4" r="1.7" fill="#f0ab4c" />
                    <circle cx="701.6" cy="220.9" r="1.3" fill="#6a717d" />
                    <polygon points="683.2,204.9 711,218.8 711,211.1 683.2,197.1" fill="#3b404a" />
                    <polyline
                      points="686.2,202.5 699.9,209.4"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="706.6" cy="212.7" r="1.7" fill="#56c98d" />
                    <circle cx="701.6" cy="210.2" r="1.3" fill="#6a717d" />
                    <polygon points="683.2,194.1 711,208.1 711,200.3 683.2,186.4" fill="#2f333b" />
                    <polyline
                      points="686.2,191.8 699.9,198.7"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="706.6" cy="202" r="1.7" fill="#56c98d" />
                    <circle cx="701.6" cy="199.5" r="1.3" fill="#6a717d" />
                    <polygon points="683.2,183.4 711,197.3 711,189.6 683.2,175.7" fill="#2f333b" />
                    <polyline
                      points="686.2,181.1 699.9,188"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="706.6" cy="191.3" r="1.7" fill="#56c98d" />
                    <circle cx="701.6" cy="188.8" r="1.3" fill="#6a717d" />
                    <polygon points="683.2,172.7 711,186.6 711,178.9 683.2,165" fill="#2f333b" />
                    <polyline
                      points="686.2,170.4 699.9,177.2"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="706.6" cy="180.6" r="1.7" fill="#56c98d" />
                    <circle cx="701.6" cy="178.1" r="1.3" fill="#6a717d" />
                    <polygon points="683.2,162 711,175.9 711,168.2 683.2,154.3" fill="#3b404a" />
                    <polyline
                      points="686.2,159.6 699.9,166.5"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="706.6" cy="169.9" r="1.7" fill="#f0ab4c" />
                    <circle cx="701.6" cy="167.3" r="1.3" fill="#6a717d" />
                    <polyline
                      points="741.4,159.2 741.4,222.9"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="731.7,164 731.7,227.8"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="722,168.8 722,232.6"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="622,88.7 731.2,143.3"
                      fill="none"
                      stroke="#f0ab4c"
                      stroke-width="3"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="622,88.7 731.2,143.3"
                      fill="none"
                      stroke="#ffd591"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="627.8,100.3 627.8,91.6"
                      fill="none"
                      stroke="#5c636e"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="726.7,149.8 726.7,141"
                      fill="none"
                      stroke="#5c636e"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polygon points="535.8,228.1 571.4,245.9 571.4,158.4 535.8,140.6" fill="#2c3037" />
                    <polygon points="605.9,228.7 571.4,245.9 571.4,158.4 605.9,141.2" fill="#1a1c20" />
                    <polygon points="570.2,123.3 605.9,141.2 571.4,158.4 535.8,140.6" fill="#4a4f59" />
                    <polyline
                      points="535.8,140.6 571.4,158.4 605.9,141.2"
                      fill="none"
                      stroke="#6a717d"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="571.4,158.4 571.4,245.9"
                      fill="none"
                      stroke="#6a717d"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      opacity="0.5"
                    />
                    <polygon points="538,224.7 569.1,240.2 569.1,161.2 538,145.7" fill="#0f1013" />
                    <polygon points="539.7,223.5 567.5,237.4 567.5,229.7 539.7,215.8" fill="#2f333b" />
                    <polyline
                      points="542.6,221.2 556.4,228.1"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="563.1" cy="231.4" r="1.7" fill="#56c98d" />
                    <circle cx="558.1" cy="228.9" r="1.3" fill="#6a717d" />
                    <polygon points="539.7,212.8 567.5,226.7 567.5,219 539.7,205.1" fill="#3b404a" />
                    <polyline
                      points="542.6,210.5 556.4,217.3"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="563.1" cy="220.7" r="1.7" fill="#56c98d" />
                    <circle cx="558.1" cy="218.2" r="1.3" fill="#6a717d" />
                    <polygon points="539.7,202.1 567.5,216 567.5,208.3 539.7,194.4" fill="#2f333b" />
                    <polyline
                      points="542.6,199.7 556.4,206.6"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="563.1" cy="210" r="1.7" fill="#56c98d" />
                    <circle cx="558.1" cy="207.4" r="1.3" fill="#6a717d" />
                    <polygon points="539.7,191.4 567.5,205.3 567.5,197.6 539.7,183.7" fill="#2f333b" />
                    <polyline
                      points="542.6,189 556.4,195.9"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="563.1" cy="199.3" r="1.7" fill="#56c98d" />
                    <circle cx="558.1" cy="196.7" r="1.3" fill="#6a717d" />
                    <polygon points="539.7,180.7 567.5,194.6 567.5,186.9 539.7,173" fill="#2f333b" />
                    <polyline
                      points="542.6,178.3 556.4,185.2"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="563.1" cy="188.5" r="1.7" fill="#f0ab4c" />
                    <circle cx="558.1" cy="186" r="1.3" fill="#6a717d" />
                    <polygon points="539.7,170 567.5,183.9 567.5,176.2 539.7,162.2" fill="#3b404a" />
                    <polyline
                      points="542.6,167.6 556.4,174.5"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="563.1" cy="177.8" r="1.7" fill="#56c98d" />
                    <circle cx="558.1" cy="175.3" r="1.3" fill="#6a717d" />
                    <polygon points="539.7,159.2 567.5,173.2 567.5,165.4 539.7,151.5" fill="#2f333b" />
                    <polyline
                      points="542.6,156.9 556.4,163.8"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="563.1" cy="167.1" r="1.7" fill="#56c98d" />
                    <circle cx="558.1" cy="164.6" r="1.3" fill="#6a717d" />
                    <polyline
                      points="597.9,156.4 597.9,220.2"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="588.2,161.3 588.2,225"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="578.5,166.1 578.5,229.8"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polygon points="573,246.7 608.7,264.5 608.7,177 573,159.2" fill="#2c3037" />
                    <polygon points="643.2,247.3 608.7,264.5 608.7,177 643.2,159.8" fill="#1a1c20" />
                    <polygon points="607.5,142 643.2,159.8 608.7,177 573,159.2" fill="#4a4f59" />
                    <polyline
                      points="573,159.2 608.7,177 643.2,159.8"
                      fill="none"
                      stroke="#6a717d"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="608.7,177 608.7,264.5"
                      fill="none"
                      stroke="#6a717d"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      opacity="0.5"
                    />
                    <polygon points="575.3,243.4 606.4,258.9 606.4,179.9 575.3,164.4" fill="#0f1013" />
                    <polygon points="576.9,242.2 604.8,256.1 604.8,248.4 576.9,234.4" fill="#3b404a" />
                    <polyline
                      points="579.9,239.8 593.7,246.7"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="600.4" cy="250" r="1.7" fill="#56c98d" />
                    <circle cx="595.3" cy="247.5" r="1.3" fill="#6a717d" />
                    <polygon points="576.9,231.4 604.8,245.4 604.8,237.6 576.9,223.7" fill="#2f333b" />
                    <polyline
                      points="579.9,229.1 593.7,236"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="600.4" cy="239.3" r="1.7" fill="#56c98d" />
                    <circle cx="595.3" cy="236.8" r="1.3" fill="#6a717d" />
                    <polygon points="576.9,220.7 604.8,234.6 604.8,226.9 576.9,213" fill="#2f333b" />
                    <polyline
                      points="579.9,218.4 593.7,225.3"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="600.4" cy="228.6" r="1.7" fill="#f0ab4c" />
                    <circle cx="595.3" cy="226.1" r="1.3" fill="#6a717d" />
                    <polygon points="576.9,210 604.8,223.9 604.8,216.2 576.9,202.3" fill="#2f333b" />
                    <polyline
                      points="579.9,207.7 593.7,214.5"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="600.4" cy="217.9" r="1.7" fill="#56c98d" />
                    <circle cx="595.3" cy="215.4" r="1.3" fill="#6a717d" />
                    <polygon points="576.9,199.3 604.8,213.2 604.8,205.5 576.9,191.6" fill="#3b404a" />
                    <polyline
                      points="579.9,196.9 593.7,203.8"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="600.4" cy="207.2" r="1.7" fill="#56c98d" />
                    <circle cx="595.3" cy="204.6" r="1.3" fill="#6a717d" />
                    <polygon points="576.9,188.6 604.8,202.5 604.8,194.8 576.9,180.9" fill="#2f333b" />
                    <polyline
                      points="579.9,186.2 593.7,193.1"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="600.4" cy="196.5" r="1.7" fill="#56c98d" />
                    <circle cx="595.3" cy="193.9" r="1.3" fill="#6a717d" />
                    <polygon points="576.9,177.9 604.8,191.8 604.8,184.1 576.9,170.2" fill="#2f333b" />
                    <polyline
                      points="579.9,175.5 593.7,182.4"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="600.4" cy="185.7" r="1.7" fill="#56c98d" />
                    <circle cx="595.3" cy="183.2" r="1.3" fill="#6a717d" />
                    <polyline
                      points="635.1,175.1 635.1,238.8"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="625.5,179.9 625.5,243.6"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="615.8,184.7 615.8,248.5"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polygon points="610.3,265.3 645.9,283.2 645.9,195.7 610.3,177.8" fill="#2c3037" />
                    <polygon points="680.4,265.9 645.9,283.2 645.9,195.7 680.4,178.4" fill="#1a1c20" />
                    <polygon points="644.8,160.6 680.4,178.4 645.9,195.7 610.3,177.8" fill="#4a4f59" />
                    <polyline
                      points="610.3,177.8 645.9,195.7 680.4,178.4"
                      fill="none"
                      stroke="#6a717d"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="645.9,195.7 645.9,283.2"
                      fill="none"
                      stroke="#6a717d"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      opacity="0.5"
                    />
                    <polygon points="612.6,262 643.6,277.5 643.6,198.5 612.6,183" fill="#0f1013" />
                    <polygon points="614.2,260.8 642,274.7 642,267 614.2,253.1" fill="#2f333b" />
                    <polyline
                      points="617.2,258.4 630.9,265.3"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="637.6" cy="268.7" r="1.7" fill="#f0ab4c" />
                    <circle cx="632.6" cy="266.1" r="1.3" fill="#6a717d" />
                    <polygon points="614.2,250.1 642,264 642,256.3 614.2,242.4" fill="#2f333b" />
                    <polyline
                      points="617.2,247.7 630.9,254.6"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="637.6" cy="257.9" r="1.7" fill="#56c98d" />
                    <circle cx="632.6" cy="255.4" r="1.3" fill="#6a717d" />
                    <polygon points="614.2,239.4 642,253.3 642,245.6 614.2,231.6" fill="#2f333b" />
                    <polyline
                      points="617.2,237 630.9,243.9"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="637.6" cy="247.2" r="1.7" fill="#56c98d" />
                    <circle cx="632.6" cy="244.7" r="1.3" fill="#6a717d" />
                    <polygon points="614.2,228.6 642,242.6 642,234.8 614.2,220.9" fill="#3b404a" />
                    <polyline
                      points="617.2,226.3 630.9,233.2"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="637.6" cy="236.5" r="1.7" fill="#56c98d" />
                    <circle cx="632.6" cy="234" r="1.3" fill="#6a717d" />
                    <polygon points="614.2,217.9 642,231.8 642,224.1 614.2,210.2" fill="#2f333b" />
                    <polyline
                      points="617.2,215.6 630.9,222.5"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="637.6" cy="225.8" r="1.7" fill="#56c98d" />
                    <circle cx="632.6" cy="223.3" r="1.3" fill="#6a717d" />
                    <polygon points="614.2,207.2 642,221.1 642,213.4 614.2,199.5" fill="#2f333b" />
                    <polyline
                      points="617.2,204.9 630.9,211.7"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="637.6" cy="215.1" r="1.7" fill="#f0ab4c" />
                    <circle cx="632.6" cy="212.6" r="1.3" fill="#6a717d" />
                    <polygon points="614.2,196.5 642,210.4 642,202.7 614.2,188.8" fill="#2f333b" />
                    <polyline
                      points="617.2,194.1 630.9,201"
                      fill="none"
                      stroke="#575d68"
                      stroke-width="1.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="637.6" cy="204.4" r="1.7" fill="#56c98d" />
                    <circle cx="632.6" cy="201.8" r="1.3" fill="#6a717d" />
                    <polyline
                      points="672.4,193.7 672.4,257.4"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="662.7,198.5 662.7,262.3"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="653,203.3 653,267.1"
                      fill="none"
                      stroke="#262a30"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="553,123.2 662.2,177.8"
                      fill="none"
                      stroke="#f0ab4c"
                      stroke-width="3"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="553,123.2 662.2,177.8"
                      fill="none"
                      stroke="#ffd591"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="558.8,134.8 558.8,126.1"
                      fill="none"
                      stroke="#5c636e"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="657.7,184.3 657.7,175.5"
                      fill="none"
                      stroke="#5c636e"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                  <svg
                    aria-hidden="true"
                    width="97"
                    height="177"
                    viewBox="350 119 97 177"
                    :style="`position: absolute; left: 350px; top: 119px; width: 97px; height: 177px; filter: brightness(${v.o_internet}); transition: filter .3s`"
                  >
                    <polygon points="352.9,268.9 401.2,293.1 401.2,245.6 352.9,221.4" fill="#2c3037" />
                    <polygon points="444.9,271.2 401.2,293.1 401.2,245.6 444.9,223.7" fill="#1a1c20" />
                    <polygon points="396.6,199.6 444.9,223.7 401.2,245.6 352.9,221.4" fill="#4a4f59" />
                    <polyline
                      points="352.9,221.4 401.2,245.6 444.9,223.7"
                      fill="none"
                      stroke="#6a717d"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="401.2,245.6 401.2,293.1"
                      fill="none"
                      stroke="#6a717d"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      opacity="0.5"
                    />
                    <polygon points="355.7,265.3 398.4,286.7 398.4,247.9 355.7,226.5" fill="#0f1013" />
                    <polygon points="358.4,263.2 363,265.5 363,259 358.4,256.7" fill="#55c2d4" />
                    <polygon points="365.1,266.5 369.7,268.8 369.7,262.3 365.1,260" fill="#3b404a" />
                    <polygon points="371.8,269.8 376.4,272.1 376.4,265.6 371.8,263.3" fill="#f0ab4c" />
                    <polygon points="378.4,273.2 383,275.5 383,269 378.4,266.7" fill="#3b404a" />
                    <polygon points="385.1,276.5 389.7,278.8 389.7,272.3 385.1,270" fill="#55c2d4" />
                    <polygon points="391.8,279.8 396.4,282.1 396.4,275.6 391.8,273.3" fill="#74a9ff" />
                    <polygon points="358.4,251.2 363,253.5 363,247 358.4,244.7" fill="#f0ab4c" />
                    <polygon points="365.1,254.5 369.7,256.8 369.7,250.3 365.1,248" fill="#3b404a" />
                    <polygon points="371.8,257.8 376.4,260.1 376.4,253.6 371.8,251.3" fill="#55c2d4" />
                    <polygon points="378.4,261.2 383,263.5 383,257 378.4,254.7" fill="#74a9ff" />
                    <polygon points="385.1,264.5 389.7,266.8 389.7,260.3 385.1,258" fill="#55c2d4" />
                    <polygon points="391.8,267.8 396.4,270.1 396.4,263.6 391.8,261.3" fill="#3b404a" />
                    <polygon points="358.4,239.2 363,241.5 363,235 358.4,232.7" fill="#55c2d4" />
                    <polygon points="365.1,242.5 369.7,244.8 369.7,238.3 365.1,236" fill="#74a9ff" />
                    <polygon points="371.8,245.8 376.4,248.1 376.4,241.6 371.8,239.3" fill="#55c2d4" />
                    <polygon points="378.4,249.2 383,251.5 383,245 378.4,242.7" fill="#3b404a" />
                    <polygon points="385.1,252.5 389.7,254.8 389.7,248.3 385.1,246" fill="#f0ab4c" />
                    <polygon points="391.8,255.8 396.4,258.1 396.4,251.6 391.8,249.3" fill="#3b404a" />
                    <polyline
                      points="383.9,219.7 402.4,128.3"
                      fill="none"
                      stroke="#878e9a"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="404.6,230 402.4,128.3"
                      fill="none"
                      stroke="#878e9a"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="413.9,217.4 402.4,128.3"
                      fill="none"
                      stroke="#878e9a"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="388,199.6 404.1,207.7 411.3,197.8 388,199.6"
                      fill="none"
                      stroke="#5c636e"
                      stroke-width="1.3"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="391.7,181.3 403.7,187.3 409,180 391.7,181.3"
                      fill="none"
                      stroke="#5c636e"
                      stroke-width="1.3"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="395,164.9 403.3,169 407,163.9 395,164.9"
                      fill="none"
                      stroke="#5c636e"
                      stroke-width="1.3"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polyline
                      points="397.9,150.2 402.9,152.7 405.1,149.7 397.9,150.2"
                      fill="none"
                      stroke="#5c636e"
                      stroke-width="1.3"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polygon points="392.9,125.3 397.9,125.3 397.9,143.3 392.9,143.3" fill="#dfe2e6" />
                    <polyline
                      points="402.4,134.3 395.4,134.3"
                      fill="none"
                      stroke="#878e9a"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <polygon points="406.9,125.3 411.9,125.3 411.9,143.3 406.9,143.3" fill="#dfe2e6" />
                    <polyline
                      points="402.4,134.3 409.4,134.3"
                      fill="none"
                      stroke="#878e9a"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <circle cx="402.4" cy="124.3" r="2.4" fill="#ff6a5c" />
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
                          {{ v.host }}|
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
                      /></template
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
                        Connecting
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
                        Securing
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
                        Loading
                      </div></template
                    ><template v-if="v.s5"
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
                      <div style="height: 14px; background: #1f5fbf" />
                      <div style="padding: 6px; display: grid; grid-template-columns: 1fr 34px; gap: 4px 6px">
                        <div style="height: 4px; background: #9aa1ac" />
                        <div style="grid-row: span 3; background: #f0ab4c" />
                        <div style="height: 4px; background: #c3c9d1" />
                        <div style="height: 4px; background: #c3c9d1" /></div
                    ></template>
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
                    DNS<br ><span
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
                      left: 587px;
                      top: 328px;
                      width: 150px;
                      text-align: center;
                      font-size: 14px;
                      line-height: 18px;
                      font-weight: 600;
                      color: #eef0f2;
                    "
                  >
                    Web server<br ><span
                      style="
                        font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                        font-size: 12px;
                        font-weight: 400;
                        color: #8a909a;
                      "
                      >203.0.113.10</span
                    >
                  </div>
                  <div
                    style="
                      position: absolute;
                      left: 260px;
                      top: 196px;
                      width: 80px;
                      text-align: right;
                      font-size: 14px;
                      line-height: 18px;
                      font-weight: 600;
                      color: #eef0f2;
                    "
                  >
                    Provider
                  </div>
                  <div
                    style="
                      position: absolute;
                      left: 399px;
                      top: 412px;
                      width: 150px;
                      text-align: center;
                      font-size: 14px;
                      line-height: 18px;
                      font-weight: 600;
                      color: #eef0f2;
                    "
                  >
                    Sea cable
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
                      You press Enter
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
                      Find the address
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
                      Open a connection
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
                      Agree on secret keys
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
                      The page travels sealed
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
                      The browser paints the page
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
                        DNS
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
                          />Reply
                        </button>
                      </th>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb1}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        DNS
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb1}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Laptop
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb1}; font-family: 'IBM Plex Mono', Consolas, monospace; font-size: 13px; text-align: right; color: #b3b8c0`"
                      >
                        91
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
                        24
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
                            style="width: 8px; height: 8px; border-radius: 2px; background: #f0ab4c"
                          />SYN
                        </button>
                      </th>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb2}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Laptop
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb2}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Web
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb2}; font-family: 'IBM Plex Mono', Consolas, monospace; font-size: 13px; text-align: right; color: #b3b8c0`"
                      >
                        66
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
                        41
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
                            style="width: 8px; height: 8px; border-radius: 2px; background: #f0ab4c"
                          />SYN-ACK
                        </button>
                      </th>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb3}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Web
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb3}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Laptop
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb3}; font-family: 'IBM Plex Mono', Consolas, monospace; font-size: 13px; text-align: right; color: #b3b8c0`"
                      >
                        66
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
                        58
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
                            style="width: 8px; height: 8px; border-radius: 2px; background: #f0ab4c"
                          />ACK
                        </button>
                      </th>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb4}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Laptop
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb4}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Web
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb4}; font-family: 'IBM Plex Mono', Consolas, monospace; font-size: 13px; text-align: right; color: #b3b8c0`"
                      >
                        60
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
                        58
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
                            style="width: 8px; height: 8px; border-radius: 2px; background: #56c98d"
                          />Hello
                        </button>
                      </th>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb5}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Laptop
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb5}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Web
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb5}; font-family: 'IBM Plex Mono', Consolas, monospace; font-size: 13px; text-align: right; color: #b3b8c0`"
                      >
                        571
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
                        76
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
                            style="width: 8px; height: 8px; border-radius: 2px; background: #56c98d"
                          />Certificate
                        </button>
                      </th>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb6}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Web
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb6}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Laptop
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb6}; font-family: 'IBM Plex Mono', Consolas, monospace; font-size: 13px; text-align: right; color: #b3b8c0`"
                      >
                        1,654
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb6}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Yes
                      </td>
                    </tr>
                    <tr>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb7}; font-family: 'IBM Plex Mono', Consolas, monospace; font-size: 13px; text-align: right; color: #b3b8c0`"
                      >
                        78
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
                            style="width: 8px; height: 8px; border-radius: 2px; background: #56c98d"
                          />Finished
                        </button>
                      </th>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb7}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Laptop
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb7}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Web
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb7}; font-family: 'IBM Plex Mono', Consolas, monospace; font-size: 13px; text-align: right; color: #b3b8c0`"
                      >
                        118
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb7}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Yes
                      </td>
                    </tr>
                    <tr>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb8}; font-family: 'IBM Plex Mono', Consolas, monospace; font-size: 13px; text-align: right; color: #b3b8c0`"
                      >
                        94
                      </td>
                      <th
                        scope="row"
                        :style="`height: 36px; box-sizing: border-box; padding: 0 4px; border-top: 1px solid #24272c; background: ${v.rb8}; text-align: left`"
                      >
                        <button
                          type="button"
                          :style="`display: flex; align-items: center; gap: 8px; width: 100%; height: 32px; padding: 0 8px; border-radius: 6px; font-size: 14px; font-weight: 600; opacity: ${v.ro8}`"
                          @click="v.pick8"
                        >
                          <span
                            aria-hidden="true"
                            style="width: 8px; height: 8px; border-radius: 2px; background: #f58fb8"
                          />GET /
                        </button>
                      </th>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb8}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Laptop
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb8}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Web
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb8}; font-family: 'IBM Plex Mono', Consolas, monospace; font-size: 13px; text-align: right; color: #b3b8c0`"
                      >
                        114
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb8}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Yes
                      </td>
                    </tr>
                    <tr>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb9}; font-family: 'IBM Plex Mono', Consolas, monospace; font-size: 13px; text-align: right; color: #b3b8c0`"
                      >
                        112
                      </td>
                      <th
                        scope="row"
                        :style="`height: 36px; box-sizing: border-box; padding: 0 4px; border-top: 1px solid #24272c; background: ${v.rb9}; text-align: left`"
                      >
                        <button
                          type="button"
                          :style="`display: flex; align-items: center; gap: 8px; width: 100%; height: 32px; padding: 0 8px; border-radius: 6px; font-size: 14px; font-weight: 600; opacity: ${v.ro9}`"
                          @click="v.pick9"
                        >
                          <span
                            aria-hidden="true"
                            style="width: 8px; height: 8px; border-radius: 2px; background: #f58fb8"
                          />200 OK
                        </button>
                      </th>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb9}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Web
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb9}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Laptop
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb9}; font-family: 'IBM Plex Mono', Consolas, monospace; font-size: 13px; text-align: right; color: #b3b8c0`"
                      >
                        12,636
                      </td>
                      <td
                        :style="`height: 36px; box-sizing: border-box; padding: 0 12px; border-top: 1px solid #24272c; background: ${v.rb9}; font-family: 'Instrument Sans', 'Segoe UI', system-ui, sans-serif; font-size: 13px; text-align: left; color: #b3b8c0`"
                      >
                        Yes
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
                >Address cached</button
              ><button
                type="button"
                :aria-pressed="v.plainOn"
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
                @click="v.tPlain"
              >
                <span
                  aria-hidden="true"
                  :style="`position: relative; flex: none; width: 36px; height: 20px; border-radius: 10px; background: ${v.plainTr}; transition: background-color .15s`"
                  ><span
                    :style="`position: absolute; left: 3px; top: 3px; width: 14px; height: 14px; border-radius: 7px; background: ${v.plainKn}; transform: translateX(${v.plainX}); transition: transform .15s`"
                  /></span
                >No HTTPS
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
                    />DNS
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
                      style="flex: none; width: 8px; height: 8px; border-radius: 2px; background: #f0ab4c"
                    />TCP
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
                      style="flex: none; width: 8px; height: 8px; border-radius: 2px; background: #56c98d"
                    />TLS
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
                      style="flex: none; width: 8px; height: 8px; border-radius: 2px; background: #f58fb8"
                    />HTTP
                  </div>
                </div>
                <div style="position: relative; flex: 1; min-width: 0">
                  <div style="position: relative; height: 32px; margin-bottom: 8px">
                    <button
                      type="button"
                      aria-label="Go to step 1, Enter"
                      style="
                        position: absolute;
                        left: 0%;
                        width: calc(8.39% - 2px);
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
                        >Enter</span
                      ></button
                    ><button
                      type="button"
                      aria-label="Go to step 2, Look up"
                      style="
                        position: absolute;
                        left: 8.39%;
                        width: calc(17.18% - 2px);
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
                        >Look up</span
                      ></button
                    ><button
                      type="button"
                      aria-label="Go to step 3, Connect"
                      style="
                        position: absolute;
                        left: 25.57%;
                        width: calc(24.43% - 2px);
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
                        >Connect</span
                      ></button
                    ><button
                      type="button"
                      aria-label="Go to step 4, Secure"
                      style="
                        position: absolute;
                        left: 50%;
                        width: calc(24.43% - 2px);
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
                        >Secure</span
                      ></button
                    ><button
                      type="button"
                      aria-label="Go to step 5, Exchange"
                      style="
                        position: absolute;
                        left: 74.43%;
                        width: calc(17.18% - 2px);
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
                        >Exchange</span
                      ></button
                    ><button
                      type="button"
                      aria-label="Go to step 6, Paint"
                      style="
                        position: absolute;
                        left: 91.61%;
                        width: calc(8.39% - 2px);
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
                        >Paint</span
                      >
                    </button>
                  </div>
                  <div style="position: relative">
                    <div
                      aria-hidden="true"
                      style="
                        position: absolute;
                        left: 8.39%;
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
                        left: 25.57%;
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
                        left: 74.43%;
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
                        left: 91.61%;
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
                        :style="`position: absolute; z-index: 1; left: 9.94%; width: 6.63%; top: 3px; height: 24px; border-radius: 5px; background: ${v.cb0}; color: ${v.cc0}; box-shadow: ${v.cr0}; font-size: 12.5px; line-height: 24px; font-weight: 600; font-stretch: 78%; text-align: center; white-space: nowrap; overflow: hidden`"
                        @click="v.pick0"
                      >
                        Query</button
                      ><button
                        type="button"
                        aria-label="Open message 2, Reply"
                        :style="`position: absolute; z-index: 1; left: 17.18%; width: 6.63%; top: 3px; height: 24px; border-radius: 5px; background: ${v.cb1}; color: ${v.cc1}; box-shadow: ${v.cr1}; font-size: 12.5px; line-height: 24px; font-weight: 600; font-stretch: 78%; text-align: center; white-space: nowrap; overflow: hidden`"
                        @click="v.pick1"
                      >
                        Reply
                      </button>
                    </div>
                    <div
                      style="position: relative; height: 32px; box-sizing: border-box; border-top: 1px solid #24272c"
                    >
                      <button
                        type="button"
                        aria-label="Open message 3, SYN"
                        :style="`position: absolute; z-index: 1; left: 27.12%; width: 6.63%; top: 3px; height: 24px; border-radius: 5px; background: ${v.cb2}; color: ${v.cc2}; box-shadow: ${v.cr2}; font-size: 12.5px; line-height: 24px; font-weight: 600; font-stretch: 78%; text-align: center; white-space: nowrap; overflow: hidden`"
                        @click="v.pick2"
                      >
                        SYN</button
                      ><button
                        type="button"
                        aria-label="Open message 4, SYN-ACK"
                        :style="`position: absolute; z-index: 1; left: 34.36%; width: 6.63%; top: 3px; height: 24px; border-radius: 5px; background: ${v.cb3}; color: ${v.cc3}; box-shadow: ${v.cr3}; font-size: 12.5px; line-height: 24px; font-weight: 600; font-stretch: 78%; text-align: center; white-space: nowrap; overflow: hidden`"
                        @click="v.pick3"
                      >
                        SYN-ACK</button
                      ><button
                        type="button"
                        aria-label="Open message 5, ACK"
                        :style="`position: absolute; z-index: 1; left: 41.61%; width: 6.63%; top: 3px; height: 24px; border-radius: 5px; background: ${v.cb4}; color: ${v.cc4}; box-shadow: ${v.cr4}; font-size: 12.5px; line-height: 24px; font-weight: 600; font-stretch: 78%; text-align: center; white-space: nowrap; overflow: hidden`"
                        @click="v.pick4"
                      >
                        ACK
                      </button>
                    </div>
                    <div
                      style="position: relative; height: 32px; box-sizing: border-box; border-top: 1px solid #24272c"
                    >
                      <button
                        type="button"
                        aria-label="Open message 6, Hello"
                        :style="`position: absolute; z-index: 1; left: 51.55%; width: 6.63%; top: 3px; height: 24px; border-radius: 5px; background: ${v.cb5}; color: ${v.cc5}; box-shadow: ${v.cr5}; font-size: 12.5px; line-height: 24px; font-weight: 600; font-stretch: 78%; text-align: center; white-space: nowrap; overflow: hidden`"
                        @click="v.pick5"
                      >
                        Hello</button
                      ><button
                        type="button"
                        aria-label="Open message 7, Certificate"
                        :style="`position: absolute; z-index: 1; left: 58.79%; width: 6.63%; top: 3px; height: 24px; border-radius: 5px; background: ${v.cb6}; color: ${v.cc6}; box-shadow: ${v.cr6}; font-size: 12.5px; line-height: 24px; font-weight: 600; font-stretch: 78%; text-align: center; white-space: nowrap; overflow: hidden`"
                        @click="v.pick6"
                      >
                        Certificate</button
                      ><button
                        type="button"
                        aria-label="Open message 8, Finished"
                        :style="`position: absolute; z-index: 1; left: 66.03%; width: 6.63%; top: 3px; height: 24px; border-radius: 5px; background: ${v.cb7}; color: ${v.cc7}; box-shadow: ${v.cr7}; font-size: 12.5px; line-height: 24px; font-weight: 600; font-stretch: 78%; text-align: center; white-space: nowrap; overflow: hidden`"
                        @click="v.pick7"
                      >
                        Finished
                      </button>
                    </div>
                    <div
                      style="position: relative; height: 32px; box-sizing: border-box; border-top: 1px solid #24272c"
                    >
                      <button
                        type="button"
                        aria-label="Open message 9, GET /"
                        :style="`position: absolute; z-index: 1; left: 75.97%; width: 6.63%; top: 3px; height: 24px; border-radius: 5px; background: ${v.cb8}; color: ${v.cc8}; box-shadow: ${v.cr8}; font-size: 12.5px; line-height: 24px; font-weight: 600; font-stretch: 78%; text-align: center; white-space: nowrap; overflow: hidden`"
                        @click="v.pick8"
                      >
                        GET /</button
                      ><button
                        type="button"
                        aria-label="Open message 10, 200 OK"
                        :style="`position: absolute; z-index: 1; left: 83.22%; width: 6.63%; top: 3px; height: 24px; border-radius: 5px; background: ${v.cb9}; color: ${v.cc9}; box-shadow: ${v.cr9}; font-size: 12.5px; line-height: 24px; font-weight: 600; font-stretch: 78%; text-align: center; white-space: nowrap; overflow: hidden`"
                        @click="v.pick9"
                      >
                        200 OK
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
