import { Icon } from "leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png?url";
import markerIcon from "leaflet/dist/images/marker-icon.png?url";
import markerShadow from "leaflet/dist/images/marker-shadow.png?url";
import { createPinia } from "pinia";
import { createApp, h, type App as VueApp } from "vue";
import App from "./App.vue";
import vuetify from "./plugins/vuetify";
import { createIpTrackerRouter } from "./router";
import "leaflet/dist/leaflet.css";

let leafletConfigured = false;

function configureLeaflet(): void {
  if (leafletConfigured) return;
  delete (Icon.Default.prototype as typeof Icon.Default.prototype & { _getIconUrl?: unknown })
    ._getIconUrl;
  Icon.Default.mergeOptions({
    iconRetinaUrl: markerIcon2x,
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
  });
  leafletConfigured = true;
}

export function configureIpTrackerApp(app: VueApp, routerBase = "/"): VueApp {
  configureLeaflet();
  return app.use(createPinia()).use(createIpTrackerRouter(routerBase)).use(vuetify);
}

export function createIpTrackerApp(routerBase = "/"): VueApp {
  return configureIpTrackerApp(createApp({ render: () => h(App) }), routerBase);
}
