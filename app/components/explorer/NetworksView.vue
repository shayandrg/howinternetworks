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
      <main style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 8px">
        <section
          aria-label="Addresses"
          style="background: #131417; border-radius: 12px; padding: 8px; display: flex; align-items: center; gap: 8px"
        >
          <label
            for="find"
            style="
              flex: 1 1 260px;
              min-width: 0;
              max-width: 320px;
              display: flex;
              align-items: center;
              gap: 8px;
              height: 40px;
              box-sizing: border-box;
              padding: 0 12px;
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
              >Find an address or network</span
            ><button
              id="ris"
              type="button"
              title="Look up an IPv4 address or prefix with RIPE RIS"
              style="border: 0; background: #25292e; color: #55c2d4; border-radius: 6px; cursor: pointer; padding: 5px"
            >
              RIS ↗</button
            ><input
              id="find"
              type="search"
              :value="v.q"
              placeholder="Address, name or AS number"
              autocomplete="off"
              spellcheck="false"
              style="
                flex: 1;
                min-width: 0;
                height: 32px;
                border: 0;
                padding: 0;
                background: transparent;
                color: #eef0f2;
                font-size: 14px;
              "
              @input="v.setQ" ></label
          ><span id="ris-status" role="status" style="font-size: 12px; color: #b3b8c0" />
          <div style="flex: 1000 1 0; min-width: 0; display: flex; gap: 4px; overflow-x: auto; scrollbar-width: none">
            <template v-for="(f, index) in v.found" :key="index"
              ><button
                type="button"
                :aria-pressed="f.on"
                :style="`flex: none; height: 40px; padding: 0 12px; border-radius: 8px; background: ${f.bg}; color: ${f.co}; display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 500; white-space: nowrap`"
                @click="f.go"
              >
                {{ f.name
                }}<template v-if="f.has"
                  ><span
                    :style="`font-family: 'IBM Plex Mono', Consolas, monospace; font-size: 12px; font-weight: 400; color: ${f.sc}`"
                    >{{ f.sub }}</span
                  ></template
                >
              </button></template
            ><template v-if="v.none"
              ><p
                role="status"
                style="flex: none; margin: 0; padding: 0 8px; font-size: 14px; line-height: 40px; color: #b3b8c0"
              >
                Press Enter for an IPv4 lookup
              </p></template
            >
          </div>
        </section>
        <div style="flex: 1; display: flex; flex-wrap: wrap; gap: 8px">
          <section
            aria-label="Connections"
            style="
              flex: 1000 1 900px;
              min-width: 0;
              background: #131417;
              border-radius: 12px;
              display: flex;
              flex-direction: column;
            "
          >
            <div
              style="
                flex: none;
                min-height: 60px;
                box-sizing: border-box;
                padding: 8px 12px 6px 20px;
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                justify-content: space-between;
                gap: 4px 24px;
              "
            >
              <div style="display: flex; align-items: baseline; gap: 12px">
                <h1 style="margin: 0; font-size: 22px; line-height: 28px; font-weight: 600">{{ v.title }}</h1>
                <span
                  style="font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace; font-size: 14px; color: #b3b8c0"
                  >{{ v.pre }}</span
                >
              </div>
              <div style="display: flex; gap: 20px">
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
                    {{ v.nbr }}<span style="font-size: 14px; color: #8a909a" />
                  </div>
                  <div style="font-size: 13px; line-height: 16px; color: #8a909a">Neighbours</div>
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
                    {{ v.reach }}<span style="font-size: 14px; color: #8a909a"> /15</span>
                  </div>
                  <div style="font-size: 13px; line-height: 16px; color: #8a909a">Tier 1 reached</div>
                </div>
                <div style="flex: none; min-width: 104px">
                  <div
                    style="
                      font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                      font-size: 22px;
                      line-height: 26px;
                      font-weight: 500;
                      white-space: nowrap;
                    "
                  >
                    {{ v.hops }}<span style="font-size: 14px; color: #8a909a"> hops</span>
                  </div>
                  <div style="font-size: 13px; line-height: 16px; color: #8a909a">Average route</div>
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
                    {{ v.signed }}<span style="font-size: 14px; color: #8a909a" />
                  </div>
                  <div style="font-size: 13px; line-height: 16px; color: #8a909a">Signed route</div>
                </div>
              </div>
            </div>
            <div
              style="
                flex: 1;
                min-height: 548px;
                overflow-x: auto;
                overflow-y: hidden;
                scrollbar-width: thin;
                scrollbar-color: #3a3e46 transparent;
                display: flex;
                align-items: center;
              "
            >
              <div
                role="group"
                aria-label="Network graph"
                style="position: relative; flex: 1; min-width: 900px; height: 540px"
              >
                <div
                  aria-hidden="true"
                  :style="`position: absolute; left: ${v.boxL}; right: ${v.boxR}; top: 0; height: 496px; border-radius: 12px; background: #1c1e22; border: 1px solid #343840; box-sizing: border-box; text-align: center; font-size: 13px; line-height: 28px; font-weight: 500; color: #b3b8c0`"
                >
                  Tier 1
                </div>
                <div
                  :style="`position: absolute; left: ${v.ownX}; top: 0; width: 120px; margin-left: -60px; text-align: center; font-size: 13px; line-height: 20px; font-weight: 500; color: #b3b8c0`"
                >
                  Owner
                </div>
                <template v-if="v.hasMid"
                  ><div
                    :style="`position: absolute; left: ${v.midX}; top: 0; width: 120px; margin-left: -60px; text-align: center; font-size: 13px; line-height: 20px; font-weight: 500; color: #b3b8c0`"
                  >
                    {{ v.midName }}
                  </div></template
                ><svg
                  aria-hidden="true"
                  preserveAspectRatio="none"
                  viewBox="0 0 1060 540"
                  style="
                    position: absolute;
                    left: 0;
                    top: 0;
                    width: 100%;
                    height: 540px;
                    overflow: visible;
                    pointer-events: none;
                  "
                >
                  <defs>
                    <clipPath id="open"><rect x="0" y="0" :width="v.grow" height="540" /></clipPath>
                  </defs>
                  <g clip-path="url(#open)">
                    <path
                      :d="v.c0"
                      style="fill: none; stroke: #5a616b; stroke-width: 1.5; vector-effect: non-scaling-stroke"
                    />
                    <path
                      :d="v.c1"
                      style="fill: none; stroke: #5a616b; stroke-width: 2.5; vector-effect: non-scaling-stroke"
                    />
                    <path
                      :d="v.c2"
                      style="fill: none; stroke: #5a616b; stroke-width: 4; vector-effect: non-scaling-stroke"
                    />
                    <path
                      :d="v.c3"
                      style="fill: none; stroke: #5a616b; stroke-width: 5.5; vector-effect: non-scaling-stroke"
                    />
                    <path
                      :d="v.h0"
                      style="fill: none; stroke: #55c2d4; stroke-width: 1.5; vector-effect: non-scaling-stroke"
                    />
                    <path
                      :d="v.h1"
                      style="fill: none; stroke: #55c2d4; stroke-width: 2.5; vector-effect: non-scaling-stroke"
                    />
                    <path
                      :d="v.h2"
                      style="fill: none; stroke: #55c2d4; stroke-width: 4; vector-effect: non-scaling-stroke"
                    />
                    <path
                      :d="v.h3"
                      style="fill: none; stroke: #55c2d4; stroke-width: 5.5; vector-effect: non-scaling-stroke"
                    />
                  </g>
                  <path
                    :d="v.trail"
                    :style="`fill: none; stroke: #eef0f2; stroke-width: 2.5; stroke-linejoin: round; vector-effect: non-scaling-stroke; opacity: ${v.trailO}`"
                  /></svg
                ><template v-if="v.hasBox"
                  ><div
                    aria-hidden="true"
                    :style="`position: absolute; left: ${v.bx}; top: ${v.by}; width: 22px; height: 26px; pointer-events: none`"
                  >
                    <svg
                      aria-hidden="true"
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      style="flex: none; display: block"
                    >
                      <path d="M12 2 22 7 12 12 2 7z" fill="#ffffff" />
                      <path d="M2 7l10 5v10L2 17z" fill="#b3b8c0" />
                      <path d="M22 7 12 12v10l10-5z" fill="#6f7681" />
                    </svg></div></template
                ><button
                  type="button"
                  :aria-pressed="v.ownOn"
                  :style="`position: absolute; left: calc(${v.ownX} - 75px); top: ${v.ownY}; width: 150px; height: 96px; border-radius: 10px; background: ${v.ownBg}; color: ${v.ownCo}; box-shadow: ${v.ownRing}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px`"
                  @click="v.ownPick"
                >
                  <svg aria-hidden="true" width="36" height="36" viewBox="0 0 24 24" style="flex: none; display: block">
                    <path d="M12 2 22 7 12 12 2 7z" fill="#ffffff" />
                    <path d="M2 7l10 5v10L2 17z" fill="#b3b8c0" />
                    <path d="M22 7 12 12v10l10-5z" fill="#6f7681" /></svg
                  ><span style="font-size: 15px; line-height: 20px; font-weight: 600">{{ v.ownName }}</span
                  ><span
                    style="
                      font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                      font-size: 12px;
                      line-height: 14px;
                    "
                    >{{ v.ownAs }}</span
                  ></button
                ><template v-for="(n, index) in v.nodes" :key="index"
                  ><button
                    type="button"
                    :aria-label="n.say"
                    :aria-pressed="n.press"
                    :style="`position: absolute; left: calc(${n.x} - 75px); top: ${n.y}; width: 150px; height: 32px; box-sizing: border-box; padding: 0 10px; border-radius: 8px; background: ${n.bg}; color: ${n.co}; box-shadow: ${n.ring}; opacity: ${n.o}; display: flex; align-items: center; justify-content: space-between; gap: 6px; font-size: 13.5px; line-height: 18px; font-weight: 500`"
                    @click="n.pick"
                  >
                    <span
                      style="
                        min-width: 0;
                        overflow: hidden;
                        text-overflow: ellipsis;
                        white-space: nowrap;
                        font-stretch: 92%;
                      "
                      >{{ n.tag }}</span
                    ><span
                      :style="`flex: none; font-family: 'IBM Plex Mono', Consolas, monospace; font-size: 11.5px; font-weight: 400; color: ${n.sub}`"
                      >{{ n.as }}</span
                    >
                  </button></template
                ><template v-for="(l, index) in v.lane" :key="index"
                  ><div
                    :style="`position: absolute; left: calc(${l.x} - 75px); top: 505px; width: 150px; height: 30px; box-sizing: border-box; padding: 0 10px; border-radius: 8px; background: ${l.bg}; color: ${l.co}; box-shadow: inset 0 0 0 2px #eef0f2; opacity: ${v.trailO}; display: flex; align-items: center; justify-content: space-between; gap: 6px; font-size: 13.5px; font-weight: 600`"
                  >
                    <span
                      style="
                        min-width: 0;
                        overflow: hidden;
                        text-overflow: ellipsis;
                        white-space: nowrap;
                        font-stretch: 92%;
                      "
                      >{{ l.name }}</span
                    ><span
                      style="
                        flex: none;
                        font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                        font-size: 11.5px;
                        font-weight: 400;
                      "
                      >{{ l.as }}</span
                    >
                  </div></template
                >
              </div>
            </div>
          </section>
          <section
            aria-label="Selected network"
            style="
              flex: 1 0 280px;
              min-height: 340px;
              box-sizing: border-box;
              background: #131417;
              border-radius: 12px;
              padding: 14px 16px 12px;
              display: flex;
              flex-direction: column;
            "
          >
            <div style="display: flex; align-items: baseline; justify-content: space-between; gap: 12px">
              <h2
                style="
                  margin: 0;
                  min-width: 0;
                  font-size: 20px;
                  line-height: 28px;
                  font-weight: 600;
                  overflow: hidden;
                  text-overflow: ellipsis;
                  white-space: nowrap;
                "
              >
                {{ v.cName }}
              </h2>
              <span
                style="
                  flex: none;
                  font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                  font-size: 13px;
                  color: #b3b8c0;
                "
                >{{ v.cAs }}</span
              >
            </div>
            <div
              style="
                display: flex;
                justify-content: space-between;
                gap: 12px;
                min-height: 20px;
                font-size: 14px;
                line-height: 20px;
                color: #b3b8c0;
              "
            >
              <span>{{ v.cRole }}</span
              ><span>{{ v.cLand }}</span>
            </div>
            <p role="status" style="margin: 14px 0 6px; font-size: 14px; line-height: 20px">
              On <span style="font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace">{{ v.cN }}</span> of
              <span style="font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace">{{ v.cAll }}</span> routes seen
            </p>
            <div aria-hidden="true" style="width: 100%; height: 6px; border-radius: 3px; background: #2e3238">
              <div :style="`width: ${v.cW}; height: 6px; border-radius: 3px; background: #55c2d4`" />
            </div>
            <div
              style="
                flex: 1 1 0;
                min-height: 0;
                overflow-y: auto;
                scrollbar-width: thin;
                scrollbar-color: #3a3e46 transparent;
                margin: 16px -8px 8px;
                padding: 0 8px;
              "
            >
              <template v-if="v.hasIn"
                ><h3 style="margin: 0 0 4px; font-size: 13px; line-height: 20px; font-weight: 500; color: #8a909a">
                  {{ v.inName }}
                </h3>
                <ul style="list-style: none; margin: 0 -8px 14px; padding: 0">
                  <template v-for="(r, index) in v.inn" :key="index"
                    ><li>
                      <button
                        type="button"
                        style="
                          position: relative;
                          width: 100%;
                          height: 30px;
                          border-radius: 6px;
                          padding: 0 8px;
                          display: flex;
                          align-items: center;
                          justify-content: space-between;
                          gap: 12px;
                          font-size: 14px;
                          line-height: 20px;
                          text-align: left;
                        "
                        @click="r.pick"
                      >
                        <span
                          style="flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap"
                          >{{ r.name }}</span
                        ><span
                          aria-hidden="true"
                          style="flex: none; width: 64px; height: 4px; border-radius: 2px; background: #2e3238"
                          ><span
                            :style="`display: block; width: ${r.w}; height: 4px; border-radius: 2px; background: #55c2d4`"
                          /></span
                        ><span
                          style="
                            flex: none;
                            width: 28px;
                            text-align: right;
                            font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                            font-size: 13px;
                            color: #b3b8c0;
                          "
                          >{{ r.n }}</span
                        >
                      </button>
                    </li></template
                  >
                </ul></template
              ><template v-if="v.hasOut"
                ><h3 style="margin: 0 0 4px; font-size: 13px; line-height: 20px; font-weight: 500; color: #8a909a">
                  Towards the world
                </h3>
                <ul style="list-style: none; margin: 0 -8px 14px; padding: 0">
                  <template v-for="(r, index) in v.out" :key="index"
                    ><li>
                      <button
                        type="button"
                        style="
                          position: relative;
                          width: 100%;
                          height: 30px;
                          border-radius: 6px;
                          padding: 0 8px;
                          display: flex;
                          align-items: center;
                          justify-content: space-between;
                          gap: 12px;
                          font-size: 14px;
                          line-height: 20px;
                          text-align: left;
                        "
                        @click="r.pick"
                      >
                        <span
                          style="flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap"
                          >{{ r.name }}</span
                        ><span
                          aria-hidden="true"
                          style="flex: none; width: 64px; height: 4px; border-radius: 2px; background: #2e3238"
                          ><span
                            :style="`display: block; width: ${r.w}; height: 4px; border-radius: 2px; background: #55c2d4`"
                          /></span
                        ><span
                          style="
                            flex: none;
                            width: 28px;
                            text-align: right;
                            font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                            font-size: 13px;
                            color: #b3b8c0;
                          "
                          >{{ r.n }}</span
                        >
                      </button>
                    </li></template
                  >
                </ul></template
              ><template v-if="v.isOwn"
                ><h3 style="margin: 0 0 4px; font-size: 13px; line-height: 20px; font-weight: 500; color: #8a909a">
                  Tier 1 networks reached
                </h3>
                <ul style="list-style: none; margin: 0 -8px 14px; padding: 0">
                  <template v-for="(r, index) in v.tops" :key="index"
                    ><li>
                      <button
                        type="button"
                        style="
                          position: relative;
                          width: 100%;
                          height: 30px;
                          border-radius: 6px;
                          padding: 0 8px;
                          display: flex;
                          align-items: center;
                          justify-content: space-between;
                          gap: 12px;
                          font-size: 14px;
                          line-height: 20px;
                          text-align: left;
                        "
                        @click="r.pick"
                      >
                        <span
                          style="flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap"
                          >{{ r.name }}</span
                        ><span
                          aria-hidden="true"
                          style="flex: none; width: 64px; height: 4px; border-radius: 2px; background: #2e3238"
                          ><span
                            :style="`display: block; width: ${r.w}; height: 4px; border-radius: 2px; background: #55c2d4`"
                          /></span
                        ><span
                          style="
                            flex: none;
                            width: 28px;
                            text-align: right;
                            font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                            font-size: 13px;
                            color: #b3b8c0;
                          "
                          >{{ r.n }}</span
                        >
                      </button>
                    </li></template
                  >
                </ul></template
              ><template v-if="v.isDirect"
                ><h3 style="margin: 0 0 4px; font-size: 13px; line-height: 20px; font-weight: 500; color: #8a909a">
                  Plugged straight in
                </h3>
                <ul style="list-style: none; margin: 0; padding: 0">
                  <template v-for="(d, index) in v.plugs" :key="index"
                    ><li
                      style="
                        height: 28px;
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                        gap: 12px;
                        font-size: 14px;
                      "
                    >
                      <span style="min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap">{{
                        d.name
                      }}</span
                      ><span
                        style="
                          flex: none;
                          font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
                          font-size: 12px;
                          color: #8a909a;
                        "
                        >{{ d.as }}</span
                      >
                    </li></template
                  >
                </ul></template
              ><template v-if="v.hasMore"
                ><p style="margin: 0; font-size: 13px; line-height: 18px; color: #8a909a">
                  {{ v.more }} small carriers hidden
                </p></template
              >
            </div>
            <p style="margin: 0; font-size: 12px; line-height: 16px; color: #8a909a">
              Saved examples provided by <a href="https://www.routeviews.org" style="color: #b3b8c0">RouteViews</a>,
              <a href="https://www.routeviews.org/routeviews/index.php/license/" style="color: #b3b8c0">CC BY 4.0</a>,
              24 Dec 2026.
            </p>
          </section>
        </div>
        <section
          aria-label="Route"
          style="background: #131417; border-radius: 12px; padding: 10px 12px 12px 20px; display: flex; gap: 28px"
        >
          <div style="flex: none; width: 352px">
            <h2 style="margin: 0; font-size: 16px; line-height: 40px; font-weight: 600">Seen from</h2>
            <div style="margin-top: 4px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px">
              <template v-for="(t, index) in v.cities" :key="index"
                ><button
                  type="button"
                  :aria-pressed="t.on"
                  :style="`height: 32px; border-radius: 6px; background: ${t.bg}; color: ${t.co}; font-size: 14px; font-weight: 500; font-stretch: 94%`"
                  @click="t.go"
                >
                  {{ t.name }}
                </button></template
              >
            </div>
          </div>
          <div style="flex: 1; min-width: 0">
            <div style="display: flex; align-items: center; gap: 8px; height: 40px">
              <h2
                style="
                  flex: 1;
                  min-width: 0;
                  margin: 0;
                  font-size: 16px;
                  line-height: 24px;
                  font-weight: 600;
                  overflow: hidden;
                  text-overflow: ellipsis;
                  white-space: nowrap;
                "
              >
                {{ v.from }} to {{ v.title }}
                <span style="margin-left: 8px; font-size: 14px; font-weight: 400; color: #b3b8c0">{{ v.count }}</span>
              </h2>
              <template v-if="v.many"
                ><button
                  type="button"
                  style="
                    flex: none;
                    height: 40px;
                    padding: 0 14px;
                    border-radius: 8px;
                    background: #1c1e22;
                    color: #eef0f2;
                    font-size: 14px;
                    font-weight: 500;
                    white-space: nowrap;
                  "
                  @click="v.next"
                >
                  Other route
                  <span
                    style="font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace; font-size: 13px; color: #b3b8c0"
                    >{{ v.alt }}/{{ v.alts }}</span
                  >
                </button></template
              ><button
                type="button"
                style="
                  flex: none;
                  width: 124px;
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
                @click="v.toggle"
              >
                <template v-if="v.paused"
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
                    <path d="M6 4.2v11.600L15.500 10z" fill="currentColor" /></svg></template
                ><template v-if="v.playing"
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
                    <path d="M7 4.500v11M13 4.500v11" stroke-width="3" /></svg></template
                >{{ v.playName }}
              </button>
            </div>
            <ol
              :ref="v.strip"
              style="
                position: relative;
                list-style: none;
                margin: 0;
                padding: 8px 2px 2px;
                display: flex;
                overflow-x: auto;
                scrollbar-width: thin;
                scrollbar-color: #3a3e46 transparent;
              "
            >
              <template v-for="(c, index) in v.chain" :key="index"
                ><li style="flex: 1 1 0; min-width: 112px; max-width: 176px; display: flex; align-items: center">
                  <template v-if="c.first"
                    ><span
                      aria-hidden="true"
                      style="flex: none; width: 20px; height: 2px; background: #6f7681"
                    /></template
                  ><button
                    type="button"
                    :aria-pressed="c.now"
                    :style="`flex: 1; min-width: 0; height: 56px; border-radius: 8px; padding: 0 12px; box-sizing: border-box; background: ${c.bg}; color: ${c.co}; box-shadow: ${c.ring}; text-align: left; display: flex; flex-direction: column; justify-content: center`"
                    @click="c.go"
                  >
                    <span
                      style="
                        font-size: 14px;
                        line-height: 18px;
                        font-weight: 500;
                        font-stretch: 92%;
                        overflow: hidden;
                        text-overflow: ellipsis;
                        white-space: nowrap;
                      "
                      >{{ c.name }}</span
                    ><span
                      :style="`font-family: 'IBM Plex Mono', Consolas, monospace; font-size: 12px; line-height: 16px; color: ${c.sc}`"
                      >{{ c.as }}</span
                    >
                  </button>
                </li></template
              >
            </ol>
          </div>
        </section>
      </main>
    </div>
  </div>
</template>
