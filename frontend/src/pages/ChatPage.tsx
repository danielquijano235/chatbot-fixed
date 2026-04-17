import ChatContainer from '../components/ChatContainer'
import MessageInput from '../components/MessageInput'
import { useChat } from '../hooks/useChat'
import styles from './ChatPage.module.css'

export default function ChatPage() {
  const { messages, isLoading, error, send, clear } = useChat()

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.brand}>
            <span className={styles.brandIcon}>🤖</span>
            <div>
              <h1 className={styles.title}>AI Chatbot</h1>
              <p className={styles.subtitle}>Powered by OpenAI</p>
            </div>
          </div>

          {messages.length > 0 && (
            <button className={styles.clearBtn} onClick={clear}>
              Nueva conversación
            </button>
          )}
        </div>
      </header>

      <main className={styles.main}>
        <ChatContainer messages={messages} isLoading={isLoading} error={error} />
        <MessageInput onSend={send} disabled={isLoading} />
      </main>
    </div>
  )
}
