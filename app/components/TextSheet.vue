<!-- Page of text: legal notice and privacy. -->
<template>
  <main>
    <NuxtLink class="home" to="/"><img src="/icon.svg" alt="" width="46" height="46">Retour au site</NuxtLink>
    <div class="sheet">
      <div class="text">
        <slot />
      </div>
    </div>
  </main>
</template>

<style scoped>
main {
  max-width: 760px;
  margin: 0 auto;
  padding: 48px 16px 72px;
}

.home {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 28px;
  font-weight: 800;
}

.home img {
  border-radius: 50%;
}

.sheet {
  overflow: hidden;
  border: 3px solid var(--black);
  border-radius: 18px;
  background: var(--panel);
  box-shadow: 0 8px 0 var(--black);
}

.sheet::before {
  content: '';
  display: block;
  height: 34px;
  border-bottom: 3px solid var(--black);
  background: repeating-linear-gradient(90deg, #d93a2b 0 34px, #fff 34px 68px);
}

.text {
  padding: 28px clamp(20px, 5vw, 40px) 36px;
}

.text :deep(h1) {
  font-size: clamp(30px, 5vw, 44px);
}

.text :deep(h2) {
  margin-top: 32px;
  font-size: 24px;
}

.text :deep(p) {
  margin-top: 10px;
}

.text :deep(ul) {
  margin: 10px 0 0;
  padding-left: 22px;
}

.text :deep(li) {
  margin-top: 8px;
}

.text :deep(.date) {
  margin-top: 32px;
  font-size: 16px;
}
</style>
