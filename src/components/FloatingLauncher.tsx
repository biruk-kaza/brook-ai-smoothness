import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, MessageCircle, Mail, Send, X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
}

const N8N_WEBHOOK_URL = 'https://bruck19.app.n8n.cloud/webhook/2de2b894-dbbf-43ee-b98e-785166494855/chat';

/**
 * Single quiet 52px bottom-right launcher replacing both the bottom-left
 * quick-contact chip and the third-party chat bubble. Respects safe-area insets.
 */
export const FloatingLauncher: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const { t, language } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        setChatOpen(false);
      }
    };
    const onMouseDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onMouseDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onMouseDown);
    };
  }, [isOpen]);

  const openChat = () => {
    setChatOpen(true);
    if (messages.length === 0) {
      setMessages([
        {
          id: 'welcome',
          role: 'assistant',
          text:
            language === 'am'
              ? 'ሰላም። ስለ ብሩክ AI አውቶሜሽን፣ አማካሪነት ወይም ድረ-ገጽ ልማት ጥያቄዎን ይጠይቁ።'
              : 'Hello. Ask a question about AI automation, consulting, or web development.',
        },
      ]);
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || sending) return;

    const userMsg: ChatMessage = { id: String(Date.now()), role: 'user', text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setSending(true);

    try {
      const res = await fetch(N8N_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chatInput: trimmed, sessionId: 'brook-web' }),
      });
      if (!res.ok) throw new Error('Unavailable');
      const data = await res.json();
      const replyText =
        data?.output ||
        data?.text ||
        data?.message ||
        t({
          en: 'Thank you. For a direct response today, reach us on WhatsApp or the contact page.',
          am: 'አመሰግናለሁ። ዛሬ ቀጥታ ምላሽ ለማግኘት በዋትስአፕ ወይም በመገኛ ገጻችን ያግኙን።',
        });
      setMessages((prev) => [...prev, { id: String(Date.now() + 1), role: 'assistant', text: replyText }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: String(Date.now() + 1),
          role: 'assistant',
          text: t({
            en: 'Live chat is temporarily offline. Use WhatsApp or our contact page above and we will respond within one working day.',
            am: 'ቀጥታ ውይይት ለጊዜው አይገኝም። ከላይ ያለውን ዋትስአፕ ወይም የመገኛ ገጽ ይጠቀሙ፤ በአንድ የስራ ቀን ውስጥ እንመልሳለን።',
          }),
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  const rowClass =
    'flex min-h-11 items-center gap-3 rounded-[2px] px-3 text-[15px] text-[var(--ink)] transition-colors duration-150 hover:bg-[var(--paper-2)]';

  return (
    <div
      ref={containerRef}
      className="fixed bottom-[max(16px,env(safe-area-inset-bottom))] right-[max(16px,env(safe-area-inset-right))] z-40 flex flex-col items-end gap-3"
    >
      {isOpen && (
        <div
          id="brook-launcher-panel"
          role="dialog"
          aria-label={t({ en: 'Contact and assistant options', am: 'የመገኛ እና ረዳት አማራጮች' })}
          className="w-[min(320px,calc(100vw-32px))] rounded-[2px] border border-[var(--hairline-strong)] bg-[var(--paper)] shadow-popover"
        >
          <div className="flex items-center justify-between border-b border-[var(--hairline)] px-4 py-3">
            <span className="text-[14px] font-medium text-[var(--ink)]">
              {t({ en: 'Start a conversation', am: 'ውይይት ይጀምሩ' })}
            </span>
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                setChatOpen(false);
              }}
              aria-label={t({ en: 'Close panel', am: 'ዝጋ' })}
              className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] text-[var(--ink-2)] hover:bg-[var(--paper-2)] hover:text-[var(--ink)]"
            >
              <X className="size-4" strokeWidth={1.5} />
            </button>
          </div>

          <div className="p-2">
            <a
              href="https://wa.me/251949977197"
              target="_blank"
              rel="noreferrer"
              className={rowClass}
            >
              <MessageCircle className="size-4 text-[var(--forest)]" strokeWidth={1.5} aria-hidden="true" />
              <span lang="en">WhatsApp</span>
            </a>
            <Link to="/contact" onClick={() => setIsOpen(false)} className={rowClass}>
              <Mail className="size-4 text-[var(--forest)]" strokeWidth={1.5} aria-hidden="true" />
              <span>{t({ en: 'Send an inquiry', am: 'መልእክት ይላኩ' })}</span>
            </Link>
            <button
              type="button"
              onClick={() => (chatOpen ? setChatOpen(false) : openChat())}
              className={`${rowClass} w-full text-left`}
            >
              <MessageSquare className="size-4 text-[var(--forest)]" strokeWidth={1.5} aria-hidden="true" />
              <span>
                {chatOpen
                  ? t({ en: 'Hide assistant', am: 'ረዳቱን ደብቅ' })
                  : t({ en: 'Ask Brook assistant', am: 'ብሩክ ረዳትን ይጠይቁ' })}
              </span>
            </button>
          </div>

          {chatOpen && (
            <div className="border-t border-[var(--hairline)] p-3">
              <div className="max-h-48 space-y-2.5 overflow-y-auto pr-1 text-sm">
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={
                      m.role === 'user'
                        ? 'ml-6 rounded-[2px] bg-[var(--forest)] px-3 py-2 text-[var(--paper)]'
                        : 'mr-4 rounded-[2px] border border-[var(--hairline)] bg-[var(--paper-2)] px-3 py-2 text-[var(--ink)]'
                    }
                  >
                    {m.text}
                  </div>
                ))}
              </div>
              <form onSubmit={handleSend} className="mt-3 flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={t({ en: 'Write a question…', am: 'ጥያቄዎን ይጻፉ…' })}
                  aria-label={t({ en: 'Write a question', am: 'ጥያቄዎን ይጻፉ' })}
                  className="h-11 flex-1 rounded-[2px] border border-[var(--hairline-strong)] bg-[var(--paper)] px-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-3)] focus-visible:border-[var(--forest)]"
                />
                <button
                  type="submit"
                  disabled={sending || !input.trim()}
                  aria-label={t({ en: 'Send', am: 'ላክ' })}
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] bg-[var(--forest)] text-[var(--paper)] transition-colors hover:bg-[var(--forest-deep)] disabled:opacity-45"
                >
                  <Send className="size-4" strokeWidth={1.5} />
                </button>
              </form>
            </div>
          )}
        </div>
      )}

      <button
        type="button"
        data-testid="floating-launcher"
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
        aria-controls="brook-launcher-panel"
        aria-label={
          isOpen
            ? t({ en: 'Close quick contact', am: 'ፈጣን ግንኙነትን ዝጋ' })
            : t({ en: 'Quick contact and assistant', am: 'ፈጣን ግንኙነት እና ረዳት' })
        }
        className="flex h-[52px] w-[52px] items-center justify-center rounded-[2px] border border-[rgba(245,245,240,0.16)] bg-[var(--forest)] text-[var(--paper)] shadow-popover transition-colors duration-200 hover:bg-[var(--forest-deep)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--forest)] focus-visible:outline-offset-[3px]"
      >
        {isOpen ? (
          <X className="size-5" strokeWidth={1.5} aria-hidden="true" />
        ) : (
          <MessageSquare className="size-5" strokeWidth={1.5} aria-hidden="true" />
        )}
      </button>
    </div>
  );
};
