<script setup lang="ts">
withDefaults(
  defineProps<{
    as?: string;
  }>(),
  {
    as: "section",
  }
);
</script>

<template>
  <component
    :is="as"
    class="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-elevated)] shadow-[0_20px_50px_rgba(15,23,42,0.08)]"
  >
    <slot></slot>
  </component>
</template>
