/** 网格间距。 */
export type GridGap = 'sm' | 'md' | 'lg';

/** 网格布局属性。 */
export interface Props {
  /**
   * 固定列数；设置 minItemWidth 时忽略。
   * @default 2
   */
  columns?: number;
  /**
   * 间距。
   * @default 'md'
   */
  gap?: GridGap;
  /** 最小子项宽度，设置后按容器自适应列数。 */
  minItemWidth?: string;
}

/** 网格布局插槽。 */
export interface Slots {
  /** 子元素。 */
  default: () => unknown;
}
