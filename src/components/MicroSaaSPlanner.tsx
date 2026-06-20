import React, { useState } from 'react';
import { 
  Cpu, Rocket, Sparkles, Check, DollarSign, ListChecks, 
  HelpCircle, Search, Percent, RefreshCw, AlertCircle
} from 'lucide-react';
import { MicroSaaS } from '../types';

interface MicroSaaSPlannerProps {
  microSaaSList: MicroSaaS[];
  onAddMicroSaaS: (idea: MicroSaaS) => void;
  onGenerateMicroSaaSAI: (painPoint: string) => Promise<void>;
  isLoading: boolean;
}

export default function MicroSaaSPlanner({
  microSaaSList,
  onAddMicroSaaS,
  onGenerateMicroSaaSAI,
  isLoading
}: MicroSaaSPlannerProps) {
  const [painPoint, setPainPoint] = useState('Los restaurantes locales en Bogotá o Monterrey pagan comisiones altas (30%) por delivery y no tienen bases de datos.');
  const [selectedPresetIdx, setSelectedPresetIdx] = useState<number | null>(null);

  const presets = [
    'Los médicos autónomos (fisioterapeutas, dentistas) pierden un 35% de agendamientos por teléfono ocupado o WhatsApp desatendido de noche.',
    'Los corredores de seguros independientes pierden horas rellenando propuestas en PDFs largos para responder a cotizaciones complejas.',
    'Las tiendas físicas de moda local carecen de un motor ágil para enviar fotos de stock filtradas rápidas vía chat móvil.'
  ];

  const handleApplyPreset = (txt: string, idx: number) => {
    setPainPoint(txt);
    setSelectedPresetIdx(idx);
  };

  const handleAIScan = async () => {
    await onGenerateMicroSaaSAI(painPoint);
  };

  return (
    <div className="space-y-8 animate-fade-in" id="micro_saas_planner_view">
      {/* Header Info */}
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-white font-display">Micro SaaS Discovery</h2>
          <p className="text-xs text-slate-400 mt-1">
            Detecta problemas locales repetitivos en LATAM y formula arquitecturas de software ligeros de alto retorno mensual
          </p>
        </div>
      </div>

      {/* Grid: Params vs Leads */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="micro_saas_core_layout">
        
        {/* Left column configurations (Grid-4) */}
        <div className="lg:col-span-4 space-y-6" id="ms_configs_col">
          <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-400" />
              <h3 className="text-xs font-bold text-white uppercase tracking-wider font-display">Sintetizar Startup</h3>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Expresa un problema repetitivo de negocio que hallas observado críticamente. La IA diseñará de inmediato un modelo sustentable de software (Micro-SaaS) amortizable.
            </p>

            <div className="space-y-3 pt-2">
              <div>
                <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1.5 font-display">Dolor del Mercado</label>
                <textarea
                  value={painPoint}
                  onChange={(e) => setPainPoint(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-xs py-2 px-3 rounded-lg h-24 outline-none text-white resize-none focus:border-emerald-500 leading-relaxed"
                  placeholder="Detalla qué dolor tiene la pyme local..."
                />
              </div>

              <button
                onClick={handleAIScan}
                disabled={isLoading}
                className="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 disabled:from-slate-800 disabled:to-slate-800 text-slate-950 disabled:text-slate-500 font-bold rounded-xl text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 mt-2"
                id="generate_micro_saas_btn"
              >
                <Rocket className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                {isLoading ? 'Sintetizando Micro-SaaS...' : 'Sintetizar Micro-SaaS'}
              </button>
            </div>
          </div>

          {/* Quick painpresets */}
          <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-3" id="presetted_pains_card">
            <h4 className="text-[10px] text-slate-400 font-bold uppercase tracking-wider font-display">Dolores de Ejemplo para Selección</h4>
            <div className="space-y-2">
              {presets.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => handleApplyPreset(preset, idx)}
                  className={`w-full bg-slate-950 hover:bg-slate-950/80 p-2.5 rounded border text-[10px] text-slate-300 text-left transition-all leading-normal ${selectedPresetIdx === idx ? 'border-emerald-500' : 'border-slate-800/80'}`}
                >
                  " {preset.substring(0, 75)}... "
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right cards layout list (Grid-8) */}
        <div className="lg:col-span-8 space-y-6" id="ms_ideas_feed_col">
          {microSaaSList.length > 0 ? (
            <div className="space-y-6" id="ms_ideas_list">
              {microSaaSList.map(ms => {
                return (
                  <div 
                    key={ms.id} 
                    className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-6 hover:border-slate-700/80 transition-all flex flex-col justify-between"
                    id={`ms_card_${ms.id}`}
                  >
                    {/* Header bar */}
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1">
                          <Cpu className="w-4 h-4 text-emerald-400" />
                          <span className="text-[9px] font-bold text-emerald-400 tracking-wider uppercase font-display">Blueprint Micro SaaS Diseñado</span>
                        </div>
                        <h4 className="text-lg font-black text-slate-100 tracking-tight leading-tight">
                          {ms.ideaName}
                        </h4>
                      </div>

                      {/* Financial estimation block */}
                      <div className="bg-slate-950 border border-slate-800 p-2.5 px-4 rounded-xl text-right shrink-0" id="ms_income_prediction">
                        <span className="block text-[9px] text-slate-400">INGRESOS OBJETIVO</span>
                        <span className="font-extrabold text-emerald-400 text-lg font-mono">${ms.revenuePotentialUSD.toLocaleString()} USD/mes</span>
                        <span className="block text-[8px] text-slate-400 mt-0.5">con 150 clientes</span>
                      </div>
                    </div>

                    {/* Problem and Solution split */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed" id="ms_problemsolution_split">
                      <div className="p-4 bg-rose-500/5 border border-rose-500/10 rounded-xl space-y-1">
                        <span className="font-bold text-rose-400 uppercase tracking-widest text-[9px] block">El Dolor Original</span>
                        <p className="text-slate-300">{ms.painPoint}</p>
                      </div>

                      <div className="p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-xl space-y-1">
                        <span className="font-bold text-emerald-400 uppercase tracking-widest text-[9px] block">Modelo de Solución</span>
                        <p className="text-slate-300">{ms.solutionDescription}</p>
                      </div>
                    </div>

                    {/* Features list vs Marketing channels selection */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-slate-800/65 text-xs text-slate-300">
                      
                      {/* Features */}
                      <div className="space-y-3" id="ms_features_pane">
                        <h5 className="font-bold uppercase tracking-wider text-slate-400 text-[10px] flex items-center gap-1.5 font-display">
                          <ListChecks className="w-4 h-4 text-emerald-400" /> Checklist MVP (Esfuerzo Bajo)
                        </h5>
                        <ul className="space-y-1" id="ms_features_list">
                          {ms.mvpFeatures.map((feat, fIdx) => (
                            <li key={fIdx} className="flex items-start gap-1.5 text-slate-300">
                              <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Marketing direction */}
                      <div className="space-y-3" id="ms_marketing_pane">
                        <h5 className="font-bold uppercase tracking-wider text-slate-400 text-[10px] flex items-center gap-1.5 font-display">
                          <Rocket className="w-4 h-4 text-emerald-400" /> Canales de Tráfico de Cierre
                        </h5>
                        <div className="space-y-1" id="ms_marketing_list">
                          {ms.marketingChannels.map((chan, cIdx) => (
                            <div key={cIdx} className="p-1 px-2.5 bg-slate-950 border border-slate-800/80 rounded flex items-center gap-1.5 font-mono text-[10px] text-slate-300">
                              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                              {chan}
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>

                    {/* pricing estimation */}
                    <div className="pt-3 border-t border-slate-800/50 flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs text-slate-400 gap-2">
                      <p>Público objetivo: <strong className="text-slate-200">{ms.targetAudience}</strong></p>
                      <div className="p-1 px-3 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-lg font-bold font-mono">
                        Precio Rec. Mensual: ${ms.recommendedPriceUSD} USD
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-12 text-center bg-slate-900 border border-slate-800 rounded-2xl text-slate-400">
              <AlertCircle className="w-8 h-8 text-slate-500 mx-auto mb-2" />
              <p className="text-sm font-semibold">No se han registrado modelos Micro SaaS</p>
              <p className="text-xs text-slate-500 mt-1">Escribe tu dolencia de mercado y presiona "Sintetizar" para poblar.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
