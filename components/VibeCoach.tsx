import React, { useState, useRef, useEffect } from 'react';
import { VibeTheme, ChatMessage, Playlist, ChatAction } from '../types';
import { INITIAL_CHAT_MESSAGES } from '../constants';
import { getVibeOracleResponse } from '../services/geminiService';
import { OpenAccountModal } from './OpenAccountModal';

interface VibeOracleProps {
  theme: VibeTheme;
  playlists: Playlist[];
}

export const VibeOracle: React.FC<VibeOracleProps> = ({ theme, playlists }) => {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_CHAT_MESSAGES);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [isAccountModalOpen, setIsAccountModalOpen] = useState(false);
  const [accountAction, setAccountAction] = useState<ChatAction | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async (prompt?: string) => {
    const textToSend = prompt || input;
    if (textToSend.trim() === '' || isLoading) return;

    const userMessage: ChatMessage = { sender: 'user', text: textToSend };
    setMessages(prev => [...prev, userMessage]);
    
    if (!prompt) {
      setInput('');
    }
    
    setIsLoading(true);

    try {
      const aiResponse = await getVibeOracleResponse(textToSend, playlists);
      const aiMessage: ChatMessage = { sender: 'ai', text: aiResponse.text, actions: aiResponse.actions };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage: ChatMessage = { sender: 'ai', text: 'Sorry, I\'m having trouble connecting right now.' };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };
  
  const handleActionClick = (action: ChatAction) => {
    setAccountAction(action);
    setIsAccountModalOpen(true);
  };
  
  const suggestions = [
    "What is a credit score?",
    "Explain APR",
    "What's a CD?",
    "Tell me about HYSA",
  ];

  return (
    <>
      <div className={`p-4 md:px-6 h-full flex flex-col ${theme.text}`}>
        <div className="max-w-4xl w-full mx-auto flex flex-col flex-1">
          <h2 className="text-2xl font-extrabold tracking-tight mb-4">VibeOracle</h2>
          
          <div className="flex-1 overflow-y-auto mb-4 pr-2 space-y-4">
            {messages.map((msg, index) => (
              <div key={index} className={`flex items-start gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.sender === 'ai' && <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-lg self-start shrink-0">🔮</div>}
                <div className={`max-w-xs md:max-w-xl p-3 rounded-2xl ${
                  msg.sender === 'user'
                    ? 'bg-blue-600 text-white rounded-br-none'
                    : `${theme.primary} rounded-bl-none`
                }`}>
                  <p className="text-sm" style={{ whiteSpace: 'pre-wrap'}}>{msg.text}</p>
                  {msg.actions && msg.actions.length > 0 && !isLoading && (
                    <div className="mt-3 border-t border-white/20 pt-2 flex flex-col space-y-2">
                      {msg.actions.map((action, actionIndex) => (
                        <button 
                          key={actionIndex}
                          onClick={() => handleActionClick(action)}
                          className="w-full text-left p-2 rounded-lg text-sm font-semibold bg-blue-600/50 hover:bg-blue-600/80 transition-colors"
                        >
                          {action.label} →
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isLoading && (
                <div className="flex items-end gap-2 justify-start">
                    <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-lg shrink-0">🔮</div>
                    <div className={`max-w-xs md:max-w-xl p-3 rounded-2xl ${theme.primary} rounded-bl-none`}>
                        <div className="flex items-center space-x-1">
                            <span className="w-2 h-2 bg-white/50 rounded-full animate-pulse"></span>
                            <span className="w-2 h-2 bg-white/50 rounded-full animate-pulse delay-150"></span>
                            <span className="w-2 h-2 bg-white/50 rounded-full animate-pulse delay-300"></span>
                        </div>
                    </div>
                </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {messages.length < 2 && !isLoading && (
            <div className="flex items-center flex-wrap gap-2 mb-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => handleSend(s)}
                  disabled={isLoading}
                  className={`px-3 py-1.5 text-xs rounded-full border transition-colors ${theme.secondary} border-white/20 hover:bg-white/20 disabled:opacity-50`}
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <div className="flex items-center space-x-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask the oracle..."
              disabled={isLoading}
              className={`flex-1 p-3 rounded-full bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-opacity-50 transition ${theme.accent.replace('text-','focus:ring-')}`}
            />
            <button
              onClick={() => handleSend()}
              disabled={isLoading || !input.trim()}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition shrink-0 ${isLoading || !input.trim() ? 'bg-gray-500 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-500'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      {isAccountModalOpen && accountAction && (
        <OpenAccountModal
          action={accountAction}
          theme={theme}
          onClose={() => setIsAccountModalOpen(false)}
        />
      )}
    </>
  );
};