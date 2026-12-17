import type { VNode } from '../framework/vdom'
import { render } from '../framework/renderer'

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

	if (JSON.stringify(oldNode.props) !== JSON.stringify(newNode.props)) return true

	return oldNode.tag !== newNode.tag
}

export function patch(parent: Node, oldNode: VNodeValue, newNode: VNodeValue, index = 0): void {
	const element = parent.childNodes[index]

	if (element === undefined) {
		parent.appendChild(render(newNode))
		return
	}

	if (diff(oldNode, newNode)) {
		parent.replaceChild(render(newNode), element)
		return
	}

	if (oldNode == null || newNode == null || typeof oldNode !== 'object' || typeof newNode !== 'object') return

	const oldChildren = oldNode.children ?? []
	const newChildren = newNode.children ?? []

	for (let i = 0; i < newChildren.length; i += 1) {
		patch(element, oldChildren[i], newChildren[i], i)
	}

	for (let i = oldChildren.length - 1; i >= newChildren.length; i -= 1) {
		element.removeChild(element.childNodes[i])
	}
}
