import "systemjs/dist/system.min.js";
import type { PortfolioNavigateDetail } from "@pc4ucode/shared-events";
import {
  addErrorHandler,
  getAppStatus,
  navigateToUrl,
  registerApplication,
  start,
  type LifeCycles,
} from "single-spa";
import { constructApplications, constructLayoutEngine, constructRoutes } from "single-spa-layout";
import layout from "./layout.html?raw";
import "./styles.css";

type ApplicationModule = LifeCycles<Record<string, unknown>>;

function createLoadFailureLifecycle(name: string, error: unknown): ApplicationModule {
  const message = error instanceof Error ? error.message : "Falha desconhecida";
  let fallback: HTMLElement | undefined;

  return {
    bootstrap: async () => undefined,
    mount: async (props) => {
      const { domElement } = props as { domElement?: HTMLElement };
      const host = document.getElementById(`single-spa-application:${name}`) ?? domElement;
      fallback = document.createElement("section");
      fallback.className = "mfe-load-error";
      fallback.setAttribute("role", "alert");
      fallback.innerHTML = `<h2>Não foi possível carregar esta aplicação</h2><p>${message}</p><button type="button">Tentar novamente</button>`;
      fallback.querySelector("button")?.addEventListener("click", () => window.location.reload());
      host?.append(fallback);
    },
    unmount: async () => fallback?.remove(),
  };
}

const routes = constructRoutes(layout);
const applications = constructApplications({
  routes,
  loadApp: async ({ name }) => {
    try {
      return await System.import<ApplicationModule>(name);
    } catch (error) {
      console.error(`Falha ao carregar ${name}`, error);
      return createLoadFailureLifecycle(name, error);
    }
  },
});
const layoutEngine = constructLayoutEngine({ routes, applications });

function exposeApplicationStatuses(): void {
  applications.forEach(({ name }) => {
    const host = document.getElementById(`single-spa-application:${name}`);
    const status = getAppStatus(name);
    if (host && status) host.dataset["singleSpaStatus"] = status;
  });
}

applications.forEach(registerApplication);
addErrorHandler((error) => {
  console.error("Erro de ciclo de vida single-spa", error);
  const applicationError = error as Error & { appOrParcelName?: string };
  if (applicationError.appOrParcelName) {
    const host = document.getElementById(
      `single-spa-application:${applicationError.appOrParcelName}`,
    );
    if (host) host.dataset["singleSpaError"] = applicationError.message;
  }
});
window.addEventListener("portfolio:navigate", (event) => {
  navigateToUrl((event as CustomEvent<PortfolioNavigateDetail>).detail.path);
});
window.addEventListener("single-spa:routing-event", exposeApplicationStatuses);

layoutEngine.activate();
start({ urlRerouteOnly: true });
document.getElementById("root-config-status")?.remove();
