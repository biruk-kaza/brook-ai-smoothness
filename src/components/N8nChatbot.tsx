import { useEffect } from 'react';

export const N8nChatbot = () => {
    useEffect(() => {
        const initChat = async () => {
            try {
                // 1. Inject the CSS dynamically
                if (!document.getElementById('n8n-chat-style')) {
                    const link = document.createElement('link');
                    link.id = 'n8n-chat-style';
                    link.rel = 'stylesheet';
                    link.href = 'https://cdn.jsdelivr.net/npm/@n8n/chat/dist/style.css';
                    document.head.appendChild(link);
                }

                // 2. Import the library
                // @ts-expect-error remote ES module loaded from CDN has no type declarations
                const { createChat } = await import('https://cdn.jsdelivr.net/npm/@n8n/chat/dist/chat.bundle.es.js');

                // 3. Initialize
                createChat({
                    webhookUrl: 'https://bruck19.app.n8n.cloud/webhook/2de2b894-dbbf-43ee-b98e-785166494855/chat',
                    initialMessages: [
                        'Hi there! 👋',
                        'My name is Brook. How can I assist you today?'
                    ],
                    i18n: {
                        en: {
                            title: 'Brook AI',
                            subtitle: 'AI Assistant',
                            getStarted: 'New Conversation',
                            inputPlaceholder: 'Type your question..',
                        }
                    }
                });
            } catch (error) {
                console.warn('Chatbot failed to load due to network restrictions. Site functionality remains intact.', error);
            }
        };

        // Load after a small delay to prioritize main content
        const timeoutId = setTimeout(initChat, 2000);
        return () => clearTimeout(timeoutId);
    }, []);

    return null; // The chatbot injects its own UI into the DOM
};
