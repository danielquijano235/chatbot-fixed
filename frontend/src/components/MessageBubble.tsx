import type { Message } from '../types'
import styles from './MessageBubble.module.css'

interface Props {
  message: Message
}

function formatTime(date: Date) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / 1048576).toFixed(1)} MB`
}

export default function MessageBubble({ message }: Props) {
  const isUser = message.role === 'user'

  return (
    <div className={`${styles.wrapper} ${isUser ? styles.user : styles.assistant}`}>
      {!isUser && <div className={styles.avatar}>🤖</div>}

      <div className={styles.content}>
        <div className={`${styles.bubble} ${isUser ? styles.userBubble : styles.assistantBubble}`}>
          {message.file && (
            <div className={styles.fileTag}>
              <span>📎</span>
              <span className={styles.fileName}>{message.file.name}</span>
              <span className={styles.fileSize}>({formatSize(message.file.size)})</span>
            </div>
          )}
          <p className={styles.text}>{message.content}</p>
        </div>
        <span className={styles.time}>{formatTime(message.timestamp)}</span>
      </div>

      {isUser && <div className={styles.userAvatar}>👤</div>}
    </div>
  )
}
