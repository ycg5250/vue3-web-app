<script setup lang="ts">
import type { Component } from "vue";
import type { RouteLocationRaw } from "vue-router";

type ActionTone = "primary" | "secondary";

interface ActionLinkProps {
  as?: string | Component;
  tone?: ActionTone;
  href?: string;
  to?: RouteLocationRaw;
  target?: string;
  rel?: string;
}

const props = withDefaults(defineProps<ActionLinkProps>(), {
  as: "a",
  tone: "primary",
  href: undefined,
  to: undefined,
  target: undefined,
  rel: undefined,
});

const toneClassMap: Record<ActionTone, string> = {
  primary: "bg-[#2563eb] text-white",
  secondary: "bg-[var(--button-dark)] text-white",
};
</script>

<template>
  <component
    :is="props.as"
    :href="props.href"
    :to="props.to"
    :target="props.target"
    :rel="props.rel"
    class="inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-medium transition-transform duration-200 hover:-translate-y-0.5"
    :class="toneClassMap[props.tone] ?? toneClassMap.primary"
  >
    <slot></slot>
  </component>
</template>
