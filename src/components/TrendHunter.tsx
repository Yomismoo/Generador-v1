import React, { useState } from 'react';
import { 
  TrendingUp, Sparkles, MessageSquare, Search, 
  MapPin, HelpCircle, AlertCircle, RefreshCw, Layers, ArrowUpRight
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { Trend } from '../types';

interface TrendHunterProps {
  trends: Trend[];
  onAddTrend: (trend: Trend) => void;
  onGenerateTrendAI: (searchTopic: string, isLatamRelevant: boolean) => Promise<void>;
  isLoading: boolean;
}

export default function TrendHunter({
  trends,
  onAddTrend,
  onGenerateTrendAI,
  isLoading
}: TrendHunterProps) {
  const [topic, setTopic] = useState('Automatización de Facturaciones');
  const [latamOnly, setLatamOnly] = useState(true);

  const triggerAIScan = async () => {
    await onGenerateTrendAI(topic, latamOnly);
  };

  return (
    <div className="space-y-8 animate-fade-in" id="trend_hunter_view">
      {/* Header Panel */}
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-white font-display">Trend Hunter AI</h2>
          <p className="text-xs text-slate-400 mt-1">
            Monitoreo autónomo de Reddit, Google Trends y Product Hunt para descubrir burbujas comerciales en crecimiento
          </p>
        </div>
        <div className="flex items-center gap-1.5 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800/80 text-[11px] text-slate-400">
          <TrendingUp className="w-4 h-4 text-emerald-400" />
          Frecuencia de muestreo: <span className="text-slate-200 font-bold font-mono">1 Hora</span>
        </div>
      </div>

      {/* Grid: Search inputs & Trend displays */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" id="trends_core_layout">
        
        {/* Left Search query params */}
        <div className="space-y-6" id="trend_search_params_col">
          <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-400" />
              <h3 className="text-xs font-bold text-white uppercase tracking-wider font-display">Filtrar Tendencias</h3>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Define los temas clave sobre los que deseas que el robot busque menciones persistentes o búsquedas recurrentes en las redes.
            </p>

            <div className="space-y-3 pt-2">
              <div>
                <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">Tópico Inicial</label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-sm py-2 px-3 focus:border-emerald-500 rounded-lg outline-none text-white font-medium"
                  placeholder="Por ej. WhatsApp CRM o E-commerce"
                />
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-950 border border-slate-800 rounded-lg">
                <span className="text-xs text-slate-300 font-bold flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" /> Filtrar Relevante para LATAM
                </span>
                <input
                  type="checkbox"
                  checked={latamOnly}
                  onChange={(e) => setLatamOnly(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-800 bg-slate-900"
                />
              </div>

              <button
                onClick={triggerAIScan}
                disabled={isLoading}
                className="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 disabled:from-slate-800 disabled:to-slate-800 text-slate-950 disabled:text-slate-500 font-bold rounded-xl text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 mt-4"
                id="refresh_trends_btn"
              >
                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                {isLoading ? 'Escaneando Tendencias...' : 'Escanear Tendencias'}
              </button>
            </div>
          </div>

          <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl text-xs space-y-2 text-slate-400" id="trend_methodology_card">
            <h4 className="font-bold text-slate-100 uppercase tracking-wider">¿Cómo funciona?</h4>
            <p className="leading-relaxed">
              Buscamos picos atípicos en volúmenes de conversación e intenciones de compra explícitas de dueños de empresas en comunidades digitales específicas. Esto te da una ventaja competitiva de más de 3 meses frente a competidores directos.
            </p>
          </div>
        </div>

        {/* Right Details Grid containing Trend bento cards */}
        <div className="lg:col-span-2 space-y-6" id="trends_bento_display_col">
          {trends.length > 0 ? (
            <div className="custom-bento-grid" id="trends_bento_grid">
              {trends.map(trend => (
                <div 
                  key={trend.id} 
                  className="p-5 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col justify-between hover:border-slate-700/80 transition-all space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="bg-slate-950 text-slate-300 font-bold border border-slate-800 px-2.5 py-1 rounded">
                        {trend.source}
                      </span>
                      <span className="text-emerald-400 font-semibold flex items-center gap-1 bg-emerald-950/20 border border-emerald-800/40 px-2.5 py-1 rounded">
                        <TrendingUp className="w-3.5 h-3.5" /> +{trend.growthRate}% Crecimiento
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-slate-100 tracking-tight leading-tight pt-1">
                      {trend.title}
                    </h4>

                    <p className="text-slate-300 text-xs leading-relaxed">
                      {trend.summary}
                    </p>
                  </div>

                  {/* Micro Recharts chart of the trend */}
                  <div className="h-32 w-full pt-1" id={`mini_chart_${trend.id}`}>
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={trend.growthTrendData}>
                        <defs>
                          <linearGradient id={`colorTrendGlow-${trend.id}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.15}/>
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                        <XAxis dataKey="date" stroke="#64748b" fontSize={9} tickLine={false} />
                        <Tooltip
                          contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '4px', fontSize: '10px' }}
                        />
                        <Area type="monotone" dataKey="value" stroke="#10b981" strokeWidth={1.5} fillOpacity={1} fill={`url(#colorTrendGlow-${trend.id})`} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Related badges */}
                  <div className="space-y-3 pt-3 border-t border-slate-800/50">
                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>Potencial Comercial: <strong className="text-white font-mono">{trend.financialPotential}/100</strong></span>
                      <span>Dificultad Entrada: <strong className="text-white">{trend.easeOfEntry}</strong></span>
                    </div>

                    <div className="flex flex-wrap gap-1.5" id="keywords_badgelist">
                      {trend.topKeywords.map(word => (
                        <span key={word} className="text-[9px] text-slate-400 bg-slate-950 border border-slate-800 px-2 py-0.5 rounded">
                          {word}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center bg-slate-900 border border-slate-800 rounded-2xl text-slate-400">
              <AlertCircle className="w-8 h-8 text-slate-500 mx-auto mb-2" />
              <p className="text-sm font-semibold">No se han registrado tendencias</p>
              <p className="text-xs text-slate-500 mt-1">Escribe una palabra de búsqueda en el panel lateral para iniciar el escaneo.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
