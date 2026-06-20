import React, { useState } from 'react';
import { 
  Award, Globe, Sparkles, Megaphone, Clipboard, Copy, 
  HelpCircle, Check, Search, Percent, RefreshCw, AlertCircle
} from 'lucide-react';
import { SaaSProgram } from '../types';

interface AffiliateHunterProps {
  affiliates: SaaSProgram[];
  onAddAffiliate: (aff: SaaSProgram) => void;
  onGenerateAffiliateAI: (keyword: string) => Promise<void>;
  isLoading: boolean;
}

export default function AffiliateHunter({
  affiliates,
  onAddAffiliate,
  onGenerateAffiliateAI,
  isLoading
}: AffiliateHunterProps) {
  const [keyword, setKeyword] = useState('Automatización / IA');
  const [activeAffId, setActiveAffId] = useState<string | null>(null);
  
  // Copy state
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleAIScan = async () => {
    await onGenerateAffiliateAI(keyword);
  };

  const triggerCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey(null);
    }, 2000);
  };

  return (
    <div className="space-y-8 animate-fade-in" id="affiliate_hunter_view">
      {/* Header Info */}
      <div className="p-6 bg-[#0D0D0D] border border-[#222] rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-xl">
        <div>
          <h2 className="text-xl font-bold text-white font-display">SaaS Affiliate Hunter</h2>
          <p className="text-xs text-[#888] mt-1">
            Detecta programas de afiliados recurrentes en CRM, chatbots y automatización B2B para crear embudos de ingresos pasivos
          </p>
        </div>
      </div>

      {/* Grid: Params vs Leads */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" id="affiliates_core_layout">
        
        {/* Left column Search parameters */}
        <div className="space-y-6" id="affiliate_search_params_col">
          <div className="p-6 bg-gradient-to-b from-[#151515] to-[#0D0D0D] border border-[#222] rounded-2xl space-y-4 shadow-xl">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500 animate-pulse" />
              <h3 className="text-xs font-bold text-white uppercase tracking-wider font-display">Buscar Programas SaaS</h3>
            </div>

            <p className="text-xs text-[#888] leading-relaxed">
              Consúltale a la IA portales de software confiables con altos coeficientes de conversión, comisiones recurrentes y cookies extendidas.
            </p>

            <div className="space-y-3 pt-2">
              <div>
                <label className="block text-[10px] text-[#888] font-bold uppercase mb-1.5 font-display">Tópico de Software</label>
                <input
                  type="text"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  className="w-full bg-[#0A0A0A] border border-[#222] text-sm py-2 px-3 focus:border-amber-500 rounded-lg outline-none text-white font-medium shadow-inner placeholder-[#444]"
                  placeholder="Por ej. ActiveCampaign o Vapi"
                />
              </div>

              <button
                onClick={handleAIScan}
                disabled={isLoading}
                className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-600 hover:brightness-110 disabled:bg-[#111] text-black disabled:text-slate-500 font-bold rounded-xl text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 mt-4 cursor-pointer"
                id="search_affiliates_btn"
              >
                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                {isLoading ? 'Rastreando Programas...' : 'Rastrear Programas'}
              </button>
            </div>
          </div>

          <div className="p-5 bg-[#0D0D0D] border border-[#222] rounded-2xl text-xs space-y-2 text-[#888] shadow-xl" id="affiliate_tips_card">
            <h4 className="font-bold text-slate-100 uppercase tracking-wider font-display">Consejo de Afiliación</h4>
            <p className="leading-relaxed">
              La afiliación SaaS B2B tiene comisiones de hasta 40% mensual recurrente. Véndelo como integrador en tus propuestas comerciales gratuitas y duplica tus ingresos mensuales sin coste de servidores.
            </p>
          </div>
        </div>

        {/* Right list elements */}
        <div className="lg:col-span-2 space-y-6 animate-fade-in" id="affiliates_feed_col">
          {affiliates.length > 0 ? (
            <div className="space-y-4" id="affiliates_items_list">
              {affiliates.map(aff => {
                const isExpanded = activeAffId === aff.id;
                return (
                  <div 
                    key={aff.id} 
                    className="p-5 bg-[#0D0D0D] border border-[#222] rounded-2xl space-y-4 shadow-xl"
                    id={`affiliate_card_${aff.id}`}
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                      <div className="space-y-1">
                        <span className="text-[9px] font-bold text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded uppercase tracking-wider">
                          {aff.niche}
                        </span>
                        
                        <h4 className="text-base font-bold text-white mt-1">
                          {aff.saasName}
                        </h4>
                        
                        <a 
                          href={aff.websiteUrl} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="text-[10px] text-[#888] hover:text-amber-500 font-mono flex items-center gap-1 transition-all"
                        >
                          <Globe className="w-3 h-3 text-amber-500" /> Web: {aff.websiteUrl}
                        </a>
                      </div>

                      <div className="flex gap-4 shrink-0 bg-[#0A0A0A] p-3 rounded-lg border border-[#222] text-right font-mono" id="aff_metrics_box">
                        <div>
                          <span className="block text-[9px] text-slate-500">COMISIÓN</span>
                          <span className="font-bold text-amber-500 text-sm flex items-center justify-end gap-0.5">
                            <Percent className="w-3.5 h-3.5 text-amber-500" /> {aff.commissionPercentage}%
                          </span>
                        </div>
                        <div className="border-l border-[#222] pl-4">
                          <span className="block text-[9px] text-slate-500">RECURRENCIA</span>
                          <span className="font-bold text-slate-100 text-xs block mt-1">{aff.recurrence}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-[#CCC] text-xs leading-relaxed">
                      {aff.description}
                    </p>

                    <div className="flex items-center justify-between pt-3 border-t border-[#222] text-xs text-[#888]">
                      <span>Conversión Estimada: <strong className="text-slate-100 font-mono">{aff.avgConversionRate}%</strong></span>
                      
                      <button
                        onClick={() => setActiveAffId(isExpanded ? null : aff.id)}
                        className="px-4 py-2 bg-[#1A1A1A] hover:bg-[#222] font-semibold text-xs border border-[#333] text-white rounded-xl transition-all flex items-center gap-1 cursor-pointer"
                        id={`toggle_promo_btn_${aff.id}`}
                      >
                        <Megaphone className="w-3.5 h-3.5 text-amber-500 animate-bounce" />
                        {isExpanded ? 'Ocultar Contenido Promocional' : 'Ver Contenido Promocional'}
                      </button>
                    </div>

                    {/* Copy templates drawer */}
                    {isExpanded && (
                      <div className="mt-4 p-5 bg-[#0A0A0A] border border-[#222] rounded-xl space-y-6 animate-fade-in" id="expanded_promo_drawer">
                        
                        <div className="p-3 bg-[#0D0D0D] border border-[#222] rounded-xl text-xs space-y-1">
                          <span className="font-semibold text-white">Enlace de afiliado:</span>
                          <div className="flex items-center justify-between bg-[#0A0A0A] p-2 rounded border border-[#222] mt-1 select-all font-mono text-[11px] text-amber-500">
                            {aff.trackingLink}
                            <button
                              onClick={() => triggerCopy(aff.trackingLink, `link-${aff.id}`)}
                              className="p-1 px-2.5 bg-[#0D0D0D] border border-[#222] hover:bg-[#111] rounded text-[9px] font-bold text-white transition-all flex items-center gap-1 select-none cursor-pointer"
                            >
                              {copiedKey === `link-${aff.id}` ? '¡Copiado!' : 'Copiar Link'}
                            </button>
                          </div>
                        </div>

                        {/* Social posts array */}
                        {aff.promotionalContent?.socialPosts?.length > 0 && (
                          <div className="space-y-4" id="social_copy_tweets">
                            <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-[#222] pb-1 font-display">Copys Persuasivos para Redes</h5>
                            {aff.promotionalContent.socialPosts.map((post, pIdx) => (
                              <div key={pIdx} className="space-y-1 text-xs">
                                <div className="flex justify-between items-center bg-[#0D0D0D] border border-[#222] p-2 rounded-t-lg px-3">
                                  <span className="text-slate-400 font-bold font-display text-[9px]">Post #{pIdx + 1}</span>
                                  <button
                                    onClick={() => triggerCopy(post, `post-${aff.id}-${pIdx}`)}
                                    className="px-2 py-0.5 bg-amber-500/10 border border-amber-500/20 text-amber-500 hover:bg-amber-500 hover:text-black text-[9px] font-bold transition-all rounded cursor-pointer"
                                  >
                                    {copiedKey === `post-${aff.id}-${pIdx}` ? '¡Copiado!' : 'Copiar Copiar'}
                                  </button>
                                </div>
                                <pre className="p-3.5 bg-[#0D0D0D] border border-[#222] rounded-b-lg font-sans text-slate-300 leading-relaxed whitespace-pre-wrap select-all focus:none">
                                  {post}
                                </pre>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Email Blast markup */}
                        {aff.promotionalContent?.emailBlast && (
                          <div className="space-y-1.5" id="email_blast_promo">
                            <div className="flex justify-between items-center bg-[#0D0D0D] border border-[#222] p-2 rounded-t-lg px-3">
                              <span className="font-bold text-slate-400 uppercase tracking-widest text-[9px] font-display">Email Blast Masivo de Venta</span>
                              <button
                                onClick={() => triggerCopy(aff.promotionalContent.emailBlast, `email-${aff.id}`)}
                                className="px-2.5 py-0.5 bg-amber-500/10 border border-amber-500/20 text-amber-500 hover:bg-amber-500 hover:text-black text-[9px] font-bold transition-all rounded cursor-pointer"
                              >
                                {copiedKey === `email-${aff.id}` ? '¡Copiado!' : 'Copiar E-mail'}
                              </button>
                            </div>
                            <pre className="p-4 bg-[#0D0D0D] border border-[#222] rounded-b-lg font-mono text-[11px] whitespace-pre-wrap select-all leading-relaxed max-h-56 overflow-y-auto">
                                {aff.promotionalContent.emailBlast}
                            </pre>
                          </div>
                        )}

                      </div>
                    )}

                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-12 text-center bg-[#0D0D0D] border border-[#222] rounded-2xl text-[#888] shadow-inner">
              <AlertCircle className="w-8 h-8 text-slate-600 mx-auto mb-2" />
              <p className="text-sm font-semibold">No se han registrado programas de afiliados</p>
              <p className="text-xs text-[#555] mt-1">
                Escribe un concepto de software en el panel y presiona "Rastrear" para que la IA proponga afiliaciones.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
