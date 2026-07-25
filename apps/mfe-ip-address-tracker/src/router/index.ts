import { createRouter, createWebHistory, type RouteRecordRaw, type Router } from "vue-router";
import HomeView from "@/views/Home.vue";

const routes: RouteRecordRaw[] = [
  { path: "/", name: "home", component: HomeView },
  { path: "/about", name: "about", component: () => import("@/views/About.vue") },
];

export function createIpTrackerRouter(base = "/"): Router {
  return createRouter({ history: createWebHistory(base), routes });
}
