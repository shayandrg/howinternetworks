<script setup>
defineProps({ v: { type: Object, required: true } });
</script>
<template>
  <header
    style="
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px 24px;
      min-height: 48px;
      padding: 0 4px 0 12px;
    "
  >
    <NuxtLink
      to="/"
      style="
        display: flex;
        align-items: center;
        gap: 10px;
        color: #eef0f2;
        text-decoration: none;
        font-size: 16px;
        font-weight: 600;
        white-space: nowrap;
      "
      ><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" style="flex: none; display: block">
        <path d="M12 2 22 7 12 12 2 7z" fill="#ffffff" />
        <path d="M2 7l10 5v10L2 17z" fill="#b3b8c0" />
        <path d="M22 7 12 12v10l10-5z" fill="#6f7681" /></svg
      ><span>How the Internet Works</span></NuxtLink
    >
    <div style="flex: 1 1 260px; max-width: 460px; min-width: 0; display: flex; gap: 8px">
      <label
        for="host"
        style="
          flex: 1;
          min-width: 0;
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
          <rect x="4.500" y="9" width="11" height="7.500" rx="1.800" />
          <path d="M7 9V6.500a3 3 0 0 1 6 0V9" /></svg
        ><span style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%)"
          >Web address</span
        ><input
          id="host"
          :value="v.host"
          autocomplete="off"
          spellcheck="false"
          style="
            flex: 1;
            min-width: 0;
            width: 100%;
            height: 32px;
            border: 0;
            padding: 0;
            background: transparent;
            color: #eef0f2;
            font-family: &quot;IBM Plex Mono&quot;, Consolas, monospace;
            font-size: 14px;
          "
          @input="v.setHost" ></label
      ><NuxtLink
        to="/"
        style="
          flex: none;
          height: 40px;
          padding: 0 18px;
          border-radius: 8px;
          background: #eef0f2;
          color: #0e0f11;
          font-size: 15px;
          font-weight: 600;
          display: flex;
          align-items: center;
          text-decoration: none;
          box-sizing: border-box;
        "
        >Go</NuxtLink
      >
    </div>
    <a
      href="https://github.com/shayandrg/howinternetworks"
      aria-label="Source code"
      style="
        display: flex;
        align-items: center;
        justify-content: center;
        width: 40px;
        height: 40px;
        border-radius: 8px;
        color: #b3b8c0;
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
        <path d="M7 6 3 10l4 4M13 6l4 4-4 4" /></svg
    ></a>
  </header>
</template>
