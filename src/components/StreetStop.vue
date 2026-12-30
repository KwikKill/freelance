<script setup>
// One stop in the street: a scroll section with its sign panel.
defineProps({
  id: { type: String, required: true },
  label: { type: String, required: true },
  short: { type: String, default: '' }, // name in the plan of the street, when the label is too long
  color: { type: String, required: true },
  wide: Boolean,
})
</script>

<template>
  <section :id="id" class="stop" :data-label="label" :data-short="short || label" :data-color="color">
    <div class="panel" :class="{ wide }" :style="{ '--stripe': color }">
      <div class="awning" />
      <div class="content">
        <slot />
      </div>
    </div>
  </section>
</template>

<style scoped>
.stop {
  display: flex;
  align-items: center;
  min-height: 150vh;
  /* Links to a stop land with the panel in the middle of the screen, not at the bottom. */
  scroll-margin-top: -20vh;
  padding: 96px max(4vw, 16px);
  pointer-events: none;
}

.stop:first-child {
  min-height: 112vh;
  scroll-margin-top: 0;
  padding-top: 84px;
}

.stop:last-child {
  min-height: 115vh;
  scroll-margin-top: 0;
}

.panel {
  width: min(560px, 43vw);
  overflow: hidden;
  border: 3px solid var(--black);
  border-radius: 18px;
  background: var(--panel);
  box-shadow: 0 8px 0 var(--black);
  pointer-events: auto;
}

.panel.wide {
  width: min(620px, 46vw);
}

.awning {
  height: 34px;
  border-bottom: 3px solid var(--black);
  background: repeating-linear-gradient(90deg, var(--stripe) 0 34px, #fff 34px 68px);
}

.content {
  padding: 26px 30px 30px;
}

.content :deep(p) {
  margin-top: 14px;
}

.content :deep(ul) {
  margin-top: 16px;
  padding: 0;
  list-style: none;
}

.content :deep(li) {
  position: relative;
  padding: 9px 0 9px 34px;
  border-top: 2px solid var(--line);
}

.content :deep(li)::before {
  content: '';
  position: absolute;
  top: calc(9px + 0.8em - 5px);
  left: 10px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--stripe);
}

@media (max-width: 820px) {
  .stop,
  .stop:first-child {
    align-items: flex-end;
    min-height: 140vh;
    padding: 46svh 12px 40px;
  }

  .stop:first-child {
    min-height: 100svh;
  }

  .stop:not(:first-child) {
    scroll-margin-top: -34vh;
  }

  .panel,
  .panel.wide {
    width: 100%;
  }

  .awning {
    height: 22px;
  }

  .content {
    padding: 18px 20px 22px;
  }
}
</style>
