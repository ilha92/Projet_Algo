import { products } from "../data/products";
import { insertionSort, mergeSort, quickSort } from "../algorithms/sorting";
import type { Product } from "../types";
import { navigate } from "../router/stackRouter";

export function renderProductList(container: HTMLElement): void {
  container.innerHTML = `
		<main>
			<h1>Liste des produits</h1>
			<label for="product-search">Rechercher par nom, catégorie ou numéro</label>
			<input id="product-search" type="search" placeholder="Rechercher un produit..." aria-label="Rechercher un produit" />
			<label for="sort-algorithm">Algorithme de tri</label>
			<select id="sort-algorithm">
			<option value="insertion">Tri par insertion</option>
			<option value="quick">Tri rapide</option>
			<option value="merge">Tri fusion</option>
			</select>
			<p id="search-result-count" aria-live="polite"></p>
			<p id="execution-time" aria-live="polite">Temps de tri : pas encore mesuré</p>
			<ul id="product-results"></ul>
		</main>
	`;

  const searchInput =
  // le ! signifie que l'element existe vraiment 
    container.querySelector<HTMLInputElement>("#product-search")!; 
  const algorithmSelect =
    container.querySelector<HTMLSelectElement>("#sort-algorithm")!;
  const resultCount = container.querySelector<HTMLParagraphElement>(
    "#search-result-count",
  )!;
  const resultList =
    container.querySelector<HTMLUListElement>("#product-results")!;
  const executionTime =
    container.querySelector<HTMLParagraphElement>("#execution-time")!;

  const updateResults = (): void => {
    // j'utilise le .trim() pour enlever les espaces au début et à la fin de la recherche
    const searchText = searchInput.value.trim().toLocaleLowerCase("fr");
    const matchingProducts: Product[] = [];

    // pour chaque produit, il crée trois valeurs recherchables
    for (const product of products) {
      const searchableValues = [
        product.name.toLocaleLowerCase("fr"),
        product.category.toLocaleLowerCase("fr"),
        String(product.id),
      ];
      let isMatch = searchText === "";

      for (const value of searchableValues) {
        // la je verifie avec un if que le texte recherché est bien dans la valeur recherchable
        if (value.includes(searchText)) {
          isMatch = true;
          break;
        }
      }

      if (isMatch) {
        matchingProducts.push(product);
      }
    }

    let sortedProducts: Product[];
    const start = performance.now();
    // Choix de l'algorithme de tri en fonction de la sélection de l'utilisateur
    switch (algorithmSelect.value) {
      case "quick":
        sortedProducts = quickSort(matchingProducts, compareByPrice);
        break;
      case "merge":
        sortedProducts = mergeSort(matchingProducts, compareByPrice);
        break;
      default:
        sortedProducts = insertionSort(matchingProducts, compareByPrice);
    }

    const end = performance.now();
    const duration = end - start;
    // toFixed(2) pour arrondir à 2 décimales apres la virgule
    executionTime.textContent = `Temps de tri : ${duration.toFixed(2)} ms`;
    // je vide la liste des résultats avant de les afficher
    resultList.replaceChildren();
    for (const product of sortedProducts) {
      const item = document.createElement("li");
      const idCell = document.createElement("td");
      const nameCell = document.createElement("td");
      const categoryCell = document.createElement("td");
      const priceCell = document.createElement("td");
      const stockCell = document.createElement("td");
      const detailCell = document.createElement("td");
      idCell.textContent = String(product.id);
      nameCell.textContent = product.name;
      categoryCell.textContent = product.category;
      priceCell.textContent = product.price.toLocaleString("fr-FR", {
        style: "currency",
        currency: "EUR",
      });
      stockCell.textContent = String(product.stock);
      const detailLink = document.createElement("a");
      detailLink.href = `/product/${product.id}`;
      detailLink.textContent = "Voir le détail";
      detailLink.addEventListener("click", (event) => {
        // On utilise preventDefault() qui empêche le navigateur de suivre le lien et de recharger la page
        event.preventDefault();
        navigate(`/product/${product.id}`, container);
      });
      detailCell.append(detailLink);
      item.append(
        idCell,
        nameCell,
        categoryCell,
        priceCell,
        stockCell,
        detailCell,
      );
      resultList.append(item);
    }
    // facon rapide de choisir le texte à afficher en fonction du nombre de résultats
    resultCount.textContent =
      searchText === ""
        ? `${matchingProducts.length} produits`
        : `${matchingProducts.length} résultat${matchingProducts.length > 1 ? "s" : ""}`;
  };

  searchInput.addEventListener("input", updateResults);
  updateResults();
  algorithmSelect.addEventListener("change", updateResults);
}

const compareByPrice = (a: Product, b: Product): number => a.price - b.price;
