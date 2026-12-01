import { createApp, defineComponent, h } from 'vue';

import BasicDemo from '../../examples/BasicDemo.vue';
import FeaturesDemo from '../../examples/FeaturesDemo.vue';

const App = defineComponent({
  setup() {
    return () =>
      h('main', { class: 'e2e-page' }, [
        h('section', { id: 'basic' }, [h(BasicDemo)]),
        h('section', { id: 'features' }, [h(FeaturesDemo)]),
      ]);
  },
});

createApp(App).mount('#app');
