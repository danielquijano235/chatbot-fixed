import {
  useState,
  useRef,
  useEffect,
  type KeyboardEvent,
  type ChangeEvent,
} from 'react'
import styles from './MessageInput.module.css'

interface Props {
  onSend: (content: string, file?: File) => void
  disabled: boolean
}

export default function MessageInput({ onSend, disabled }: Props) {
  const [text, setText] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 140)}px`
  }, [text])

  const handleSend = () => {
    if (disabled || (!text.trim() && !file)) return
    onSend(text, file ?? undefined)
    setText('')
    setFile(null)
    if (fileRef.current) fileRef.current.value = ''
    if (textareaRef.current) textareaRef.current.style.height = 'auto'
  }

  const handleKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0]
    if (selected) setFile(selected)
  }

  const removeFile = () => {
    setFile(null)
    if (fileRef.current) fileRef.current.value = ''
  }

  const canSend = !disabled && (text.trim().length > 0 || file !== null)

  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        {file && (
          <div className={styles.filePreview}>
            <span>📎</span>
            <span className={styles.filePreviewName}>{file.name}</span>
            <button className={styles.fileRemove} onClick={removeFile} aria-label="Quitar archivo">
              ✕
            </button>
          </div>
        )}

        <div className={styles.inputRow}>
          <button
            className={styles.attachBtn}
            onClick={() => fileRef.current?.click()}
            disabled={disabled}
            aria-label="Adjuntar archivo"
            title="Adjuntar archivo"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48" />
            </svg>
          </button>

          <input
            ref={fileRef}
            type="file"
            className={styles.fileInput}
            onChange={handleFile}
            aria-hidden="true"
          />

          <textarea
            ref={textareaRef}
            className={styles.textarea}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Escribe un mensaje... (Enter para enviar)"
            rows={1}
            disabled={disabled}
          />

          <button
            className={styles.sendBtn}
            onClick={handleSend}
            disabled={!canSend}
            aria-label="Enviar mensaje"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="12" y1="19" x2="12" y2="5" />
              <polyline points="5 12 12 5 19 12" />
            </svg>
          </button>
        </div>
      </div>

      <p className={styles.hint}>Shift + Enter para nueva línea</p>
    </div>
  )
}
