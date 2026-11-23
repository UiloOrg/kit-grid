<script setup lang="ts">
import { computed, provide, type CSSProperties } from 'vue';

import { GRID_GUTTER } from './grid-context';

import type { Slots, UGridProps } from './grid.types';

const props = withDefaults(defineProps<UGridProps>(), {
  gutter: 0,
  justify: 'start',
  align: 'top',
  tag: 'div',
});
defineSlots<Slots>();

const JUSTIFY = {
  start: 'flex-start',
  center: 'center',
  end: 'flex-end',
  'space-around': 'space-around',
  'space-between': 'space-between',
  'space-evenly': 'space-evenly',
} as const;
const ALIGN = {
  top: 'flex-start',
  middle: 'center',
  bottom: 'flex-end',
} as const;

provide(
  GRID_GUTTER,
  computed(() => props.gutter),
);

const rowStyle = computed<CSSProperties>(() => {
  const half = props.gutter / 2;
  return {
    marginLeft: `-${half}px`,
    marginRight: `-${half}px`,
    justifyContent: JUSTIFY[props.justify],
    alignItems: ALIGN[props.align],
  };
});
</script>

<template>
  <component :is="tag" class="u-grid" :style="rowStyle">
    <slot />
  </component>
</template>

<style scoped>
.u-grid {
  display: flex;
  flex-wrap: wrap;
}
</style>
