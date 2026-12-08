import type { VNode } from '../framework/vdom'

type VNodeValue = VNode | string | number | null | undefined

// on n'a créer cette fonction pour comparer deux noeuds virtuels et savoir si ils sont différents, sa sert à savoir si on doit mettre à jour le DOM ou pas
export function diff(oldNode: VNodeValue, newNode: VNodeValue): boolean {
	// si les deux noeuds sont identiques, alors ils ne sont pas différents 
		// le point .is est utilisé pour comparer les valeurs de manière stricte, y compris les NaN et les -0
	if (Object.is(oldNode, newNode)) return false
	// si l'un des deux noeuds est null ou undefined, alors ils sont différents
	if (oldNode == null || newNode == null) return true
	// si l'un des deux noeuds est une chaîne de caractères ou un nombre, alors ils sont différents	
	if (typeof oldNode !== 'object' || typeof newNode !== 'object') return true

	return oldNode.tag !== newNode.tag
}
