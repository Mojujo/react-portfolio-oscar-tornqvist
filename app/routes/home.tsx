import type { Route } from "./+types/home";
import { Home } from "~/pages/home/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Oscar Törnqvist Portfolio" },
    { name: "A brief portfolio", content: "Welcome to my site!" },
  ];
}

export default function HomeRoute() {
  return <Home />
}
