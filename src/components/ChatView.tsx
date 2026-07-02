import type { ChatMessage } from '../parser'

type Props = {
  messages: ChatMessage[]
  onReset: () => void
}

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

/** Convierte "13/07/22" en "13 de julio de 2022" */
function formatDateLabel(dateStr: string): string {
  const parts = dateStr.split('/')
  if (parts.length !== 3) return dateStr
  const [d, m, y] = parts
  const monthIndex = parseInt(m, 10) - 1
  const month = MESES[monthIndex]
  if (!month) return dateStr
  const year = y.length === 2 ? `20${y}` : y
  return `${parseInt(d, 10)} de ${month} de ${year}`
}

export function ChatView({ messages, onReset }: Props) {
  const participants = [...new Set(messages.map((m) => m.sender))]
  const isOwn = (sender: string) => participants.indexOf(sender) === participants.length - 1
  let lastDate = ''

  return (
    <div className="chat-view">
      <div className="chat-toolbar">
        <span className="chat-toolbar-count">{messages.length} mensajes</span>
        <button type="button" className="chat-toolbar-reset" onClick={onReset}>
          Subir otro chat
        </button>
      </div>
      <div className="chat-messages">
        {messages.map((msg) => {
          const showDate = msg.date !== lastDate
          if (showDate) lastDate = msg.date
          return (
            <div key={msg.id}>
              {showDate && (
                <div className="chat-date-separator">
                  {formatDateLabel(msg.date)}
                </div>
              )}
              <div
                className={`chat-bubble ${isOwn(msg.sender) ? 'own' : 'other'}`}
              >
                {!isOwn(msg.sender) && (
                  <div className="bubble-avatar" title={msg.sender}>
                    {getInitials(msg.sender)}
                  </div>
                )}
                <div className="bubble-content">
                  {!isOwn(msg.sender) && <span className="bubble-sender">{msg.sender}</span>}
                  <div className="bubble-text">{msg.text}</div>
                  <span className="bubble-meta">
                    {msg.time}
                  </span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
