import { useState } from 'react'
import { useChatStore } from '../stores/chatStore'
import ChatInput from './ChatInput'
import MessageList from './MessageList'
import MobileMenuButton from './MobileMenuButton'
import Sidebar from './Sidebar'

export default function Chat() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const conversations = useChatStore((state) => state.conversations)
  const activeConversationId = useChatStore(
    (state) => state.activeConversationId,
  )
  const messages =
    conversations.find(
      (conversation) => conversation.id === activeConversationId,
    )?.messages ?? null

  return (
    <div className="flex h-dvh min-h-dvh bg-stone-200">
      {isSidebarOpen && (
        <button
          type="button"
          aria-label="Fechar menu"
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-20 bg-black/40 md:hidden"
        />
      )}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      <main className="min-w-0 flex-1">
        <div className="mx-auto flex h-full w-full max-w-2xl flex-col">
          <header className="flex items-center gap-3 border-b border-stone-300 px-4 py-3 md:hidden">
            <MobileMenuButton
              isOpen={isSidebarOpen}
              onClick={() => setIsSidebarOpen((isOpen) => !isOpen)}
            />
            <h1 className="text-lg font-semibold text-stone-800">Conversas</h1>
          </header>
          <MessageList messages={messages} />
          <ChatInput disabled={activeConversationId === null} />
        </div>
      </main>
    </div>
  )
}
