<script setup lang="ts">
defineProps<{ player: TopicPlayer }>();
</script>

<template>
  <AppFrame :active="player.topic.subject" @go="navigateTo('/')">
    <template #library><SubjectPanel :subject="player.topic.subject" /></template>
    <main class="topic">
      <div class="topic__top">
        <section class="stage panel" aria-label="Scene">
          <header class="stage__head">
            <h1>{{ player.topic.title }}</h1>
            <p>{{ player.topic.line }}</p>
          </header>
          <div class="stage__scene">
            <TopicScene class="stage__art" :player="player" />
            <p class="stage__caption" role="status">{{ player.step.caption }}</p>
          </div>
        </section>
        <section class="details panel" aria-label="Details">
          <div class="details__step">
            <div class="details__head">
              <h2>{{ player.step.name }}</h2>
              <span class="details__count mono">{{ player.stepIndex + 1 }}/{{ player.topic.steps.length }}</span>
            </div>
            <TopicMoves :player="player" />
          </div>
          <div class="details__facts">
            <h3>Good to know</h3>
            <TopicFacts :facts="player.topic.facts" />
          </div>
          <div class="details__sources">
            <h3>Sources</h3>
            <TopicSources :sources="player.topic.sources" />
          </div>
        </section>
      </div>
      <section class="dock panel" aria-label="Timeline">
        <PlaybackKeys :playing="player.isPlaying" @previous="player.previous" @toggle="player.toggle" @next="player.next" />
        <TopicSteps class="dock__steps" :player="player" />
      </section>
    </main>
  </AppFrame>
</template>

<style scoped>
.topic {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.topic__top {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.stage {
  flex: 1000 1 600px;
  min-width: 0;
  overflow: hidden;
}

.stage__head {
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 64px;
  padding: 8px 20px;
  border-bottom: 1px solid var(--line);
}

.stage__head h1 {
  font-size: 20px;
  line-height: 26px;
}

.stage__head p {
  color: var(--ink-soft);
  font-size: 14px;
  line-height: 20px;
}

.stage__scene {
  position: relative;
  height: 548px;
  overflow: hidden;
}

.stage__art {
  position: absolute;
  top: 4px;
  left: 50%;
  margin-left: -392px;
}

.stage__caption {
  position: absolute;
  right: 24px;
  bottom: 16px;
  left: 24px;
  font-size: 26px;
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 32px;
  text-align: center;
}

.details {
  flex: 1 0 280px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 16px;
}

.details h3 {
  margin-bottom: 8px;
  color: var(--ink-note);
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
}

.details__step {
  min-height: 188px;
}

.details__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 10px;
}

.details__head h2 {
  font-size: 20px;
  line-height: 26px;
}

.details__count {
  color: var(--ink-soft);
  font-size: 13px;
}

.details__facts {
  padding-top: 16px;
  border-top: 1px solid var(--line);
}

.details__sources {
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px solid var(--line);
}

.dock {
  flex: 1;
  padding: 12px 16px;
}

.dock__steps {
  margin-top: 14px;
}
</style>
