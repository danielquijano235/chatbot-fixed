import { useEffect, useRef } from 'react'
import type { Message } from '../types'
import MessageBubble from './MessageBubble'
import LoadingIndicator from './LoadingIndicator'
import styles from './ChatContainer.module.css'

interface Props {
  messages: Message[]
  isLoading: boolean
  error: string | null
}

export default function ChatContainer({ messages, isLoading, error }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  if (messages.length === 0 && !isLoading) {
    return (
      <div className={styles.empty}>
        <div className={styles.emptyIcon}>💬</div>
        <h2 className={styles.emptyTitle}>¡Hola! Soy tu asistente IA</h2>
        <p className={styles.emptySubtitle}>Escríbeme algo o sube un archivo para comenzar</p>
      </div>
    )
  }

  return (
    <div className={styles.container}>
      <div className={styles.inner}>
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
        {isLoading && <LoadingIndicator />}
        {error && <div className={styles.error}>⚠️ {error}</div>}
        <div ref={bottomRef} />
      </div>
    </div>
  )
}
