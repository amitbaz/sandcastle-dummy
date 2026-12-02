import { farewell, greet, greetAll } from "./greet.ts";

const app = document.querySelector<HTMLDivElement>("#app");

if (app) {
  app.innerHTML = `<h1>${greet("Vite")}</h1>
<p>${greetAll(["ann", "bob"])}</p>
<p>${farewell("vite")}</p>`;
}
