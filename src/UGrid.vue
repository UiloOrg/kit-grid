<script lang="ts">
/**
 * 主轴对齐方式。
 * @en Main-axis alignment.
 */
export type GridJustify =
  'start' | 'center' | 'end' | 'space-around' | 'space-between' | 'space-evenly';

/**
 * 交叉轴对齐方式。
 * @en Cross-axis alignment.
 */
export type GridAlign = 'top' | 'middle' | 'bottom';

/** 响应式断点。 */
export type GridBreakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/**
 * 响应式列配置。
 * @en Responsive column config.
 */
export interface GridResponsive {
  /**
   * 占据的栏数。
   * @en Number of columns spanned.
   */
  span?: number;
  /**
   * 左侧偏移栏数。
   * @en Number of columns offset from the left.
   */
  offset?: number;
  /**
   * 向右移动栏数。
   * @en Number of columns pushed to the right.
   */
  push?: number;
  /**
   * 向左移动栏数。
   * @en Number of columns pulled to the left.
   */
  pull?: number;
  /**
   * 栅格顺序。
   * @en Grid order.
   */
  order?: number;
}

/**
 * 响应式值：数字等价于只设置 `span`。
 * @en Responsive value: a number is equivalent to setting only `span`.
 */
export type GridResponsiveValue = number | GridResponsive;

/** 网格行属性。 */
export interface UGridProps {
  /**
   * 列间距（px）；数组形式为 `[水平, 垂直]`。
   * @default 0
   */
  gutter?: number | [horizontal: number, vertical: number];
  /**
   * 主轴对齐方式。
   * @default 'start'
   */
  justify?: GridJustify;
  /**
   * 交叉轴对齐方式。
   * @default 'top'
   */
  align?: GridAlign;
  /**
   * 是否自动换行。
   * @default true
   * @en Whether columns wrap.
   */
  wrap?: boolean;
  /**
   * 根元素标签。
   * @default 'div'
   */
  tag?: string;
}

/** 网格插槽。 */
export interface Slots {
  /** 网格行或列内容。 */
  default: () => unknown;
}
</script>

<script setup lang="ts">
import { useComponentProps } from '@uilo/kit-config';
import { computed, provide, type CSSProperties } from 'vue';

import { GRID_GUTTER } from './grid-context';

const rawProps = withDefaults(defineProps<UGridProps>(), {
  gutter: 0,
  justify: 'start',
  align: 'top',
  wrap: true,
  tag: 'div',
});
const props = useComponentProps('UGrid', rawProps);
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

const gutterPair = computed<[number, number]>(() =>
  Array.isArray(props.gutter) ? props.gutter : [props.gutter, 0],
);

provide(
  GRID_GUTTER,
  computed(() => ({
    x: gutterPair.value[0],
    y: gutterPair.value[1],
  })),
);

const rowStyle = computed<CSSProperties>(() => {
  const half = gutterPair.value[0] / 2;
  return {
    marginLeft: `calc(-1 * ${half} * var(--uilo-unit))`,
    marginRight: `calc(-1 * ${half} * var(--uilo-unit))`,
    rowGap: `calc(${gutterPair.value[1]} * var(--uilo-unit))`,
    flexWrap: props.wrap ? 'wrap' : 'nowrap',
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
