'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowUpRight, Send, X } from 'lucide-react'

type ChatMessage = {
  id: number
  role: 'assistant' | 'visitor'
  text: string
  whatsappHref?: string
}

const whatsappNumber = '244923690124'
const quickReplies = ['Quero um orçamento', 'Conhecer os serviços']

function createWhatsAppLink(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function LiveChat() {
  const [isOpen, setIsOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 0, role: 'assistant', text: 'Olá! Sou a Construtel. Como podemos ajudar no seu projecto?' },
  ])
  const nextMessageId = useRef(1)
  const launcherRef = useRef<HTMLButtonElement>(null)
  const messageInputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (isOpen) messageInputRef.current?.focus()
  }, [isOpen])

  function closeChat() {
    setIsOpen(false)
    launcherRef.current?.focus()
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return

    const whatsappHref = createWhatsAppLink(`Olá, Construtel! ${text}`)
    setMessages((current) => [
      ...current,
      { id: nextMessageId.current++, role: 'visitor', text },
      {
        id: nextMessageId.current++,
        role: 'assistant',
        text: 'Para continuar esta conversa em tempo real, envie a sua mensagem à nossa equipa pelo WhatsApp.',
        whatsappHref,
      },
    ])
    setDraft('')
  }

  return (
    <div className="live-chat-widget">
      <section
        className="chat-panel"
        id="construtel-live-chat"
        role="dialog"
        aria-label="Chat da Construtel"
        hidden={!isOpen}
        onKeyDown={(event) => {
          if (event.key === 'Escape') closeChat()
        }}
      >
          <div className="chat-panel-header">
            <Image
              className="chat-header-mascot"
              src="/images/construtel-mascot.png"
              alt=""
              width={44}
              height={44}
            />
            <div className="chat-header-copy">
              <strong>Construtel</strong>
              <span>Fale directamente com a nossa equipa</span>
            </div>
            <button className="chat-close" type="button" aria-label="Fechar chat" onClick={closeChat}>
              <X aria-hidden="true" />
            </button>
          </div>

          <div className="chat-log" role="log" aria-label="Mensagens do chat" aria-live="polite" aria-relevant="additions text">
            {messages.map((message) => (
              <div className={`chat-message chat-message-${message.role}`} key={message.id}>
                <p>{message.text}</p>
                {message.whatsappHref && (
                  <a className="chat-whatsapp-link" href={message.whatsappHref} target="_blank" rel="noreferrer">
                    Continuar no WhatsApp <ArrowUpRight aria-hidden="true" />
                  </a>
                )}
              </div>
            ))}
          </div>

          {messages.length === 1 && (
            <div className="chat-quick-replies" aria-label="Sugestões de mensagem">
              {quickReplies.map((reply) => (
                <button key={reply} type="button" onClick={() => setDraft(reply)}>
                  {reply}
                </button>
              ))}
            </div>
          )}

          <form className="chat-composer" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="construtel-chat-message">Escreva a sua mensagem</label>
            <textarea
              id="construtel-chat-message"
              ref={messageInputRef}
              rows={2}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Escreva uma mensagem…"
            />
            <button type="submit" aria-label="Enviar mensagem" disabled={!draft.trim()}>
              <Send aria-hidden="true" />
            </button>
          </form>
          <p className="chat-disclosure">A conversa com a equipa continua no WhatsApp.</p>
      </section>

      <button
        className={`chat-launcher${isOpen ? ' chat-launcher-open' : ''}`}
        ref={launcherRef}
        type="button"
        aria-label={isOpen ? 'Fechar chat da Construtel' : 'Abrir chat da Construtel'}
        aria-expanded={isOpen}
        aria-controls="construtel-live-chat"
        onClick={() => setIsOpen((open) => !open)}
      >
        {!isOpen ? (
          <>
            <span className="chat-launcher-prompt" aria-hidden="true">Eu sou a Construtel, fala comigo</span>
            <Image
              className="chat-launcher-mascot"
              src="/images/construtel-mascot.png"
              alt=""
              width={88}
              height={88}
              priority
            />
          </>
        ) : (
          <X className="chat-launcher-close-icon" aria-hidden="true" />
        )}
      </button>
    </div>
  )
}
