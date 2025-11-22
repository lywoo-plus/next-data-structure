'use client'

import { TreeNode } from '@/types/tree-node'
import Node from './Node'

type TreeNodeType = TreeNode | null

function TreeRenderer(props: { node: TreeNodeType; type?: 'left' | 'right' }) {
  if (!props.node) return null

  return (
    <div className="relative flex flex-col items-center gap-2">
      <Node value={props.node.value} type={props.type} />
      <div className="flex gap-2">
        <TreeRenderer node={props.node.left} type="left" />
        <TreeRenderer node={props.node.right} type="right" />
      </div>
    </div>
  )
}

export default function Tree() {
  const root = new TreeNode(1, new TreeNode(2), new TreeNode(3))
  root.left = new TreeNode(4, new TreeNode(5), new TreeNode(6))
  root.right = new TreeNode(7, new TreeNode(8), new TreeNode(9))

  return (
    <div>
      <TreeRenderer node={root} />
    </div>
  )
}
