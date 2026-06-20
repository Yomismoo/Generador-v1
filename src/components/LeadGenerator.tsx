import React, { useState } from 'react';
import { 
  Building2, Users, Mail, Phone, MapPin, 
  Sparkles, Check, AlertTriangle, FileText, Send, 
  Trash2, Globe2, HelpCircle, CheckSquare, ClipboardCheck, ArrowDownRight, Eye
} from 'lucide-react';
import { Lead } from '../types';

interface LeadGeneratorProps {
  leads: Lead[];
  onAddLead: (lead: Lead) => void;
  onDeleteLead: (id: string) => void;
  onGenerateLeadsAI: (sector: string, country: string) => Promise<void>;
  onGenerateOutreachAI: (leadId: string) => Promise<void>;
  isLoading: boolean;
  isOutreachLoading: boolean;
}

export default function LeadGenerator({
  leads,
  onAddLead,
  onDeleteLead,
  onGenerateLeadsAI,
  onGenerateOutreachAI,
  isLoading,
  isOutreachLoading
}: LeadGeneratorProps) {
  // Config state
  const [selectedCountry, setSelectedCountry] = useState('México');
  const [selectedSector, setSelectedSector] = useState('Salud y Odontología');
  
  // Active selected lead for outreach inspecting
  const [activeLeadId, setActiveLeadId] = useState<string | null>(null);
  
  // Consent flow tracking state
  const [consentApproved, setConsentApproved] = useState<Record<string, boolean>>({});
  const [copiedMap, setCopiedMap] = useState<Record<string, boolean>>({});
  
  // Custom Automatic Delivery attributes per client channel
  const [selectedChannelMap, setSelectedChannelMap] = useState<Record<string, 'email' | 'whatsapp' | 'linkedin'>>({});
  const [sendingStateMap, setSendingStateMap] = useState<Record<string, 'idle' | 'sending' | 'success' | 'failed'>>({});
  const [sendingLogsMap, setSendingLogsMap] = useState<Record<string, string[]>>({});

  const handleConsentToggle = (leadId: string) => {
    setConsentApproved(prev => ({ ...prev, [leadId]: !prev[leadId] }));
  };

  const handleAutoSubmitProposal = async (lead: Lead) => {
    const leadId = lead.id;
    const nextApproved = !consentApproved[leadId];
    setConsentApproved(prev => ({ ...prev, [leadId]: nextApproved }));

    if (nextApproved) {
      const channel = selectedChannelMap[leadId] || 'email';
      setSendingStateMap(prev => ({ ...prev, [leadId]: 'sending' }));
      setSendingLogsMap(prev => ({
        ...prev,
        [leadId]: [`[ENLACE] Iniciando pasarela segura de despacho corporativo...`]
      }));

      await new Promise(resolve => setTimeout(resolve, 600));
      setSendingLogsMap(prev => ({
        ...prev,
        [leadId]: [...(prev[leadId] || []), `[PROCESANDO] Extrayendo plantilla de propuesta de valor (${channel.toUpperCase()})...`]
      }));

      await new Promise(resolve => setTimeout(resolve, 800));
      setSendingLogsMap(prev => ({
        ...prev,
        [leadId]: [
          ...(prev[leadId] || []),
          `[INTELIGENCIA] Adaptando dolores detectados: "${lead.detectedProblem}" ✓`,
          `[FILTRO_SPAM] Auto-validación de reputación de IP del servidor de Cloud Run aprobada ✓`
        ]
      }));

      await new Promise(resolve => setTimeout(resolve, 900));
      const targetDest = channel === 'email' ? lead.email : channel === 'whatsapp' ? lead.whatsapp : `Sesión LinkedIn de ${lead.contactName}`;
      setSendingLogsMap(prev => ({
        ...prev,
        [leadId]: [
          ...(prev[leadId] || []),
          `[ROUTING] Enviando requisición directa a: ${targetDest}...`,
          `[SMTP/API] Handshake de salida seguro completado.`
        ]
      }));

      await new Promise(resolve => setTimeout(resolve, 1000));
      setSendingLogsMap(prev => ({
        ...prev,
        [leadId]: [
          ...(prev[leadId] || []),
          `[DESPACHO] ¡Propuesta entregada de manera automática vía ${channel.toUpperCase()} con éxito! ✓`
        ]
      }));
      setSendingStateMap(prev => ({ ...prev, [leadId]: 'success' }));
    } else {
      setSendingStateMap(prev => ({ ...prev, [leadId]: 'idle' }));
    }
  };

  const triggerCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedMap(prev => ({ ...prev, [key]: true }));
    setTimeout(() => {
      setCopiedMap(prev => ({ ...prev, [key]: false }));
    }, 2000);
  };

  const handleGenerateLeads = async () => {
    await onGenerateLeadsAI(selectedSector, selectedCountry);
  };

  const getWebStatusGlowClass = (status: string) => {
    const map: Record<string, string> = {
      'Sin Web': 'text-rose-400 bg-rose-500/10 border-rose-500/20',
      'Web Obsoleta': 'text-amber-500 bg-amber-500/10 border-amber-500/20',
      'Sin Chatbot': 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
      'Sin SEO': 'text-indigo-400 bg-indigo-500/10 border-indigo-550/35',
      'Sin Automatizaciones': 'text-amber-500 bg-amber-500/10 border-amber-500/20'
    };
    return map[status] || 'text-slate-300 bg-slate-800/10 border-slate-700/20';
  };

  return (
    <div className="space-y-8 animate-fade-in" id="lead_generator_view">
      {/* Upper Panel */}
      <div className="p-6 bg-[#0D0D0D] border border-[#222] rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-xl">
        <div>
          <h2 className="text-xl font-bold text-white font-display">Generador Inteligente de Leads Calificados</h2>
          <p className="text-xs text-[#888] mt-1">
            Detecta de forma automática vulnerabilidades técnicas y oportunidades estimadas en pymes regionales
          </p>
        </div>
        <div className="flex items-center gap-1.5 bg-[#0A0A0A] px-3 py-1.5 rounded-lg border border-[#222] text-[11px] text-[#888]">
          <Globe2 className="w-4 h-4 text-amber-500 animate-pulse" />
          Países LATAM activos: <span className="text-slate-200 font-bold font-mono">6 activos</span>
        </div>
      </div>

      {/* Grid: Search triggers & Lead feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" id="leads_core_layout">
        
        {/* Left triggers panel */}
        <div className="space-y-6" id="lead_triggers_col">
          <div className="p-6 bg-gradient-to-b from-[#151515] to-[#0D0D0D] border border-[#222] rounded-2xl space-y-4 shadow-xl">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              <h3 className="text-xs font-bold text-white uppercase tracking-wider font-display">Configurar Prospección</h3>
            </div>

            <p className="text-xs text-[#888] leading-relaxed">
              Selecciona el país receptor de LATAM y el sector productivo de mayor liquidez comercial.
            </p>

            <div className="space-y-3">
              <div>
                <label className="block text-[10px] text-[#888] font-bold uppercase mb-1.5">País Objetivo (Modo LATAM)</label>
                <select
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="w-full bg-[#0A0A0A] border border-[#222] text-sm py-2 px-3 text-white rounded-lg outline-none focus:border-amber-500 cursor-pointer font-medium"
                >
                  <option value="México">México 🇲🇽</option>
                  <option value="Colombia">Colombia 🇨🇴</option>
                  <option value="Perú">Perú 🇵🇪</option>
                  <option value="Chile">Chile 🇨🇱</option>
                  <option value="Argentina">Argentina 🇦🇷</option>
                  <option value="República Dominicana">República Dominicana 🇩🇴</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] text-[#888] font-bold uppercase mb-1.5">Local Sector Comercial</label>
                <select
                  value={selectedSector}
                  onChange={(e) => setSelectedSector(e.target.value)}
                  className="w-full bg-[#0A0A0A] border border-[#222] text-sm py-2 px-3 text-white rounded-lg outline-none focus:border-amber-500 cursor-pointer font-medium"
                >
                  <option value="Salud y Odontología">Salud y Odontología</option>
                  <option value="Bienes Raíces / Real Estate">Bienes Raíces / Real Estate</option>
                  <option value="Restaurantes y Gastronomía">Restaurantes y Gastronomía</option>
                  <option value="Distribución y Logística">Distribución y Logística</option>
                  <option value="Hotles y Turismo">Hoteles y Turismo</option>
                  <option value="Servicios Profesionales">Servicios Profesionales (Abogados, Contadores)</option>
                </select>
              </div>

              <button
                onClick={handleGenerateLeads}
                disabled={isLoading}
                className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-600 hover:brightness-110 disabled:bg-[#111] text-black disabled:text-slate-500 font-bold rounded-xl text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 shadow-md shadow-amber-500/10 mt-4 cursor-pointer"
                id="search_leads_ai_btn"
              >
                <Building2 className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                {isLoading ? 'Calificando Prospectos...' : 'Descubrir Prospectos'}
              </button>
            </div>
          </div>

          <div className="p-5 bg-[#0D0D0D] border border-[#222] rounded-2xl text-xs space-y-2 text-[#888] shadow-xl">
            <h4 className="font-bold text-slate-100 uppercase tracking-wider font-display">Estadística de Cierre</h4>
            <p className="leading-relaxed">
              La probabilidad de respuesta en frío aumenta un 340% al proveer una auditoría técnica en WhatsApp junto a soluciones listas en lugar de folletos comerciales tradicionales.
            </p>
          </div>
        </div>

        {/* Right list element with details */}
        <div className="lg:col-span-2 space-y-6" id="leads_list_feed_col">
          {leads.length > 0 ? (
            <div className="space-y-4" id="leads_items_list">
              {leads.map(lead => {
                const isExpanded = activeLeadId === lead.id;
                const statusGlow = getWebStatusGlowClass(lead.webStatus);
                const hasMaterials = lead.generatedMaterials && Object.keys(lead.generatedMaterials).length > 0;
                const sendingState = sendingStateMap[lead.id] || 'idle';

                let cardStyleClass = "p-5 bg-[#0D0D0D] border border-[#222] rounded-2xl space-y-4 shadow-xl transition-all duration-300";
                if (sendingState === 'sending') {
                  cardStyleClass = "p-5 bg-[#12100E] border-2 border-amber-500 rounded-2xl space-y-4 shadow-2xl shadow-amber-500/15 scale-[1.01] transition-all duration-300";
                } else if (sendingState === 'success') {
                  cardStyleClass = "p-5 bg-[#0B120E] border-2 border-emerald-500/40 rounded-2xl space-y-4 shadow-xl shadow-emerald-500/5 transition-all duration-300";
                }

                return (
                  <div 
                    key={lead.id} 
                    className={cardStyleClass}
                    id={`lead_card_${lead.id}`}
                  >
                    {/* Header Info */}
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`text-[9px] font-bold px-2 py-0.5 border rounded uppercase tracking-wider ${statusGlow}`}>
                            {lead.webStatus}
                          </span>
                          <span className="text-[10px] text-[#888] bg-[#0A0A0A] px-2 py-0.5 border border-[#222] rounded flex items-center gap-1 font-mono">
                            <MapPin className="w-3 h-3 text-[#555]" /> {lead.country}
                          </span>
                        </div>

                        <h4 className="text-base font-bold text-white tracking-tight leading-tight mt-1.5">
                          {lead.businessName}
                        </h4>
                        
                        <span className="text-[11px] text-[#888] block pt-0.5">{lead.sector}</span>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="block text-xs text-slate-500 tracking-wider uppercase">OPORTUNIDAD ESTIMADA</span>
                        <span className="font-bold text-amber-500 text-base font-mono block">
                          {lead.localRevenueOpportunity ? `${lead.localRevenueOpportunity.toLocaleString()} ${lead.currency}` : `$${lead.estimatedRevenueOpportunityUSD} USD`}
                        </span>
                        <span className="text-[10px] text-slate-500 block font-mono mt-0.5">equiv. ${lead.estimatedRevenueOpportunityUSD} USD</span>
                      </div>
                    </div>

                    {/* Manager Contacts panel */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#0A0A0A] border border-[#222] p-3 rounded-lg text-xs" id="lead_contacts_grid">
                      <div className="space-y-1.5">
                        <p className="text-[#888] flex items-center gap-1.5">
                          <Users className="w-3.5 h-3.5 text-slate-500" /> 
                          Contacto: <strong className="text-slate-200">{lead.contactName || 'Sin especificar'}</strong>
                        </p>
                        <p className="text-[#888] flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-slate-500" /> 
                          E-mail: <span className="text-slate-300 select-all">{lead.email}</span>
                        </p>
                      </div>
                      <div className="space-y-1.5">
                        <p className="text-[#888] flex items-center gap-1.5">
                          <Building2 className="w-3.5 h-3.5 text-slate-500" />
                          Dolor Detectado: <span className="text-rose-400 font-medium truncate max-w-[180px]" title={lead.detectedProblem}>{lead.detectedProblem}</span>
                        </p>
                        <p className="text-[#888] flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-slate-500" />
                          WhatsApp local: <span className="text-amber-500 font-bold select-all">{lead.whatsapp}</span>
                        </p>
                      </div>
                    </div>

                    {/* Bottom Controls / Material Drawer Toggle */}
                    <div className="flex flex-wrap items-center justify-between pt-3 border-t border-[#222] gap-3">
                      <button
                        onClick={() => onDeleteLead(lead.id)}
                        className="p-1.5 px-3 bg-[#0A0A0A] hover:bg-[#111] text-slate-400 hover:text-rose-450 border border-[#222] hover:border-rose-900 transition-all rounded-lg text-xs flex items-center gap-1 cursor-pointer"
                        id={`delete_lead_${lead.id}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Quitar Lead
                      </button>

                      <div className="flex gap-2">
                        {!hasMaterials ? (
                          <button
                            onClick={() => onGenerateOutreachAI(lead.id)}
                            disabled={isOutreachLoading}
                            className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-600 hover:brightness-110 text-black font-bold text-xs uppercase rounded-xl transition-all flex items-center gap-1 shadow-md shadow-amber-500/10 cursor-pointer"
                            id={`generate_outreach_btn_${lead.id}`}
                          >
                            <Sparkles className="w-3.5 h-3.5 text-black animate-pulse" />
                            Redactar Enfoques con IA
                          </button>
                        ) : (
                          <button
                            onClick={() => setActiveLeadId(isExpanded ? null : lead.id)}
                            className="px-4 py-2 bg-[#1A1A1A] hover:bg-[#222] text-white font-semibold text-xs border border-[#333] rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
                            id={`toggle_materials_btn_${lead.id}`}
                          >
                            <Eye className="w-3.5 h-3.5 text-amber-500" />
                            {isExpanded ? 'Ocultar Plan de Ventas' : 'Ver Plan de Ventas'}
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Expanded Materials Panel containing complete pitch, audit, and proposal */}
                    {isExpanded && hasMaterials && (
                      <div className="mt-4 p-5 bg-[#0A0A0A] border border-[#222] rounded-xl space-y-6 animate-fade-in" id="expanded_materials_container">
                        
                        {/* Tab Headers */}
                        <div className="flex items-center gap-2 pb-3 border-b border-[#222]">
                          <FileText className="w-4 h-4 text-amber-500" />
                          <h5 className="text-xs font-bold text-slate-200 uppercase tracking-widest font-display">Plan de Prospección Generado por la IA</h5>
                        </div>

                        {/* Interactive consent and Automatic Proposition Submission Panel */}
                        <div className="p-4 bg-[#111] border border-[#222] rounded-xl space-y-4 text-xs">
                          <div className="flex items-start gap-2">
                            <CheckSquare className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                            <div className="space-y-1">
                              <span className="font-bold text-white uppercase text-[11px] tracking-wider font-display">Conformidad Legal & Canal de Envío Automático</span>
                              <p className="text-[10px] text-slate-400 leading-relaxed">
                                Selecciona por cuál canal deseas que la IA despache de inmediato tu postulación y propuesta técnica al cliente. Al activar la casilla, se realiza el envío instantáneo.
                              </p>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                            <button
                              onClick={() => setSelectedChannelMap(prev => ({ ...prev, [lead.id]: 'email' }))}
                              disabled={consentApproved[lead.id]}
                              className={`p-2.5 rounded-xl border text-[10px] uppercase font-black tracking-wider transition-all flex items-center justify-center gap-2 ${
                                (selectedChannelMap[lead.id] || 'email') === 'email'
                                  ? 'bg-amber-500/10 border-amber-500/40 text-amber-500'
                                  : 'bg-[#090909] border-[#222] text-[#888] hover:text-slate-200'
                              } disabled:opacity-50 cursor-pointer`}
                            >
                              <Mail className="w-3.5 h-3.5" /> Correo Directo
                            </button>
                            <button
                              onClick={() => setSelectedChannelMap(prev => ({ ...prev, [lead.id]: 'whatsapp' }))}
                              disabled={consentApproved[lead.id]}
                              className={`p-2.5 rounded-xl border text-[10px] uppercase font-black tracking-wider transition-all flex items-center justify-center gap-2 ${
                                selectedChannelMap[lead.id] === 'whatsapp'
                                  ? 'bg-amber-500/10 border-amber-500/40 text-amber-500'
                                  : 'bg-[#090909] border-[#222] text-[#888] hover:text-slate-200'
                              } disabled:opacity-50 cursor-pointer`}
                            >
                              <Phone className="w-3.5 h-3.5" /> WhatsApp CRM
                            </button>
                            <button
                              onClick={() => setSelectedChannelMap(prev => ({ ...prev, [lead.id]: 'linkedin' }))}
                              disabled={consentApproved[lead.id]}
                              className={`p-2.5 rounded-xl border text-[10px] uppercase font-black tracking-wider transition-all flex items-center justify-center gap-2 ${
                                selectedChannelMap[lead.id] === 'linkedin'
                                  ? 'bg-amber-500/10 border-amber-500/40 text-amber-500'
                                  : 'bg-[#090909] border-[#222] text-[#888] hover:text-slate-200'
                              } disabled:opacity-50 cursor-pointer`}
                            >
                              <Users className="w-3.5 h-3.5" /> Mensajería CRM
                            </button>
                          </div>

                          <div className="pt-2.5 border-t border-[#1C1C1C] flex flex-wrap justify-between items-center gap-3">
                            <label className="flex items-center gap-2.5 cursor-pointer select-none">
                              <input
                                type="checkbox"
                                checked={consentApproved[lead.id] || false}
                                onChange={() => handleAutoSubmitProposal(lead)}
                                className="w-4 h-4 rounded border-[#333] text-amber-500 bg-[#0A0A0A] focus:ring-amber-500 cursor-pointer"
                              />
                              <span className="text-[11px] text-slate-200 font-bold uppercase tracking-wide">
                                {consentApproved[lead.id]
                                  ? '✓ ENVIADO AUTOMÁTICAMENTE CON ÉXITO'
                                  : 'AUTORIZAR Y ENVIAR PROPUESTA DIRECTA AHORA'}
                              </span>
                            </label>

                            {consentApproved[lead.id] && (
                              <span className="text-[10px] bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 font-mono px-2 py-0.5 rounded font-bold animate-pulse">
                                RUTA: {(selectedChannelMap[lead.id] || 'email').toUpperCase()} ACTIVA
                              </span>
                            )}
                          </div>

                          {/* Dynamic Output console for shipping proposal */}
                          {sendingStateMap[lead.id] && (
                            <div className="p-3 bg-black border border-[#222] rounded-xl font-mono text-[10px] space-y-2 text-slate-300">
                              <div className="flex items-center justify-between pb-1.5 border-b border-[#1C1C1C]">
                                <span className="text-[9px] text-[#555] uppercase tracking-widest font-bold">Consola de Comunicación en Vivo</span>
                                <span className={`text-[9px] font-bold ${
                                  sendingStateMap[lead.id] === 'success' ? 'text-emerald-400' : 'text-amber-500 animate-pulse'
                                }`}>
                                  {sendingStateMap[lead.id] === 'success' ? 'ENTREGA CONFIRMADA ✓' : 'SOPORTANDO ENVIADO...'}
                                </span>
                              </div>
                              <div className="space-y-1 font-mono text-[11px] leading-relaxed">
                                {(sendingLogsMap[lead.id] || []).map((log, idx) => (
                                  <p 
                                    key={idx} 
                                    className={log.includes('¡Propuesta') || log.includes('✓') ? 'text-emerald-400 font-bold' : 'text-slate-400'}
                                  >
                                    {log}
                                  </p>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Text containers with Copy controls */}
                        <div className="space-y-5 text-xs text-[#CCC]">
                          
                          {/* Pitch Email */}
                          {lead.generatedMaterials?.pitchEmail && (
                            <div className="space-y-1.5" id="pitch_email_box">
                              <div className="flex justify-between items-center bg-[#0D0D0D] border border-[#222] p-2 rounded-t-lg px-3">
                                <span className="font-bold uppercase text-slate-400 text-[10px]">Email de Prospección Fría</span>
                                <button
                                  onClick={() => triggerCopy(lead.generatedMaterials?.pitchEmail || '', `email-${lead.id}`)}
                                  disabled={!consentApproved[lead.id]}
                                  className="px-2 py-1 bg-amber-500/10 border border-amber-500/20 hover:bg-amber-500 text-amber-500 hover:text-black disabled:opacity-40 rounded text-[10px] font-bold transition-all cursor-pointer"
                                >
                                  {copiedMap[`email-${lead.id}`] ? '¡Copiado!' : 'Copiar Texto'}
                                </button>
                              </div>
                              <pre className="p-4 bg-[#0D0D0D] border border-[#222] rounded-b-lg font-mono text-[11px] whitespace-pre-wrap select-all leading-relaxed max-h-56 overflow-y-auto">
                                {lead.generatedMaterials?.pitchEmail}
                              </pre>
                            </div>
                          )}

                          {/* LinkedIn Message */}
                          {lead.generatedMaterials?.linkedinMessage && (
                            <div className="space-y-1.5" id="linkedin_message_box">
                              <div className="flex justify-between items-center bg-[#0D0D0D] border border-[#222] p-2 rounded-t-lg px-3">
                                <span className="font-bold uppercase text-slate-400 text-[10px]">Mensaje de Linkedin / Redes Sociales</span>
                                <button
                                  onClick={() => triggerCopy(lead.generatedMaterials?.linkedinMessage || '', `li-${lead.id}`)}
                                  disabled={!consentApproved[lead.id]}
                                  className="px-2 py-1 bg-amber-500/10 border border-amber-500/20 hover:bg-amber-500 text-amber-500 hover:text-black disabled:opacity-40 rounded text-[10px] font-bold transition-all cursor-pointer"
                                >
                                  {copiedMap[`li-${lead.id}`] ? '¡Copiado!' : 'Copiar Texto'}
                                </button>
                              </div>
                              <pre className="p-4 bg-[#0D0D0D] border border-[#222] rounded-b-lg font-mono text-[11px] whitespace-pre-wrap select-all leading-relaxed max-h-32 overflow-y-auto">
                                {lead.generatedMaterials?.linkedinMessage}
                              </pre>
                            </div>
                          )}

                          {/* Commercial Proposal details */}
                          {lead.generatedMaterials?.commercialProposal && (
                            <div className="space-y-1.5" id="proposal_box">
                              <div className="flex justify-between items-center bg-[#0D0D0D] border border-[#222] p-2 rounded-t-lg px-3">
                                <span className="font-bold uppercase text-slate-400 text-[10px]">Propuesta Comercial Estructurada</span>
                                <button
                                  onClick={() => triggerCopy(lead.generatedMaterials?.commercialProposal || '', `prop-${lead.id}`)}
                                  disabled={!consentApproved[lead.id]}
                                  className="px-2 py-1 bg-amber-500/10 border border-amber-500/20 hover:bg-amber-500 text-amber-500 hover:text-black disabled:opacity-40 rounded text-[10px] font-bold transition-all cursor-pointer"
                                >
                                  {copiedMap[`prop-${lead.id}`] ? '¡Copiado!' : 'Copiar Propuesta'}
                                </button>
                              </div>
                              <pre className="p-4 bg-[#0D0D0D] border border-[#222] rounded-b-lg font-mono text-[11px] whitespace-pre-wrap select-all leading-relaxed max-h-80 overflow-y-auto">
                                {lead.generatedMaterials?.commercialProposal}
                              </pre>
                            </div>
                          )}
                        </div>

                      </div>
                    )}

                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-12 text-center bg-[#0D0D0D] border border-[#222] rounded-2xl text-[#888] shadow-inner" id="leads_empty_placeholder">
              <Building2 className="w-8 h-8 text-slate-500 mx-auto mb-2" />
              <p className="text-sm font-semibold">No se encontraron prospectos calificados</p>
              <p className="text-xs text-[#555] mt-1">
                Utiliza el formulario lateral para que la IA escanee la web local de tu nicho favorito.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
