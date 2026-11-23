<script setup lang="ts">
import { UGrid, UGridCol } from '@uilo/kit-grid';
</script>

<template>
  <div class="gallery-demo">
    <UGrid :gutter="6">
      <UGridCol v-for="item in 6" :key="item" :span="8">
        <div class="cell">{{ item }}</div>
      </UGridCol>
    </UGrid>
  </div>
</template>

<style scoped>
.gallery-demo {
  box-sizing: border-box;
  width: 180px;
  padding: var(--uilo-space-3);
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-sm);
}

.cell {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 28px;
  color: var(--uilo-color-brand-700);
  background: var(--uilo-color-brand-100);
  border: 1px solid var(--uilo-color-brand-200);
  border-radius: var(--uilo-radius-sm);
  font-size: var(--uilo-font-size-12);
}
</style>
