import { Component } from "@angular/core";

@Component({
  selector: "portfolio-about-page",
  standalone: true,
  template: `
    <article>
      <p class="eyebrow">Sobre</p>
      <h1>Aprendizado que respeita o contexto.</h1>
      <p>
        Este repositório reúne desafios de frontend sem forçar todos a adotarem o mesmo framework. O
        root config decide quando carregar cada aplicação; o shell cuida da experiência do
        portfólio; cada desafio preserva sua autonomia.
      </p>
      <h2>Princípios</h2>
      <ul>
        <li>Contratos pequenos e explícitos.</li>
        <li>Comunicação por eventos do navegador.</li>
        <li>Nenhum estado interno compartilhado entre frameworks.</li>
        <li>Build e deploy independentes.</li>
      </ul>
    </article>
  `,
  styles: [
    `
      article {
        max-width: 46rem;
      }
      .eyebrow {
        color: var(--color-primary);
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        font-size: 0.75rem;
      }
      h1 {
        font-size: clamp(2.2rem, 5vw, 4rem);
        line-height: 1.05;
      }
      p,
      li {
        color: var(--color-text-muted);
        font-size: 1.08rem;
        line-height: 1.75;
      }
      h2 {
        margin-top: var(--space-8);
      }
    `,
  ],
})
export class AboutPageComponent {}
