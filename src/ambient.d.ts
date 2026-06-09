declare module "*.svelte" {
  import type { Component } from "svelte";
  const component: Component<any, any, any>;
  export default component;
}

declare var process: {
  env: {
    [key: string]: string | undefined;
  };
};
