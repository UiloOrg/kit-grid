# UGrid Grid

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Responsive grid container with equal columns.

- Category：Layout
- Since：0.1.0
- Docs：[grid](../../../docs/en/components/grid.md)

## Install

```bash
pnpm add @uilo/kit-grid
```

Import styles：

```ts
import '@uilo/kit-grid/style.css';
```

## Usage

```vue
<script setup lang="ts">
import { UGrid } from '@uilo/kit-grid';
</script>

<template>
  <UGrid :columns="3" gap="md">
    <span>One</span>
    <span>Two</span>
    <span>Three</span>
  </UGrid>
</template>
```

## API

### Props

| Prop            | Type      | Default | Description                           |
| --------------- | --------- | ------- | ------------------------------------- |
| `columns?`      | `number`  | `2`     | Fixed column count.                   |
| `gap?`          | `GridGap` | `'md'`  | Gap.                                  |
| `minItemWidth?` | `string`  | `—`     | Minimum item width; enables auto-fit. |

### Slots

| Slot      | Description |
| --------- | ----------- |
| `default` | Children.   |

## Examples

- `BasicDemo.en-US.vue`: Basic usage
