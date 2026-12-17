import { navigate } from "../router/stackRouter";

export function renderHome(container: HTMLElement): void {
  container.innerHTML = `
    <main>
      <h1>Algo Framework</h1>
      <p>Une application qui utilise les algorithmes de tri et de recherche vus en cours.</p>
      <a id="products-link" href="/products">Voir les produits</a>
    </main>
  `;

  const productsLink = container.querySelector<HTMLAnchorElement>("#products-link");
  productsLink?.addEventListener("click", (event) => {
    event.preventDefault();
    navigate("/products", container);
  });
}
