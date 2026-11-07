<script setup lang="ts">
import { computed, type CSSProperties } from 'vue';

import type { Props, Slots } from './grid.types';

const props = withDefaults(defineProps<Props>(), {
  columns: 2,
  gap: 'md',
  minItemWidth: '',
});
defineSlots<Slots>();

const GAP = { sm: 'var(--uilo-space-2)', md: 'var(--uilo-space-4)', lg: 'var(--uilo-space-6)' };

const layoutStyle = computed<CSSProperties>(() => ({
  display: 'grid',
  gap: GAP[props.gap],
  gridTemplateColumns: props.minItemWidth
    ? `repeat(auto-fit, minmax(${props.minItemWidth}, 1fr))`
    : `repeat(${props.columns}, minmax(0, 1fr))`,
}));
</script>

<template>
  <div class="u-grid" :style="layoutStyle"><slot /></div>
</template>
