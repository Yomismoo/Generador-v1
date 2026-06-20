import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, MessageSquare, ArrowUpRight, Cpu, HelpCircle, Loader2 } from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: string;
}

interface CoachChatBotProps {
  hasServer: boolean;
}

export default function CoachChatBot({ hasServer }: CoachChatBotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      content: '¡Hola! Soy tu **AI Revenue Coach**. Estoy aquí para ayudarte a detectar, estructurar y cerrar las oportunidades de monetización online más rápidas y de menor riesgo en Latinoamérica.\n\nPregúntame sobre cómo vender chatbots de WhatsApp, estructurar propuestas comerciales, conseguir prospectos en frío en un sector particular o cómo optimizar tu ROI. ¿En qué objetivo comercial nos enfocamos hoy?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isSending, setIsSending] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isSending]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isSending) return;

    const userText = inputValue;
    setInputValue('');
    setIsSending(true);

    const userMessage: ChatMessage = {
      id: `usr-${Date.now()}`,
      role: 'user',
      content: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);

    try {
      // Proxy chat endpoint
      const response = await fetch('/api/chat-coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userText,
          history: messages.map(msg => ({ role: msg.role, content: msg.content }))
        })
      });

      const data = await response.json();
      
      const coachMessage: ChatMessage = {
        id: `coach-${Date.now()}`,
        role: 'model',
        content: data.reply || 'Lo siento, no pude procesar la consulta en estos momentos.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, coachMessage]);
    } catch (err) {
      console.error(err);
      const errorMessage: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'model',
        content: 'Hubo un error de red al consultar con el coach. Por favor, verifica tu conexión o reintenta en breve.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsSending(false);
    }
  };

  // Preset prompts
  const presets = [
    { label: '¿Cómo estructuro una oferta de chatbot a un dentista?', value: 'Dime paso a paso cómo estructuro una propuesta comercial irresistible para venderle un chatbot de WhatsApp de $1,500 USD a una clínica odontológica de alta gama en Bogotá.' },
    { label: 'Estrategia de afiliación con ManyChat', value: '¿Cuál es la estrategia más rápida para afiliar 10 pymes a ManyChat y conseguir $300 USD de comisiones recurrentes mensuales?' },
    { label: 'Prospección en Bienes Raíces (México)', value: 'Dame un guion persuasivo de WhatsApp para prospectar un agente inmobiliario independiente de Querétaro ofreciéndole folletos PDF inteligentes.' }
  ];

  return (
    <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col h-[600px] justify-between text-slate-200 animate-fade-in" id="coach_chat_lobby">
      {/* Lobby Header */}
      <div className="flex justify-between items-center pb-3 border-b border-slate-800/80">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400">
            <Cpu className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-display">AI Revenue Coach • Conversación</h3>
            <p className="text-[10px] text-slate-400">Modelo: gemini-3.5-flash • Memoria activa</p>
          </div>
        </div>
      </div>

      {/* Grid: Chat & Presets */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 py-4 overflow-hidden h-96">
        
        {/* Left Side: Messages loop thread (Grid-8/9) */}
        <div className="lg:col-span-8 flex flex-col justify-between bg-slate-950 border border-slate-850 rounded-xl p-4 overflow-hidden h-full">
          {/* List Box scrollable */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-4 pr-1 mb-4 h-80" id="coach_messages_scroll_box">
            {messages.map(msg => {
              const isUser = msg.role === 'user';
              return (
                <div 
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed space-y-1Shadow ${
                    isUser 
                      ? 'bg-emerald-500 text-slate-950 font-medium rounded-tr-none' 
                      : 'bg-slate-900 text-slate-200 rounded-tl-none border border-slate-800/80'
                  }`}>
                    {/* Rendered content */}
                    <div className="whitespace-pre-wrap select-text">
                      {msg.content}
                    </div>
                    <span className={`block text-[9px] text-right font-mono pt-1 ${isUser ? 'text-slate-800' : 'text-slate-500'}`}>
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              );
            })}

            {isSending && (
              <div className="flex justify-start">
                <div className="bg-slate-900 border border-slate-800/80 rounded-2xl rounded-tl-none p-4 text-xs flex items-center gap-2 text-slate-400">
                  <Loader2 className="w-4 h-4 animate-spin text-emerald-400" />
                  <span>El Coach está formulando tu estrategia...</span>
                </div>
              </div>
            )}
          </div>

          {/* Prompt Entry Input Form */}
          <form onSubmit={handleSend} className="flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Escribe tu consulta estratégica aquí..."
              className="flex-1 bg-slate-900 border border-slate-800 focus:border-emerald-500 py-2.5 px-3 text-xs text-white rounded-lg outline-none transition-all"
              required
              disabled={isSending}
            />
            <button
              type="submit"
              disabled={isSending || !inputValue.trim()}
              className="p-2.5 px-4 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-slate-950 font-bold rounded-lg text-xs transition-all flex items-center gap-1 shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
              Enviar
            </button>
          </form>
        </div>

        {/* Right Side: Quick presets shortcuts (Grid-4) */}
        <div className="lg:col-span-4 space-y-4" id="coach_presets_col">
          <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl space-y-3">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest font-display flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> Fórmulas del Éxito
            </span>
            <p className="text-[11px] text-slate-400 leading-normal">
              Pulsa cualquier plantilla táctica pre-configurada para consultar con el Coach de inmediato.
            </p>

            <div className="space-y-2 pt-1" id="coach_preset_prompts_list">
              {presets.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setInputValue(p.value);
                  }}
                  className="w-full text-left p-2.5 bg-slate-900 hover:bg-slate-850 border border-slate-800/70 hover:border-emerald-900 text-[10px] text-slate-300 rounded-lg transition-all leading-normal"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 bg-gradient-to-br from-indigo-950/20 to-slate-950 border border-indigo-900/10 rounded-xl text-[10px] text-slate-400 space-y-1">
            <span className="font-bold text-slate-200 block">Sugerencia de Cumplimiento</span>
            <p>
              Recuerda nunca prometer resultados automáticos a tus prospectos. Centra tus discursos comerciales en el ahorro de horas y mitigación de errores.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
