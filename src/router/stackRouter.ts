import { renderProductList } from "../pages/productList";
import { renderProductDetail } from "../pages/productDetail";

const routeStack: string[] = [window.location.pathname || "/"];

export function renderRoute(container: HTMLElement): void {
  const currentPath = routeStack[routeStack.length - 1] ?? "/";

  if (currentPath === "/" || currentPath === "") {
    renderProductList(container);
    return;
  }
  // cette expresson utilise une regex pour vérifier si le chemin correspond à la route d'un produit avec un identifiant numérique
     // ^ : debut de l'adresse, \/ : le caractère /, product : le mot product, \/ : le caractère /, (\d+) : un ou plusieurs chiffres capturés dans un groupe, $ : fin de l'adresse
  const match = currentPath.match(/^\/product\/(\d+)$/);

  // on affiche le produit   
  if (match) {
    const productId = Number(match[1]);
    // sa pertmet ensuite d'appeler cette fonction qui retourne le produit correspondant à l'identifiant et de l'afficher dans le container
    renderProductDetail(container, productId);
    return;
  }
  // sinon on affiche une page d'erreur
  container.innerHTML = `
    <main>
      <h1>Page introuvable</h1>
      <a href="/">Retour à la liste</a>
    </main>
  `;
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
export function goBack(_container: HTMLElement): void {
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