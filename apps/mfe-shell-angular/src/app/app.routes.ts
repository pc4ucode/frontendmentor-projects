import { Routes } from "@angular/router";
import { AboutPageComponent } from "./pages/about-page/about-page.component";
import { HomePageComponent } from "./pages/home-page/home-page.component";
import { ProjectsPageComponent } from "./pages/projects-page/projects-page.component";
import { TrackerHostPageComponent } from "./pages/tracker-host-page/tracker-host-page.component";

export const routes: Routes = [
  { path: "", pathMatch: "full", component: HomePageComponent, title: "Início · PC4UCode" },
  {
    path: "projects",
    pathMatch: "full",
    component: ProjectsPageComponent,
    title: "Projetos · PC4UCode",
  },
  {
    path: "projects/ip-address-tracker",
    component: TrackerHostPageComponent,
    title: "IP Address Tracker · PC4UCode",
  },
  { path: "about", component: AboutPageComponent, title: "Sobre · PC4UCode" },
  { path: "**", redirectTo: "" },
];
