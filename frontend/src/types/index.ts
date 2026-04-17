export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  file?: FileAttachment
}

export interface FileAttachment {
  name: string
  size: number
  type: string
}

export interface ChatApiResponse {
  message: string
  role: string
}

export interface UploadResponse {
  filename: string
  size: number
  content_type: string
  message: string
}
