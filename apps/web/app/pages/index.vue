<script setup lang="ts">
import { NuxtLink } from "#components";
import type { FeaturedExplorer } from "@web-types";
import { UiActionLink, UiSurfaceCard } from "@ui";

const localePath = useLocalePath();

const featuredExplorers: FeaturedExplorer[] = [
  { name: "Bitcoin", url: "https://mempool.space/", badge: "BTC" },
  { name: "Ethereum", url: "https://etherscan.io/", badge: "ETH" },
  { name: "Solana", url: "https://explorer.solana.com/", badge: "SOL" },
  { name: "BNB Chain", url: "https://bscscan.com/", badge: "BNB" },
];
</script>

<template>
  <div class="grid gap-5">
    <UiSurfaceCard class="px-6 py-8 md:px-8 md:py-10">
      <p class="hero-badge inline-flex rounded-full px-3 py-1 text-sm font-semibold">{{ $t("home.badge") }}</p>
      <div class="mt-4 max-w-3xl space-y-4">
        <h1 class="text-3xl font-semibold tracking-tight md:text-5xl">{{ $t("home.title") }}</h1>
        <p class="text-base leading-7 text-[var(--text-soft)] md:text-lg">{{ $t("home.desc") }}</p>
      </div>
      <div class="mt-6 flex flex-wrap gap-3">
        <UiActionLink :as="NuxtLink" :to="localePath('/explorers')" tone="primary">
          {{ $t("home.directory") }}
        </UiActionLink>
        <UiActionLink :as="NuxtLink" :to="localePath('/guide')" tone="secondary">
          {{ $t("home.guide") }}
        </UiActionLink>
      </div>
    </UiSurfaceCard>

    <UiSurfaceCard class="px-6 py-7 md:px-8">
      <div class="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p class="section-kicker text-xs font-medium uppercase tracking-[0.16em]">{{ $t("home.featuredKicker") }}</p>
          <h2 class="mt-1 text-2xl font-semibold tracking-tight">{{ $t("home.featuredTitle") }}</h2>
        </div>
        <NuxtLink
          :to="localePath('/explorers')"
          class="section-link text-sm font-semibold transition-colors duration-200"
          >{{ $t("home.viewAll") }}</NuxtLink
        >
      </div>

      <div class="grid gap-4 md:grid-cols-2">
        <a
          v-for="item in featuredExplorers"
          :key="item.name"
          :href="item.url"
          class="explorer-card grid gap-3 rounded-2xl border px-5 py-5 transition-transform duration-200 hover:-translate-y-1"
          target="_blank"
          rel="noreferrer"
        >
          <span class="chain-badge inline-flex w-fit rounded-full px-3 py-1 text-xs font-bold">{{ item.badge }}</span>
          <strong class="text-lg font-semibold">{{ item.name }}</strong>
          <span class="truncate text-sm text-[var(--text-soft)]">{{ item.url }}</span>
        </a>
      </div>
    </UiSurfaceCard>

    <section class="grid gap-4 md:grid-cols-2">
      <UiSurfaceCard as="article" class="px-6 py-7 md:px-8">
        <p class="section-kicker text-xs font-medium uppercase tracking-[0.16em]">{{ $t("home.coverageKicker") }}</p>
        <h3 class="mt-1 text-xl font-semibold">{{ $t("home.coverageTitle") }}</h3>
        <p class="mt-3 leading-7 text-[var(--text-soft)]">{{ $t("home.coverageDesc") }}</p>
      </UiSurfaceCard>
      <UiSurfaceCard as="article" class="px-6 py-7 md:px-8">
        <p class="section-kicker text-xs font-medium uppercase tracking-[0.16em]">{{ $t("home.workflowKicker") }}</p>
        <h3 class="mt-1 text-xl font-semibold">{{ $t("home.workflowTitle") }}</h3>
        <p class="mt-3 leading-7 text-[var(--text-soft)]">{{ $t("home.workflowDesc") }}</p>
      </UiSurfaceCard>
    </section>
  </div>
</template>

<style scoped lang="scss">
.hero-badge {
  background: rgba(37, 99, 235, 0.14);
  color: #2563eb;
}

.section-kicker {
  color: var(--text-muted);
}

.section-link {
  color: #2563eb;
}

.explorer-card {
  border-color: var(--border-color);
  background: var(--bg-muted);
  color: var(--text-main);

  .chain-badge {
    background: rgba(37, 99, 235, 0.12);
    color: #2563eb;
  }
}
</style>
