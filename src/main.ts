import { farewell, greet } from "./greet.ts";

const app = document.querySelector<HTMLDivElement>("#app");

if (app) {
  app.innerHTML = `<h1>${greet("Vite")}</h1>
<p>${farewell("Vite")}</p>`;
}
