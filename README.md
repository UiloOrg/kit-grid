# UGrid Grid

English | [简体中文](https://github.com/UiloOrg/kit-grid/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

24-column responsive grid: rows control gutter and alignment, columns control span, offset, push, pull and breakpoints.

- Category：Layout
- Since：0.1.0
- Repository：[UiloOrg/kit-grid](https://github.com/UiloOrg/kit-grid)

## Install

```bash
pnpm add @uilo/kit-grid
```

## Usage

```vue
<script setup lang="ts">
import { UGrid, UGridCol } from '@uilo/kit-grid';
</script>

<template>
  <UGrid :gutter="16">
    <UGridCol v-for="item in 4" :key="item" :span="6">
      <div class="grid-cell">span 6</div>
    </UGridCol>
  </UGrid>
</template>

<style scoped>
.grid-cell {
  padding: var(--uilo-space-3);
  color: var(--uilo-color-brand-700);
  text-align: center;
  background: var(--uilo-color-brand-100);
  border: 1px solid var(--uilo-color-brand-200);
  border-radius: var(--uilo-radius-md);
}
</style>
```

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `FeaturesDemo.en-US.vue`: Gutter, offset and responsive

## API

### Props

| Prop       | Type          | Default   | Description           |
| ---------- | ------------- | --------- | --------------------- |
| `gutter?`  | `number`      | `0`       | Gutter in pixels.     |
| `justify?` | `GridJustify` | `'start'` | Main-axis alignment.  |
| `align?`   | `GridAlign`   | `'top'`   | Cross-axis alignment. |
| `tag?`     | `string`      | `'div'`   | Root element tag.     |

### Slots

| Slot      | Payload | Description                 |
| --------- | ------- | --------------------------- |
| `default` | —       | Grid row or column content. |

### Type definitions

#### `GridJustify`

主轴对齐方式。

```ts
'start' | 'center' | 'end' | 'space-around' | 'space-between' | 'space-evenly';
```

#### `GridAlign`

交叉轴对齐方式。

```ts
'top' | 'middle' | 'bottom';
```
