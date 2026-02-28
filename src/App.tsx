import { useState, useCallback } from 'react'
import { parseWhatsAppTxtWithProgress, type ChatMessage } from './parser'
import { FileUpload } from './components/FileUpload'
import { ChatView } from './components/ChatView'
import './App.css'

function App() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [progress, setProgress] = useState(0)

  const handleFile = useCallback((file: File) => {
    setError(null)
    if (!file.name.toLowerCase().endsWith('.txt')) {
      setError('Por favor sube un archivo .txt')
      return
    }
    setLoading(true)
    setProgress(0)
    const reader = new FileReader()
    reader.onload = async (e) => {
      const text = e.target?.result as string
      if (!text) {
        setError('No se pudo leer el archivo')
        setLoading(false)
        return
      }
      try {
        const parsed = await parseWhatsAppTxtWithProgress(text, (processed, total) => {
          setProgress(total ? Math.round((processed / total) * 100) : 0)
        })
        if (parsed.length === 0) {
          setError('No se encontraron mensajes en formato WhatsApp.')
          return
        }
        setProgress(100)
        setMessages(parsed)
      } catch {
        setError('Error al procesar el archivo')
      } finally {
        setLoading(false)
      }
    }
    reader.onerror = () => {
      setError('Error al leer el archivo')
      setLoading(false)
    }
    reader.readAsText(file, 'UTF-8')
  }, [])

  const handleReset = useCallback(() => {
    setMessages([])
    setError(null)
    setProgress(0)
  }, [])

  return (
    <div className="app">
      <header className="app-header">
        <h1>Chat Reader</h1>
        <p>Sube un .txt exportado de WhatsApp para ver el chat</p>
      </header>

      {messages.length === 0 && !loading ? (
        <FileUpload onFile={handleFile} error={error} />
      ) : loading ? (
        <div className="file-loading">
          <div className="file-loading-spinner" />
          <p>Procesando mensajes…</p>
          <div className="file-loading-bar">
            <div className="file-loading-bar-fill" style={{ width: `${progress}%` }} />
          </div>
          <p className="file-loading-percent">{progress}%</p>
          <p className="file-loading-hint">Líneas leídas del archivo</p>
        </div>
      ) : (
        <ChatView messages={messages} onReset={handleReset} />
      )}
    </div>
  )
}

export default App
