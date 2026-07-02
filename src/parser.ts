/**
 * Parsea un .txt exportado de WhatsApp.
 * Acepta formato: [DD/MM/AA, H:MM:SS a.m.|p.m.|AM|PM] Nombre: mensaje
 * Con o sin carácter Unicode ‎ (U+200E) al inicio de la línea.
 * Líneas sin fecha se unen al mensaje anterior.
 */
export interface ChatMessage {
  id: string
  date: string
  time: string
  sender: string
  text: string
}

// Hora opcional con a.m./p.m. o AM/PM; línea puede empezar con espacio o U+200E
const LINE_REGEX = /^[\s\u200E]*\[(\d{1,2}\/\d{1,2}\/\d{2,4}),\s*(\d{1,2}:\d{2}(?::\d{2})?(?:\s*[ap]\.?\s*m\.?)?)\]\s*([^:]+):\s*(.*)$/i

function clean(s: string): string {
  return s.replace(/\u200E/g, '').trim()
}

const LINES_PER_CHUNK = 400

function parseChunk(
  lines: string[],
  start: number,
  end: number,
  messages: ChatMessage[],
  indexRef: { current: number }
): void {
  for (let i = start; i < end; i++) {
    const line = lines[i]
    const match = line.match(LINE_REGEX)
    if (match) {
      const [, date, time, sender, text] = match
      messages.push({
        id: `msg-${indexRef.current++}`,
        date: clean(date),
        time: clean(time),
        sender: clean(sender),
        text: clean(text),
      })
    } else if (line.trim() && messages.length > 0) {
      messages[messages.length - 1].text += '\n' + clean(line)
    }
  }
}

export function parseWhatsAppTxt(content: string): ChatMessage[] {
  const lines = content.split(/\r?\n/)
  const messages: ChatMessage[] = []
  const indexRef = { current: 0 }
  parseChunk(lines, 0, lines.length, messages, indexRef)
  return messages
}

/** Versión async que reporta progreso cada N líneas para no bloquear la UI */
export async function parseWhatsAppTxtWithProgress(
  content: string,
  onProgress: (processed: number, total: number) => void
): Promise<ChatMessage[]> {
  const lines = content.split(/\r?\n/)
  const total = lines.length
  const messages: ChatMessage[] = []
  const indexRef = { current: 0 }

  for (let start = 0; start < total; start += LINES_PER_CHUNK) {
    const end = Math.min(start + LINES_PER_CHUNK, total)
    parseChunk(lines, start, end, messages, indexRef)
    onProgress(end, total)
    await new Promise<void>((r) => setTimeout(r, 0))
  }

  return messages
}
