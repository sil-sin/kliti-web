export type TreeNode = {
  nodeId: string
  name: string
  directory: boolean
  children?: TreeNode[]
}

const ext = (name: string) =>
  name.slice(name.lastIndexOf('.') + 1).toLowerCase()
const IMAGES = new Set(['jpg', 'jpeg', 'png', 'webp'])
const VIDEOS = new Set(['mp4', 'mov', 'm4v'])

export const isImage = (name: string) =>
  name.includes('.') && IMAGES.has(ext(name))
export const isVideo = (name: string) =>
  name.includes('.') && VIDEOS.has(ext(name))

export const collectFiles = (
  node: TreeNode,
  match: (name: string) => boolean,
  path = ''
): { nodeId: string; name: string; path: string }[] =>
  (node.children ?? []).flatMap((child) => {
    if (child.directory) {
      if (child.name === 'Selected') return []
      return collectFiles(
        child,
        match,
        path ? `${path}/${child.name}` : child.name
      )
    }
    return match(child.name)
      ? [{ nodeId: child.nodeId, name: child.name, path }]
      : []
  })

export const findFolders = (
  node: TreeNode,
  query: string,
  limit: number
): TreeNode[] => {
  const needle = query.toLowerCase()
  const found: TreeNode[] = []
  const walk = (parent: TreeNode) => {
    for (const child of parent.children ?? []) {
      if (found.length >= limit) return
      if (!child.directory || child.name === 'Selected') continue
      if (child.name.toLowerCase().includes(needle)) found.push(child)
      walk(child)
    }
  }
  walk(node)
  return found
}
