# React Multi-chat Offline

Aplicação de chat offline com múltiplas conversas independentes. O usuário pode criar, selecionar e excluir conversas, além de enviar mensagens alternando entre os remetentes **usuário** e **robô**.

As conversas e seus históricos são persistidos no navegador com o Zustand Persist. O remetente volta ao padrão **usuário** e nenhuma conversa fica ativa após recarregar a página.

## Funcionalidades

- **Múltiplas conversas** — cada conversa mantém seu próprio histórico
- **Criar conversas** — gera uma conversa vazia com UUID e ativa automaticamente
- **Selecionar conversas** — alterna o histórico exibido no chat
- **Excluir conversas** — remove a conversa; se estiver ativa, o chat volta ao estado vazio
- **Persistência local** — conversas e mensagens são armazenados no `localStorage`
- **Dois remetentes** — toggle alterna quem envia a próxima mensagem (padrão: usuário)
- **Sidebar responsiva** — fixa no desktop e retrátil como drawer no mobile
- **Layout centralizado** — área do chat usa `max-w-2xl` em fundo marrom claro
- **Input condicional** — desabilitado enquanto nenhuma conversa estiver ativa
- **Textarea dinâmico** — altura ajusta conforme o conteúdo, até aproximadamente 144 px
- **Atalhos de teclado** — `Enter` envia; `Shift + Enter` insere quebra de linha
- **Estados vazios** — orientações para criar/selecionar conversa ou enviar a primeira mensagem
- **Auto-scroll** — rola automaticamente para a última mensagem ao enviar
- **Modo robô** — borda roxa no card de input quando o remetente ativo é o robô

## Stack

| Tecnologia | Uso |
|---|---|
| [Vite](https://vite.dev/) | Build e dev server |
| [React 19](https://react.dev/) | UI e estado |
| [TypeScript](https://www.typescriptlang.org/) | Tipagem estática |
| [Tailwind CSS 4](https://tailwindcss.com/) | Estilização |
| [Zustand](https://zustand.docs.pmnd.rs/) | Estado global e persistência local |
| [Oxlint](https://oxc.rs/docs/guide/usage/linter) | Lint |

## Como executar

```bash
# Instalar dependências
npm install

# Servidor de desenvolvimento
npm run dev

# Build de produção
npm run build

# Preview do build
npm run preview

# Lint
npm run lint
```

## Uso

1. Clique em **Nova conversa** na barra lateral.
2. Digite uma mensagem no campo de texto na parte inferior da tela.
3. Use o toggle à esquerda para alternar entre **Usuário** e **Robô** antes de enviar.
4. Envie com `Enter` ou pelo botão à direita (desabilitado quando o campo está vazio).
5. Selecione outra conversa na barra lateral para visualizar seu histórico.
6. Use o ícone de lixeira ao lado de uma conversa para excluí-la.
7. Em telas menores, use o botão de menu no cabeçalho para abrir ou fechar a barra lateral.

Mensagens do usuário aparecem alinhadas à direita; mensagens do robô, à esquerda.

## Estrutura do projeto

```
src/
├── types/
│   ├── message.ts          # Sender, Message
│   └── conversation.ts     # Conversation
├── stores/
│   └── chatStore.ts        # Estado global, ações e persistência
├── components/
│   ├── Chat.tsx            # Orquestra layout, sidebar e área do chat
│   ├── MessageList.tsx     # Lista, estado vazio e auto-scroll
│   ├── MessageBubble.tsx   # Bolha individual
│   ├── ChatInput.tsx       # Card fixo: toggle + textarea + enviar
│   ├── SenderToggle.tsx    # Alternância usuário/robô
│   ├── Sidebar.tsx         # Lista e criação de conversas
│   ├── SidebarItem.tsx     # Seleção e exclusão de conversa
│   └── MobileMenuButton.tsx # Controle do drawer mobile
├── App.tsx                 # Renderiza <Chat />
└── index.css               # Import do Tailwind
```

### Modelo de dados

```ts
type Sender = 'user' | 'robot'

type Message = {
  id: string
  text: string
  sender: Sender
}

type Conversation = {
  id: string
  messages: Message[]
}
```

### Estado Zustand

A store centraliza conversas, conversa ativa e remetente da próxima mensagem:

- `conversations`: lista ordenada das conversas
- `activeConversationId`: conversa exibida no momento
- `sender`: remetente global entre usuário e robô
- `createConversation`, `selectConversation`, `deleteConversation`: gerenciam conversas
- `addMessage`, `toggleSender`: enviam mensagens e alternam o remetente

Somente `conversations` é persistido no navegador, com a chave `chat-storage`. Portanto, conversas e mensagens sobrevivem ao recarregamento, mas nenhuma conversa fica ativa e o remetente volta para usuário.

## Fora de escopo

- Backend e sincronização entre dispositivos
- Autenticação
- Edição ou exclusão de mensagens individuais
- Renomeação das conversas
- Horários, rótulos de remetente ou cabeçalho do chat
- Markdown, anexos ou formatação rica (apenas texto plano)
- Confirmação modal antes de excluir conversa

## Documentação

Especificação completa do produto: [.docs/prd.md](.docs/prd.md)

Planejamento da evolução para múltiplas conversas: [.docs/features/multi-chat/prd.md](.docs/features/multi-chat/prd.md)
