<script setup>
defineProps({ v: { type: Object, required: true } });
</script>
<template>
<section
          aria-label="Library"
          style="
            flex: none;
            width: 240px;
            box-sizing: border-box;
            background: #131417;
            border-radius: 12px;
            padding: 12px;
            display: flex;
            flex-direction: column;
          "
        >
          <template v-if="v.sub0"
            ><div style="flex: 1; display: flex; flex-direction: column; gap: 10px">
              <div style="display: flex; align-items: baseline; justify-content: space-between">
                <h2 style="margin: 0; font-size: 16px; line-height: 24px; font-weight: 600">Protocols</h2>
                <span
                  style="font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace; font-size: 13px; color: #8a909a"
                  >{{ v.shown }}</span
                >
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
                  >Filter protocols</span
                ><input
                  id="q"
                  type="search"
                  :value="v.q"
                  placeholder="Filter"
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
                  display: grid;
                  grid-template-columns: repeat(3, auto);
                  justify-content: space-between;
                  gap: 2px 0;
                  margin: 0 -4px;
                "
              >
                <button
                  type="button"
                  :style="`height: 28px; border-radius: 6px; padding: 0 4px; display: flex; align-items: center; gap: 6px; background: ${v.fb_local}; opacity: ${v.fo_local}; font-size: 13px; color: #b3b8c0`"
                  @click="v.fam_local"
                >
                  <span
                    aria-hidden="true"
                    style="width: 8px; height: 8px; border-radius: 2px; background: #a3acb9"
                  />Local</button
                ><button
                  type="button"
                  :style="`height: 28px; border-radius: 6px; padding: 0 4px; display: flex; align-items: center; gap: 6px; background: ${v.fb_routing}; opacity: ${v.fo_routing}; font-size: 13px; color: #b3b8c0`"
                  @click="v.fam_routing"
                >
                  <span
                    aria-hidden="true"
                    style="width: 8px; height: 8px; border-radius: 2px; background: #55c2d4"
                  />Routing</button
                ><button
                  type="button"
                  :style="`height: 28px; border-radius: 6px; padding: 0 4px; display: flex; align-items: center; gap: 6px; background: ${v.fb_transport}; opacity: ${v.fo_transport}; font-size: 13px; color: #b3b8c0`"
                  @click="v.fam_transport"
                >
                  <span
                    aria-hidden="true"
                    style="width: 8px; height: 8px; border-radius: 2px; background: #f0ab4c"
                  />Transport</button
                ><button
                  type="button"
                  :style="`height: 28px; border-radius: 6px; padding: 0 4px; display: flex; align-items: center; gap: 6px; background: ${v.fb_names}; opacity: ${v.fo_names}; font-size: 13px; color: #b3b8c0`"
                  @click="v.fam_names"
                >
                  <span
                    aria-hidden="true"
                    style="width: 8px; height: 8px; border-radius: 2px; background: #74a9ff"
                  />Names</button
                ><button
                  type="button"
                  :style="`height: 28px; border-radius: 6px; padding: 0 4px; display: flex; align-items: center; gap: 6px; background: ${v.fb_security}; opacity: ${v.fo_security}; font-size: 13px; color: #b3b8c0`"
                  @click="v.fam_security"
                >
                  <span
                    aria-hidden="true"
                    style="width: 8px; height: 8px; border-radius: 2px; background: #56c98d"
                  />Security</button
                ><button
                  type="button"
                  :style="`height: 28px; border-radius: 6px; padding: 0 4px; display: flex; align-items: center; gap: 6px; background: ${v.fb_apps}; opacity: ${v.fo_apps}; font-size: 13px; color: #b3b8c0`"
                  @click="v.fam_apps"
                >
                  <span
                    aria-hidden="true"
                    style="width: 8px; height: 8px; border-radius: 2px; background: #f58fb8"
                  />Apps
                </button>
              </div>
              <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px">
                <ExplorerProtocolTiles :v="v" />
              </div>
              <div style="display: flex; flex-direction: column; gap: 6px">
                <h3 style="margin: 0; font-size: 13px; line-height: 18px; font-weight: 500; color: #8a909a">
                  Start here
                </h3>
                <div style="position: relative; display: flex; justify-content: space-between">
                  <span
                    aria-hidden="true"
                    style="position: absolute; left: 8px; right: 8px; top: 50%; height: 2px; background: #3a3e46"
                  /><button
                    type="button"
                    :style="`position: relative; height: 28px; min-width: 26px; padding: 0 5px; border-radius: 6px; background: ${v.tiles[6].background}; color: ${v.tiles[6].color}; font-size: 12px; font-weight: 500; font-stretch: 80%; box-shadow: 0 0 0 1px #131417`"
                    @click="v.tiles[6].pick"
                  >
                    IP</button
                  ><button
                    type="button"
                    :style="`position: relative; height: 28px; min-width: 26px; padding: 0 5px; border-radius: 6px; background: ${v.tiles[15].background}; color: ${v.tiles[15].color}; font-size: 12px; font-weight: 500; font-stretch: 80%; box-shadow: 0 0 0 1px #131417`"
                    @click="v.tiles[15].pick"
                  >
                    DNS</button
                  ><button
                    type="button"
                    :style="`position: relative; height: 28px; min-width: 26px; padding: 0 5px; border-radius: 6px; background: ${v.tiles[11].background}; color: ${v.tiles[11].color}; font-size: 12px; font-weight: 500; font-stretch: 80%; box-shadow: 0 0 0 1px #131417`"
                    @click="v.tiles[11].pick"
                  >
                    TCP</button
                  ><button
                    type="button"
                    :style="`position: relative; height: 28px; min-width: 26px; padding: 0 5px; border-radius: 6px; background: ${v.tiles[24].background}; color: ${v.tiles[24].color}; font-size: 12px; font-weight: 500; font-stretch: 80%; box-shadow: 0 0 0 1px #131417`"
                    @click="v.tiles[24].pick"
                  >
                    HTTP</button
                  ><button
                    type="button"
                    :style="`position: relative; height: 28px; min-width: 26px; padding: 0 5px; border-radius: 6px; background: ${v.tiles[19].background}; color: ${v.tiles[19].color}; font-size: 12px; font-weight: 500; font-stretch: 80%; box-shadow: 0 0 0 1px #131417`"
                    @click="v.tiles[19].pick"
                  >
                    TLS</button
                  ><button
                    type="button"
                    :style="`position: relative; height: 28px; min-width: 26px; padding: 0 5px; border-radius: 6px; background: ${v.tiles[25].background}; color: ${v.tiles[25].color}; font-size: 12px; font-weight: 500; font-stretch: 80%; box-shadow: 0 0 0 1px #131417`"
                    @click="v.tiles[25].pick"
                  >
                    HTTPS
                  </button>
                </div>
              </div>
              <div style="margin-top: auto; padding-top: 12px; border-top: 1px solid #24272c">
                <div
                  style="display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 32px"
                >
                  <h3 :style="`margin: 0; font-size: 16px; line-height: 22px; font-weight: 600; color: ${v.tileCol}`">
                    {{ v.tileName }}
                  </h3>
                  <template v-if="v.rpHTTPS"
                    ><NuxtLink
                      to="/"
                      style="
                        flex: none;
                        display: flex;
                        align-items: center;
                        gap: 4px;
                        height: 32px;
                        padding: 0 12px 0 8px;
                        border-radius: 8px;
                        background: #eef0f2;
                        color: #0e0f11;
                        font-size: 14px;
                        font-weight: 600;
                        text-decoration: none;
                      "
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
                        <path d="M6 4.2v11.600L15.500 10z" fill="currentColor" /></svg
                      >Play</NuxtLink
                    ></template
                  ><template v-if="v.rpDNS"
                    ><NuxtLink
                      to="/dns/"
                      style="
                        flex: none;
                        display: flex;
                        align-items: center;
                        gap: 4px;
                        height: 32px;
                        padding: 0 12px 0 8px;
                        border-radius: 8px;
                        background: #eef0f2;
                        color: #0e0f11;
                        font-size: 14px;
                        font-weight: 600;
                        text-decoration: none;
                      "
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
                        <path d="M6 4.2v11.600L15.500 10z" fill="currentColor" /></svg
                      >Play</NuxtLink
                    ></template
                  ><template v-if="v.rpTCP"
                    ><NuxtLink
                      to="/tcp/"
                      style="
                        flex: none;
                        display: flex;
                        align-items: center;
                        gap: 4px;
                        height: 32px;
                        padding: 0 12px 0 8px;
                        border-radius: 8px;
                        background: #eef0f2;
                        color: #0e0f11;
                        font-size: 14px;
                        font-weight: 600;
                        text-decoration: none;
                      "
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
                        <path d="M6 4.2v11.600L15.500 10z" fill="currentColor" /></svg
                      >Play</NuxtLink
                    ></template
                  >
                </div>
                <p style="margin: 4px 0 0; min-height: 40px; font-size: 14px; line-height: 20px; color: #b3b8c0">
                  {{ v.tileText }}
                </p>
              </div>
            </div></template
          ><template v-if="v.sub1"
            ><div style="display: flex; flex-direction: column; gap: 6px">
              <div style="display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 6px">
                <h2 style="margin: 0; font-size: 16px; line-height: 24px; font-weight: 600">Journeys</h2>
                <span style="font-size: 13px; color: #8a909a">Planned</span>
              </div>
              <div
                style="
                  display: flex;
                  align-items: center;
                  height: 44px;
                  box-sizing: border-box;
                  padding: 0 12px;
                  border-radius: 8px;
                  border: 1px solid #24272c;
                  color: #b3b8c0;
                  font-size: 15px;
                "
              >
                Open a website
              </div>
              <div
                style="
                  display: flex;
                  align-items: center;
                  height: 44px;
                  box-sizing: border-box;
                  padding: 0 12px;
                  border-radius: 8px;
                  border: 1px solid #24272c;
                  color: #b3b8c0;
                  font-size: 15px;
                "
              >
                Send an email
              </div>
              <div
                style="
                  display: flex;
                  align-items: center;
                  height: 44px;
                  box-sizing: border-box;
                  padding: 0 12px;
                  border-radius: 8px;
                  border: 1px solid #24272c;
                  color: #b3b8c0;
                  font-size: 15px;
                "
              >
                Video call
              </div>
              <div
                style="
                  display: flex;
                  align-items: center;
                  height: 44px;
                  box-sizing: border-box;
                  padding: 0 12px;
                  border-radius: 8px;
                  border: 1px solid #24272c;
                  color: #b3b8c0;
                  font-size: 15px;
                "
              >
                Stream a film
              </div>
            </div></template
          ><template v-if="v.sub2"
            ><div style="display: flex; flex-direction: column; gap: 6px">
              <div style="display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 6px">
                <h2 style="margin: 0; font-size: 16px; line-height: 24px; font-weight: 600">Hardware</h2>
                <span style="font-size: 13px; color: #8a909a">2 of 8 ready</span>
              </div>
              <NuxtLink
                to="/cables/"
                style="
                  display: flex;
                  align-items: center;
                  justify-content: space-between;
                  height: 44px;
                  padding: 0 8px 0 12px;
                  border-radius: 8px;
                  background: #eef0f2;
                  color: #0e0f11;
                  font-weight: 600;
                  font-size: 15px;
                  text-decoration: none;
                "
                >World cable map<svg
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
                  <path d="M6 4.2v11.600L15.500 10z" fill="currentColor" /></svg></NuxtLink
              ><NuxtLink
                to="/submarine-cables/"
                style="
                  display: flex;
                  align-items: center;
                  justify-content: space-between;
                  height: 44px;
                  padding: 0 8px 0 12px;
                  border-radius: 8px;
                  background: #eef0f2;
                  color: #0e0f11;
                  font-weight: 600;
                  font-size: 15px;
                  text-decoration: none;
                "
                >Sea cables<svg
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
              ></NuxtLink>
              <div
                style="
                  display: flex;
                  align-items: center;
                  height: 44px;
                  box-sizing: border-box;
                  padding: 0 12px;
                  border-radius: 8px;
                  border: 1px solid #24272c;
                  color: #b3b8c0;
                  font-size: 15px;
                "
              >
                Exchange points
              </div>
              <div
                style="
                  display: flex;
                  align-items: center;
                  height: 44px;
                  box-sizing: border-box;
                  padding: 0 12px;
                  border-radius: 8px;
                  border: 1px solid #24272c;
                  color: #b3b8c0;
                  font-size: 15px;
                "
              >
                CDNs
              </div>
              <div
                style="
                  display: flex;
                  align-items: center;
                  height: 44px;
                  box-sizing: border-box;
                  padding: 0 12px;
                  border-radius: 8px;
                  border: 1px solid #24272c;
                  color: #b3b8c0;
                  font-size: 15px;
                "
              >
                Data centres
              </div>
              <div
                style="
                  display: flex;
                  align-items: center;
                  height: 44px;
                  box-sizing: border-box;
                  padding: 0 12px;
                  border-radius: 8px;
                  border: 1px solid #24272c;
                  color: #b3b8c0;
                  font-size: 15px;
                "
              >
                Last mile
              </div>
              <div
                style="
                  display: flex;
                  align-items: center;
                  height: 44px;
                  box-sizing: border-box;
                  padding: 0 12px;
                  border-radius: 8px;
                  border: 1px solid #24272c;
                  color: #b3b8c0;
                  font-size: 15px;
                "
              >
                Wi-Fi radio
              </div>
              <div
                style="
                  display: flex;
                  align-items: center;
                  height: 44px;
                  box-sizing: border-box;
                  padding: 0 12px;
                  border-radius: 8px;
                  border: 1px solid #24272c;
                  color: #b3b8c0;
                  font-size: 15px;
                "
              >
                Root servers
              </div>
            </div></template
          ><template v-if="v.sub3"
            ><div style="display: flex; flex-direction: column; gap: 6px">
              <div style="display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 6px">
                <h2 style="margin: 0; font-size: 16px; line-height: 24px; font-weight: 600">Addresses</h2>
                <span style="font-size: 13px; color: #8a909a">Planned</span>
              </div>
              <div
                style="
                  display: flex;
                  align-items: center;
                  height: 44px;
                  box-sizing: border-box;
                  padding: 0 12px;
                  border-radius: 8px;
                  border: 1px solid #24272c;
                  color: #b3b8c0;
                  font-size: 15px;
                "
              >
                Subnets
              </div>
              <div
                style="
                  display: flex;
                  align-items: center;
                  height: 44px;
                  box-sizing: border-box;
                  padding: 0 12px;
                  border-radius: 8px;
                  border: 1px solid #24272c;
                  color: #b3b8c0;
                  font-size: 15px;
                "
              >
                NAT
              </div>
              <div
                style="
                  display: flex;
                  align-items: center;
                  height: 44px;
                  box-sizing: border-box;
                  padding: 0 12px;
                  border-radius: 8px;
                  border: 1px solid #24272c;
                  color: #b3b8c0;
                  font-size: 15px;
                "
              >
                Ports
              </div>
              <div
                style="
                  display: flex;
                  align-items: center;
                  height: 44px;
                  box-sizing: border-box;
                  padding: 0 12px;
                  border-radius: 8px;
                  border: 1px solid #24272c;
                  color: #b3b8c0;
                  font-size: 15px;
                "
              >
                MAC addresses
              </div>
            </div></template
          ><template v-if="v.sub4"
            ><div style="display: flex; flex-direction: column; gap: 6px">
              <div style="display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 6px">
                <h2 style="margin: 0; font-size: 16px; line-height: 24px; font-weight: 600">Security</h2>
                <span style="font-size: 13px; color: #8a909a">Planned</span>
              </div>
              <div
                style="
                  display: flex;
                  align-items: center;
                  height: 44px;
                  box-sizing: border-box;
                  padding: 0 12px;
                  border-radius: 8px;
                  border: 1px solid #24272c;
                  color: #b3b8c0;
                  font-size: 15px;
                "
              >
                Keys
              </div>
              <div
                style="
                  display: flex;
                  align-items: center;
                  height: 44px;
                  box-sizing: border-box;
                  padding: 0 12px;
                  border-radius: 8px;
                  border: 1px solid #24272c;
                  color: #b3b8c0;
                  font-size: 15px;
                "
              >
                Certificates
              </div>
              <div
                style="
                  display: flex;
                  align-items: center;
                  height: 44px;
                  box-sizing: border-box;
                  padding: 0 12px;
                  border-radius: 8px;
                  border: 1px solid #24272c;
                  color: #b3b8c0;
                  font-size: 15px;
                "
              >
                Padlock
              </div>
              <div
                style="
                  display: flex;
                  align-items: center;
                  height: 44px;
                  box-sizing: border-box;
                  padding: 0 12px;
                  border-radius: 8px;
                  border: 1px solid #24272c;
                  color: #b3b8c0;
                  font-size: 15px;
                "
              >
                VPNs
              </div>
              <div
                style="
                  display: flex;
                  align-items: center;
                  height: 44px;
                  box-sizing: border-box;
                  padding: 0 12px;
                  border-radius: 8px;
                  border: 1px solid #24272c;
                  color: #b3b8c0;
                  font-size: 15px;
                "
              >
                Tor
              </div>
              <div
                style="
                  display: flex;
                  align-items: center;
                  height: 44px;
                  box-sizing: border-box;
                  padding: 0 12px;
                  border-radius: 8px;
                  border: 1px solid #24272c;
                  color: #b3b8c0;
                  font-size: 15px;
                "
              >
                DDoS
              </div>
              <div
                style="
                  display: flex;
                  align-items: center;
                  height: 44px;
                  box-sizing: border-box;
                  padding: 0 12px;
                  border-radius: 8px;
                  border: 1px solid #24272c;
                  color: #b3b8c0;
                  font-size: 15px;
                "
              >
                Firewalls
              </div>
            </div></template
          ><template v-if="v.sub5"
            ><div style="display: flex; flex-direction: column; gap: 6px">
              <div style="display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 6px">
                <h2 style="margin: 0; font-size: 16px; line-height: 24px; font-weight: 600">The web</h2>
                <span style="font-size: 13px; color: #8a909a">Planned</span>
              </div>
              <div
                style="
                  display: flex;
                  align-items: center;
                  height: 44px;
                  box-sizing: border-box;
                  padding: 0 12px;
                  border-radius: 8px;
                  border: 1px solid #24272c;
                  color: #b3b8c0;
                  font-size: 15px;
                "
              >
                Cookies
              </div>
              <div
                style="
                  display: flex;
                  align-items: center;
                  height: 44px;
                  box-sizing: border-box;
                  padding: 0 12px;
                  border-radius: 8px;
                  border: 1px solid #24272c;
                  color: #b3b8c0;
                  font-size: 15px;
                "
              >
                Caching
              </div>
              <div
                style="
                  display: flex;
                  align-items: center;
                  height: 44px;
                  box-sizing: border-box;
                  padding: 0 12px;
                  border-radius: 8px;
                  border: 1px solid #24272c;
                  color: #b3b8c0;
                  font-size: 15px;
                "
              >
                CORS
              </div>
              <div
                style="
                  display: flex;
                  align-items: center;
                  height: 44px;
                  box-sizing: border-box;
                  padding: 0 12px;
                  border-radius: 8px;
                  border: 1px solid #24272c;
                  color: #b3b8c0;
                  font-size: 15px;
                "
              >
                HTTP/2 or 3
              </div>
              <div
                style="
                  display: flex;
                  align-items: center;
                  height: 44px;
                  box-sizing: border-box;
                  padding: 0 12px;
                  border-radius: 8px;
                  border: 1px solid #24272c;
                  color: #b3b8c0;
                  font-size: 15px;
                "
              >
                Rendering
              </div>
            </div></template
          ><template v-if="v.sub6"
            ><div style="display: flex; flex-direction: column; gap: 6px">
              <div style="display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 6px">
                <h2 style="margin: 0; font-size: 16px; line-height: 24px; font-weight: 600">History</h2>
                <span style="font-size: 13px; color: #8a909a">Planned</span>
              </div>
              <div
                style="
                  display: flex;
                  align-items: center;
                  height: 44px;
                  box-sizing: border-box;
                  padding: 0 12px;
                  border-radius: 8px;
                  border: 1px solid #24272c;
                  color: #b3b8c0;
                  font-size: 15px;
                "
              >
                ARPANET
              </div>
              <div
                style="
                  display: flex;
                  align-items: center;
                  height: 44px;
                  box-sizing: border-box;
                  padding: 0 12px;
                  border-radius: 8px;
                  border: 1px solid #24272c;
                  color: #b3b8c0;
                  font-size: 15px;
                "
              >
                TCP/IP, 1983
              </div>
              <div
                style="
                  display: flex;
                  align-items: center;
                  height: 44px;
                  box-sizing: border-box;
                  padding: 0 12px;
                  border-radius: 8px;
                  border: 1px solid #24272c;
                  color: #b3b8c0;
                  font-size: 15px;
                "
              >
                The web, 1989
              </div>
            </div></template
          >
        </section>
</template>
