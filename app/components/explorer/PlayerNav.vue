<script setup>
defineProps({ v: { type: Object, required: true } });
</script>
<template>
  <nav
    aria-label="Subjects"
    style="
      flex: none;
      background: #131417;
      border-radius: 12px;
      padding: 6px;
      box-sizing: border-box;
      width: 68px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    "
  >
    <button
      type="button"
      :aria-pressed="v.sub0"
      :style="`flex: 1 0 60px; width: 56px; max-width: 80px; height: 60px; max-height: 60px; border-radius: 8px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; background: ${v.sb0}; color: ${v.sc0}; font-size: 12px; line-height: 14px; font-weight: 500; font-stretch: 88%`"
      @click="v.sp0"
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
        <path d="M10 3l7 3.500-7 3.500-7-3.500zM3 10l7 3.500 7-3.500M3 13.500 10 17l7-3.500" /></svg
      >Protocols</button
    ><NuxtLink
      to="/cables/"
      style="
        flex: 1 0 60px;
        width: 56px;
        height: 60px;
        max-height: 60px;
        border-radius: 8px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        color: #8a909a;
        font-size: 12px;
        line-height: 14px;
        font-weight: 500;
        font-stretch: 88%;
        text-decoration: none;
      "
      ><svg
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
        <circle cx="10" cy="10" r="7" />
        <path d="M3.300 8c3.400 2.600 5.200-1.400 7.700.6 2.200 1.800 3.700 1.600 5.900.4" />
        <path d="M10 3c-3.500 4-3.500 10 0 14" /></svg
      >Cables</NuxtLink
    ><NuxtLink
      to="/networks/"
      style="
        flex: 1 0 60px;
        width: 56px;
        height: 60px;
        max-height: 60px;
        border-radius: 8px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        color: #8a909a;
        font-size: 12px;
        line-height: 14px;
        font-weight: 500;
        font-stretch: 88%;
        text-decoration: none;
      "
      ><svg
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
        <circle cx="4.500" cy="10" r="2" />
        <circle cx="15.500" cy="4.500" r="2" />
        <circle cx="15.500" cy="15.500" r="2" />
        <path d="M6.300 9.100 13.700 5.400M6.300 10.900l7.400 3.700" /></svg
      >Networks</NuxtLink
    ><button
      type="button"
      :aria-pressed="v.sub1"
      :style="`flex: 1 0 60px; width: 56px; max-width: 80px; height: 60px; max-height: 60px; border-radius: 8px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; background: ${v.sb1}; color: ${v.sc1}; font-size: 12px; line-height: 14px; font-weight: 500; font-stretch: 88%`"
      @click="v.sp1"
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
        <path d="M6.500 16H12a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h5.500" />
        <circle cx="5" cy="16" r="1.500" />
        <circle cx="15" cy="4" r="1.500" /></svg
      >Journeys</button
    ><button
      type="button"
      :aria-pressed="v.sub2"
      :style="`flex: 1 0 60px; width: 56px; max-width: 80px; height: 60px; max-height: 60px; border-radius: 8px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; background: ${v.sb2}; color: ${v.sc2}; font-size: 12px; line-height: 14px; font-weight: 500; font-stretch: 88%`"
      @click="v.sp2"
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
        <rect x="3" y="3.500" width="14" height="5.500" rx="1.500" />
        <rect x="3" y="11" width="14" height="5.500" rx="1.500" />
        <path d="M6 6.250h.01M6 13.750h.01" stroke-width="2.200" /></svg
      >Hardware</button
    ><button
      type="button"
      :aria-pressed="v.sub3"
      :style="`flex: 1 0 60px; width: 56px; max-width: 80px; height: 60px; max-height: 60px; border-radius: 8px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; background: ${v.sb3}; color: ${v.sc3}; font-size: 12px; line-height: 14px; font-weight: 500; font-stretch: 88%`"
      @click="v.sp3"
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
        <path d="M8 3 6 17M14 3l-2 14M3.500 7.500h14M2.500 12.500h14" /></svg
      >Addresses</button
    ><button
      type="button"
      :aria-pressed="v.sub4"
      :style="`flex: 1 0 60px; width: 56px; max-width: 80px; height: 60px; max-height: 60px; border-radius: 8px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; background: ${v.sb4}; color: ${v.sc4}; font-size: 12px; line-height: 14px; font-weight: 500; font-stretch: 88%`"
      @click="v.sp4"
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
        <path d="M10 2.500l6 2.200v4.600c0 4-2.600 6.600-6 8.200-3.400-1.600-6-4.200-6-8.200V4.700z" /></svg
      >Security</button
    ><button
      type="button"
      :aria-pressed="v.sub5"
      :style="`flex: 1 0 60px; width: 56px; max-width: 80px; height: 60px; max-height: 60px; border-radius: 8px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; background: ${v.sb5}; color: ${v.sc5}; font-size: 12px; line-height: 14px; font-weight: 500; font-stretch: 88%`"
      @click="v.sp5"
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
        <rect x="3" y="4" width="14" height="12" rx="2" />
        <path d="M3 8h14" /></svg
      >The web</button
    ><button
      type="button"
      :aria-pressed="v.sub6"
      :style="`flex: 1 0 60px; width: 56px; max-width: 80px; height: 60px; max-height: 60px; border-radius: 8px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; background: ${v.sb6}; color: ${v.sc6}; font-size: 12px; line-height: 14px; font-weight: 500; font-stretch: 88%`"
      @click="v.sp6"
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
        <circle cx="10" cy="10" r="7" />
        <path d="M10 6v4l2.500 2" /></svg
      >History
    </button>
  </nav>
</template>
