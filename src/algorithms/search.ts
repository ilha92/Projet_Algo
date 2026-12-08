// cette fonction verife toutes les cases de ma liste pour trouver l'élément recherché
export function linearSearch<T>(arr: T[], target: T): number {
	for (let index = 0; index < arr.length; index += 1) {
		if (arr[index] === target) return index
	}

	return -1
}

// cette fonction coupe la liste en deux et cherche dans la moitié qui contient l'élément recherché
export function binarySearch(arr: number[], target: number): number {
	let left = 0
	let right = arr.length - 1
	// j'utilse une boucle while pour continuer à chercher tant que la partie gauche est inférieure ou égale à la partie droite
	while (left <= right) {
		const middle = Math.floor((left + right) / 2)

		if (arr[middle] === target) return middle
		if (arr[middle] < target) left = middle + 1
		else right = middle - 1
	}

	return -1
}
