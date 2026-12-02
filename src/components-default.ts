import type { UGridProps, Slots as UGridSlots } from './UGrid.vue';
import type { UGridColProps } from './UGridCol.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UGrid?: UiloComponentDefault<UGridProps, object, UGridSlots>;
    UGridCol?: UiloComponentDefault<UGridColProps, object, object>;
  }
}
