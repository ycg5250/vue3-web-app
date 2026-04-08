<script setup lang="ts">
import { UiSurfaceCard } from "@ui";

const steps = ["pick", "search", "check", "network", "security"] as const;
</script>

<template>
  <div class="grid gap-4">
    <UiSurfaceCard class="px-6 py-8 md:px-8 md:py-9">
      <p class="intro-badge inline-flex rounded-full px-3 py-1 text-sm font-semibold">{{ $t("guide.badge") }}</p>
      <h1 class="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">{{ $t("guide.title") }}</h1>
      <p class="mt-4 max-w-3xl leading-7 text-[var(--text-soft)]">{{ $t("guide.desc") }}</p>
    </UiSurfaceCard>

    <section class="grid gap-4 md:grid-cols-2">
      <UiSurfaceCard v-for="item in steps" :key="item" as="article" class="step-card px-5 py-5">
        <h2 class="text-lg font-semibold">{{ $t(`guide.steps.${item}.title`) }}</h2>
        <p class="mt-3 leading-7">{{ $t(`guide.steps.${item}.desc`) }}</p>
      </UiSurfaceCard>
    </section>
  </div>
</template>

<style scoped lang="scss">
.intro-badge {
  background: rgba(22, 163, 74, 0.14);
  color: #15803d;
}

.step-card {
  p {
    color: var(--text-muted);
  }
}
</style>
