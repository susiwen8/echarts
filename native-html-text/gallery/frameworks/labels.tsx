import { createApp } from 'vue';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { mount, unmount } from 'svelte';
import VueSales from './Sales.vue';
import ReactSales from './Sales';
import SvelteSales from './Sales.svelte';

// Keep a component root for each datum. Each formatter returns its own DOM node.
export const renderers = {
  vue: (target: HTMLElement, amount: number) => {
    const app = createApp(VueSales, { amount });
    app.mount(target);
    return () => app.unmount();
  },
  react: (target: HTMLElement, amount: number) => {
    const root = createRoot(target);
    flushSync(() => root.render(<ReactSales amount={amount} />));
    return () => root.unmount();
  },
  svelte: (target: HTMLElement, amount: number) => {
    const instance = mount(SvelteSales, {target, props:{amount}});
    return () => { void unmount(instance); };
  }
};
