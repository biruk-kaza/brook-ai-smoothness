import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useCopy } from '@/hooks/useSiteCopy';

const WEBHOOK_URL = 'https://bruck19.app.n8n.cloud/webhook/2de2b894-dbbf-43ee-b98e-785166494855/chat';

/** Loads the n8n chat widget. Wording and on/off switch come from the admin (Page text → Site-wide). */
export const N8nChatbot = () => {
  const { on, bi, language } = useCopy();
  const inAdmin = useLocation().pathname.startsWith('/admin');
  const enabled = on('chat.enabled') && !inAdmin;
  const title = bi('chat.title');
  const subtitle = bi('chat.subtitle');
  const greeting = bi('chat.greeting');
  const placeholder = bi('chat.placeholder');

  useEffect(() => {
    if (!enabled) return;

    const lines = (text: string) => text.split('\n').map((l) => l.trim()).filter(Boolean);
    const strings = (lang: 'en' | 'am') => ({
      title: title[lang],
      subtitle: subtitle[lang],
      getStarted: lang === 'am' ? 'አዲስ ውይይት' : 'New Conversation',
      inputPlaceholder: placeholder[lang],
    });

    const initChat = async () => {
      try {
        if (!document.getElementById('n8n-chat-style')) {
          const link = document.createElement('link');
          link.id = 'n8n-chat-style';
          link.rel = 'stylesheet';
          link.href = 'https://cdn.jsdelivr.net/npm/@n8n/chat/dist/style.css';
          document.head.appendChild(link);
        }
        // @ts-expect-error remote ES module loaded from CDN has no type declarations
        const { createChat } = await import('https://cdn.jsdelivr.net/npm/@n8n/chat/dist/chat.bundle.es.js');
        createChat({
          webhookUrl: WEBHOOK_URL,
          defaultLanguage: language,
          initialMessages: lines(greeting[language]),
          i18n: { en: strings('en'), am: strings('am') },
        });
      } catch (error) {
        console.warn('Chatbot failed to load. Site functionality remains intact.', error);
      }
    };

    // Load after a short delay so the page content paints first.
    const timeoutId = setTimeout(initChat, 2000);
    return () => clearTimeout(timeoutId);
    // The widget is created once per page load; wording changes apply on the next load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);

  return null;
};
