import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";
import { PROJECTS } from "@pc4ucode/shared-config";

@Component({
  selector: "portfolio-projects-page",
  standalone: true,
  imports: [RouterLink],
  template: `
    <header class="page-heading">
      <p>Laboratório</p>
      <h1>Projetos</h1>
      <span>Cada desafio mantém seu framework, dependências e ciclo de entrega.</span>
    </header>
    <section class="projects">
      @for (project of projects; track project.id) {
        <article>
          <div class="preview">IP</div>
          <div class="body">
            <span class="badge">{{ project.framework }}</span>
            <h2>{{ project.name }}</h2>
            <p>{{ project.description }}</p>
            <a [routerLink]="project.route">Abrir projeto →</a>
          </div>
        </article>
      }
    </section>
  `,
  styles: [
    `
      .page-heading p,
      .badge {
        color: var(--color-primary);
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        font-size: 0.75rem;
      }
      .page-heading h1 {
        margin: 0.25rem 0;
        font-size: clamp(2.25rem, 5vw, 3.75rem);
      }
      .page-heading > span {
        color: var(--color-text-muted);
      }
      .projects {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(17rem, 1fr));
        gap: var(--space-6);
        margin-top: var(--space-8);
      }
      article {
        overflow: hidden;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-lg);
        background: var(--color-surface);
      }
      .preview {
        display: grid;
        place-items: center;
        min-height: 10rem;
        background: linear-gradient(135deg, #3155d9, #8b5cf6);
        color: #fff;
        font-size: 3rem;
        font-weight: 900;
      }
      .body {
        padding: var(--space-6);
      }
      h2 {
        margin: var(--space-2) 0;
      }
      .body p {
        min-height: 3rem;
        color: var(--color-text-muted);
        line-height: 1.5;
      }
      .body a {
        color: var(--color-primary);
        font-weight: 700;
        text-decoration: none;
      }
    `,
  ],
})
export class ProjectsPageComponent {
  protected readonly projects = PROJECTS;
}
