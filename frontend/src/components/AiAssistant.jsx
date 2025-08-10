// src/components/AiAssistant.jsx
import React, { useState } from 'react';
import axios from 'axios';
import { Sparkles, Send } from 'lucide-react';

const AiAssistant = () => {
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const API_URL = 'http://127.0.0.1:8000/ai/ask';

  const handleSubmit = async (e, presetQuery = null) => {
    e.preventDefault();
    const currentQuery = presetQuery || query;
    if (!currentQuery.trim()) return;

    const newMessages = [...messages, { sender: 'user', text: currentQuery }];
    setMessages(newMessages);
    setQuery('');
    setIsLoading(true);

    try {
      const response = await axios.post(API_URL, { query: currentQuery });
      setMessages([...newMessages, { sender: 'ai', text: response.data.response }]);
    } catch (error) {
      const errorMessage = error.response?.data?.detail || 'An error occurred.';
      setMessages([...newMessages, { sender: 'ai', text: `Error: ${errorMessage}` }]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const presetPrompts = [
    "Show high-risk events.",
    "Summarize open events for the last month.",
    "Suggest next steps for event ID DEV-2025-001.",
    "Generate a draft notification for event closure.",
  ];

  return (
    <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm flex flex-col h-full">
      <h2 className="flex items-center text-lg font-bold text-slate-800 mb-4">
        <Sparkles className="w-5 h-5 mr-2 text-indigo-600" />
        AI Assistant
      </h2>
      
      {/* Chat Messages */}
      <div className="flex-grow overflow-y-auto mb-4 space-y-3 pr-2">
        <div className="p-3 rounded-lg bg-indigo-50 text-indigo-800 text-sm">
          Hi! Ask me about the events. Here are some suggestions:
        </div>
        {messages.map((msg, index) => (
          <div key={index} className={`p-3 rounded-lg text-sm ${
            msg.sender === 'user' ? 'bg-slate-200 text-slate-800 ml-auto' : 'bg-indigo-50 text-indigo-800'
          }`} style={{ maxWidth: '90%' }}>
            {msg.text}
          </div>
        ))}
        {isLoading && <div className="p-3 rounded-lg bg-indigo-50 text-indigo-800 text-sm">Thinking...</div>}
      </div>
      
      {/* Preset Prompts */}
      <div className="mb-4 flex flex-wrap gap-2">
        {presetPrompts.map(prompt => (
          <button 
            key={prompt}
            onClick={(e) => handleSubmit(e, prompt)}
            className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 px-2 py-1 rounded-full"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask something..."
          className="w-full p-2 pr-10 border border-slate-300 rounded-md text-sm"
          disabled={isLoading}
        />
        <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 text-indigo-600 hover:text-indigo-800" disabled={isLoading}>
          <Send className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
};

export default AiAssistant;