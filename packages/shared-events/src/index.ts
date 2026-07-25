export const PORTFOLIO_EVENTS = {
  navigate: "portfolio:navigate",
  themeChanged: "portfolio:theme-changed",
} as const;

export interface PortfolioNavigateDetail {
  path: string;
}

export interface PortfolioThemeChangedDetail {
  theme: "light" | "dark";
}

type PortfolioEventDetailMap = {
  [PORTFOLIO_EVENTS.navigate]: PortfolioNavigateDetail;
  [PORTFOLIO_EVENTS.themeChanged]: PortfolioThemeChangedDetail;
};

export function dispatchPortfolioEvent<K extends keyof PortfolioEventDetailMap>(
  type: K,
  detail: PortfolioEventDetailMap[K],
): void {
  window.dispatchEvent(new CustomEvent(type, { detail }));
}

export function listenToPortfolioEvent<K extends keyof PortfolioEventDetailMap>(
  type: K,
  listener: (detail: PortfolioEventDetailMap[K]) => void,
): () => void {
  const eventListener: EventListener = (event) => listener((event as CustomEvent).detail);
  window.addEventListener(type, eventListener);
  return () => window.removeEventListener(type, eventListener);
}

declare global {
  interface WindowEventMap {
    "portfolio:navigate": CustomEvent<PortfolioNavigateDetail>;
    "portfolio:theme-changed": CustomEvent<PortfolioThemeChangedDetail>;
  }
}
