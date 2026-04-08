<script setup lang="ts">
import type { LocaleCode, ThemeMode } from "@web-types";

const { locale } = useI18n();
const localePath = useLocalePath();
const switchLocalePath = useSwitchLocalePath();
const colorMode = useColorMode();

const localeOptions: Array<{ code: LocaleCode; label: string }> = [
  { code: "zh-CN", label: "中文" },
  { code: "zh-TW", label: "繁中" },
  { code: "en", label: "EN" },
];

const themeOptions: Array<{ code: ThemeMode; labelKey: string }> = [
  { code: "system", labelKey: "theme.system" },
  { code: "light", labelKey: "theme.light" },
  { code: "dark", labelKey: "theme.dark" },
];

const navItems: Array<{ to: string; labelKey: string }> = [
  { to: "/", labelKey: "nav.home" },
  { to: "/explorers", labelKey: "nav.explorers" },
  { to: "/guide", labelKey: "nav.guide" },
];

const switchLanguage = async (code: LocaleCode) => {
  const targetPath = switchLocalePath(code);

  if (!targetPath) {
    return;
  }

  await navigateTo(targetPath);
};

const switchTheme = (mode: ThemeMode) => {
  colorMode.preference = mode;
};
</script>

<template>
  <div class="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)]">
    <header
      class="sticky top-0 z-10 border-b border-[var(--border-color)] bg-[color-mix(in_srgb,var(--bg-elevated)_92%,transparent)] backdrop-blur-xl"
    >
      <div
        class="mx-auto flex min-h-16 w-[min(1100px,92vw)] flex-col gap-4 py-3 md:flex-row md:items-center md:justify-between md:py-0"
      >
        <div class="flex flex-col gap-3 md:flex-row md:items-center md:gap-8">
          <strong class="text-base font-semibold tracking-[0.02em]">{{ $t("site.brand") }}</strong>
          <nav class="flex flex-wrap gap-4 text-sm text-[var(--text-soft)]">
            <NuxtLink
              v-for="item in navItems"
              :key="item.to"
              :to="localePath(item.to)"
              class="nav-link transition-colors duration-200"
            >
              {{ $t(item.labelKey) }}
            </NuxtLink>
          </nav>
        </div>

        <div class="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-start md:justify-end">
          <div class="switcher flex flex-wrap items-center gap-2">
            <span class="switcher-label text-xs">{{ $t("language.label") }}</span>
            <button
              v-for="item in localeOptions"
              :key="item.code"
              type="button"
              class="switcher-btn cursor-pointer rounded-full border px-3 py-1.5 text-sm transition-colors duration-200"
              :class="{ active: locale === item.code }"
              @click="switchLanguage(item.code)"
            >
              {{ item.label }}
            </button>
          </div>

          <div class="switcher flex flex-wrap items-center gap-2">
            <span class="switcher-label text-xs">{{ $t("theme.label") }}</span>
            <button
              v-for="item in themeOptions"
              :key="item.code"
              type="button"
              class="switcher-btn cursor-pointer rounded-full border px-3 py-1.5 text-sm transition-colors duration-200"
              :class="{ active: colorMode.preference === item.code }"
              @click="switchTheme(item.code)"
            >
              {{ $t(item.labelKey) }}
            </button>
          </div>
        </div>
      </div>
    </header>

    <main class="mx-auto flex-1 w-[min(1100px,92vw)] py-7">
      <NuxtPage />
    </main>

    <footer class="bg-[var(--footer-bg)] text-[var(--footer-text)]">
      <div
        class="mx-auto flex min-h-[72px] w-[min(1100px,92vw)] flex-col justify-center gap-2 py-4 text-sm md:flex-row md:items-center md:justify-between"
      >
        <p>© {{ new Date().getFullYear() }} {{ $t("site.brand") }}</p>
        <p>{{ $t("site.emailLabel") }}referral@example.com</p>
      </div>
    </footer>
  </div>
</template>

<style scoped lang="scss">
.nav-link {
  &.router-link-active {
    color: var(--nav-active);
    font-weight: 600;
  }
}

.switcher {
  .switcher-label {
    color: var(--text-muted);
  }

  .switcher-btn {
    border-color: var(--border-color);
    background: var(--bg-elevated);
    color: var(--text-soft);

    &.active {
      border-color: var(--button-dark);
      background: var(--button-dark);
      color: #ffffff;
    }
  }
}
</style>
