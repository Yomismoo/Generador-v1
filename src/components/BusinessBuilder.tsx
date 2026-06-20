import React, { useState } from 'react';
import { 
  FileCode, Layers, Sparkles, Code2, Play, Download, 
  BookOpen, HelpCircle, Check, AlertCircle, Copy, Laptop, RefreshCw
} from 'lucide-react';
import { BusinessBuilderArtifact, Lead } from '../types';

interface BusinessBuilderProps {
  leads: Lead[];
  onGenerateBusinessAsset: (type: 'landing_page' | 'blog_post' | 'lead_magnet' | 'ebook' | 'one_page_site', nicheOrTopic: string, leadName?: string) => Promise<BusinessBuilderArtifact | null>;
  isLoading: boolean;
}

export default function BusinessBuilder({
  leads,
  onGenerateBusinessAsset,
  isLoading
}: BusinessBuilderProps) {
  const [assetType, setAssetType] = useState<'landing_page' | 'blog_post' | 'lead_magnet' | 'ebook' | 'one_page_site'>('landing_page');
  const [nicheTopic, setNicheTopic] = useState('Servicio de Automatización de Citas Médicas');
  const [selectedLeadId, setSelectedLeadId] = useState('');

  // Built Asset
  const [currentAsset, setCurrentAsset] = useState<BusinessBuilderArtifact | null>(null);
  
  // UI Tabs inside asset previewer
  const [viewTab, setViewTab] = useState<'preview' | 'code'>('preview');
  const [copied, setCopied] = useState(false);

  // Suggested values
  const suggestions = [
    { title: 'Landing para Clínicas Dentales', type: 'landing_page', topic: 'Agente Dental AI de Reservas Clínicas' },
    { title: 'Ebook sobre Automatizaciones Pymes', type: 'ebook', topic: '10 Automatizaciones Críticas para salvar Horas en LATAM' },
    { title: 'Landing para Gestión Inmobiliaria', type: 'one_page_site', topic: 'Prospección Inmobiliaria 100% en Piloto Automático' },
  ];

  const handleApplySuggestion = (sug: any) => {
    setAssetType(sug.type as any);
    setNicheTopic(sug.topic);
  };

  const handleGenerate = async () => {
    const associatedLead = leads.find(l => l.id === selectedLeadId);
    const asset = await onGenerateBusinessAsset(
      assetType,
      nicheTopic,
      associatedLead?.businessName
    );
    if (asset) {
      setCurrentAsset(asset);
      setViewTab('preview');
    }
  };

  const triggerCopy = () => {
    if (!currentAsset) return;
    navigator.clipboard.writeText(currentAsset.contentHtml || currentAsset.markdownContent || '');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 animate-fade-in" id="business_builder_view">
      {/* Upper Panel */}
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-white font-display">AI Business Builder</h2>
          <p className="text-xs text-slate-400 mt-1">
            Produce al instante páginas de aterrizaje en HTML, blogs, ebooks y descargables de alta fidelidad listos para publicar
          </p>
        </div>
      </div>

      {/* Grid: Inputs vs Asset generator controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="builder_core_layout">
        
        {/* Left Control Column (Grid-4) */}
        <div className="lg:col-span-4 space-y-6" id="builder_controls_col">
          <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-400" />
              <h3 className="text-xs font-bold text-white uppercase tracking-wider font-display">Maquetación Inteligente</h3>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Escoge el tipo de activo corporativo, asocialo a un cliente calificado para inyectar su nombre en los textos o escribe un tema particular.
            </p>

            <div className="space-y-3 pt-2">
              <div>
                <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1.5 font-display">Estructura del Activo</label>
                <select
                  value={assetType}
                  onChange={(e: any) => setAssetType(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-xs py-2 px-3 text-white rounded-lg outline-none focus:border-emerald-500 cursor-pointer"
                >
                  <option value="landing_page">Landing Page HTML/Tailwind</option>
                  <option value="one_page_site">Sitio Web de Una Página (One-Page)</option>
                  <option value="ebook">Ebook Persuasivo en Capítulos</option>
                  <option value="lead_magnet">Lead Magnet descargable corporativo</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1.5 font-display">Asociar a un Lead captado (Opcional)</label>
                <select
                  value={selectedLeadId}
                  onChange={(e) => setSelectedLeadId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-xs py-2 px-3 text-white rounded-lg outline-none focus:border-emerald-500 cursor-pointer"
                >
                  <option value="">Ninguno / No asociar pyme</option>
                  {leads.map(lead => (
                    <option key={lead.id} value={lead.id}>{lead.businessName} ({lead.country})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1.5 font-display">Tema / Especialidad Técnica</label>
                <input
                  type="text"
                  value={nicheTopic}
                  onChange={(e) => setNicheTopic(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-xs py-2 px-3 focus:border-emerald-500 rounded-lg outline-none text-white font-medium"
                  placeholder="Por ej. Bot conversacional"
                />
              </div>

              <button
                onClick={handleGenerate}
                disabled={isLoading}
                className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-800 text-slate-950 disabled:text-slate-500 font-bold rounded-xl text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 mt-4"
                id="generate_asset_code_btn"
              >
                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                {isLoading ? 'Construyendo Activo...' : 'Generar Activo AI'}
              </button>
            </div>
          </div>

          {/* Quick presets tags */}
          <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-3" id="suggested_presets_card">
            <h4 className="text-[10px] text-slate-400 font-bold uppercase tracking-wider font-display">Presintonías Rápidas</h4>
            <div className="space-y-2">
              {suggestions.map((sug, idx) => (
                <button
                  key={idx}
                  onClick={() => handleApplySuggestion(sug)}
                  className="w-full flex justify-between items-center bg-slate-950 hover:bg-slate-950/80 p-2 rounded border border-slate-800/60 hover:border-emerald-800 text-[10px] text-slate-300 text-left transition-all"
                >
                  <span className="font-semibold">{sug.title}</span>
                  <Laptop className="w-3.5 h-3.5 text-emerald-400 ml-2" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Preview Panel (Grid-8) */}
        <div className="lg:col-span-8 flex flex-col space-y-4" id="asset_preview_col">
          
          {currentAsset ? (
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col space-y-4 h-[580px]" id="asset_display_container">
              {/* Asset controls header */}
              <div className="flex justify-between items-center pb-2 border-b border-slate-800/80">
                <div className="space-y-0.5">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider font-display flex items-center gap-2">
                    <Laptop className="w-4 h-4 text-emerald-400" /> Vista Previa: {currentAsset.title}
                  </h4>
                  <p className="text-[10px] text-emerald-400">Entrega inmediata • Estado: Producción listo para publicación</p>
                </div>

                {/* View Tabs toggles */}
                <div className="flex gap-1.5">
                  <button
                    onClick={() => setViewTab('preview')}
                    className={`px-3 py-1 text-[10px] font-bold rounded-lg transition-all ${viewTab === 'preview' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-950 text-slate-400'}`}
                  >
                    Demostración
                  </button>
                  <button
                    onClick={() => setViewTab('code')}
                    className={`px-3 py-1 text-[10px] font-bold rounded-lg transition-all ${viewTab === 'code' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-950 text-slate-400'}`}
                  >
                    Código Fuente
                  </button>
                  <button
                    onClick={triggerCopy}
                    className="p-1 px-2.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 text-white rounded-lg text-[10px] font-bold transition-all flex items-center gap-1"
                    title="Copiar todo"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    Copiar
                  </button>
                </div>
              </div>

              {/* View Panel Content */}
              <div className="flex-1 rounded-xl overflow-hidden bg-slate-950 border border-slate-800 h-96 relative">
                {viewTab === 'preview' ? (
                  currentAsset.type === 'ebook' || currentAsset.type === 'lead_magnet' ? (
                    <div className="p-6 h-full overflow-y-auto text-xs text-slate-200 space-y-6" id="ebook_reading_pane">
                      <div className="p-4 bg-gradient-to-r from-teal-900/30 to-slate-900 border border-teal-800/30 rounded-lg space-y-1.5 text-center">
                        <BookOpen className="w-8 h-8 text-teal-400 mx-auto mb-1" />
                        <h3 className="text-sm font-bold text-white uppercase tracking-wider">{currentAsset.title}</h3>
                        <p className="text-[11px] text-teal-400 font-mono">Maquetación eBook Auto-Generada por AI</p>
                      </div>

                      {/* Ebook pages loop */}
                      {currentAsset.ebookPages?.map((page, idx) => (
                        <div key={idx} className="space-y-2 bg-slate-900/60 p-4 border border-slate-800/80 rounded-lg">
                          <h4 className="font-bold text-slate-100 text-[13px] border-b border-slate-800 pb-1 flex items-center gap-1">
                            <span className="text-emerald-400 font-mono">0{idx + 1}.</span> {page.title}
                          </h4>
                          <p className="text-[11px] text-slate-300 leading-relaxed font-sans">{page.content}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    // Asset Iframe container
                    <iframe
                      data-id="asset_iframe"
                      srcDoc={currentAsset.contentHtml}
                      title="Asset preview rendering"
                      className="w-full h-full border-0 bg-white"
                      referrerPolicy="no-referrer"
                    />
                  )
                ) : (
                  // Source code block view
                  <textarea
                    readOnly
                    value={currentAsset.contentHtml || currentAsset.markdownContent || ''}
                    className="w-full h-full p-4 bg-slate-950 text-slate-300 font-mono text-[11px] leading-relaxed resize-none outline-none overflow-auto select-all"
                  />
                )}
              </div>
            </div>
          ) : (
            <div className="flex-1 border border-slate-800 bg-slate-900/40 rounded-2xl flex flex-col items-center justify-center p-12 text-center text-slate-500 min-h-[460px]">
              <FileCode className="w-12 h-12 text-slate-700 mb-2" />
              <p className="text-sm font-bold text-slate-400 font-display">Visualizador de Activos AI Vacío</p>
              <p className="text-xs text-slate-500 mt-1 max-w-sm">
                Selecciona los parámetros y presiona "Generar Activo" para ver la renderización HTML de tu Landing Page o capítulos de ebook lista para publicar.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
