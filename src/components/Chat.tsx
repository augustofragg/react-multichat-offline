import { useChatStore } from '../stores/chatStore'
import ChatInput from './ChatInput'
import MessageList from './MessageList'
import Sidebar from './Sidebar'

export default function Chat() {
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
      <Sidebar />
      <main className="min-w-0 flex-1">
        <div className="mx-auto flex h-full w-full max-w-2xl flex-col">
          <MessageList messages={messages} />
          <ChatInput disabled={activeConversationId === null} />
        </div>
      </main>
    </div>
  )
}
