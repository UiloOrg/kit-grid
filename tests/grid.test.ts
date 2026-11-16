import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import { UGrid } from '../src';

describe('UGrid', () => {
  it('按列数生成网格', () => {
    const wrapper = mount(UGrid, { props: { columns: 3 } });
    const style = (wrapper.element as HTMLElement).style;
    expect(style.gridTemplateColumns).toMatch(/repeat\(3, minmax\(0(px)?, 1fr\)\)/);
  });

  it('支持最小宽度自适应', () => {
    const wrapper = mount(UGrid, { props: { minItemWidth: '160px' } });
    const style = (wrapper.element as HTMLElement).style;
    expect(style.gridTemplateColumns).toMatch(/repeat\(auto-fit, minmax\(160px, 1fr\)\)/);
  });
});
