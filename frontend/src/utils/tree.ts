/** 树节点接口 */
export interface TreeNode {
  id: string | number
  parentId?: string | number | null
  children?: TreeNode[]
  [key: string]: any
}

/** 列表转树 */
export function listToTree<T extends TreeNode>(list: T[], parentId: string | number | null = null): T[] {
  return list
    .filter((item) => item.parentId === parentId || (!item.parentId && parentId === null))
    .map((item) => ({
      ...item,
      children: listToTree(list, item.id),
    }))
    .filter((item) => item.children.length > 0 ? item : { ...item, children: undefined })
}

/** 树转列表（扁平化） */
export function treeToList<T extends TreeNode>(tree: T[]): T[] {
  return tree.reduce<T[]>((acc, node) => {
    const { children, ...rest } = node
    acc.push(rest as T)
    if (children?.length) acc.push(...treeToList(children as T[]))
    return acc
  }, [])
}

/** 查找树节点 */
export function findTreeNode<T extends TreeNode>(tree: T[], predicate: (node: T) => boolean): T | null {
  for (const node of tree) {
    if (predicate(node)) return node
    if (node.children?.length) {
      const found = findTreeNode(node.children as T[], predicate)
      if (found) return found
    }
  }
  return null
}
