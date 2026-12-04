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

export const listFolders = (
  node: TreeNode,
  path = ''
): { node: TreeNode; path: string }[] =>
  (node.children ?? []).flatMap((child) => {
    if (!child.directory || child.name === 'Selected') return []
    const childPath = path ? `${path}/${child.name}` : child.name
    return [{ node: child, path: childPath }, ...listFolders(child, childPath)]
  })
