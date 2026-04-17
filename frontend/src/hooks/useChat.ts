import { useState, useCallback } from 'react'
import type { Message, FileAttachment } from '../types'
import { sendMessage, uploadFile } from '../services/api'

const genId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const send = useCallback(
    async (content: string, file?: File) => {
      if (!content.trim() && !file) return

      setError(null)

      let fileAttachment: FileAttachment | undefined

      if (file) {
        try {
          const uploaded = await uploadFile(file)
          fileAttachment = { name: uploaded.filename, size: uploaded.size, type: file.type }
        } catch {
          setError('No se pudo subir el archivo. Intenta de nuevo.')
          return
        }
      }

      const userMessage: Message = {
        id: genId(),
        role: 'user',
        content: content.trim() || `📎 ${file!.name}`,
        timestamp: new Date(),
        file: fileAttachment,
      }

      setMessages((prev) => [...prev, userMessage])
      setIsLoading(true)

      try {
        const history = [...messages, userMessage].map((m) => ({
          role: m.role,
          content: m.content,
        }))

        const data = await sendMessage(history)

        setMessages((prev) => [
          ...prev,
          {
            id: genId(),
            role: 'assistant',
            content: data.message,
            timestamp: new Date(),
          },
        ])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error al obtener respuesta.')
      } finally {
        setIsLoading(false)
      }
    },
    [messages]
  )

  const clear = useCallback(() => {
    setMessages([])
    setError(null)
  }, [])

  return { messages, isLoading, error, send, clear }
}
