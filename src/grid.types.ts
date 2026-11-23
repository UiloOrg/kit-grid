/** 主轴对齐方式。 */
export type GridJustify =
  'start' | 'center' | 'end' | 'space-around' | 'space-between' | 'space-evenly';

/** 交叉轴对齐方式。 */
export type GridAlign = 'top' | 'middle' | 'bottom';

/** 响应式断点。 */
export type GridBreakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/** 响应式列配置。 */
export interface GridResponsive {
  /** 占据的栏数。 */
  span?: number;
  /** 左侧偏移栏数。 */
  offset?: number;
  /** 向右移动栏数。 */
  push?: number;
  /** 向左移动栏数。 */
  pull?: number;
}

/** 响应式值：数字等价于只设置 `span`。 */
export type GridResponsiveValue = number | GridResponsive;

/** 网格行属性。 */
export interface UGridProps {
  /**
   * 列间距（px）。
   * @default 0
   */
  gutter?: number;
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
   * 根元素标签。
   * @default 'div'
   */
  tag?: string;
}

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

/** 网格插槽。 */
export interface Slots {
  /** 网格行或列内容。 */
  default: () => unknown;
}
