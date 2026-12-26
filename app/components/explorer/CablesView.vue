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
    <div style="flex: 1; min-height: 828px; display: flex; gap: 8px">
      <ExplorerMapNav :v="v" />
      <main
        style="position: relative; flex: 1; min-width: 0; border-radius: 12px; overflow: hidden; background: #0e1013"
      >
        <div style="position: absolute; inset: 0">
          <canvas
            :ref="v.cv"
            tabindex="0"
            role="img"
            aria-label="World map of submarine cables. Arrow keys move it, plus and minus zoom."
            style="
              position: absolute;
              left: 0;
              top: 0;
              width: 100%;
              height: 100%;
              display: block;
              touch-action: none;
              cursor: grab;
              outline-offset: -3px;
            "
          />
        </div>
        <template v-if="v.tip"
          ><div
            :style="`position: absolute; left: ${v.tipX}; top: ${v.tipY}; transform: ${v.tipShift}; pointer-events: none; padding: 8px 12px; border-radius: 8px; background: #eef0f2; color: #0e0f11; white-space: nowrap`"
          >
            <div style="font-size: 14px; line-height: 18px; font-weight: 600">{{ v.tipName }}</div>
            <div style="font-size: 12px; line-height: 16px; color: #3a3e46">{{ v.tipSub }}</div>
          </div></template
        ><template v-if="v.loading"
          ><p
            role="status"
            style="
              position: absolute;
              left: 0;
              right: 0;
              top: 44%;
              margin: 0;
              text-align: center;
              font-size: 15px;
              color: #b3b8c0;
            "
          >
            Loading the map
          </p></template
        ><template v-if="v.failed"
          ><div
            role="alert"
            style="position: absolute; left: 0; right: 0; top: 40%; text-align: center; font-size: 15px; color: #b3b8c0"
          >
            <p style="margin: 0 0 12px">The map data did not load.</p>
            <button
              type="button"
              style="
                height: 44px;
                padding: 0 18px;
                border-radius: 8px;
                background: #eef0f2;
                color: #0e0f11;
                font-weight: 600;
              "
              @click="v.retry"
            >
              Load it again
            </button>
          </div></template
        >
        <section
          aria-label="Cables and paths"
          style="
            position: absolute;
            box-sizing: border-box;
            background: #131417;
            border: 1px solid #24272c;
            border-radius: 12px;
            left: 8px;
            top: 8px;
            bottom: 8px;
            width: 280px;
            padding: 12px;
            display: flex;
            flex-direction: column;
            gap: 12px;
          "
        >
          <h1 style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); margin: 0">
            World cable map
          </h1>
          <div style="display: flex; background: #1c1e22; border-radius: 8px; padding: 2px">
            <button
              type="button"
              :aria-pressed="v.tab_cablesOn"
              :style="`flex: 1; height: 32px; border-radius: 6px; font-size: 14px; font-weight: 500; background: ${v.tab_cablesBg}; color: ${v.tab_cablesCo}`"
              @click="v.set_cables"
            >
              Cables</button
            ><button
              type="button"
              :aria-pressed="v.tab_pathOn"
              :style="`flex: 1; height: 32px; border-radius: 6px; font-size: 14px; font-weight: 500; background: ${v.tab_pathBg}; color: ${v.tab_pathCo}`"
              @click="v.set_path"
            >
              Trace a path
            </button>
          </div>
          <template v-if="v.is_cables"
            ><div style="flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 10px">
              <div style="margin: 0 -6px; padding-bottom: 8px; border-bottom: 1px solid #24272c">
                <button
                  type="button"
                  :aria-pressed="v.seaOn"
                  style="
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    width: 100%;
                    height: 34px;
                    padding: 0 6px;
                    border-radius: 8px;
                    font-size: 14px;
                    text-align: left;
                  "
                  @click="v.tsea"
                >
                  <span
                    aria-hidden="true"
                    style="flex: none; width: 20px; height: 0; border-top: 3px solid #55c2d4"
                  /><span style="flex: 1; font-weight: 500">Sea cables</span
                  ><span
                    style="font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace; font-size: 12px; color: #8a909a"
                    >1.0M km</span
                  ><span
                    aria-hidden="true"
                    :style="`position: relative; flex: none; width: 36px; height: 20px; border-radius: 10px; background: ${v.seaTr}; transition: background-color .15s`"
                    ><span
                      :style="`position: absolute; left: 3px; top: 3px; width: 14px; height: 14px; border-radius: 7px; background: ${v.seaKn}; transform: translateX(${v.seaX}); transition: transform .15s`"
                    /></span></button
                ><button
                  type="button"
                  :aria-pressed="v.planOn"
                  style="
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    width: 100%;
                    height: 34px;
                    padding: 0 6px;
                    border-radius: 8px;
                    font-size: 14px;
                    text-align: left;
                  "
                  @click="v.tplan"
                >
                  <span
                    aria-hidden="true"
                    style="flex: none; width: 20px; height: 0; border-top: 2px dashed #b3b8c0"
                  /><span style="flex: 1; font-weight: 500">Planned</span
                  ><span
                    style="font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace; font-size: 12px; color: #8a909a"
                    >4 cables</span
                  ><span
                    aria-hidden="true"
                    :style="`position: relative; flex: none; width: 36px; height: 20px; border-radius: 10px; background: ${v.planTr}; transition: background-color .15s`"
                    ><span
                      :style="`position: absolute; left: 3px; top: 3px; width: 14px; height: 14px; border-radius: 7px; background: ${v.planKn}; transform: translateX(${v.planX}); transition: transform .15s`"
                    /></span>
                </button>
              </div>
              <label
                for="q"
                style="
                  display: flex;
                  align-items: center;
                  gap: 8px;
                  height: 36px;
                  box-sizing: border-box;
                  padding: 0 10px;
                  border-radius: 8px;
                  background: #1c1e22;
                  border: 1px solid #6f7681;
                  color: #8a909a;
                "
                ><svg
                  aria-hidden="true"
                  width="18"
                  height="18"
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
                  <circle cx="9" cy="9" r="5" />
                  <path d="m12.800 12.800 3.700 3.700" /></svg
                ><span style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%)"
                  >Find a cable, country or town</span
                ><input
                  id="q"
                  type="search"
                  :value="v.q"
                  placeholder="Cable, country or town"
                  autocomplete="off"
                  style="
                    flex: 1;
                    min-width: 0;
                    height: 30px;
                    border: 0;
                    padding: 0;
                    background: transparent;
                    color: #eef0f2;
                    font-size: 14px;
                  "
                  @input="v.setQ"
              ></label>
              <div
                style="
                  flex: 1;
                  min-height: 0;
                  overflow-y: auto;
                  scrollbar-width: thin;
                  scrollbar-color: #3a3e46 transparent;
                  margin: 0 -8px 0 -6px;
                "
              >
                <template v-for="(r, index) in v.rows" :key="index"
                  ><button
                    type="button"
                    :aria-pressed="r.on"
                    :style="`display: flex; align-items: center; gap: 10px; width: 100%; height: 34px; padding: 0 8px 0 6px; border-radius: 8px; background: ${r.bg}; text-align: left`"
                    @click="r.pick"
                  >
                    <span
                      aria-hidden="true"
                      :style="`flex: none; width: 14px; border-top: 3px ${r.dash} #55c2d4`"
                    /><span
                      style="
                        flex: 1;
                        min-width: 0;
                        font-size: 14px;
                        font-weight: 500;
                        white-space: nowrap;
                        overflow: hidden;
                        text-overflow: ellipsis;
                      "
                      >{{ r.name }}</span
                    ><span
                      :style="`flex: none; font-family: 'IBM Plex Mono', Consolas, monospace; font-size: 12px; color: ${r.yc}`"
                      >{{ r.year }}</span
                    >
                  </button></template
                ><template v-if="v.empty"
                  ><p style="margin: 12px 6px; font-size: 14px; color: #b3b8c0">
                    Nothing matches. Try a country or a town.
                  </p></template
                >
              </div>
            </div></template
          ><template v-if="v.is_path"
            ><div style="flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 14px">
              <div style="display: flex; align-items: center; border-radius: 10px; background: #1c1e22">
                <div style="flex: 1; min-width: 0">
                  <button
                    type="button"
                    style="
                      display: flex;
                      align-items: center;
                      gap: 10px;
                      width: 100%;
                      height: 44px;
                      padding: 0 12px;
                      text-align: left;
                    "
                    @click="v.pickFrom"
                  >
                    <span style="flex: none; width: 34px; font-size: 13px; color: #8a909a">From</span
                    ><span
                      style="
                        font-size: 16px;
                        font-weight: 600;
                        white-space: nowrap;
                        overflow: hidden;
                        text-overflow: ellipsis;
                      "
                      >{{ v.from }}</span
                    >
                  </button>
                  <div style="height: 1px; margin-left: 12px; background: #3a3e46" />
                  <button
                    type="button"
                    style="
                      display: flex;
                      align-items: center;
                      gap: 10px;
                      width: 100%;
                      height: 44px;
                      padding: 0 12px;
                      text-align: left;
                    "
                    @click="v.pickTo"
                  >
                    <span style="flex: none; width: 34px; font-size: 13px; color: #8a909a">To</span
                    ><span
                      style="
                        font-size: 16px;
                        font-weight: 600;
                        white-space: nowrap;
                        overflow: hidden;
                        text-overflow: ellipsis;
                      "
                      >{{ v.to }}</span
                    >
                  </button>
                </div>
                <button
                  type="button"
                  aria-label="Swap the two cities"
                  style="
                    flex: none;
                    width: 44px;
                    height: 88px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: #b3b8c0;
                  "
                  @click="v.swap"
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
                    <path d="M6.500 4v12M3.500 13l3 3 3-3M13.500 16V4M10.500 7l3-3 3 3" />
                  </svg>
                </button>
              </div>
              <template v-if="v.picking"
                ><div style="flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 8px">
                  <label
                    for="q2"
                    style="
                      display: flex;
                      align-items: center;
                      gap: 8px;
                      height: 36px;
                      box-sizing: border-box;
                      padding: 0 10px;
                      border-radius: 8px;
                      background: #1c1e22;
                      border: 1px solid #6f7681;
                      color: #8a909a;
                    "
                    ><svg
                      aria-hidden="true"
                      width="18"
                      height="18"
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
                      <circle cx="9" cy="9" r="5" />
                      <path d="m12.800 12.800 3.700 3.700" /></svg
                    ><span style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%)"
                      >Find a city</span
                    ><input
                      id="q2"
                      type="search"
                      :value="v.q"
                      placeholder="City or country"
                      autocomplete="off"
                      style="
                        flex: 1;
                        min-width: 0;
                        height: 30px;
                        border: 0;
                        padding: 0;
                        background: transparent;
                        color: #eef0f2;
                        font-size: 14px;
                      "
                      @input="v.setQ"
                  ></label>
                  <div
                    style="
                      flex: 1;
                      min-height: 0;
                      overflow-y: auto;
                      scrollbar-width: thin;
                      scrollbar-color: #3a3e46 transparent;
                      margin: 0 -8px;
                    "
                  >
                    <template v-for="(p, index) in v.places" :key="index"
                      ><button
                        type="button"
                        style="
                          display: flex;
                          align-items: baseline;
                          justify-content: space-between;
                          gap: 10px;
                          width: 100%;
                          height: 34px;
                          line-height: 34px;
                          padding: 0 8px;
                          border-radius: 8px;
                          text-align: left;
                        "
                        @click="p.pick"
                      >
                        <span style="font-size: 14px; font-weight: 500; white-space: nowrap">{{ p.n }}</span
                        ><span
                          style="
                            min-width: 0;
                            font-size: 12px;
                            color: #8a909a;
                            white-space: nowrap;
                            overflow: hidden;
                            text-overflow: ellipsis;
                          "
                          >{{ p.c }}</span
                        >
                      </button></template
                    ><template v-if="v.empty"
                      ><p style="margin: 12px 8px; font-size: 14px; color: #b3b8c0">
                        No city by that name here.
                      </p></template
                    >
                  </div>
                </div></template
              ><template v-if="v.route"
                ><div style="flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 14px">
                  <template v-if="v.noWay"
                    ><p style="margin: 0; font-size: 14px; line-height: 20px; color: #b3b8c0">
                      {{ v.noWayText }}
                    </p></template
                  ><template v-if="v.found"
                    ><div>
                      <div style="display: flex; align-items: flex-end; justify-content: space-between; gap: 12px">
                        <div>
                          <div
                            style="
                              font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                              font-size: 40px;
                              line-height: 44px;
                              font-weight: 500;
                              letter-spacing: -0.02em;
                            "
                          >
                            {{ v.ms }}<span style="font-size: 16px; color: #8a909a; letter-spacing: 0"> ms</span>
                          </div>
                          <div style="font-size: 13px; line-height: 18px; color: #8a909a">Light, one way</div>
                        </div>
                        <div style="text-align: right">
                          <template v-if="v.later"
                            ><div
                              style="
                                font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                                font-size: 14px;
                                line-height: 20px;
                                color: #ff6a5c;
                              "
                            >
                              {{ v.extra }}
                            </div></template
                          >
                          <div
                            style="
                              font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                              font-size: 14px;
                              line-height: 20px;
                            "
                          >
                            {{ v.kmText }} km
                          </div>
                          <div
                            style="
                              font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                              font-size: 14px;
                              line-height: 20px;
                              color: #8a909a;
                            "
                          >
                            {{ v.both }} ms return
                          </div>
                        </div>
                      </div>
                      <div style="margin-top: 10px">
                        <div
                          aria-hidden="true"
                          style="display: flex; gap: 2px; height: 8px; border-radius: 4px; overflow: hidden"
                        >
                          <div :style="`flex: ${v.seaW} 1 0; background: #55c2d4`" />
                          <div :style="`flex: ${v.landW} 1 0; background: #f0ab4c`" />
                        </div>
                        <div
                          style="
                            display: flex;
                            justify-content: space-between;
                            margin-top: 4px;
                            font-size: 13px;
                            line-height: 18px;
                            color: #b3b8c0;
                          "
                        >
                          <span
                            >Sea
                            <span style="font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace; font-size: 12px"
                              >{{ v.seaKm }} km</span
                            ></span
                          ><span
                            >Local
                            <span style="font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace; font-size: 12px"
                              >{{ v.landKm }} km</span
                            ></span
                          >
                        </div>
                      </div>
                    </div></template
                  >
                  <ol
                    style="
                      flex: 1;
                      min-height: 0;
                      overflow-y: auto;
                      scrollbar-width: thin;
                      scrollbar-color: #3a3e46 transparent;
                      list-style: none;
                      margin: 0 -8px 0 0;
                      padding: 10px 8px 0 0;
                      border-top: 1px solid #24272c;
                      display: flex;
                      flex-direction: column;
                      gap: 4px;
                    "
                  >
                    <template v-for="(l, index) in v.legs" :key="index"
                      ><li style="display: flex; align-items: stretch; gap: 12px; min-height: 48px">
                        <span aria-hidden="true" style="flex: none; width: 4px; display: flex; justify-content: center"
                          ><span
                            :style="`width: ${l.w}; border-radius: 2px; background: ${l.co}; margin: 1px 0`"
                          /></span
                        ><span style="flex: 1; min-width: 0; padding: 4px 0"
                          ><span
                            style="
                              display: flex;
                              justify-content: space-between;
                              gap: 8px;
                              font-size: 14px;
                              line-height: 20px;
                            "
                            ><span
                              style="font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis"
                              >{{ l.name }}</span
                            ><span
                              style="
                                flex: none;
                                font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                                font-size: 12px;
                                color: #b3b8c0;
                              "
                              >{{ l.km }}</span
                            ></span
                          ><span
                            style="
                              display: block;
                              font-size: 13px;
                              line-height: 18px;
                              color: #8a909a;
                              white-space: nowrap;
                              overflow: hidden;
                              text-overflow: ellipsis;
                            "
                            >{{ l.sub }}</span
                          ></span
                        ><template v-if="l.cuttable"
                          ><button
                            type="button"
                            :aria-label="l.label"
                            style="
                              flex: none;
                              align-self: center;
                              display: flex;
                              align-items: center;
                              gap: 4px;
                              height: 32px;
                              padding: 0 9px 0 7px;
                              border-radius: 8px;
                              background: #1c1e22;
                              font-size: 13px;
                              font-weight: 500;
                              color: #ff6a5c;
                            "
                            @click="l.cut"
                          >
                            <svg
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
                              <circle cx="5.500" cy="5.500" r="2" />
                              <circle cx="5.500" cy="14.500" r="2" />
                              <path d="M7.200 6.700 16 14M7.200 13.300 16 6" /></svg
                            >Cut
                          </button></template
                        >
                      </li></template
                    >
                  </ol>
                  <div style="display: flex; gap: 8px">
                    <button
                      type="button"
                      style="
                        flex: 1;
                        height: 40px;
                        border-radius: 8px;
                        background: #eef0f2;
                        color: #0e0f11;
                        font-size: 14px;
                        font-weight: 600;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        gap: 6px;
                      "
                      @click="v.sendIt"
                    >
                      <svg
                        aria-hidden="true"
                        width="18"
                        height="18"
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
                        <path d="M6 4.2v11.600L15.500 10z" fill="currentColor" /></svg
                      >Send a packet</button
                    ><template v-if="v.hasCuts"
                      ><button
                        type="button"
                        style="
                          flex: none;
                          height: 40px;
                          padding: 0 14px;
                          border-radius: 8px;
                          background: #1c1e22;
                          font-size: 14px;
                          font-weight: 600;
                        "
                        @click="v.repair"
                      >
                        Repair
                      </button></template
                    >
                  </div>
                  <p style="margin: 0; font-size: 12px; line-height: 16px; color: #8a909a">
                    Sea routes with estimated local connections.
                  </p>
                </div></template
              >
            </div></template
          >
        </section>
        <div
          style="
            position: absolute;
            left: 296px;
            top: 8px;
            right: 8px;
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            gap: 8px;
            pointer-events: none;
          "
        >
          <div style="pointer-events: auto">
            <div
              role="group"
              style="
                display: flex;
                flex: none;
                background: #131417;
                border: 1px solid #24272c;
                border-radius: 10px;
                padding: 3px;
              "
            >
              <button
                type="button"
                :aria-pressed="v.go_worldOn"
                :style="`flex: none; height: 32px; padding: 0 11px; border-radius: 7px; font-size: 14px; font-weight: 500; background: ${v.go_worldBg}; color: ${v.go_worldCo}`"
                @click="v.fly_world"
              >
                World</button
              ><button
                type="button"
                :aria-pressed="v.go_atlanticOn"
                :style="`flex: none; height: 32px; padding: 0 11px; border-radius: 7px; font-size: 14px; font-weight: 500; background: ${v.go_atlanticBg}; color: ${v.go_atlanticCo}`"
                @click="v.fly_atlantic"
              >
                Atlantic</button
              ><button
                type="button"
                :aria-pressed="v.go_americasOn"
                :style="`flex: none; height: 32px; padding: 0 11px; border-radius: 7px; font-size: 14px; font-weight: 500; background: ${v.go_americasBg}; color: ${v.go_americasCo}`"
                @click="v.fly_americas"
              >
                Americas</button
              ><button
                type="button"
                :aria-pressed="v.go_europeOn"
                :style="`flex: none; height: 32px; padding: 0 11px; border-radius: 7px; font-size: 14px; font-weight: 500; background: ${v.go_europeBg}; color: ${v.go_europeCo}`"
                @click="v.fly_europe"
              >
                Europe</button
              ><button
                type="button"
                :aria-pressed="v.go_africaOn"
                :style="`flex: none; height: 32px; padding: 0 11px; border-radius: 7px; font-size: 14px; font-weight: 500; background: ${v.go_africaBg}; color: ${v.go_africaCo}`"
                @click="v.fly_africa"
              >
                Africa</button
              ><button
                type="button"
                :aria-pressed="v.go_gulfOn"
                :style="`flex: none; height: 32px; padding: 0 11px; border-radius: 7px; font-size: 14px; font-weight: 500; background: ${v.go_gulfBg}; color: ${v.go_gulfCo}`"
                @click="v.fly_gulf"
              >
                Middle East</button
              ><button
                type="button"
                :aria-pressed="v.go_asiaOn"
                :style="`flex: none; height: 32px; padding: 0 11px; border-radius: 7px; font-size: 14px; font-weight: 500; background: ${v.go_asiaBg}; color: ${v.go_asiaCo}`"
                @click="v.fly_asia"
              >
                Asia</button
              ><button
                type="button"
                :aria-pressed="v.go_pacificOn"
                :style="`flex: none; height: 32px; padding: 0 11px; border-radius: 7px; font-size: 14px; font-weight: 500; background: ${v.go_pacificBg}; color: ${v.go_pacificCo}`"
                @click="v.fly_pacific"
              >
                Pacific
              </button>
            </div>
          </div>
          <template v-if="v.idle"
            ><div style="pointer-events: auto">
              <div
                role="group"
                style="
                  display: flex;
                  flex: none;
                  background: #131417;
                  border: 1px solid #24272c;
                  border-radius: 10px;
                  padding: 3px;
                "
              >
                <button
                  type="button"
                  :aria-pressed="v.flatOn"
                  :style="`flex: none; height: 32px; padding: 0 12px; border-radius: 7px; font-size: 14px; font-weight: 500; background: ${v.flatBg}; color: ${v.flatCo}`"
                  @click="v.setFlat"
                >
                  Flat</button
                ><button
                  type="button"
                  :aria-pressed="v.globeOn"
                  :style="`flex: none; height: 32px; padding: 0 12px; border-radius: 7px; font-size: 14px; font-weight: 500; background: ${v.globeBg}; color: ${v.globeCo}`"
                  @click="v.setGlobe"
                >
                  Globe
                </button>
              </div>
            </div></template
          >
        </div>
        <template v-if="v.has"
          ><section
            aria-label="Cable"
            style="
              position: absolute;
              box-sizing: border-box;
              background: #131417;
              border: 1px solid #24272c;
              border-radius: 12px;
              right: 8px;
              top: 8px;
              bottom: 116px;
              width: 304px;
              padding: 10px 8px 12px 16px;
              display: flex;
              flex-direction: column;
            "
          >
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px">
              <h2
                style="
                  margin: 0;
                  display: flex;
                  align-items: center;
                  gap: 10px;
                  min-width: 0;
                  font-size: 20px;
                  line-height: 26px;
                  font-weight: 600;
                "
              >
                <span
                  aria-hidden="true"
                  style="flex: none; width: 14px; height: 4px; border-radius: 2px; background: #55c2d4"
                />{{ v.cName }}
              </h2>
              <template v-if="v.detailUrl"
                ><a
                  :href="v.detailUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  style="color: #55c2d4; font-size: 12px; flex: none"
                  >CableStatus ↗</a
                ></template
              ><button
                type="button"
                aria-label="Close"
                style="
                  flex: none;
                  width: 36px;
                  height: 36px;
                  border-radius: 8px;
                  background: transparent;
                  color: #b3b8c0;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                "
                @click="v.close"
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
                  <path d="m5.500 5.500 9 9M14.500 5.500l-9 9" />
                </svg>
              </button>
            </div>
            <div style="margin-right: 8px">
              <div
                style="
                  display: grid;
                  grid-template-columns: repeat(2, 1fr);
                  gap: 10px 12px;
                  margin-top: 8px;
                  padding-bottom: 14px;
                  border-bottom: 1px solid #24272c;
                "
              >
                <div>
                  <div
                    style="
                      font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                      font-size: 18px;
                      line-height: 24px;
                      font-weight: 500;
                    "
                  >
                    {{ v.cKm }} <span style="font-size: 13px; color: #8a909a">km</span>
                  </div>
                  <div style="font-size: 12px; line-height: 16px; color: #8a909a">Cable</div>
                </div>
                <div>
                  <div
                    style="
                      font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                      font-size: 18px;
                      line-height: 24px;
                      font-weight: 500;
                    "
                  >
                    {{ v.cMs }} <span style="font-size: 13px; color: #8a909a">ms</span>
                  </div>
                  <div style="font-size: 12px; line-height: 16px; color: #8a909a">Light, full length</div>
                </div>
                <div>
                  <div
                    style="
                      font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                      font-size: 18px;
                      line-height: 24px;
                      font-weight: 500;
                    "
                  >
                    {{ v.cYear }}
                  </div>
                  <div style="font-size: 12px; line-height: 16px; color: #8a909a">Ready</div>
                </div>
                <div>
                  <div
                    style="
                      font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                      font-size: 18px;
                      line-height: 24px;
                      font-weight: 500;
                    "
                  >
                    {{ v.cStops }}
                  </div>
                  <div style="font-size: 12px; line-height: 16px; color: #8a909a">Landings</div>
                </div>
              </div>
            </div>
            <div
              style="
                flex: 1;
                min-height: 0;
                overflow-y: auto;
                scrollbar-width: thin;
                scrollbar-color: #3a3e46 transparent;
                margin: 8px 0 0 -6px;
              "
            >
              <template v-for="(t, index) in v.stops" :key="index"
                ><button
                  type="button"
                  style="
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    width: 100%;
                    height: 34px;
                    padding: 0 6px;
                    border-radius: 8px;
                    text-align: left;
                  "
                  @click="t.go"
                >
                  <span
                    aria-hidden="true"
                    style="flex: none; width: 7px; height: 7px; border-radius: 4px; background: #eef0f2"
                  /><span style="flex: 1; font-size: 14px; font-weight: 500; white-space: nowrap">{{ t.n }}</span
                  ><span
                    style="
                      min-width: 0;
                      font-size: 13px;
                      color: #8a909a;
                      white-space: nowrap;
                      overflow: hidden;
                      text-overflow: ellipsis;
                    "
                    >{{ t.c }}</span
                  >
                </button></template
              >
            </div>
            <div style="margin-right: 8px">
              <NuxtLink
                to="/submarine-cables/"
                style="
                  flex: none;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  gap: 6px;
                  height: 40px;
                  margin-top: 10px;
                  border-radius: 8px;
                  background: #eef0f2;
                  color: #0e0f11;
                  font-size: 14px;
                  font-weight: 600;
                  text-decoration: none;
                "
                >See inside a cable</NuxtLink
              >
            </div>
          </section></template
        ><template v-if="v.idle"
          ><div
            :style="`position: absolute; box-sizing: border-box; background: #131417; border: 1px solid #24272c; border-radius: 12px; right: 8px; bottom: ${v.low}; border-radius: 10px; overflow: hidden`"
          >
            <button
              type="button"
              aria-label="Zoom in"
              style="
                flex: none;
                width: 40px;
                height: 40px;
                border-radius: 8px;
                background: #131417;
                color: #eef0f2;
                display: flex;
                align-items: center;
                justify-content: center;
              "
              @click="v.zoomIn"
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
                <path d="M10 4.500v11M4.500 10h11" />
              </svg>
            </button>
            <div style="height: 1px; background: #24272c" />
            <button
              type="button"
              aria-label="Zoom out"
              style="
                flex: none;
                width: 40px;
                height: 40px;
                border-radius: 8px;
                background: #131417;
                color: #eef0f2;
                display: flex;
                align-items: center;
                justify-content: center;
              "
              @click="v.zoomOut"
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
                <path d="M4.500 10h11" />
              </svg>
            </button></div
        ></template>
        <section
          aria-label="Years and sources"
          style="
            position: absolute;
            box-sizing: border-box;
            background: #131417;
            border: 1px solid #24272c;
            border-radius: 12px;
            left: 296px;
            right: 8px;
            bottom: 8px;
            padding: 10px 16px 8px;
          "
        >
          <template v-if="v.dated"
            ><div style="margin-bottom: 4px">
              <div style="display: flex; align-items: center; gap: 14px">
                <button
                  type="button"
                  aria-label="Play the years"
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
                  @click="v.playYears"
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
                  ></template>
                </button>
                <div style="flex: none; width: 108px">
                  <div
                    style="
                      font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                      font-size: 24px;
                      line-height: 28px;
                      font-weight: 500;
                    "
                  >
                    {{ v.yearText }}
                  </div>
                  <div style="font-size: 13px; line-height: 16px; color: #8a909a; white-space: nowrap">
                    {{ v.live }} sea cables
                  </div>
                </div>
                <div style="position: relative; flex: 1; min-width: 0; height: 60px">
                  <div aria-hidden="true" style="display: flex; align-items: flex-end; gap: 2px; height: 40px">
                    <span :style="`flex: 1; height: 4px; border-radius: 2px 2px 0 0; background: ${v.y0}`" /><span :style="`flex: 1; height: 2px; border-radius: 2px 2px 0 0; background: ${v.y1}`" /><span :style="`flex: 1; height: 12px; border-radius: 2px 2px 0 0; background: ${v.y2}`" /><span :style="`flex: 1; height: 24px; border-radius: 2px 2px 0 0; background: ${v.y3}`" /><span :style="`flex: 1; height: 40px; border-radius: 2px 2px 0 0; background: ${v.y4}`" /><span :style="`flex: 1; height: 16px; border-radius: 2px 2px 0 0; background: ${v.y5}`" /><span :style="`flex: 1; height: 8px; border-radius: 2px 2px 0 0; background: ${v.y6}`" /><span :style="`flex: 1; height: 8px; border-radius: 2px 2px 0 0; background: ${v.y7}`" /><span :style="`flex: 1; height: 4px; border-radius: 2px 2px 0 0; background: ${v.y8}`" /><span :style="`flex: 1; height: 8px; border-radius: 2px 2px 0 0; background: ${v.y9}`" /><span :style="`flex: 1; height: 2px; border-radius: 2px 2px 0 0; background: ${v.y10}`" /><span :style="`flex: 1; height: 20px; border-radius: 2px 2px 0 0; background: ${v.y11}`" /><span :style="`flex: 1; height: 28px; border-radius: 2px 2px 0 0; background: ${v.y12}`" /><span :style="`flex: 1; height: 28px; border-radius: 2px 2px 0 0; background: ${v.y13}`" /><span :style="`flex: 1; height: 8px; border-radius: 2px 2px 0 0; background: ${v.y14}`" /><span :style="`flex: 1; height: 12px; border-radius: 2px 2px 0 0; background: ${v.y15}`" /><span :style="`flex: 1; height: 16px; border-radius: 2px 2px 0 0; background: ${v.y16}`" /><span :style="`flex: 1; height: 12px; border-radius: 2px 2px 0 0; background: ${v.y17}`" /><span :style="`flex: 1; height: 8px; border-radius: 2px 2px 0 0; background: ${v.y18}`" /><span :style="`flex: 1; height: 20px; border-radius: 2px 2px 0 0; background: ${v.y19}`" /><span :style="`flex: 1; height: 16px; border-radius: 2px 2px 0 0; background: ${v.y20}`" /><span :style="`flex: 1; height: 20px; border-radius: 2px 2px 0 0; background: ${v.y21}`" /><span :style="`flex: 1; height: 8px; border-radius: 2px 2px 0 0; background: ${v.y22}`" /><span :style="`flex: 1; height: 16px; border-radius: 2px 2px 0 0; background: ${v.y23}`" /><span :style="`flex: 1; height: 12px; border-radius: 2px 2px 0 0; background: ${v.y24}`" /><span :style="`flex: 1; height: 20px; border-radius: 2px 2px 0 0; background: ${v.y25}`" /><span :style="`flex: 1; height: 8px; border-radius: 2px 2px 0 0; background: ${v.y26}`" /><span :style="`flex: 1; height: 2px; border-radius: 2px 2px 0 0; background: ${v.y27}`" /><span :style="`flex: 1; height: 4px; border-radius: 2px 2px 0 0; background: ${v.y28}`" /><span :style="`flex: 1; height: 2px; border-radius: 2px 2px 0 0; background: ${v.y29}`" />
                  </div>
                  <div
                    aria-hidden="true"
                    style="
                      position: relative;
                      height: 16px;
                      margin-top: 4px;
                      font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                      font-size: 11px;
                      line-height: 16px;
                      color: #8a909a;
                    "
                  >
                    <span style="position: absolute; left: 5%; transform: translateX(-50%)">1998</span
                    ><span style="position: absolute; left: 28.33%; transform: translateX(-50%)">2005</span
                    ><span style="position: absolute; left: 45%; transform: translateX(-50%)">2010</span
                    ><span style="position: absolute; left: 61.67%; transform: translateX(-50%)">2015</span
                    ><span style="position: absolute; left: 78.33%; transform: translateX(-50%)">2020</span
                    ><span style="position: absolute; left: 95%; transform: translateX(-50%)">2025</span>
                  </div>
                  <span
                    aria-hidden="true"
                    :style="`position: absolute; left: ${v.head}; top: -4px; width: 2px; height: 44px; margin-left: -1px; background: #eef0f2`"
                  /><input
                    type="range"
                    min="1997"
                    max="2026"
                    step="1"
                    :value="v.year"
                    aria-label="Show sea cables ready by this year"
                    style="
                      position: absolute;
                      left: 0;
                      top: -4px;
                      width: 100%;
                      height: 64px;
                      margin: 0;
                      opacity: 0.001;
                      cursor: ew-resize;
                    "
                    @input="v.setYear"
                  >
                </div>
              </div></div
          ></template>
          <p style="margin: 0; font-size: 12px; line-height: 16px; color: #8a909a">
            Sea facts:
            <a
              href="https://en.wikipedia.org/wiki/List_of_international_submarine_communications_cables"
              style="color: #b3b8c0"
              >Wikipedia</a
            >. Coast: <a href="https://www.naturalearthdata.com" style="color: #b3b8c0">Natural Earth</a>. Major sea
            cables only, drawn on approximate routes.
          </p>
        </section>
      </main>
    </div>
  </div>
</template>
