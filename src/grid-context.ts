import type { Ref } from 'vue';

export const GRID_GUTTER = Symbol('uilo-grid-gutter');

export interface GridGutterValue {
  x: number;
  y: number;
}

export type GridGutter = Ref<GridGutterValue> | GridGutterValue;
