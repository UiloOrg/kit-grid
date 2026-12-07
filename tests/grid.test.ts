import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { h } from 'vue';

import { UGrid, UGridCol } from '../src';

const row = (props: Record<string, unknown>, colProps: Record<string, unknown> = {}) =>
  mount(UGrid, {
    props,
    slots: {
      default: () => h(UGridCol, colProps),
    },
  });

describe('UGrid', () => {
  it('行负责间距与对齐', () => {
    const wrapper = row(
      { gutter: 20, justify: 'center', align: 'middle', tag: 'section' },
      { span: 6 },
    );
    const node = wrapper.find('.u-grid');
    expect(node.element.tagName).toBe('SECTION');
    expect(node.attributes('style')).toContain('margin-left: calc(-1 * 10 * var(--uilo-unit))');
    expect(node.attributes('style')).toContain('justify-content: center');
    expect(node.attributes('style')).toContain('align-items: center');
  });

  it('支持垂直间距与不换行', () => {
    const wrapper = mount(UGrid, { props: { gutter: [16, 24], wrap: false } });
    const node = wrapper.find('.u-grid');
    expect(node.attributes('style')).toContain('margin-left: calc(-1 * 8 * var(--uilo-unit))');
    expect(node.attributes('style')).toContain('row-gap: calc(24 * var(--uilo-unit))');
    expect(node.attributes('style')).toContain('flex-wrap: nowrap');
  });

  it('列按 24 栏计算跨栏、偏移与移动', () => {
    const wrapper = row({ gutter: 20 }, { span: 6 });
    const node = wrapper.find('.u-grid-col');
    expect(node.element.tagName).toBe('DIV');
    expect(node.attributes('style')).toContain('padding-left: calc(10 * var(--uilo-unit))');
    expect(node.attributes('style')).toContain('--uilo-col-span: 6');
    expect(node.attributes('style')).toContain('--uilo-col-offset: 0');
  });

  it('列支持自定义标签', () => {
    const wrapper = row({}, { span: 12, tag: 'article' });
    expect(wrapper.find('.u-grid-col').element.tagName).toBe('ARTICLE');
  });

  it('响应式值序列化为 CSS 变量', () => {
    const wrapper = row(
      {},
      { xs: 24, sm: 12, md: { span: 8, offset: 2, order: 2 }, lg: 6, xl: 4, push: 1, pull: 2 },
    );
    const node = wrapper.find('.u-grid-col');
    expect(node.attributes('style')).toContain('--uilo-col-xs-span: 24');
    expect(node.attributes('style')).toContain('--uilo-col-sm-span: 12');
    expect(node.attributes('style')).toContain('--uilo-col-md-span: 8');
    expect(node.attributes('style')).toContain('--uilo-col-md-offset: 2');
    expect(node.attributes('style')).toContain('--uilo-col-md-order: 2');
    expect(node.attributes('style')).toContain('--uilo-col-lg-span: 6');
    expect(node.attributes('style')).toContain('--uilo-col-xl-span: 4');
    expect(node.attributes('style')).toContain('--uilo-col-push: 1');
    expect(node.attributes('style')).toContain('--uilo-col-pull: 2');
  });

  it('列支持 order', () => {
    const wrapper = row({}, { span: 12, order: 3 });
    expect(wrapper.find('.u-grid-col').attributes('style')).toContain('--uilo-col-order: 3');
  });
});
