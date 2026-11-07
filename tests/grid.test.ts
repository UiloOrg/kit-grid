import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import { UGrid } from '../src';

describe('UGrid', () => {
  it('按列数生成网格', () => {
    const wrapper = mount(UGrid, { props: { columns: 3 } });
    expect(wrapper.attributes('style')).toContain('repeat(3, minmax(0, 1fr))');
  });

  it('支持最小宽度自适应', () => {
    const wrapper = mount(UGrid, { props: { minItemWidth: '160px' } });
    expect(wrapper.attributes('style')).toContain('minmax(160px, 1fr)');
  });
});
