// cette fonction insère chaque élément à sa place dans le tableau trié
export function insertionSort<T>(
  arr: T[],
  compare: (a: T, b: T) => number
): T[] {
	// la copie [...arr] est utilisée pour éviter de modifier le tableau original
	const sorted = [...arr]

	for (let index = 1; index < sorted.length; index += 1) {
		const current = sorted[index]
		let position = index - 1
		// on utilise ici  encore une boucle while pour continuer à déplacer les éléments tant que la position est valide et que l'élément courant est plus petit que l'élément à la position actuelle
		while (position >= 0 && compare(sorted[position], current) > 0) {
			sorted[position + 1] = sorted[position]
			position -= 1
		}

		sorted[position + 1] = current
	}

	return sorted
}

// cette fonction divise le tableau en sous-tableaux autour d'un pivot et trie récursivement les sous-tableaux
export function quickSort<T>(arr: T[], compare: (a: T, b: T) => number): T[] {
	if (arr.length < 2) return [...arr] // sa permert de retourner une copie du tableau d'origine si sa taille est inférieure à 2, car il est déjà trié

	const pivotIndex = Math.floor(arr.length / 2)
	const pivot = arr[pivotIndex]
	const left: T[] = []
	const right: T[] = []

	// on utilise une boucle for pour partitionner le tableau en deux sous-tableaux autour du pivot
	for (let index = 0; index < arr.length; index += 1) {
		if (index === pivotIndex) continue
		if (compare(arr[index], pivot) <= 0) left.push(arr[index])
		else right.push(arr[index])
	}

	// a gauche du pivot, on met les éléments plus petits ou égaux, à droite les éléments plus grands
		// les ...: le spread sa permet d'etre dans le meme tableau et de ne pas avoir un tableau de tableau
	return [...quickSort(left, compare), pivot, ...quickSort(right, compare)]
}

// cette fonction divise le tableau en deux, trie chaque moitié récursivement, puis fusionne les moitiés triées
export function mergeSort<T>(arr: T[], compare: (a: T, b: T) => number): T[] {
	if (arr.length < 2) return [...arr]

	const middle = Math.floor(arr.length / 2)
	const left = mergeSort(arr.slice(0, middle), compare)
	const right = mergeSort(arr.slice(middle), compare)
	const merged: T[] = []
	let leftIndex = 0
	let rightIndex = 0
	// on utilise une boucle while pour continuer à fusionner tant qu'il reste des éléments dans les deux moitiés
	while (leftIndex < left.length && rightIndex < right.length) {
		// on compare les éléments des deux moitiés et on ajoute le plus petit à la liste fusionnée
		if (compare(left[leftIndex], right[rightIndex]) <= 0) {
			merged.push(left[leftIndex])
			leftIndex += 1
		} else {
			merged.push(right[rightIndex])
			rightIndex += 1
		}
	}
	// on concatène les éléments restants de la moitié gauche ou droite à la liste fusionnée
	return [...merged, ...left.slice(leftIndex), ...right.slice(rightIndex)]
}
