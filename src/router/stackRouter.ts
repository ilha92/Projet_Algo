import { renderHome } from "../pages/home";
import { renderProductList } from "../pages/productList";
import { renderProductDetail } from "../pages/productDetail";

const routeStack: string[] = [window.location.pathname || "/"];

export function renderRoute(container: HTMLElement): void {
  const currentPath = routeStack[routeStack.length - 1] ?? "/";

  if (currentPath === "/" || currentPath === "") {
    renderHome(container);
    return;
  }

  if (currentPath === "/products") {
    renderProductList(container);
    return;
  }
  const params = match("/product/:id", currentPath);

  // on affiche le produit   
  if (params) {
    const productId = Number(params.id);
    // sa pertmet ensuite d'appeler cette fonction qui retourne le produit correspondant à l'identifiant et de l'afficher dans le container
    renderProductDetail(container, productId);
    return;
  }
  // sinon on affiche une page d'erreur
  container.innerHTML = `
    <main>
      <h1>Page introuvable</h1>
      <a href="/">Retour à l'accueil</a>
    </main>
  `;
}

export function match(pattern: string, path: string): Record<string, string> | null {
  const patternParts = pattern.split("/");
  const pathParts = path.split("/");

  if (patternParts.length !== pathParts.length) {
    return null;
  }

  const params: Record<string, string> = {};

  for (let i = 0; i < patternParts.length; i += 1) {
    if (patternParts[i].startsWith(":")) {
      params[patternParts[i].slice(1)] = pathParts[i];
    } else if (patternParts[i] !== pathParts[i]) {
      return null;
    }
  }

  return params;
}

// pour cette function recoit path : l'addresse désirée et container : l'endroit ou construire la page
export function navigate(path: string, container: HTMLElement): void {
  routeStack.push(path);
  // modification de l'addresse du navigateur sans recharger la page
  window.history.pushState({}, "", path);
  // la on utilise renderRoute pour la nouvelle route
  renderRoute(container);
}

// cette fonction demande au navigateur de revenir à l'entrée précédente.
export function back(_container: HTMLElement): void {
  if (routeStack.length > 1) {
    window.history.back();
  }
}

// Synchronise la pile avec l'adresse réelle après précédent/suivant.
export function handleHistoryNavigation(container: HTMLElement): void {
  // on n'a utilisé window.location.pathname pour récupérer l'adresse actuelle du navigateur, et si elle est vide, on utilise "/" comme valeur par défaut
  const currentPath = window.location.pathname || "/";
  const existingRouteIndex = routeStack.indexOf(currentPath);

  if (existingRouteIndex >= 0) {
    routeStack.splice(existingRouteIndex + 1);
  } else {
    routeStack.push(currentPath);
  }

  renderRoute(container);
}