import { createApp, h } from "vue";
import singleSpaVue from "single-spa-vue";
import App from "./App.vue";
import { configureIpTrackerApp } from "./create-app";

const vueLifecycles = singleSpaVue({
  createApp,
  appOptions: { render: () => h(App) },
  handleInstance(app) {
    configureIpTrackerApp(app, "/projects/ip-address-tracker");
  },
});

const stylesheetId = "mfe-ip-address-tracker-styles";

function loadStylesheet(): Promise<void> {
  if (document.getElementById(stylesheetId)) return Promise.resolve();

  return new Promise((resolve, reject) => {
    const link = document.createElement("link");
    link.id = stylesheetId;
    link.rel = "stylesheet";
    link.href = `${import.meta.env.BASE_URL}mfe.css`;
    link.addEventListener("load", () => resolve(), { once: true });
    link.addEventListener(
      "error",
      () => reject(new Error(`Falha ao carregar estilos: ${link.href}`)),
      {
        once: true,
      },
    );
    document.head.append(link);
  });
}

export const bootstrap = vueLifecycles.bootstrap;
export async function mount(props: object): Promise<unknown> {
  await loadStylesheet();
  return vueLifecycles.mount(props);
}

export async function unmount(props: object): Promise<unknown> {
  const result = await vueLifecycles.unmount(props);
  document.getElementById(stylesheetId)?.remove();
  return result;
}
