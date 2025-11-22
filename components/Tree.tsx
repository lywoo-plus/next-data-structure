'use client'

import { TreeNode } from '@/types/tree-node'
import Node, { NodeProps } from './Node'

function TreeRenderer(props: NodeProps) {
  if (!props.node) return null

  return (
    <div className="relative flex flex-col items-center gap-2">
      <Node {...props} node={props.node} type={props.type} />

      <div className="flex gap-2">
        <TreeRenderer {...props} node={props.node.left} type="left" />
        <TreeRenderer {...props} node={props.node.right} type="right" />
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
      <TreeRenderer
        node={root}
        onClickLeftRemoveButton={(node) => {
          console.log('🪲🪲🪲🪲🪲')
          console.log('left remove button')
          console.log('🪲🪲🪲🪲🪲')
        }}
        onClickLeftAddButton={(node) => {
          console.log('🪲🪲🪲🪲🪲')
          console.log('left add button')
          console.log('🪲🪲🪲🪲🪲')
        }}
        onClickRightRemoveButton={(node) => {
          console.log('🪲🪲🪲🪲🪲')
          console.log('right remove button')
          console.log('🪲🪲🪲🪲🪲')
        }}
        onClickRightAddButton={(node) => {
          console.log('🪲🪲🪲🪲🪲')
          console.log(node)
          console.log('🪲🪲🪲🪲🪲')
        }}
      />
    </div>
  )
}
