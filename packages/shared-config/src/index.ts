import type { MicrofrontendMetadata } from "@pc4ucode/shared-types";

export const ROUTES = {
  home: "/",
  projects: "/projects",
  ipAddressTracker: "/projects/ip-address-tracker",
  about: "/about",
} as const;

export const MICROFRONTEND_NAMES = {
  shell: "@pc4ucode/mfe-shell-angular",
  ipAddressTracker: "@pc4ucode/mfe-ip-address-tracker",
} as const;

export const PROJECTS: readonly MicrofrontendMetadata[] = [
  {
    id: "ip-address-tracker",
    name: "IP Address Tracker",
    framework: "vue",
    route: ROUTES.ipAddressTracker,
    description: "Desafio Frontend Mentor com mapa interativo e consulta de endereços IP.",
  },
];
