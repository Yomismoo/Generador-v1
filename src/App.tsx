import React, { useState } from 'react';
import { 
  Compass, TrendingUp, Users, Sparkles, Award, Cpu, 
  MessageSquare, Layers, Rocket, Globe, User, LogOut, Loader2, Info,
  Wallet
} from 'lucide-react';
import { useRevenueEngine } from './store';

// Importing Tab Components
import DashboardHome from './components/DashboardHome';
import OpportunityDiscovery from './components/OpportunityDiscovery';
import TrendHunter from './components/TrendHunter';
import LeadGenerator from './components/LeadGenerator';
import BusinessBuilder from './components/BusinessBuilder';
import AffiliateHunter from './components/AffiliateHunter';
import MicroSaaSPlanner from './components/MicroSaaSPlanner';
import AutonomousSquad from './components/AutonomousSquad';
import CoachChatBot from './components/CoachChatBot';
import TrabajosYPagos from './components/TrabajosYPagos';

export default function App() {
  const {
    user,
    leads,
    trends,
    affiliates,
    microSaas: microSaaSList,
    agents,
    setAgents,
    coachTip: coachTips,
    backendLoading: isLoading,
    isOutreachLoading,
    triggerGoogleSignIn,
    triggerSignOut,
    saveLead: addLead,
    deleteLead,
    saveTrend: addTrend,
    saveAffiliate: addAffiliate,
    saveMicroSaaS: addMicroSaaS,
    generateLeadsAI,
    generateOutreachAI,
    generateTrendAI,
    generateAffiliateAI,
    generateMicroSaaSAI,
    generateBusinessAsset,
    hasServerConnection: hasServer,
    opportunities,
    revenueEvents,
    saveOpportunity: addOpportunity,
    deleteOpportunity,
    saveCoachTip,
    savePaymentSettings,
    addRevenueLog,
    generateOpportunitiesAI,
    paymentSettings
  } = useRevenueEngine();

  // Selected view tab
  const [activeTab, setActiveTab] = useState<'dashboard' | 'opportunity' | 'trends' | 'leads' | 'builder' | 'affiliate' | 'microsaas' | 'coach' | 'squad' | 'jobs-finance'>('dashboard');

  // Simulated email/password for the aesthetic auth modal card
  const [email, setEmail] = useState('demo@engine.ai');
  const [password, setPassword] = useState('demo1234');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    triggerGoogleSignIn();
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#E0E0E0] font-sans selection:bg-amber-500 selection:text-black">
      
      {/* 1. Auth Page Wrapper (Only shows if there is no user) */}
      {!user ? (
        <div className="min-h-screen flex items-center justify-center p-6 bg-[#0A0A0A] relative overflow-hidden" id="auth_portal_lobby">
          
          {/* Ambient Glows */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl -z-10 animate-pulse"></div>
          <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-orange-600/5 rounded-full blur-3xl -z-10"></div>

          <div className="w-full max-w-md bg-[#0D0D0D] p-8 border border-[#222] rounded-3xl space-y-6 shadow-2xl shadow-black/80" id="login_form_card">
            
            {/* Brand Logo Header */}
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-gradient-to-tr from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-amber-500/10">
                <Cpu className="w-6 h-6 text-black" />
              </div>
              <h1 className="text-2xl font-black text-white font-display uppercase tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-white to-[#888]">AI REVENUE ENGINE</h1>
              <p className="text-xs text-[#888] max-w-xs mx-auto">
                Sistema Autónomo de Detección de Leads, Automatización y Monetización Rápida
              </p>
            </div>

            <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs text-center text-amber-500 font-medium">
              Por favor, ingresa tus credenciales registradas o presiona "Acceder" para sincronizar tus datos con tu base de datos cloud de Firestore.
            </div>

            {/* Auth Form */}
            <form onSubmit={handleLoginSubmit} className="space-y-4" id="auth_form">
              <div>
                <label className="block text-[10px] text-[#888] font-bold uppercase tracking-wider mb-1.5 font-display">Identidad de Acceso / E-mail</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#0A0A0A] border border-[#222] text-sm py-2.5 px-3 focus:border-amber-500 rounded-xl outline-none text-white font-medium transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] text-[#888] font-bold uppercase tracking-wider mb-1.5 font-display">Clave Corporativa</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#0A0A0A] border border-[#222] text-sm py-2.5 px-3 focus:border-amber-500 rounded-xl outline-none text-white transition-all"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-600 hover:brightness-110 text-black font-black text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg shadow-amber-500/10"
                id="do_login_btn"
              >
                Acceder al Sistema Financiero
              </button>
            </form>

            <div className="text-[10px] text-[#555] text-center leading-normal">
              Acuerdo Legal LATAM: Al ingresar consientes no realizar spam automatizado y operar bajo las normativas vigentes de mensajería empresarial.
            </div>

          </div>
        </div>
      ) : (
        
        // 2. Main Dashboard Panel
        <div className="min-h-screen flex flex-col md:flex-row" id="main_dashboard_layout">
          
          {/* Left Vertical Navigation Column */}
          <aside className="w-full md:w-64 bg-[#0D0D0D] border-b md:border-b-0 md:border-r border-[#222] flex flex-col justify-between shrink-0" id="sidebar_elem">
            <div>
              {/* Logo block */}
              <div className="p-6 border-b border-[#222] flex items-center gap-2.5">
                <div className="w-8 h-8 bg-gradient-to-tr from-amber-500 to-orange-600 rounded-lg flex items-center justify-center shadow-md shadow-amber-500/10 shrink-0">
                  <Cpu className="w-4.5 h-4.5 text-black" />
                </div>
                <div>
                  <h1 className="text-xs font-black text-white tracking-widest font-display">AI REVENUE</h1>
                  <span className="text-[9px] text-amber-500 tracking-wider block font-mono font-bold">ENGINE V1.5</span>
                </div>
              </div>

              {/* Navigation Tabs lists */}
              <nav className="p-4 space-y-1.5" id="nav_tabs_list">
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${activeTab === 'dashboard' ? 'bg-[#1A1A1A] text-white border border-[#333]' : 'text-[#888] hover:text-white hover:bg-[#1A1A1A]/40 border border-transparent'}`}
                >
                  <Layers className="w-4 h-4 shrink-0" />
                  Dashboard
                </button>

                <button
                  onClick={() => setActiveTab('opportunity')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${activeTab === 'opportunity' ? 'bg-[#1A1A1A] text-white border border-[#333]' : 'text-[#888] hover:text-white hover:bg-[#1A1A1A]/40 border border-transparent'}`}
                >
                  <Compass className="w-4 h-4 shrink-0" />
                  Buscador Pyme
                </button>

                <button
                  onClick={() => setActiveTab('trends')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${activeTab === 'trends' ? 'bg-[#1A1A1A] text-white border border-[#333]' : 'text-[#888] hover:text-white hover:bg-[#1A1A1A]/40 border border-transparent'}`}
                >
                  <TrendingUp className="w-4 h-4 shrink-0" />
                  Trend Hunter
                </button>

                <span className="block text-[8px] text-[#444] font-bold uppercase px-3 pt-3 pb-1 tracking-widest font-mono">Maquinaria de Cierre</span>

                <button
                  onClick={() => setActiveTab('leads')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${activeTab === 'leads' ? 'bg-[#1A1A1A] text-white border border-[#333]' : 'text-[#888] hover:text-white hover:bg-[#1A1A1A]/40 border border-transparent'}`}
                >
                  <Users className="w-4 h-4 shrink-0" />
                  Leads & Outreach
                </button>

                <button
                  onClick={() => setActiveTab('builder')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${activeTab === 'builder' ? 'bg-[#1A1A1A] text-white border border-[#333]' : 'text-[#888] hover:text-white hover:bg-[#1A1A1A]/40 border border-transparent'}`}
                >
                  <Sparkles className="w-4 h-4 shrink-0" />
                  Business Sandbox
                </button>

                <span className="block text-[8px] text-[#444] font-bold uppercase px-3 pt-3 pb-1 tracking-widest font-mono">Estrategia Pasiva</span>

                <button
                  onClick={() => setActiveTab('affiliate')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${activeTab === 'affiliate' ? 'bg-[#1A1A1A] text-white border border-[#333]' : 'text-[#888] hover:text-white hover:bg-[#1A1A1A]/40 border border-transparent'}`}
                >
                  <Award className="w-4 h-4 shrink-0" />
                  SaaS Affiliates
                </button>

                <button
                  onClick={() => setActiveTab('microsaas')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${activeTab === 'microsaas' ? 'bg-[#1A1A1A] text-white border border-[#333]' : 'text-[#888] hover:text-white hover:bg-[#1A1A1A]/40 border border-transparent'}`}
                >
                  <Rocket className="w-4 h-4 shrink-0" />
                  Micro-SaaS Ideas
                </button>

                <span className="block text-[8px] text-[#444] font-bold uppercase px-3 pt-3 pb-1 tracking-widest font-mono">Consola e Instructivo</span>

                <button
                  onClick={() => setActiveTab('coach')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${activeTab === 'coach' ? 'bg-[#1A1A1A] text-white border border-[#333]' : 'text-[#888] hover:text-white hover:bg-[#1A1A1A]/40 border border-transparent'}`}
                >
                  <MessageSquare className="w-4 h-4 shrink-0" />
                  AI Coach Chat
                </button>

                <button
                  onClick={() => setActiveTab('squad')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${activeTab === 'squad' ? 'bg-[#1A1A1A] text-white border border-[#333]' : 'text-[#888] hover:text-white hover:bg-[#1A1A1A]/40 border border-transparent'}`}
                >
                  <Cpu className="w-4 h-4 shrink-0" />
                  Skins & Squad Logs
                </button>

                <span className="block text-[8px] text-[#444] font-bold uppercase px-3 pt-3 pb-1 tracking-widest font-mono">Monitoreo & Finanzas</span>

                <button
                  onClick={() => setActiveTab('jobs-finance')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${activeTab === 'jobs-finance' ? 'bg-[#1A1A1A] text-white border border-[#333]' : 'text-[#888] hover:text-white hover:bg-[#1A1A1A]/40 border border-transparent'}`}
                  id="tab_monitoreo_finanzas_btn"
                >
                  <Wallet className="w-4 h-4 shrink-0" />
                  Trabajos & Pagos
                </button>
              </nav>
            </div>

            {/* User credentials footer */}
            <div className="p-4 border-t border-[#222] space-y-3 bg-[#0A0A0A]/40">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-[#1A1A1A] rounded-full flex items-center justify-center">
                  <User className="w-3.5 h-3.5 text-slate-300" />
                </div>
                <div className="overflow-hidden">
                  <span className="block text-[10px] font-bold text-white truncate">{user.email}</span>
                  <span className="block text-[8px] text-amber-500 font-mono font-bold">ADMINISTRADOR</span>
                </div>
              </div>

              <button
                onClick={triggerSignOut}
                className="w-full py-1.5 bg-[#111] hover:bg-[#1A1A1A] text-slate-400 hover:text-rose-400 border border-[#222] rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5"
                id="quit_session_btn"
              >
                <LogOut className="w-3 h-3" /> Cerrar Sesión
              </button>
            </div>
          </aside>

          {/* Right Main Interface Area */}
          <main className="flex-1 p-6 md:p-8 lg:p-10 space-y-8 overflow-y-auto max-h-screen relative bg-[#0A0A0A]" id="main_content_pane">
            
            {/* Top Diagnostic Bar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 border-b border-[#222] gap-4">
              <div className="space-y-0.5">
                <span className="text-[9px] text-amber-500 font-mono font-bold tracking-widest uppercase">PANEL EJECUTIVO DE CONTROL</span>
                <h1 className="text-xl font-bold text-white font-display">Bucle Financiero Operativo</h1>
              </div>

              {/* Server Key Config and API Status */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1.5 bg-[#111] border border-[#222] px-3/5 py-1.5 rounded-lg px-3 text-[10px]" id="engine_server_status_badge">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse"></span>
                  <span className="text-[#888]">Motor API:</span> 
                  <strong className={hasServer ? "text-amber-500" : "text-amber-600"}>
                    {hasServer ? "ONLINE (Gemini Activo)" : "LOCAL / SANDBOX"}
                  </strong>
                </div>

                <div className="flex items-center gap-1.5 bg-[#111] border border-[#222] px-3/5 py-1.5 rounded-lg px-3 text-[10px]" id="engine_db_status_badge">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
                  <span className="text-[#888] font-sans">Persistencia:</span> 
                  <strong className="text-slate-200 uppercase">Firestore</strong>
                </div>
              </div>
            </div>

            {/* TAB VIEW RENDERING */}
            {activeTab === 'dashboard' && (
              <DashboardHome 
                opportunities={opportunities}
                leads={leads}
                trends={trends}
                revenueEvents={revenueEvents}
                coachTip={coachTips}
                onRefreshCoach={async () => {
                  const tipRes = await generateBusinessAsset('lead_magnet', 'Consejos rápidos de venta express', 'Socio Director');
                  if (tipRes && tipRes.title) {
                    saveCoachTip({
                      bestOpportunityId: `tip-${Date.now()}`,
                      bestOpportunityTitle: tipRes.title || 'Asesoría de Venta Rápida con IA',
                      bestNiche: 'Consultores Digitales y Agencias Automáticas',
                      recommendedAction: tipRes.ebookPages?.[0]?.content || 'Ofrecer asistentes de voz interactiva a odontologías.',
                      estimatedRisk: 'Bajo',
                      expectedROI: 'Alta',
                      coachThoughts: 'Vender consultorías de configuración inicial es el método con mayor margen.'
                    });
                  }
                }}
                onSimulateRevenue={async (amount, type, desc, leadName) => {
                  addRevenueLog({
                    id: `rev-${Date.now()}`,
                    amountUSD: amount,
                    type: type as any,
                    description: desc,
                    date: new Date().toISOString().split('T')[0],
                    leadName: leadName || 'Prospecto S.A.'
                  });
                }}
                isLoading={isLoading}
                onSetTab={(tab) => setActiveTab(tab as any)}
              />
            )}

            {activeTab === 'opportunity' && (
              <OpportunityDiscovery 
                opportunities={opportunities}
                onAddOpportunity={addOpportunity}
                onDeleteOpportunity={deleteOpportunity}
                onGenerateAI={generateOpportunitiesAI}
                isLoading={isLoading}
                onAddRevenueEvent={(amount, type, desc, leadName) => {
                  addRevenueLog({
                    id: `rev-${Date.now()}`,
                    amountUSD: amount,
                    type: type,
                    description: desc,
                    date: new Date().toISOString().split('T')[0],
                    leadName: leadName || 'Prospecto S.A.'
                  });
                }}
              />
            )}

            {activeTab === 'trends' && (
              <TrendHunter 
                trends={trends}
                onAddTrend={addTrend}
                onGenerateTrendAI={generateTrendAI}
                isLoading={isLoading}
              />
            )}

            {activeTab === 'leads' && (
              <LeadGenerator 
                leads={leads}
                onAddLead={addLead}
                onDeleteLead={deleteLead}
                onGenerateLeadsAI={generateLeadsAI}
                onGenerateOutreachAI={generateOutreachAI}
                isLoading={isLoading}
                isOutreachLoading={isOutreachLoading}
              />
            )}

            {activeTab === 'builder' && (
              <BusinessBuilder 
                leads={leads}
                onGenerateBusinessAsset={generateBusinessAsset}
                isLoading={isLoading}
              />
            )}

            {activeTab === 'affiliate' && (
              <AffiliateHunter 
                affiliates={affiliates}
                onAddAffiliate={addAffiliate}
                onGenerateAffiliateAI={generateAffiliateAI}
                isLoading={isLoading}
              />
            )}

            {activeTab === 'microsaas' && (
              <MicroSaaSPlanner 
                microSaaSList={microSaaSList}
                onAddMicroSaaS={addMicroSaaS}
                onGenerateMicroSaaSAI={generateMicroSaaSAI}
                isLoading={isLoading}
              />
            )}

            {activeTab === 'coach' && (
              <CoachChatBot 
                hasServer={hasServer}
              />
            )}

            {activeTab === 'squad' && (
              <AutonomousSquad 
                agents={agents}
                setAgents={setAgents}
              />
            )}

            {activeTab === 'jobs-finance' && (
              <TrabajosYPagos 
                opportunities={opportunities}
                leads={leads}
                revenueEvents={revenueEvents}
                paymentSettings={paymentSettings}
                savePaymentSettings={savePaymentSettings}
                addRevenueLog={addRevenueLog}
                generateLeadsAI={generateLeadsAI}
                generateOutreachAI={generateOutreachAI}
                isLoading={isLoading}
              />
            )}

          </main>
        </div>
      )}

    </div>
  );
}
