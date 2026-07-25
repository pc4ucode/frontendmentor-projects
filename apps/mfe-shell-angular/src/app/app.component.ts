import { Component, signal } from "@angular/core";
import { RouterLink, RouterLinkActive, RouterOutlet } from "@angular/router";
import { dispatchPortfolioEvent, PORTFOLIO_EVENTS } from "@pc4ucode/shared-events";

@Component({
  selector: "portfolio-shell",
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: "./app.component.html",
  styleUrl: "./app.component.scss",
})
export class AppComponent {
  protected readonly darkTheme = signal(false);
  protected readonly year = new Date().getFullYear();

  protected toggleTheme(): void {
    this.darkTheme.update((enabled) => !enabled);
    const theme = this.darkTheme() ? "dark" : "light";
    document.documentElement.dataset["theme"] = theme;
    dispatchPortfolioEvent(PORTFOLIO_EVENTS.themeChanged, { theme });
  }
}
