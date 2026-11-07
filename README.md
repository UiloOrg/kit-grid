# UGrid 网格布局

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

等宽自适应的网格容器。

- 分类：布局
- 起始版本：0.1.0
- 文档：[grid](../../../docs/components/grid.md)

## 安装

```bash
pnpm add @uilo/kit-grid
```

按需引入样式：

```ts
import '@uilo/kit-grid/style.css';
```

## 使用

```vue
<script setup lang="ts">
import { UGrid } from '@uilo/kit-grid';
</script>

<template>
  <UGrid :columns="3" gap="md">
    <span>一</span>
    <span>二</span>
    <span>三</span>
  </UGrid>
</template>
```

## API

### 属性

| 属性            | 类型      | 默认值 | 说明                                   |
| --------------- | --------- | ------ | -------------------------------------- |
| `columns?`      | `number`  | `2`    | 固定列数；设置 minItemWidth 时忽略。   |
| `gap?`          | `GridGap` | `'md'` | 间距。                                 |
| `minItemWidth?` | `string`  | `—`    | 最小子项宽度，设置后按容器自适应列数。 |

### 插槽

| 插槽      | 说明     |
| --------- | -------- |
| `default` | 子元素。 |

## 示例

- `BasicDemo.vue`：基础用法
