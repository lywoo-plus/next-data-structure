import { PlusIcon, XIcon } from 'lucide-react'

function ActionButtons() {
  return (
    <div className="grid-row-2 invisible grid flex-1 group-hover:visible">
      <button className="bg-red-500 text-white">
        <XIcon className="size-4 p-0.5" />
      </button>
      <button className="bg-blue-500 text-white">
        <PlusIcon className="size-4 p-0.5" />
      </button>
    </div>
  )
}

export default function Node(props: {
  value: string | number | null
  type?: 'left' | 'right'
}) {
  return (
    <div className="relative mb-2 flex items-center justify-center gap-1">
      <div className="group flex items-stretch overflow-hidden rounded-md border border-black">
        <ActionButtons />

        <div className="grid place-content-center rounded-full p-4">
          <p className="w-full overflow-hidden text-ellipsis">{props.value}</p>
        </div>

        <ActionButtons />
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
