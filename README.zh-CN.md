# UGrid 网格布局

[English](https://github.com/UiloOrg/kit-grid/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

24 栏响应式网格：行控制间距与对齐，列控制跨栏、偏移、移动与断点。

- 分类：布局
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-grid](https://github.com/UiloOrg/kit-grid)

## 安装

```bash
pnpm add @uilo/kit-grid
```

## 使用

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

## 示例

- `BasicDemo.vue`：基础用法
- `FeaturesDemo.vue`：间距、偏移与响应式

## API

### UGrid

#### 属性

| 属性       | 类型          | 默认值    | 说明             |
| ---------- | ------------- | --------- | ---------------- |
| `gutter?`  | `number`      | `0`       | 列间距（px）。   |
| `justify?` | `GridJustify` | `'start'` | 主轴对齐方式。   |
| `align?`   | `GridAlign`   | `'top'`   | 交叉轴对齐方式。 |
| `tag?`     | `string`      | `'div'`   | 根元素标签。     |

#### 插槽

| 插槽      | 参数 | 说明             |
| --------- | ---- | ---------------- |
| `default` | —    | 网格行或列内容。 |

### UGridCol

#### 属性

| 属性      | 类型                  | 默认值  | 说明                    |
| --------- | --------------------- | ------- | ----------------------- |
| `span?`   | `number`              | `24`    | 占据的栏数（0–24）。    |
| `offset?` | `number`              | `0`     | 左侧偏移栏数。          |
| `push?`   | `number`              | `0`     | 向右移动栏数。          |
| `pull?`   | `number`              | `0`     | 向左移动栏数。          |
| `xs?`     | `GridResponsiveValue` | `—`     | 超小屏（<768px）配置。  |
| `sm?`     | `GridResponsiveValue` | `—`     | 小屏（≥768px）配置。    |
| `md?`     | `GridResponsiveValue` | `—`     | 中屏（≥992px）配置。    |
| `lg?`     | `GridResponsiveValue` | `—`     | 大屏（≥1200px）配置。   |
| `xl?`     | `GridResponsiveValue` | `—`     | 超大屏（≥1920px）配置。 |
| `tag?`    | `string`              | `'div'` | 根元素标签。            |

#### 插槽

| 插槽      | 参数 | 说明             |
| --------- | ---- | ---------------- |
| `default` | —    | 网格行或列内容。 |

### 类型定义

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

#### `GridResponsiveValue`

响应式值：数字等价于只设置 `span`。

```ts
number | GridResponsive;
```

#### `GridResponsive`

响应式列配置。

| 字段      | 类型     | 默认值 | 说明           |
| --------- | -------- | ------ | -------------- |
| `span?`   | `number` | `—`    | 占据的栏数。   |
| `offset?` | `number` | `—`    | 左侧偏移栏数。 |
| `push?`   | `number` | `—`    | 向右移动栏数。 |
| `pull?`   | `number` | `—`    | 向左移动栏数。 |
