type MobileMenuButtonProps = {
  isOpen: boolean
  onClick: () => void
}

export default function MobileMenuButton({
  isOpen,
  onClick,
}: MobileMenuButtonProps) {
  return (
    <button
      type="button"
      aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
      aria-expanded={isOpen}
      aria-controls="conversation-sidebar"
      onClick={onClick}
      className="rounded-lg p-2 text-stone-700 transition-colors hover:bg-stone-300"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        className="h-6 w-6"
      >
        {isOpen ? (
          <path d="M18 6 6 18M6 6l12 12" />
        ) : (
          <path d="M4 6h16M4 12h16M4 18h16" />
        )}
      </svg>
    </button>
  )
}
