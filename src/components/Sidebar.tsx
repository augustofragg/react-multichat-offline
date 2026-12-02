import { useChatStore } from '../stores/chatStore'
import SidebarItem from './SidebarItem'

export default function Sidebar() {
  const conversations = useChatStore((state) => state.conversations)
  const activeConversationId = useChatStore(
    (state) => state.activeConversationId,
  )
  const createConversation = useChatStore((state) => state.createConversation)
  const selectConversation = useChatStore((state) => state.selectConversation)
  const deleteConversation = useChatStore((state) => state.deleteConversation)

  return (
    <aside className="hidden h-dvh w-64 shrink-0 flex-col border-r border-stone-200 bg-stone-100 md:flex">
      <div className="border-b border-stone-200 p-4">
        <h1 className="mb-4 text-lg font-semibold text-stone-800">Conversas</h1>
        <button
          type="button"
          onClick={createConversation}
          className="w-full rounded-lg bg-stone-800 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-stone-700"
        >
          + Nova conversa
        </button>
      </div>

      <nav
        aria-label="Lista de conversas"
        className="flex-1 space-y-1 overflow-y-auto p-2"
      >
        {conversations.map((conversation) => (
          <SidebarItem
            key={conversation.id}
            id={conversation.id}
            isActive={conversation.id === activeConversationId}
            onSelect={() => selectConversation(conversation.id)}
            onDelete={() => deleteConversation(conversation.id)}
          />
        ))}
      </nav>
    </aside>
  )
}
