import type { Ref } from 'vue';

export const GRID_GUTTER = Symbol('uilo-grid-gutter');

export type GridGutter = Ref<number> | number;
