import {
  handleHistoryNavigation,
  renderRoute,
} from "./router/stackRouter";
import "./style.css";
const app = document.querySelector<HTMLDivElement>("#app");

if (!app) {
  throw new Error("Element #app not found");
}

// Synchronise la pile interne quand l’utilisateur utilise les boutons précédent/suivant du navigateur.
window.addEventListener("popstate", () => {
  handleHistoryNavigation(app);
});

renderRoute(app);
