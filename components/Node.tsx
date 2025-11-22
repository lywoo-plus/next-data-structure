import { TreeNode } from '@/types/tree-node'
import { PlusIcon, XIcon } from 'lucide-react'

export type TreeNodeType = TreeNode | null

export type NodeProps = {
  node: TreeNodeType
  type?: 'left' | 'right'

  onClickLeftRemoveButton: (node: TreeNodeType) => void
  onClickLeftAddButton: (node: TreeNodeType) => void
  onClickRightRemoveButton: (node: TreeNodeType) => void
  onClickRightAddButton: (node: TreeNodeType) => void
}

export default function Node(props: NodeProps) {
  return (
    <div className="relative mb-2 flex items-center justify-center gap-1">
      <div className="group flex items-stretch overflow-hidden rounded-md border border-black">
        <ActionButtons
          onClickRemoveButton={() => props.onClickLeftRemoveButton(props.node)}
          onClickAddButton={() => props.onClickLeftAddButton(props.node)}
        />

        <div className="grid place-content-center rounded-full p-4">
          <p className="w-full overflow-hidden text-ellipsis">{props.node?.value}</p>
        </div>

        <ActionButtons
          onClickRemoveButton={() => props.onClickRightRemoveButton(props.node)}
          onClickAddButton={() => props.onClickRightAddButton(props.node)}
        />
      </div>

      <div className="absolute -top-2 h-2 w-0 border-r border-black"></div>
      <div className="absolute -bottom-2 h-2 w-0 border-r border-black"></div>

      {props.type === 'right' && (
        <div className="absolute -top-2 -left-1/2 w-full border-b border-black"></div>
      )}

      {props.type === 'left' && (
        <div className="absolute -top-2 -right-1/2 w-full border-b border-black"></div>
      )}
    </div>
  )
}

function ActionButtons(props: {
  onClickRemoveButton: () => void
  onClickAddButton: () => void
}) {
  return (
    <div className="grid-row-2 invisible grid flex-1 group-hover:visible">
      <button className="bg-red-500 text-white" onClick={props.onClickRemoveButton}>
        <XIcon className="size-4 p-0.5" />
      </button>
      <button className="bg-blue-500 text-white" onClick={props.onClickAddButton}>
        <PlusIcon className="size-4 p-0.5" />
      </button>
    </div>
  )
}
