import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";
import { PROJECTS } from "@pc4ucode/shared-config";

@Component({
  selector: "portfolio-projects-page",
  standalone: true,
  imports: [RouterLink],
  templateUrl: "./projects-page.component.html",
  styleUrl: "./projects-page.component.scss",
})
export class ProjectsPageComponent {
  protected readonly projects = PROJECTS;
}
