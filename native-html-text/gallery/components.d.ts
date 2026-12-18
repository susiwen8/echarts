declare module '*.vue' {
  const component: import('vue').DefineComponent<{amount:number}>;
  export default component;
}
