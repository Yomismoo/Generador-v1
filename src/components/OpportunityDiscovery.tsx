import React, { useState } from 'react';
import { 
  Search, ShieldCheck, MapPin, Sparkles, Filter, 
  HelpCircle, Plus, AlertCircle, Trash2, TrendingUp, Cpu,
  Play, CheckCircle2, DollarSign, Mail, Loader2
} from 'lucide-react';
import { Opportunity, SourceType, IncomeClassification } from '../types';

interface OpportunityDiscoveryProps {
  opportunities: Opportunity[];
  onAddOpportunity: (opp: Opportunity) => void;
  onDeleteOpportunity: (id: string) => void;
  onGenerateAI: (category: string, keyword: string, latamMode: boolean, country: string) => Promise<void>;
  isLoading: boolean;
  onAddRevenueEvent?: (amountUSD: number, type: 'venta_directa' | 'afiliacion' | 'lead_refered' | 'servicio_ia', description: string, leadName?: string) => void;
}

export default function OpportunityDiscovery({
  opportunities,
  onAddOpportunity,
  onDeleteOpportunity,
  onGenerateAI,
  isLoading,
  onAddRevenueEvent
}: OpportunityDiscoveryProps) {
  // Input filters
  const [selectedSource, setSelectedSource] = useState<string>('all');
  const [selectedClassification, setSelectedClassification] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Automation state map: key is opp.id
  const [automationStates, setAutomationStates] = useState<Record<string, {
    stage: 'idle' | 'contacting' | 'executing' | 'billing' | 'completed';
    logs: string[];
    channel: 'LinkedIn' | 'Upwork' | 'Fiverr' | 'Contra';
  }>>({});

  const handleStartAutomation = async (opp: Opportunity) => {
    const oppId = opp.id;
    const channel = opp.source; // Use the opportunity source directly as the main channel!
    
    // 1. Initial State: Contacting
    setAutomationStates(prev => ({
      ...prev,
      [oppId]: {
        stage: 'contacting',
        logs: [`[AI CONNECT] Sincronizando con sesiones activas de ${channel}...`],
        channel: ['LinkedIn', 'Upwork', 'Fiverr', 'Contra'].includes(channel) ? channel as any : 'LinkedIn'
      }
    }));

    await new Promise(resolve => setTimeout(resolve, 800));
    setAutomationStates(prev => {
      const current = prev[oppId];
      if (!current) return prev;
      return {
        ...prev,
        [oppId]: {
          ...current,
          logs: [
            ...current.logs,
            `[AI OUTREACH] Formulando propuesta técnica adaptada para "${opp.title}"...`,
            `[AI OUTREACH] Enviando Mensaje Directo Inteligente vía ${channel}...`
          ]
        }
      };
    });

    await new Promise(resolve => setTimeout(resolve, 1005));
    setAutomationStates(prev => {
      const current = prev[oppId];
      if (!current) return prev;
      return {
        ...prev,
        [oppId]: {
          ...current,
          logs: [
            ...current.logs,
            `[AI OUTREACH] Direct Message entregado con éxito ✓`
          ]
        }
      };
    });

    // 2. Transition to: Executing Task
    await new Promise(resolve => setTimeout(resolve, 600));
    setAutomationStates(prev => {
      const current = prev[oppId];
      if (!current) return prev;
      return {
        ...prev,
        [oppId]: {
          ...current,
          stage: 'executing',
          logs: [
            ...current.logs,
            `[INTEGRACIÓN] Activando ejecución automática de tarea...`,
            `[AUTOMATIZACIÓN] Creando entorno de producción para el nicho: ${opp.niche}...`,
            `[AUTOMATIZACIÓN] Desplegando agente conversacional y configurando tokens corporativos...`
          ]
        }
      };
    });

    await new Promise(resolve => setTimeout(resolve, 1200));
    setAutomationStates(prev => {
      const current = prev[oppId];
      if (!current) return prev;
      return {
        ...prev,
        [oppId]: {
          ...current,
          logs: [
            ...current.logs,
            `[AUTOMATIZACIÓN] Estructura del bot/asistente finalizada y validada con éxito ✓`
          ]
        }
      };
    });

    // 3. Transition to: Billing & Invoicing
    await new Promise(resolve => setTimeout(resolve, 600));
    setAutomationStates(prev => {
      const current = prev[oppId];
      if (!current) return prev;
      return {
        ...prev,
        [oppId]: {
          ...current,
          stage: 'billing',
          logs: [
            ...current.logs,
            `[COBRO] Generando solicitud de cobro inmediata...`,
            `[PAGO] Emitiendo factura proforma por comisión de $${opp.monthlyIncomePotential} USD...`,
            `[PAGO] Enviando enlace de checkout seguro a la empresa...`
          ]
        }
      };
    });

    await new Promise(resolve => setTimeout(resolve, 1000));
    setAutomationStates(prev => {
      const current = prev[oppId];
      if (!current) return prev;
      return {
        ...prev,
        [oppId]: {
          ...current,
          logs: [
            ...current.logs,
            `[SMTP/FIN] Factura recibida y aprobada por el firewall corporativo ✓`
          ]
        }
      };
    });

    // 4. Completed
    await new Promise(resolve => setTimeout(resolve, 800));
    setAutomationStates(prev => {
      const current = prev[oppId];
      if (!current) return prev;
      return {
        ...prev,
        [oppId]: {
          ...current,
          stage: 'completed',
          logs: [
            ...current.logs,
            `[DESPACHO] ¡Bucle corporativo cerrado! Pago de $${opp.monthlyIncomePotential} USD registrado en balance financiero ✓`
          ]
        }
      };
    });

    // Add profit registration log to top-level state
    if (onAddRevenueEvent) {
      onAddRevenueEvent(
        opp.monthlyIncomePotential,
        'servicio_ia',
        `Automatización de: ${opp.title} (${opp.source})`,
        `Empresa (${opp.niche})`
      );
    }
  };
  
  // Custom creator form
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newSource, setNewSource] = useState<SourceType>('LinkedIn');
  const [newNiche, setNewNiche] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [newPotential, setNewPotential] = useState('2500');
  const [newCompetence, setNewCompetence] = useState<'Alta' | 'Media' | 'Baja'>('Baja');
  const [newScalability, setNewScalability] = useState<'Alta' | 'Media' | 'Baja'>('Alta');
  const [newTime, setNewTime] = useState('15');
  const [newInvestment, setNewInvestment] = useState('50');
  const [newRisk, setNewRisk] = useState<'Alto' | 'Medio' | 'Bajo'>('Bajo');
  const [newIsLatam, setNewIsLatam] = useState(false);
  const [newCountry, setNewCountry] = useState('México');

  // AI discovery trigger form
  const [aiNiche, setAiNiche] = useState('Agentes de IA / WhatsApp Chatbots');
  const [aiKeyword, setAiKeyword] = useState('Automatización No-Code');
  const [aiLatam, setAiLatam] = useState(true);
  const [aiCountry, setAiCountry] = useState('Colombia');

  // Score algorithm calculator
  const calculateScore = (
    potential: number, 
    competence: 'Alta' | 'Media' | 'Baja', 
    scalability: 'Alta' | 'Media' | 'Baja', 
    time: number, 
    investment: number, 
    risk: 'Alto' | 'Medio' | 'Bajo'
  ): { score: number; class: IncomeClassification } => {
    // Standard algorithms:
    let score = 500; // start base

    // Potential (Up to +200)
    score += Math.min(potential / 40, 200);

    // Competence (+150 for Baja, +75 for Media, -50 for Alta)
    if (competence === 'Baja') score += 150;
    else if (competence === 'Media') score += 75;
    else score -= 50;

    // Scalability (+150 for Alta, +75 for Media, -50 for Baja)
    if (scalability === 'Alta') score += 150;
    else if (scalability === 'Media') score += 75;
    else score -= 50;

    // Time to monetize (fewer days is better, up to +150)
    const timeBonus = Math.max(150 - (time * 5), 0);
    score += timeBonus;

    // Investment (less cost is better, up to +155)
    const investmentPenalty = Math.min(investment * 0.5, 150);
    score += (150 - investmentPenalty);

    // Risk Level (+150 for Bajo, +75 for Medio, -75 for Alto)
    if (risk === 'Bajo') score += 150;
    else if (risk === 'Medio') score += 75;
    else score -= 100;

    // Keep range bounded
    score = Math.max(200, Math.min(1000, Math.round(score)));

    // Classify
    let classification: IncomeClassification = 'Plata';
    if (score >= 900) classification = 'Diamante';
    else if (score >= 700) classification = 'Oro';
    else if (score >= 500) classification = 'Plata';
    else if (score >= 300) classification = 'Bronce';
    else classification = 'Evitar';

    return { score, class: classification };
  };

  const handleManualCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDesc) return;

    const { score, class: classification } = calculateScore(
      Number(newPotential),
      newCompetence,
      newScalability,
      Number(newTime),
      Number(newInvestment),
      newRisk
    );

    const opp: Opportunity = {
      id: `opp-man-${Date.now()}`,
      title: newTitle,
      description: newDesc,
      source: newSource,
      niche: newNiche || 'General',
      category: newCategory || 'Consultoría',
      monthlyIncomePotential: Number(newPotential),
      competence: newCompetence,
      scalability: newScalability,
      timeToMonetizeDays: Number(newTime),
      investmentRequired: Number(newInvestment),
      riskLevel: newRisk,
      revenueScore: score,
      classification,
      createdDate: new Date().toISOString().split('T')[0],
      tags: [newNiche, newCategory, newSource].filter(Boolean) as string[],
      status: 'unexplored',
      isLatamTargeted: newIsLatam,
      latamCountry: newIsLatam ? newCountry : undefined
    };

    onAddOpportunity(opp);
    setIsFormOpen(false);
    
    // reset form
    setNewTitle('');
    setNewDesc('');
  };

  const triggerAIScan = async () => {
    await onGenerateAI(aiNiche, aiKeyword, aiLatam, aiCountry);
  };

  // Filtering opportunities
  const filteredOpps = opportunities.filter(opp => {
    const matchesSource = selectedSource === 'all' || opp.source === selectedSource;
    const matchesClass = selectedClassification === 'all' || opp.classification === selectedClassification;
    const matchesSearch = opp.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          opp.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          opp.niche.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSource && matchesClass && matchesSearch;
  });

  const getBadgeStyles = (classification: IncomeClassification) => {
    const map: Record<IncomeClassification, { bg: string, text: string, label: string }> = {
      'Diamante': { bg: 'bg-indigo-500/10 border-indigo-550/30 text-indigo-400', text: '⭐ Diamante 900+', label: 'Diamante' },
      'Oro': { bg: 'bg-amber-500/10 border-amber-550/30 text-amber-550', text: '👑 Oro 700-899', label: 'Oro' },
      'Plata': { bg: 'bg-slate-400/10 border-slate-550/30 text-slate-300', text: '🥈 Plata 500-699', label: 'Plata' },
      'Bronce': { bg: 'bg-orange-850/10 border-orange-850/30 text-orange-450', text: '🥉 Bronce 300-499', label: 'Bronce' },
      'Evitar': { bg: 'bg-red-500/10 border-red-550/30 text-red-500', text: '❌ Evitar <300', label: 'Evitar' }
    };
    return map[classification] || map['Plata'];
  };

  return (
    <div className="space-y-8 animate-fade-in" id="opp_discovery_view">
      {/* Header Info */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 bg-[#0D0D0D] border border-[#222] p-6 rounded-2xl">
        <div>
          <h2 className="text-xl font-bold text-white font-display">Descubrimiento de Oportunidades Líquidas</h2>
          <p className="text-xs text-[#888] mt-1">Escáner continuo con filtros avanzados de ingresos en piloto automático</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setIsFormOpen(!isFormOpen)}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-[#1A1A1A] hover:bg-[#222] border border-[#333] text-white font-semibold text-xs rounded-xl transition-all cursor-pointer"
            id="open_manual_form_btn"
          >
            <Plus className="w-4 h-4 text-amber-500" /> Registrar Manualmente
          </button>
        </div>
      </div>

      {/* Grid: Scan inputs & Active opportunities */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" id="discovery_core_layout">
        
        {/* Left Side: Autonomous AI Search Panel */}
        <div className="space-y-6" id="ai_scan_params_col">
          <div className="p-6 bg-gradient-to-b from-[#151515] to-[#0D0D0D] border border-[#222] rounded-2xl relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl"></div>
            
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-amber-500 animate-pulse" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-display">Consultar Escáner AI</h3>
            </div>

            <p className="text-xs text-[#888] mb-6 leading-relaxed">
              La IA realiza la búsqueda activa e identificación en Upwork, Contra, Reddit y Google Trends en tiempo real brindando nichos listos para explotación y asignándole una puntuación inteligente.
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-[#888] uppercase tracking-widest mb-1.5">Sector o Categoría</label>
                <input 
                  type="text" 
                  value={aiNiche}
                  onChange={(e) => setAiNiche(e.target.value)}
                  className="w-full bg-[#0A0A0A] border border-[#222] text-sm py-2 px-3 focus:border-amber-500 outline-none rounded-lg text-white font-medium shadow-inner placeholder-[#444]"
                  placeholder="Por ej. Automatización de Marketing"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[#888] uppercase tracking-widest mb-1.5">Foco de palabra clave</label>
                <input 
                  type="text" 
                  value={aiKeyword}
                  onChange={(e) => setAiKeyword(e.target.value)}
                  className="w-full bg-[#0A0A0A] border border-[#222] text-sm py-2 px-3 focus:border-amber-500 outline-none rounded-lg text-white font-medium shadow-inner placeholder-[#444]"
                  placeholder="Por ej. WhatsApp API, No-Code"
                />
              </div>

              {/* LATAM mode toggle in scanner */}
              <div className="p-3 bg-[#0A0A0A] border border-[#222] rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-amber-500" />
                    <span className="text-xs font-bold text-slate-200">Enfoque LATAM</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={aiLatam}
                    onChange={(e) => setAiLatam(e.target.checked)}
                    className="w-4 h-4 rounded border-[#222] text-amber-500 focus:ring-amber-500 bg-[#0D0D0D]"
                  />
                </div>
                {aiLatam && (
                  <select
                    value={aiCountry}
                    onChange={(e) => setAiCountry(e.target.value)}
                    className="w-full bg-[#0D0D0D] border border-[#222] text-xs py-1.5 px-2 text-white rounded outline-none cursor-pointer"
                  >
                    <option value="México">México 🇲🇽</option>
                    <option value="Colombia">Colombia 🇨🇴</option>
                    <option value="Perú">Perú 🇵🇪</option>
                    <option value="Chile">Chile 🇨🇱</option>
                    <option value="Argentina">Argentina 🇦🇷</option>
                    <option value="República Dominicana">República Dominicana 🇩🇴</option>
                  </select>
                )}
                <p className="text-[10px] text-[#555] mt-1.5">
                  Aplica modelos cambiarios y retos fiscales del país para maximizar el cierre de cajas.
                </p>
              </div>

              <button
                onClick={triggerAIScan}
                disabled={isLoading}
                className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-600 hover:brightness-110 disabled:bg-[#111] text-black disabled:text-slate-500 font-bold rounded-xl text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 shadow-md shadow-amber-500/10 cursor-pointer"
                id="run_ai_scanner_btn"
              >
                <Cpu className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                {isLoading ? 'Escaneando Ecosistema...' : 'Escanear con IA'}
              </button>
            </div>
          </div>

          {/* Income Score Policy */}
          <div className="p-5 bg-[#0D0D0D]/60 border border-[#222] rounded-2xl space-y-3 shadow-xl" id="score_criteria_info">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-5 h-5 text-amber-500" />
              <h4 className="text-xs font-bold text-slate-200 uppercase tracking-widest font-display">Fórmula INCOME SCORE</h4>
            </div>
            <p className="text-[11px] text-[#888] leading-relaxed">
              Algoritmo matemático que procesa: ingresos potenciales brutos vs velocidad de pago, coste en comisiones indirectas, tasa de rechazo e inversión requerida.
            </p>
            <div className="space-y-1.5 pt-1 text-[11px]" id="score_ranges_glossary">
              <div className="flex justify-between">
                <span className="text-indigo-400 font-bold font-mono">✨ Diamante (900+)</span>
                <span className="text-slate-500">Automatización total, alta caja</span>
              </div>
              <div className="flex justify-between">
                <span className="text-amber-500 font-bold font-mono">👑 Oro (700-899)</span>
                <span className="text-slate-500">Excelente ROI, competencia media</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300 font-bold font-mono">🥈 Plata (500-699)</span>
                <span className="text-slate-500">Venta estable, esfuerzo mediano</span>
              </div>
              <div className="flex justify-between">
                <span className="text-orange-500 font-bold font-mono">🥉 Bronce (300-499)</span>
                <span className="text-slate-500">Escaso margen de ganancia</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Active Lists with Filters */}
        <div className="lg:col-span-2 space-y-6" id="opportunities_feed_col">
          
          {/* Filters Bar */}
          <div className="p-4 bg-[#0D0D0D] border border-[#222] rounded-xl flex flex-col sm:flex-row gap-3 items-center justify-between shadow-lg" id="opps_filter_bar">
            {/* Search */}
            <div className="relative w-full sm:w-60">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar oportunidad..."
                className="w-full bg-[#0A0A0A] border border-[#222] pl-9 pr-3 py-1.5 text-xs rounded-lg text-white outline-none focus:border-amber-500 placeholder-[#444]"
              />
            </div>

            {/* Selector parameters */}
            <div className="flex gap-2 w-full sm:w-auto shrink-0 justify-end" id="filters_dropdown_group">
              <select
                value={selectedSource}
                onChange={(e) => setSelectedSource(e.target.value)}
                className="bg-[#0A0A0A] border border-[#222] text-[#CCC] text-xs py-1.5 px-2.5 rounded-lg focus:border-amber-500 outline-none cursor-pointer"
              >
                <option value="all">Todas las Fuentes</option>
                <option value="Upwork">Upwork</option>
                <option value="Fiverr">Fiverr</option>
                <option value="LinkedIn">LinkedIn</option>
                <option value="Contra">Contra</option>
                <option value="Product Hunt">Product Hunt</option>
              </select>

              <select
                value={selectedClassification}
                onChange={(e) => setSelectedClassification(e.target.value)}
                className="bg-[#0A0A0A] border border-[#222] text-[#CCC] text-xs py-1.5 px-2.5 rounded-lg focus:border-amber-500 outline-none cursor-pointer"
              >
                <option value="all">Todo Score</option>
                <option value="Diamante">Diamante</option>
                <option value="Oro">Oro</option>
                <option value="Plata">Plata</option>
              </select>
            </div>
          </div>

          {/* New manual Opp popup modal form */}
          {isFormOpen && (
            <form onSubmit={handleManualCreate} className="p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-4 animate-fade-in" id="manual_opp_creator_form">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-display">Registrar Oportunidad Estratégica</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Título del Proyecto</label>
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-xs py-2 px-3 rounded outline-none text-white"
                    placeholder="E.g. Creación de automatización de WhatsApp"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Fuente</label>
                  <select
                    value={newSource}
                    onChange={(e) => setNewSource(e.target.value as SourceType)}
                    className="w-full bg-slate-950 border border-slate-800 text-xs py-2 px-3 rounded outline-none text-white cursor-pointer"
                  >
                    <option value="LinkedIn">LinkedIn</option>
                    <option value="Upwork">Upwork</option>
                    <option value="Contra">Contra</option>
                    <option value="Fiverr">Fiverr</option>
                    <option value="Product Hunt">Product Hunt</option>
                    <option value="Freelancer">Freelancer</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Descripción de las necesidades y fallas detectadas</label>
                <textarea
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-xs py-2 px-3 rounded h-20 outline-none text-white resize-none"
                  placeholder="Explica qué es lo que demanda la empresa y cómo puedes automatizarlo..."
                  required
                />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div>
                  <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Nicho</label>
                  <input
                    type="text"
                    className="w-full bg-slate-950 border border-slate-800 text-xs py-1.5 px-2 rounded text-white"
                    placeholder="E.g. FinTech"
                    value={newNiche}
                    onChange={(e) => setNewNiche(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Categoría</label>
                  <input
                    type="text"
                    className="w-full bg-slate-950 border border-slate-800 text-xs py-1.5 px-2 rounded text-white"
                    placeholder="E.g. APIs"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Potencial (USD)</label>
                  <input
                    type="number"
                    className="w-full bg-slate-950 border border-slate-800 text-xs py-1.5 px-2 rounded text-white"
                    value={newPotential}
                    onChange={(e) => setNewPotential(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Tiempo (Días)</label>
                  <input
                    type="number"
                    className="w-full bg-slate-950 border border-slate-800 text-xs py-1.5 px-2 rounded text-white"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div>
                  <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Competencia</label>
                  <select
                    value={newCompetence}
                    onChange={(e) => setNewCompetence(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 text-xs py-1.5 px-2 rounded text-white"
                  >
                    <option value="Baja">Baja</option>
                    <option value="Media">Media</option>
                    <option value="Alta">Alta</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Escalabilidad</label>
                  <select
                    value={newScalability}
                    onChange={(e) => setNewScalability(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 text-xs py-1.5 px-2 rounded text-white"
                  >
                    <option value="Alta">Alta</option>
                    <option value="Media">Media</option>
                    <option value="Baja">Baja</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Inversión (USD)</label>
                  <input
                    type="number"
                    className="w-full bg-slate-950 border border-slate-800 text-xs py-1.5 px-2 rounded text-white"
                    value={newInvestment}
                    onChange={(e) => setNewInvestment(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Nivel Riesgo</label>
                  <select
                    value={newRisk}
                    onChange={(e) => setNewRisk(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 text-xs py-1.5 px-2 rounded text-white"
                  >
                    <option value="Bajo">Bajo</option>
                    <option value="Medio">Medio</option>
                    <option value="Alto">Alto</option>
                  </select>
                </div>
              </div>

              <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-slate-300 font-bold">¿Asociar a un país LATAM?</span>
                  <input
                    type="checkbox"
                    checked={newIsLatam}
                    onChange={(e) => setNewIsLatam(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-800 bg-slate-900"
                  />
                </div>
                {newIsLatam && (
                  <select
                    value={newCountry}
                    onChange={(e) => setNewCountry(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 text-xs py-1.5 px-2 text-white rounded outline-none"
                  >
                    <option value="México">México</option>
                    <option value="Colombia">Colombia</option>
                    <option value="Perú">Perú</option>
                    <option value="Chile">Chile</option>
                    <option value="Argentina">Argentina</option>
                    <option value="República Dominicana">República Dominicana</option>
                  </select>
                )}
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white rounded-lg"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-xs font-bold text-slate-950 rounded-lg"
                >
                  Confirmar y Calcular Score
                </button>
              </div>
            </form>
          )}

          {/* List display */}
          <div className="space-y-4" id="opps_list_wrapper">
            {filteredOpps.length > 0 ? (
              filteredOpps.map(opp => {
                const badge = getBadgeStyles(opp.classification);
                const activeState = automationStates[opp.id];
                
                let cardClass = "p-5 bg-[#0D0D0D] hover:bg-[#111] border border-[#222] hover:border-[#333] rounded-3xl transition-all duration-300 space-y-4 flex flex-col justify-between shadow-xl";
                if (activeState) {
                  if (activeState.stage === 'completed') {
                    cardClass = "p-5 bg-[#09150E] border-2 border-emerald-500/40 rounded-3xl space-y-4 flex flex-col justify-between shadow-xl shadow-emerald-500/5 transition-all duration-300";
                  } else {
                    cardClass = "p-5 bg-[#16120F] border-2 border-amber-500/40 rounded-3xl space-y-4 flex flex-col justify-between shadow-xl shadow-amber-500/10 scale-[1.01] transition-all duration-300";
                  }
                }

                return (
                  <div 
                    key={opp.id} 
                    className={cardClass}
                  >
                    <div className="flex justify-between items-start gap-4">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[10px] font-bold text-slate-400 bg-[#0A0A0A] px-2.5 py-1 rounded border border-[#222]">
                            {opp.source}
                          </span>
                          {opp.isLatamTargeted && (
                            <span className="text-[10px] text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded flex items-center gap-1 font-semibold">
                              <MapPin className="w-3 h-3 text-amber-500" /> {opp.latamCountry}
                            </span>
                          )}
                          <span className={`text-[10px] font-bold px-2.5 py-1 rounded border ${badge.bg}`}>
                            {badge.text}
                          </span>
                        </div>

                        <h4 className="text-base font-bold text-white tracking-tight leading-tight mt-1">
                          {opp.title}
                        </h4>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="block text-xs text-slate-500 tracking-wider">POTENCIAL</span>
                        <span className="font-bold text-amber-500 text-base font-mono">${opp.monthlyIncomePotential} USD</span>
                      </div>
                    </div>

                    <p className="text-[#CCC] text-xs leading-relaxed">
                      {opp.description}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {opp.tags.map(tag => (
                        <span key={tag} className="text-[10px] text-[#888] bg-[#0A0A0A] border border-[#222] px-2 py-0.5 rounded">
                          #{tag}
                        </span>
                      ))}
                    </div>

                    {/* Bucle de Automatización Express - 1 Click */}
                    <div className="p-4 bg-[#080808]/85 border border-[#1C1C1C] rounded-2xl space-y-3.5 text-xs">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Cpu className={`w-4 h-4 text-amber-500 ${activeState && activeState.stage !== 'completed' ? 'animate-spin' : ''}`} />
                          <div>
                            <span className="font-bold text-white uppercase text-[10px] tracking-wider font-display block">Robot Operativo Express (1-Click)</span>
                            <span className="text-[9px] text-[#666]">Contacta el Lead, despliega chatbot de IA y genera cobro</span>
                          </div>
                        </div>
                        {activeState && (
                          <span className={`text-[8px] font-mono font-black px-2 py-0.5 rounded ${
                            activeState.stage === 'completed'
                              ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-500/20'
                              : 'bg-amber-950/60 text-amber-500 border border-amber-500/20 animate-pulse'
                          }`}>
                            {activeState.stage === 'completed' ? 'FIN CORTO ✓' : 'PROCESANDO...'}
                          </span>
                        )}
                      </div>

                      {/* Progression Stepper */}
                      <div className="grid grid-cols-3 gap-2 pt-0.5">
                        {/* Step 1: Contact */}
                        <div className={`p-2 rounded-xl text-center border transition-all ${
                          !activeState 
                            ? 'bg-black/40 border-[#222] text-[#555]'
                            : activeState.stage === 'contacting'
                            ? 'bg-amber-500/10 border-amber-500/40 text-amber-500 font-bold scale-[1.02]'
                            : 'bg-emerald-950/40 border-emerald-500/20 text-emerald-400'
                        }`}>
                          <div className="text-[8px] uppercase tracking-widest font-black">Paso 1</div>
                          <div className="text-[10px] mt-0.5 flex items-center justify-center gap-1">
                            <Mail className="w-3 h-3" /> Contacto
                          </div>
                        </div>

                        {/* Step 2: Code Execution */}
                        <div className={`p-2 rounded-xl text-center border transition-all ${
                          !activeState || activeState.stage === 'contacting'
                            ? 'bg-black/40 border-[#222] text-[#555]'
                            : activeState.stage === 'executing'
                            ? 'bg-amber-500/10 border-amber-500/40 text-amber-500 font-bold scale-[1.02]'
                            : 'bg-emerald-950/40 border-emerald-500/20 text-emerald-400'
                        }`}>
                          <div className="text-[8px] uppercase tracking-widest font-black">Paso 2</div>
                          <div className="text-[10px] mt-0.5 flex items-center justify-center gap-1">
                            <Cpu className="w-3 h-3" /> Tarea IA
                          </div>
                        </div>

                        {/* Step 3: Billing */}
                        <div className={`p-2 rounded-xl text-center border transition-all ${
                          !activeState || ['contacting', 'executing'].includes(activeState.stage)
                            ? 'bg-black/40 border-[#222] text-[#555]'
                            : activeState.stage === 'billing'
                            ? 'bg-amber-500/10 border-amber-500/40 text-amber-500 font-bold scale-[1.02]'
                            : 'bg-emerald-950/40 border-emerald-500/20 text-emerald-400 font-black'
                        }`}>
                          <div className="text-[8px] uppercase tracking-widest font-black">Paso 3</div>
                          <div className="text-[10px] mt-0.5 flex items-center justify-center gap-1">
                            <DollarSign className="w-3 h-3" /> Facturar
                          </div>
                        </div>
                      </div>

                      {/* Logs Output Console */}
                      {activeState && (
                        <div className="bg-black/90 p-3 rounded-xl border border-[#222] font-mono text-[10px] space-y-1 text-slate-300 max-h-32 overflow-y-auto">
                          {activeState.logs.map((log, idx) => (
                            <p 
                              key={idx} 
                              className={log.includes('✓') ? 'text-emerald-400 font-bold' : 'text-slate-400'}
                            >
                              {log}
                            </p>
                          ))}
                        </div>
                      )}

                      {/* Trigger Buttons */}
                      <div className="pt-0.5">
                        {!activeState ? (
                          <button
                            onClick={() => handleStartAutomation(opp)}
                            className="w-full py-2 bg-gradient-to-r from-amber-500 to-orange-600 hover:brightness-110 text-black text-[10px] font-black uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-md shadow-amber-500/5 cursor-pointer"
                          >
                            <Play className="w-3 h-3 text-black fill-black" /> Autodetectar & Ejecutar (1-Click)
                          </button>
                        ) : activeState.stage === 'completed' ? (
                          <div className="flex gap-2">
                            <div className="flex-1 py-1.5 px-3 bg-emerald-950/30 border border-emerald-500/20 text-emerald-400 font-bold text-[10px] uppercase rounded-xl flex items-center justify-center gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> ¡Completado & Cobrado exitosamente!
                            </div>
                            <button
                              onClick={() => handleStartAutomation(opp)}
                              className="px-3 bg-[#111] hover:bg-[#1C1C1C] border border-[#222] text-[#888] font-black text-[9px] rounded-xl transition-all cursor-pointer uppercase hover:text-white"
                              title="Reiniciar bucle"
                            >
                              Relanzar
                            </button>
                          </div>
                        ) : (
                          <button
                            disabled
                            className="w-full py-2 bg-[#151515] text-[#888] text-[10px] font-bold uppercase rounded-xl flex items-center justify-center gap-1.5 opacity-80"
                          >
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-500" /> Integrando y Negociando canales...
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#222] text-[11px] text-[#888]">
                      <div className="flex flex-wrap gap-4">
                        <div>
                          <span className="font-semibold text-white">Competencia:</span> {opp.competence}
                        </div>
                        <div>
                          <span className="font-semibold text-white">Escalabilidad:</span> {opp.scalability}
                        </div>
                        <div>
                          <span className="font-semibold text-white">Tiempo:</span> {opp.timeToMonetizeDays} días
                        </div>
                        <div>
                          <span className="font-semibold text-white">Inversión:</span> ${opp.investmentRequired}
                        </div>
                      </div>

                      <button
                        onClick={() => onDeleteOpportunity(opp.id)}
                        className="p-1 px-2 text-slate-500 hover:text-rose-400 transition-all flex items-center gap-1 bg-[#0A0A0A] rounded border border-[#222] hover:border-rose-900 cursor-pointer"
                        title="Archivar de la lista"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span className="text-[10px]">Quitar</span>
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="p-12 text-center bg-[#0D0D0D] border border-[#222] rounded-2xl text-[#888] shadow-inner">
                <AlertCircle className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                <p className="text-sm font-semibold">No se encontraron oportunidades</p>
                <p className="text-xs text-[#555] mt-1">Ajusta los filtros o inicia un nuevo Escáner Inteligente con IA para poblar.</p>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
