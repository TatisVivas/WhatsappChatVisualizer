import { useRef } from 'react'

type Props = {
  onFile: (file: File) => void
  error: string | null
}

export function FileUpload({ onFile, error }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) onFile(file)
    e.target.value = ''
  }

  return (
    <div className="file-upload">
      <div
        className="file-upload-zone"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); e.currentTarget.classList.add('drag-over') }}
        onDragLeave={(e) => e.currentTarget.classList.remove('drag-over')}
        onDrop={(e) => {
          e.preventDefault()
          e.currentTarget.classList.remove('drag-over')
          const file = e.dataTransfer.files?.[0]
          if (file) onFile(file)
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".txt"
          onChange={handleChange}
          className="file-upload-input"
        />
        <span className="file-upload-icon">📎</span>
        <p>Arrastra aquí tu .txt o haz clic para elegir</p>
        <p className="file-upload-hint">Exportado desde WhatsApp (Chat → Exportar conversación)</p>
      </div>
      {error && <p className="file-upload-error">{error}</p>}
    </div>
  )
}
