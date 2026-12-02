type SidebarItemProps = {
  id: string
  isActive: boolean
  onSelect: () => void
  onDelete: () => void
}

export default function SidebarItem({
  id,
  isActive,
  onSelect,
  onDelete,
}: SidebarItemProps) {
  return (
    <div
      className={`flex items-start gap-1 rounded-lg ${
        isActive ? 'bg-stone-200' : 'hover:bg-stone-200/70'
      }`}
    >
      <button
        type="button"
        onClick={onSelect}
        aria-current={isActive ? 'page' : undefined}
        title={id}
        className="min-w-0 flex-1 break-all px-3 py-2 text-left text-sm text-stone-800"
      >
        {id}
      </button>
      <button
        type="button"
        onClick={onDelete}
        aria-label={`Excluir conversa ${id}`}
        title="Excluir conversa"
        className="shrink-0 rounded-md p-2 text-stone-500 transition-colors hover:bg-red-100 hover:text-red-700"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6 7h12m-10 0 .7 13h6.6L16 7m-6 0V4h4v3m-3 4v5m2-5v5"
          />
        </svg>
      </button>
    </div>
  )
}
