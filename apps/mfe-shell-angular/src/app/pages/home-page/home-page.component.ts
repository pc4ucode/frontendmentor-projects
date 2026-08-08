import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";

@Component({
  selector: "portfolio-home-page",
  standalone: true,
  imports: [RouterLink],
  templateUrl: "./home-page.component.html",
  styleUrl: "./home-page.component.scss",
})
export class HomePageComponent {}
