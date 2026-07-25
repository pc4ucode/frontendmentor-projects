import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";

@Component({
  selector: "portfolio-tracker-host-page",
  standalone: true,
  imports: [RouterLink],
  template: `
    <header class="project-heading">
      <a routerLink="/projects">← Projetos</a><span>Vue 3</span>
      <h1>IP Address Tracker</h1>
      <p>O desafio é carregado abaixo como um microfrontend independente.</p>
    </header>
  `,
  styles: [
    `
      .project-heading {
        padding-bottom: var(--space-6);
      }
      a {
        color: var(--color-primary);
        font-weight: 700;
        text-decoration: none;
      }
      .project-heading span {
        display: inline-block;
        margin-left: var(--space-4);
        padding: 0.25rem 0.65rem;
        border-radius: 999px;
        background: #e8fff5;
        color: #087a55;
        font-size: 0.75rem;
        font-weight: 800;
        text-transform: uppercase;
      }
      .project-heading h1 {
        margin: var(--space-6) 0 var(--space-2);
        font-size: clamp(2rem, 5vw, 3.5rem);
      }
      p {
        color: var(--color-text-muted);
      }
    `,
  ],
})
export class TrackerHostPageComponent {}
