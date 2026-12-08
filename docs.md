# Tout l’essentiel de mon code

## Fichier ProductList.ts

### Les notions essentielles

- `container` contient toute la page.
- `updateResults()` est le moteur de la page.
- La recherche parcourt tous les produits.
- Le menu choisit l’algorithme de tri.
- `compareByPrice` explique comment ranger les produits.
- `performance.now()` mesure uniquement le tri.
- `replaceChildren()` supprime les anciens produits.
- Les événements permettent une mise à jour immédiate.
- Les produits sont triés uniquement lorsqu’une mise à jour est lancée.

### La complexité du code

En notant :

- `n` : nombre total de produits ;
- `k` : nombre de résultats.

On obtient :

| Algorithme | Complexité dans le pire cas |
|---|---:|
| Merge Sort | $O(n + k\log k + k) = O(n + k\log k)$ |
| Quick Sort | $O(n + k^2)$ |
| Insertion Sort | $O(n + k^2)$ |

Si aucune recherche n’est faite alors `k = n`.

## Fichier ProductDetail.ts

1. L’utilisateur ouvre `/`.
2. `renderProductList()` affiche les produits.
3. L’utilisateur clique sur un produit.
4. `preventDefault()` bloque le rechargement.
5. `navigate("/product/12", container)` est appelé.
6. `renderProductDetail(container, 12)` recherche le produit.
7. `find()` trouve le produit.
8. Le HTML de la fiche est construit.
9. Le bouton « Retour » appelle `goBack(container)`.
10. La liste réapparaît.

### La complexité du code

| Action | Complexité |
|---|---:|
| Recherche du produit avec `find()` | $O(n)$ |
| Formatage du prix | $O(1)$ |
| Construction du HTML | $O(1)$ |
| Retour au précédent | $O(1)$ |


Cela reste rapide tant que la recherche parcourt une petite liste.

À noter toutefois : une recherche régulière devient moins efficace avec beaucoup de produits. Une structure comme `Map` permettrait une recherche en $O(1)$, cela devient utile surtout avec une grande quantité de données. PS : je l’ai utilisé pour le PA.

### Points importants à retenir

- `find()` cherche un produit.
- `!product` détecte un produit absent.
- `innerHTML` remplace le contenu affiché.
- `toLocaleString()` formatte les prix.
- `querySelector()` récupère un élément HTML.
- `?.` évite une erreur si l’élément n’existe pas.
- `preventDefault()` empêche le rechargement du navigateur.
- `navigate()` ouvre la fiche.
- `goBack()` revient à la liste.
- La liste et le détail communiquent grâce au routeur.

## Fichier stackRouter.ts

### Le routeur : GPS de l’application

Ce fichier décide quelle page afficher selon l’adresse.

Ton application possède deux grandes pages :

- `/` : liste des produits.
- `/product/27` : fiche du produit numéro 27 par exemple.

### Trouver la route actuelle

```ts
const currentPath =
  routeStack[routeStack.length - 1] ?? "/";
```

Décortiquons :

- `routeStack.length` donne le nombre d’adresses ;
- `length - 1` donne la dernière position ;
- `routeStack[...]` récupère l’adresse actuelle ;
- `?? "/"` utilise `/` si l’adresse est absente.

### Le voyage complet

```text
Utilisateur ouvre le site
        ↓
routeStack = ["/"]
        ↓
renderRoute() affiche la liste
        ↓
Clic sur « Voir le détail »
        ↓
navigate("/product/27")
        ↓
routeStack = ["/", "/product/27"]
        ↓
renderRoute() affiche le produit 27
        ↓
Clic sur « Retour »
        ↓
goBack()
        ↓
routeStack = ["/"]
        ↓
renderRoute() affiche la liste
```

### Les trois outils principaux

| Code | Rôle |
|---|---|
| `renderRoute()` | choisit la page |
| `navigate()` | avance vers une adresse |
| `goBack()` | revient à la page précédente |

### Complexité des algorithmes

Toutes les opérations principales ont une complexité $O(1)$ :

- lire l’adresse du haut de la pile ;
- ajouter une adresse avec `push()` ;
- retirer une adresse avec `pop()` ;
- récupérer une adresse précédente ;
- modifier l’adresse dans l’historique.

La reconnaissance de la regex dépend surtout de la longueur de l’adresse. Pour des adresses courtes, elle peut être considérée comme constante.