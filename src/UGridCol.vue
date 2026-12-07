<script lang="ts">
/** 网格列属性。 */
export interface UGridColProps {
  /**
   * 占据的栏数（0–24）。
   * @default 24
   */
  span?: number;
  /**
   * 左侧偏移栏数。
   * @default 0
   */
  offset?: number;
  /**
   * 向右移动栏数。
   * @default 0
   */
  push?: number;
  /**
   * 向左移动栏数。
   * @default 0
   */
  pull?: number;
  /**
   * 栅格顺序。
   * @default 0
   * @en Grid order.
   */
  order?: number;
  /** 超小屏（<768px）配置。 */
  xs?: GridResponsiveValue;
  /** 小屏（≥768px）配置。 */
  sm?: GridResponsiveValue;
  /** 中屏（≥992px）配置。 */
  md?: GridResponsiveValue;
  /** 大屏（≥1200px）配置。 */
  lg?: GridResponsiveValue;
  /** 超大屏（≥1920px）配置。 */
  xl?: GridResponsiveValue;
  /**
   * 根元素标签。
   * @default 'div'
   */
  tag?: string;
}
</script>

<script setup lang="ts">
import { useComponentProps } from '@uilo/kit-config';
import { computed, inject, toValue, type CSSProperties } from 'vue';

import { GRID_GUTTER, type GridGutter } from './grid-context';

import type { GridBreakpoint, GridResponsive, GridResponsiveValue, Slots } from './UGrid.vue';

const rawProps = withDefaults(defineProps<UGridColProps>(), {
  span: 24,
  offset: 0,
  push: 0,
  pull: 0,
  order: 0,
  tag: 'div',
});
const props = useComponentProps('UGridCol', rawProps);
defineSlots<Slots>();

const gutter = inject<GridGutter>(GRID_GUTTER, { x: 0, y: 0 });
const clamp = (value: number): number => Math.min(24, Math.max(0, value));

const BASE_PROPS = ['span', 'offset', 'push', 'pull', 'order'] as const;
const BREAKPOINTS: GridBreakpoint[] = ['xs', 'sm', 'md', 'lg', 'xl'];

const colStyle = computed<CSSProperties>(() => {
  const currentGutter = toValue(gutter);
  const half = currentGutter.x / 2;
  const style: Record<string, string | number> = {
    paddingLeft: `calc(${half} * var(--uilo-unit))`,
    paddingRight: `calc(${half} * var(--uilo-unit))`,
    '--uilo-col-span': clamp(props.span),
    '--uilo-col-offset': clamp(props.offset),
    '--uilo-col-push': clamp(props.push),
    '--uilo-col-pull': clamp(props.pull),
    '--uilo-col-order': props.order,
  };
  for (const breakpoint of BREAKPOINTS) {
    const value = props[breakpoint] as GridResponsiveValue | undefined;
    if (value === undefined) continue;
    if (typeof value === 'number') {
      style[`--uilo-col-${breakpoint}-span`] = clamp(value);
      continue;
    }
    for (const key of BASE_PROPS) {
      const responsive = value as GridResponsive;
      if (responsive[key] !== undefined) {
        style[`--uilo-col-${breakpoint}-${key}`] =
          key === 'order' ? responsive[key] : clamp(responsive[key] as number);
      }
    }
  }
  return style as CSSProperties;
});
</script>

<template>
  <component :is="tag" class="u-grid-col" :style="colStyle">
    <slot />
  </component>
</template>

<style scoped>
.u-grid-col {
  position: relative;
  box-sizing: border-box;
  flex: 0 0 calc(var(--uilo-col-span) / 24 * 100%);
  max-width: calc(var(--uilo-col-span) / 24 * 100%);
  margin-left: calc(var(--uilo-col-offset) / 24 * 100%);
  left: calc(var(--uilo-col-push) / 24 * 100%);
  right: calc(var(--uilo-col-pull) / 24 * 100%);
  order: var(--uilo-col-order, 0);
}

@media (width < 768px) {
  .u-grid-col {
    flex-basis: calc(var(--uilo-col-xs-span, var(--uilo-col-span)) / 24 * 100%);
    max-width: calc(var(--uilo-col-xs-span, var(--uilo-col-span)) / 24 * 100%);
    margin-left: calc(var(--uilo-col-xs-offset, var(--uilo-col-offset)) / 24 * 100%);
    left: calc(var(--uilo-col-xs-push, var(--uilo-col-push)) / 24 * 100%);
    right: calc(var(--uilo-col-xs-pull, var(--uilo-col-pull)) / 24 * 100%);
    order: var(--uilo-col-xs-order, var(--uilo-col-order, 0));
  }
}

@media (width >= 768px) {
  .u-grid-col {
    flex-basis: calc(var(--uilo-col-sm-span, var(--uilo-col-span)) / 24 * 100%);
    max-width: calc(var(--uilo-col-sm-span, var(--uilo-col-span)) / 24 * 100%);
    margin-left: calc(var(--uilo-col-sm-offset, var(--uilo-col-offset)) / 24 * 100%);
    left: calc(var(--uilo-col-sm-push, var(--uilo-col-push)) / 24 * 100%);
    right: calc(var(--uilo-col-sm-pull, var(--uilo-col-pull)) / 24 * 100%);
    order: var(--uilo-col-sm-order, var(--uilo-col-order, 0));
  }
}

@media (width >= 992px) {
  .u-grid-col {
    flex-basis: calc(var(--uilo-col-md-span, var(--uilo-col-span)) / 24 * 100%);
    max-width: calc(var(--uilo-col-md-span, var(--uilo-col-span)) / 24 * 100%);
    margin-left: calc(var(--uilo-col-md-offset, var(--uilo-col-offset)) / 24 * 100%);
    left: calc(var(--uilo-col-md-push, var(--uilo-col-push)) / 24 * 100%);
    right: calc(var(--uilo-col-md-pull, var(--uilo-col-pull)) / 24 * 100%);
    order: var(--uilo-col-md-order, var(--uilo-col-order, 0));
  }
}

@media (width >= 1200px) {
  .u-grid-col {
    flex-basis: calc(var(--uilo-col-lg-span, var(--uilo-col-span)) / 24 * 100%);
    max-width: calc(var(--uilo-col-lg-span, var(--uilo-col-span)) / 24 * 100%);
    margin-left: calc(var(--uilo-col-lg-offset, var(--uilo-col-offset)) / 24 * 100%);
    left: calc(var(--uilo-col-lg-push, var(--uilo-col-push)) / 24 * 100%);
    right: calc(var(--uilo-col-lg-pull, var(--uilo-col-pull)) / 24 * 100%);
    order: var(--uilo-col-lg-order, var(--uilo-col-order, 0));
  }
}

@media (width >= 1920px) {
  .u-grid-col {
    flex-basis: calc(var(--uilo-col-xl-span, var(--uilo-col-span)) / 24 * 100%);
    max-width: calc(var(--uilo-col-xl-span, var(--uilo-col-span)) / 24 * 100%);
    margin-left: calc(var(--uilo-col-xl-offset, var(--uilo-col-offset)) / 24 * 100%);
    left: calc(var(--uilo-col-xl-push, var(--uilo-col-push)) / 24 * 100%);
    right: calc(var(--uilo-col-xl-pull, var(--uilo-col-pull)) / 24 * 100%);
    order: var(--uilo-col-xl-order, var(--uilo-col-order, 0));
  }
}
</style>
