import { products } from "../data/products";
import { back } from "../router/stackRouter";
import { binarySearch } from "../algorithms/search";

export function renderProductDetail(
  container: HTMLElement,
  // l'identifiant du produit demander par l'utilisateur
  productId: number,
  // void : la fonction ne retourne rien, car elle modifie directement le contenu du container
): void {
  // on cherche le produit avec la recherche binaire
  const ids: number[] = [];
  for (const item of products) {
    ids.push(item.id);
  }
  const index = binarySearch(ids, productId);
  const product = index === -1 ? undefined : products[index];

  // sans cette insctruction, le code continuerait à s'exécuter même si le produit n'est pas trouvé, ce qui provoquerait une erreur
  if (!product) {
    container.innerHTML = `
      <main>
        <h1>Produit introuvable</h1>
        <a href="/">Retour à l'accueil</a>
      </main>
    `;
    return;
  }
  // je formate le prix du produit en utilisant la méthode toLocaleString() pour l'afficher en euros avec deux décimales
  const formattedPrice = product.price.toLocaleString("fr-FR", {
    style: "currency",
    currency: "EUR",
  });

  // je construis le contenu HTML de ma page de détail du produit en utilisant les informations du produit trouvé
  container.innerHTML = `
    <main>
      <h1>${product.name}</h1>
      <p>Catégorie : ${product.category}</p>
      <p>Prix : ${formattedPrice}</p>
      <p>Stock : ${product.stock}</p>
      <p>${product.description}</p>
      <button id="back-btn">Retour</button>
    </main>
  `;

  const backButton = container.querySelector<HTMLButtonElement>("#back-btn");
      // la partie ?. signifie que si backButton est null, alors on ne fait rien, sinon on ajoute l'événement click
  backButton?.addEventListener("click", () => {
    back(container);
  });
}
