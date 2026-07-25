import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";

@Component({
  selector: "portfolio-home-page",
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="hero">
      <p class="eyebrow">Arquitetura frontend em prática</p>
      <h1>Um portfólio, múltiplos frameworks.</h1>
      <p>
        Desafios Frontend Mentor executados de forma independente e reunidos por uma experiência
        consistente.
      </p>
      <div class="actions">
        <a class="button" routerLink="/projects">Explorar projetos</a
        ><a class="text-link" routerLink="/about">Conhecer a arquitetura →</a>
      </div>
    </section>
    <section class="highlights" aria-label="Destaques">
      <article><strong>single-spa</strong><span>Orquestração desacoplada</span></article>
      <article><strong>3 frameworks</strong><span>Angular, Vue e React preparados</span></article>
      <article><strong>Deploy isolado</strong><span>Evolução por aplicação</span></article>
    </section>
  `,
  styles: [
    `
      .hero {
        max-width: 48rem;
        padding: var(--space-8) 0 var(--space-12);
      }
      .eyebrow {
        color: var(--color-primary);
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        font-size: 0.78rem;
      }
      h1 {
        max-width: 44rem;
        margin: var(--space-3) 0;
        font-size: clamp(2.5rem, 7vw, 5rem);
        line-height: 1.02;
        letter-spacing: -0.05em;
      }
      .hero > p:not(.eyebrow) {
        max-width: 40rem;
        color: var(--color-text-muted);
        font-size: 1.2rem;
        line-height: 1.7;
      }
      .actions {
        display: flex;
        align-items: center;
        gap: var(--space-6);
        margin-top: var(--space-8);
      }
      .button {
        padding: var(--space-3) var(--space-6);
        border-radius: var(--radius-md);
        background: var(--color-primary);
        color: white;
        text-decoration: none;
        font-weight: 700;
      }
      .text-link {
        color: var(--color-primary);
        text-decoration: none;
        font-weight: 700;
      }
      .highlights {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: var(--space-4);
      }
      article {
        display: grid;
        gap: var(--space-2);
        padding: var(--space-6);
        border: 1px solid var(--color-border);
        border-radius: var(--radius-lg);
        background: var(--color-surface);
      }
      article span {
        color: var(--color-text-muted);
      }
      @media (max-width: 42rem) {
        .highlights {
          grid-template-columns: 1fr;
        }
        .actions {
          align-items: flex-start;
          flex-direction: column;
        }
      }
    `,
  ],
})
export class HomePageComponent {}
