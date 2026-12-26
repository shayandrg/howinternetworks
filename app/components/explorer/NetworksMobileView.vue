<script setup>
defineProps({ v: { type: Object, required: true } });
</script>
<template>
  <div
    style="
      width: 100%;
      min-height: 100dvh;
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
      gap: 0;
    "
  >
    <header
      style="
        flex: none;
        display: flex;
        align-items: center;
        justify-content: space-between;
        height: 48px;
        padding: 0 6px 0 16px;
      "
    >
      <h1 style="margin: 0; display: flex; align-items: center; gap: 10px; font-size: 16px; font-weight: 600">
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" style="flex: none; display: block">
          <path d="M12 2 22 7 12 12 2 7z" fill="#ffffff" />
          <path d="M2 7l10 5v10L2 17z" fill="#b3b8c0" />
          <path d="M22 7 12 12v10l10-5z" fill="#6f7681" /></svg
        >Networks
      </h1>
      <NuxtLink
        to="/"
        style="
          display: flex;
          align-items: center;
          height: 44px;
          padding: 0 10px;
          border-radius: 8px;
          color: #b3b8c0;
          font-size: 14px;
          font-weight: 500;
          text-decoration: none;
        "
        >Dashboard</NuxtLink
      >
    </header>
    <main style="flex: 1; min-height: 0; display: flex; flex-direction: column">
      <div style="flex: none; padding: 0 16px 8px; display: flex">
        <label
          for="find"
          style="
            flex: 1 1 260px;
            min-width: 0;
            max-width: none;
            display: flex;
            align-items: center;
            gap: 8px;
            height: 48px;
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
              font-size: 16px;
            "
            @input="v.setQ" ></label
        ><span id="ris-status" role="status" style="font-size: 12px; color: #b3b8c0" />
      </div>
      <div style="flex: none; display: flex; gap: 6px; padding: 0 16px 10px; overflow-x: auto; scrollbar-width: none">
        <template v-for="(f, index) in v.found" :key="index"
          ><button
            type="button"
            :aria-pressed="f.on"
            :style="`flex: none; height: 44px; padding: 0 12px; border-radius: 8px; background: ${f.bg}; color: ${f.co}; display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 500; white-space: nowrap`"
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
            style="flex: none; margin: 0; padding: 0 8px; font-size: 14px; line-height: 44px; color: #b3b8c0"
          >
            Press Enter for an IPv4 lookup
          </p></template
        >
      </div>
      <section
        aria-label="Selected network"
        style="flex: none; padding: 10px 16px 12px; background: #131417; border-top: 1px solid #24272c"
      >
        <div style="display: flex; align-items: baseline; justify-content: space-between; gap: 12px">
          <h2
            style="
              margin: 0;
              min-width: 0;
              font-size: 18px;
              line-height: 24px;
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
          role="status"
          style="
            margin: 0 0 6px;
            display: flex;
            justify-content: space-between;
            font-size: 13px;
            line-height: 20px;
            color: #b3b8c0;
          "
        >
          <span>{{ v.cRole }}</span
          ><span>{{ v.cN }} of {{ v.cAll }} routes</span>
        </div>
        <div aria-hidden="true" style="width: 100%; height: 6px; border-radius: 3px; background: #2e3238">
          <div :style="`width: ${v.cW}; height: 6px; border-radius: 3px; background: #55c2d4`" />
        </div>
      </section>
      <div style="flex: 1; min-height: 0; overflow-y: auto; padding: 14px 16px 12px; background: #131417">
        <div
          role="group"
          aria-label="Network graph"
          :style="`position: relative; width: 358px; height: ${v.stageH}; margin: 0 auto`"
        >
          <div
            aria-hidden="true"
            :style="`position: absolute; left: -8px; right: -8px; top: ${v.boxY}; height: ${v.boxH}; box-sizing: border-box; border-radius: 12px; background: #1c1e22; border: 1px solid #343840; padding-left: 12px; font-size: 13px; line-height: 25px; font-weight: 500; color: #b3b8c0`"
          >
            Tier 1
          </div>
          <svg
            aria-hidden="true"
            preserveAspectRatio="none"
            :style="`position: absolute; left: 0; top: 0; width: 100%; height: ${v.stageH}; overflow: visible; pointer-events: none`"
          >
            <g>
              <path
                :d="v.c0"
                style="fill: none; stroke: #5a616b; stroke-width: 1.2; vector-effect: non-scaling-stroke"
              />
              <path
                :d="v.c1"
                style="fill: none; stroke: #5a616b; stroke-width: 2; vector-effect: non-scaling-stroke"
              />
              <path
                :d="v.c2"
                style="fill: none; stroke: #5a616b; stroke-width: 3.2; vector-effect: non-scaling-stroke"
              />
              <path
                :d="v.c3"
                style="fill: none; stroke: #5a616b; stroke-width: 4.4; vector-effect: non-scaling-stroke"
              />
              <path
                :d="v.h0"
                style="fill: none; stroke: #55c2d4; stroke-width: 1.2; vector-effect: non-scaling-stroke"
              />
              <path
                :d="v.h1"
                style="fill: none; stroke: #55c2d4; stroke-width: 2; vector-effect: non-scaling-stroke"
              />
              <path
                :d="v.h2"
                style="fill: none; stroke: #55c2d4; stroke-width: 3.2; vector-effect: non-scaling-stroke"
              />
              <path
                :d="v.h3"
                style="fill: none; stroke: #55c2d4; stroke-width: 4.4; vector-effect: non-scaling-stroke"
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
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" style="flex: none; display: block">
                <path d="M12 2 22 7 12 12 2 7z" fill="#ffffff" />
                <path d="M2 7l10 5v10L2 17z" fill="#b3b8c0" />
                <path d="M22 7 12 12v10l10-5z" fill="#6f7681" />
              </svg></div></template
          ><template v-for="(n, index) in v.nodes" :key="index"
            ><button
              type="button"
              :aria-label="n.say"
              :aria-pressed="n.press"
              :style="`position: absolute; left: ${n.x}; top: ${n.y}; width: ${n.w}; height: ${n.h}; box-sizing: border-box; padding: 0 4px; border-radius: 8px; background: ${n.bg}; color: ${n.co}; box-shadow: ${n.ring}; opacity: ${n.o}; font-size: 13px; line-height: 15px; font-weight: 500; font-stretch: 84%`"
              @click="n.pick"
            >
              {{ n.name }}
            </button></template
          >
        </div>
      </div>
      <section
        aria-label="Route"
        style="
          flex: none;
          border-top: 1px solid #24272c;
          background: #0b0c0e;
          padding: 8px 0 10px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        "
      >
        <div style="display: flex; align-items: center; gap: 8px; padding: 0 16px">
          <h2 style="flex: 1; min-width: 0; margin: 0; font-size: 15px; line-height: 20px; font-weight: 600">
            Seen from
            <span style="display: block; font-size: 13px; line-height: 18px; font-weight: 400; color: #b3b8c0">{{
              v.count
            }}</span>
          </h2>
          <template v-if="v.many"
            ><button
              type="button"
              style="
                flex: none;
                height: 44px;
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
              <span style="font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace; font-size: 13px; color: #b3b8c0"
                >{{ v.alt }}/{{ v.alts }}</span
              >
            </button></template
          ><button
            type="button"
            style="
              flex: none;
              width: 116px;
              height: 44px;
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
        <div style="display: flex; gap: 6px; padding: 0 16px; overflow-x: auto; scrollbar-width: none">
          <template v-for="(t, index) in v.cities" :key="index"
            ><button
              type="button"
              :aria-pressed="t.on"
              :style="`flex: none; height: 44px; padding: 0 14px; border-radius: 8px; background: ${t.bg}; color: ${t.co}; font-size: 14px; font-weight: 500`"
              @click="t.go"
            >
              {{ t.name }}
            </button></template
          >
        </div>
        <ol
          :ref="v.strip"
          style="
            position: relative;
            list-style: none;
            margin: 0;
            padding: 2px 16px;
            display: flex;
            overflow-x: auto;
            scrollbar-width: none;
          "
        >
          <template v-for="(c, index) in v.chain" :key="index"
            ><li style="flex: 1 1 0; min-width: 126px; max-width: 176px; display: flex; align-items: center">
              <template v-if="c.first"
                ><span
                  aria-hidden="true"
                  style="flex: none; width: 12px; height: 2px; background: #6f7681"
                /></template
              ><button
                type="button"
                :aria-pressed="c.now"
                :style="`flex: 1; min-width: 0; height: 48px; border-radius: 8px; padding: 0 12px; box-sizing: border-box; background: ${c.bg}; color: ${c.co}; box-shadow: ${c.ring}; text-align: left; display: flex; flex-direction: column; justify-content: center`"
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
        <p
          style="
            margin: 0;
            font-size: 12px;
            line-height: 16px;
            color: #8a909a;
            padding: 0 16px;
            font-size: 11px;
            line-height: 14px;
          "
        >
          Saved examples provided by <a href="https://www.routeviews.org" style="color: #b3b8c0">RouteViews</a>,
          <a href="https://www.routeviews.org/routeviews/index.php/license/" style="color: #b3b8c0">CC BY 4.0</a>, 24
          Dec 2026.
        </p>
      </section>
    </main>
  </div>
</template>
