<script setup lang="ts">
import { UGrid } from '@uilo/kit-grid';
</script>

<template>
  <UGrid :columns="3" gap="sm">
    <span class="gallery-cell">1</span>
    <span class="gallery-cell">2</span>
    <span class="gallery-cell">3</span>
  </UGrid>
</template>

<style scoped>
.gallery-cell {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 36px;
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-accent);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
