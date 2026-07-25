declare module "systemjs/dist/system.min.js";

declare const System: {
  import<TModule>(name: string): Promise<TModule>;
};
