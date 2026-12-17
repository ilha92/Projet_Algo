import { products } from "../data/products";
import { insertionSort, mergeSort, quickSort } from "../algorithms/sorting";
import { linearSearch } from "../algorithms/search";
import { patch } from "../algorithms/diff";
import { h } from "../framework/vdom";
import { render } from "../framework/renderer";
import type { VNode } from "../framework/vdom";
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
			<div id="product-results"></div>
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
    container.querySelector<HTMLDivElement>("#product-results")!;
  let currentList: VNode | null = null;
  const executionTime =
    container.querySelector<HTMLParagraphElement>("#execution-time")!;

  const updateResults = (): void => {
    // j'utilise le .trim() pour enlever les espaces au début et à la fin de la recherche
    const searchText = searchInput.value.trim().toLocaleLowerCase("fr");
    const matchingProducts: Product[] = [];

    const searchedId = Number(searchText);
    if (searchText !== "" && Number.isInteger(searchedId)) {
      const ids: number[] = [];
      for (const product of products) {
        ids.push(product.id);
      }
      const index = linearSearch(ids, searchedId);
      if (index !== -1) {
        matchingProducts.push(products[index]);
      }
    } else {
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
    const items: VNode[] = [];
    for (const product of sortedProducts) {
      items.push(
        h("li", null, [
          h("td", null, [product.id]),
          h("td", null, [product.name]),
          h("td", null, [product.category]),
          h("td", null, [product.price.toLocaleString("fr-FR", { style: "currency", currency: "EUR" })]),
          h("td", null, [product.stock]),
          h("td", null, [h("a", { href: `/product/${product.id}` }, ["Voir le détail"])]),
        ]),
      );
    }
    const newList = h("ul", null, items);

    if (currentList === null) {
      resultList.appendChild(render(newList));
    } else {
      patch(resultList, currentList, newList, 0);
    }
    currentList = newList;
    // facon rapide de choisir le texte à afficher en fonction du nombre de résultats
    resultCount.textContent =
      searchText === ""
        ? `${matchingProducts.length} produits`
        : `${matchingProducts.length} résultat${matchingProducts.length > 1 ? "s" : ""}`;
  };

  resultList.addEventListener("click", (event) => {
    const target = event.target as HTMLElement;
    if (target.tagName === "A") {
      event.preventDefault();
      navigate(target.getAttribute("href")!, container);
    }
  });

  searchInput.addEventListener("input", updateResults);
  updateResults();
  algorithmSelect.addEventListener("change", updateResults);
}

const compareByPrice = (a: Product, b: Product): number => a.price - b.price;
