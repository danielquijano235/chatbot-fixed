import { useState } from 'react'
import { useChat } from '../hooks/useChat'
import ChatContainer from './ChatContainer'
import MessageInput from './MessageInput'
import styles from './ChatWidget.module.css'

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const { messages, isLoading, error, send, clear } = useChat()

  return (
    <div className={styles.root}>
      {open && (
        <div className={styles.popup}>
          <div className={styles.header}>
            <div className={styles.headerLeft}>
              <span className={styles.avatar}>🤖</span>
              <div>
                <p className={styles.name}>AI Chatbot</p>
                <p className={styles.status}>En línea</p>
              </div>
            </div>
            <div className={styles.headerActions}>
              {messages.length > 0 && (
                <button className={styles.clearBtn} onClick={clear} title="Nueva conversación">
                  ↺
                </button>
              )}
              <button className={styles.closeBtn} onClick={() => setOpen(false)} title="Cerrar">
                ✕
              </button>
            </div>
          </div>

          <ChatContainer messages={messages} isLoading={isLoading} error={error} />
          <MessageInput onSend={send} disabled={isLoading} />
        </div>
      )}

      <button
        className={`${styles.bubble} ${open ? styles.bubbleOpen : ''}`}
        onClick={() => setOpen((o) => !o)}
        aria-label="Abrir chat"
      >
        {open ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        )}
      </button>
    </div>
  )
}
