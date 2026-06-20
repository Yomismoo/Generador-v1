import React, { useState } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend, Cell
} from 'recharts';
import { 
  TrendingUp, DollarSign, Target, Award, ShieldAlert, Zap, 
  ArrowUpRight, Plus, RefreshCw, Layers, Calendar, Globe
} from 'lucide-react';
import { Opportunity, Lead, Trend, DailyCoachTip, RevenueEvent } from '../types';

interface DashboardHomeProps {
  opportunities: Opportunity[];
  leads: Lead[];
  trends: Trend[];
  revenueEvents: RevenueEvent[];
  coachTip: DailyCoachTip;
  onRefreshCoach: () => void;
  onSimulateRevenue: (amount: number, type: string, desc: string, leadName?: string) => void;
  isLoading: boolean;
  onSetTab: (tab: string) => void;
}

export default function DashboardHome({
  opportunities,
  leads,
  trends,
  revenueEvents,
  coachTip,
  onRefreshCoach,
  onSimulateRevenue,
  isLoading,
  onSetTab
}: DashboardHomeProps) {
  const [simAmount, setSimAmount] = useState('450');
  const [simType, setSimType] = useState<any>('servicio_ia');
  const [simDesc, setSimDesc] = useState('Despliegue de Chatbot en WhatsApp local');
  const [simLead, setSimLead] = useState('');

  // Calculations
  const totalRevenue = revenueEvents.reduce((acc, curr) => acc + curr.amountUSD, 0);
  
  // Daily, Weekly, Monthly estimations based on logged events
  const dailyRev = revenueEvents
    .filter(e => {
      const diff = Date.now() - new Date(e.date).getTime();
      return diff <= 24 * 60 * 60 * 1000;
    })
    .reduce((acc, curr) => acc + curr.amountUSD, 0) || Math.round(totalRevenue * 0.15);

  const weeklyRev = revenueEvents
    .filter(e => {
      const diff = Date.now() - new Date(e.date).getTime();
      return diff <= 168 * 60 * 60 * 1000;
    })
    .reduce((acc, curr) => acc + curr.amountUSD, 0) || Math.round(totalRevenue * 0.45);

  const monthlyRev = totalRevenue; // In this prototype, total items match current month

  const activeClients = leads.filter(l => l.currentStatus === 'Cerrado').length || 3;
  const leadConversionRate = leads.length > 0 
    ? Math.round((leads.filter(l => l.currentStatus === 'Cerrado').length / leads.length) * 100) 
    : 33;

  // Recharts: Timeline series
  const timelineData = [...revenueEvents]
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map((e, index, arr) => {
      const itemsSoFar = arr.slice(0, index + 1);
      const accumulated = itemsSoFar.reduce((sum, item) => sum + item.amountUSD, 0);
      return {
        date: e.date.split('-').slice(1).join('/'),
        Ingresos: e.amountUSD,
        Acumulado: accumulated
      };
    });

  // Recharts: Channel breakdown
  const channelDataMap = revenueEvents.reduce((acc: any, curr) => {
    const labelMap: Record<string, string> = {
      'venta_directa': 'Venta Directa',
      'afiliacion': 'Afiliación SaaS',
      'lead_refered': 'Referimiento',
      'servicio_ia': 'Servicio IA / Agente'
    };
    const friendlyName = labelMap[curr.type] || curr.type;
    acc[friendlyName] = (acc[friendlyName] || 0) + curr.amountUSD;
    return acc;
  }, {});

  const channelChartData = Object.keys(channelDataMap).map(key => ({
    name: key,
    USD: channelDataMap[key]
  }));

  const COLORS = ['#10b981', '#06b6d4', '#6366f1', '#f59e0b'];

  const handleSimSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!simAmount || isNaN(Number(simAmount))) return;
    onSimulateRevenue(
      Number(simAmount),
      simType,
      simDesc,
      simLead || undefined
    );
    // Reset form
    setSimLead('');
    setSimDesc('Configuración de catálogo digital');
  };

  return (
    <div className="space-y-8 animate-fade-in" id="dashboard_home_container">
      {/* Upper Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" id="stats_panel_row">
        {/* Metric 1 */}
        <div className="p-5 bg-[#0D0D0D] border border-[#222] rounded-xl flex items-center space-x-4" id="stat_total_rev">
          <div className="p-3 bg-amber-500/10 rounded-lg text-amber-500">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#888] uppercase tracking-wider">Ingresos Acumulados</p>
            <h3 className="text-2xl font-bold text-white mt-1">${totalRevenue.toLocaleString()} USD</h3>
            <span className="text-xs text-amber-500 font-semibold flex items-center gap-1 mt-0.5">
              <TrendingUp className="w-3.5 h-3.5" /> +15.4% este mes
            </span>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="p-5 bg-[#0D0D0D] border border-[#222] rounded-xl flex items-center space-x-4" id="stat_clients">
          <div className="p-3 bg-orange-500/10 rounded-lg text-orange-500">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#888] uppercase tracking-wider">Clientes Activos</p>
            <h3 className="text-2xl font-bold text-white mt-1">{activeClients}</h3>
            <span className="text-xs text-[#666]">Prospección en curso: {leads.filter(l => l.currentStatus === 'Prospectado').length}</span>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="p-5 bg-[#0D0D0D] border border-[#222] rounded-xl flex items-center space-x-4" id="stat_conversion">
          <div className="p-3 bg-amber-500/10 rounded-lg text-amber-400">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#888] uppercase tracking-wider">Conversión de Leads</p>
            <h3 className="text-2xl font-bold text-white mt-1">{leadConversionRate}%</h3>
            <span className="text-xs text-amber-500/80 font-medium mt-0.5 inline-block">Óptimo (Meta: 40%)</span>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="p-5 bg-[#0D0D0D] border border-[#222] rounded-xl flex items-center space-x-4" id="stat_estimated_roi">
          <div className="p-3 bg-orange-500/10 rounded-lg text-orange-400">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#888] uppercase tracking-wider">ROI Promedio</p>
            <h3 className="text-2xl font-bold text-white mt-1">420%</h3>
            <span className="text-xs text-amber-500 font-semibold">Bajo costo operativo</span>
          </div>
        </div>
      </div>

      {/* AI Daily Coach (Módulo 10) */}
      <div className="p-6 bg-gradient-to-b from-[#151515] to-[#0D0D0D] border border-[#222] rounded-2xl relative overflow-hidden shadow-xl" id="ai_coach_highlight_card">
        {/* Glow effect */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-500/5 rounded-full blur-3xl -ml-20 -mb-20"></div>
        
        <div className="relative flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-500 font-display">AI REVENUE COACH • RECOMENDACIÓN DIARIA</span>
            </div>
            
            <h2 className="text-2xl lg:text-3xl font-bold text-white tracking-tight leading-tight font-display">
              {coachTip.bestOpportunityTitle}
            </h2>
            
            <p className="text-slate-350 text-sm leading-relaxed">
              {coachTip.recommendedAction}
            </p>

            <div className="flex flex-wrap gap-4 pt-1 text-xs text-[#888]">
              <div className="flex items-center gap-1 bg-[#151515] px-3 py-1.5 rounded-lg border border-[#222]">
                <span className="font-semibold text-white">Nicho:</span> {coachTip.bestNiche}
              </div>
              <div className="flex items-center gap-1 bg-[#151515] px-3 py-1.5 rounded-lg border border-[#222]">
                <span className="font-semibold text-white">Riesgo:</span> 
                <span className={coachTip.estimatedRisk === 'Bajo' ? 'text-amber-500' : 'text-amber-500 font-bold'}>
                  {coachTip.estimatedRisk}
                </span>
              </div>
              <div className="flex items-center gap-1 bg-[#151515] px-3 py-1.5 rounded-lg border border-[#222]">
                <span className="font-semibold text-white">ROI Estimado:</span> 
                <span className="text-amber-500 font-bold">{coachTip.expectedROI}</span>
              </div>
            </div>

            {coachTip.coachThoughts && (
              <p className="text-xs italic text-[#AAA] bg-[#0A0A0A] p-3 rounded-lg border border-[#222] mt-2">
                " {coachTip.coachThoughts} "
              </p>
            )}
          </div>

          <div className="flex sm:flex-row lg:flex-col gap-3 w-full lg:w-auto shrink-0 justify-end">
            <button
              onClick={onRefreshCoach}
              disabled={isLoading}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-[#111] hover:bg-[#1A1A1A] border border-[#222] text-white font-medium text-sm rounded-xl transition-all disabled:opacity-50"
              id="coach_regenerate_btn"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              Analizar Nuevamente
            </button>
            <button
              onClick={() => onSetTab('coach')}
              className="flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-amber-500 to-orange-600 hover:brightness-110 text-black font-bold text-sm rounded-xl transition-all shadow-md shadow-amber-500/10"
              id="coach_consult_btn"
            >
              <Zap className="w-4 h-4 text-black" />
              Consultar Coach Chat
            </button>
          </div>
        </div>
      </div>

      {/* Main Charts Area (Módulo 9) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="dashboard_visuals_grid">
        {/* Timeline Chart */}
        <div className="lg:col-span-2 p-6 bg-[#0D0D0D] border border-[#222] rounded-2xl flex flex-col shadow-xl" id="revenue_trend_panel">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-base font-bold text-white font-display">Histórico de Flujo de Caja</h3>
              <p className="text-xs text-[#888]">Evolución temporal de ingresos directos y afiliaciones</p>
            </div>
            <div className="flex gap-2 text-xs text-[#888] bg-[#0A0A0A] p-1 rounded-lg border border-[#222]">
              <span className="px-2.5 py-1 bg-[#1A1A1A] text-white rounded">Dólares (USD)</span>
            </div>
          </div>

          <div className="h-72 w-full" id="revenue_area_chart_wrapper">
            {timelineData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={timelineData}>
                  <defs>
                     <linearGradient id="colorIngresos" x1="0" y1="0" x2="0" y2="1">
                       <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2}/>
                       <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                     </linearGradient>
                     <linearGradient id="colorAcumulado" x1="0" y1="0" x2="0" y2="1">
                       <stop offset="5%" stopColor="#ea580c" stopOpacity={0.15}/>
                       <stop offset="95%" stopColor="#ea580c" stopOpacity={0}/>
                     </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                  <XAxis dataKey="date" stroke="#666" fontSize={11} tickLine={false} />
                  <YAxis stroke="#666" fontSize={11} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0D0D0D', borderColor: '#222', borderRadius: '8px', color: '#E0E0E0' }}
                    labelStyle={{ fontWeight: 'bold', color: '#f59e0b' }}
                  />
                  <Area type="monotone" dataKey="Ingresos" stroke="#f59e0b" strokeWidth={2} fillOpacity={1} fill="url(#colorIngresos)" />
                  <Area type="monotone" dataKey="Acumulado" stroke="#ea580c" strokeWidth={1.5} strokeDasharray="4 4" fillOpacity={1} fill="url(#colorAcumulado)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-[#555] text-sm">
                No hay historial de ingresos disponible
              </div>
            )}
          </div>
        </div>

        {/* Channels Split */}
        <div className="p-6 bg-[#0D0D0D] border border-[#222] rounded-2xl flex flex-col justify-between shadow-xl" id="revenue_sources_panel">
          <div>
            <h3 className="text-base font-bold text-white font-display">Canales de Monetización</h3>
            <p className="text-xs text-[#888] mb-6">Split acumulado de ingresos por categoría de servicio</p>
          </div>

          <div className="h-52 w-full mb-4 flex items-center justify-center" id="channel_bar_chart_wrapper">
            {channelChartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={channelChartData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#222" horizontal={false} />
                  <XAxis type="number" stroke="#666" fontSize={10} tickLine={false} />
                  <YAxis dataKey="name" type="category" stroke="#666" fontSize={10} tickLine={false} width={80} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0D0D0D', borderColor: '#222', borderRadius: '8px', color: '#E0E0E0' }}
                  />
                  <Bar dataKey="USD" radius={[0, 4, 4, 0]}>
                    {channelChartData.map((entry, index) => {
                      const ELEGANT_COLORS = ['#f59e0b', '#ea580c', '#eab308', '#f97316'];
                      return <Cell key={`cell-${index}`} fill={ELEGANT_COLORS[index % ELEGANT_COLORS.length]} />;
                    })}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-[#555] text-xs">Sin registros de canales</div>
            )}
          </div>

          <div className="space-y-2 pt-2 border-t border-[#222]" id="channel_legend_list">
            {channelChartData.map((item, idx) => {
              const ELEGANT_COLORS = ['#f59e0b', '#ea580c', '#eab308', '#f97316'];
              return (
                <div key={item.name} className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: ELEGANT_COLORS[idx % ELEGANT_COLORS.length] }}></div>
                    <span className="text-[#AAA]">{item.name}</span>
                  </div>
                  <span className="font-bold text-white">${item.USD} USD</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Underworld Row: Manual Simulator & Recent log notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" id="dashboard_lower_row_panels">
        {/* Manual Revenue / Transaction Logger */}
        <div className="p-6 bg-[#0D0D0D] border border-[#222] rounded-2xl flex flex-col justify-between shadow-xl" id="revenue_simulator_card">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Zap className="w-4 h-4 text-amber-500" />
              <h3 className="text-base font-bold text-white font-display">Registrador de Ingresos Legítimos</h3>
            </div>
            <p className="text-xs text-[#888] mb-6">
              Registra un pago real o comisión asegurada en tu base de datos para recalcular las estadísticas y el ROI de tus campañas.
            </p>
          </div>

          <form onSubmit={handleSimSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-[#888] uppercase tracking-wider mb-1.5">Monto (USD)</label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-[#555] text-sm">$</span>
                  <input
                    type="number"
                    value={simAmount}
                    onChange={(e) => setSimAmount(e.target.value)}
                    className="w-full bg-[#0A0A0A] border border-[#222] focus:border-amber-500 py-2 pl-7 pr-3 text-sm text-white rounded-lg outline-none transition-all placeholder-[#444]"
                    placeholder="Monto"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#888] uppercase tracking-wider mb-1.5">Canal Comercial</label>
                <select
                  value={simType}
                  onChange={(e) => setSimType(e.target.value)}
                  className="w-full bg-[#0A0A0A] border border-[#222] focus:border-amber-500 py-2 px-3 text-sm text-white rounded-lg outline-none transition-all"
                >
                  <option value="servicio_ia">Servicio IA / Agente</option>
                  <option value="afiliacion">Afiliación SaaS</option>
                  <option value="venta_directa">Venta Directa Micro SaaS</option>
                  <option value="lead_refered">Referimiento calificado</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#888] uppercase tracking-wider mb-1.5">Descripción de la Actividad</label>
              <input
                type="text"
                value={simDesc}
                onChange={(e) => setSimDesc(e.target.value)}
                className="w-full bg-[#0A0A0A] border border-[#222] focus:border-amber-500 py-1.5 px-3 text-sm text-white rounded-lg outline-none transition-all placeholder-[#444]"
                placeholder="Por ej. Cierre de catálogo digital para Restaurant El Sol"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#888] uppercase tracking-wider mb-1.5">Empresa / Lead Asociado (Opcional)</label>
              <select
                value={simLead}
                onChange={(e) => setSimLead(e.target.value)}
                className="w-full bg-[#0A0A0A] border border-[#222] focus:border-amber-500 py-1.5 px-3 text-sm text-white rounded-lg outline-none transition-all"
              >
                <option value="">Ninguno / Venta directa externa</option>
                {leads.map(lead => (
                  <option key={lead.id} value={lead.businessName}>{lead.businessName}</option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-gradient-to-r from-amber-500 to-orange-600 hover:brightness-110 text-black font-black uppercase tracking-wider rounded-lg text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4 text-black stroke-[3px]" />
              Grabar Ingreso Realizado
            </button>
          </form>
        </div>

        {/* Transaction History Logs */}
        <div className="p-6 bg-[#0D0D0D] border border-[#222] rounded-2xl flex flex-col justify-between shadow-xl" id="recent_earnings_log">
          <div>
            <h3 className="text-base font-bold text-white font-display mb-1">Registro de Flujos Recientes</h3>
            <p className="text-xs text-[#888] mb-4 font-display">Trazabilidad completa de auditoría financiera</p>

            <div className="space-y-3 max-h-56 overflow-y-auto pr-1" id="earnings_log_list">
              {[...revenueEvents]
                .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                .map(event => (
                  <div key={event.id} className="p-3 bg-[#0A0A0A] border border-[#222] rounded-xl flex justify-between items-center text-xs">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5">
                        <span className={`w-2 h-2 rounded-full ${
                          event.type === 'servicio_ia' ? 'bg-amber-450' :
                          event.type === 'afiliacion' ? 'bg-amber-500' :
                          event.type === 'venta_directa' ? 'bg-orange-500' : 'bg-orange-600'
                        }`}></span>
                        <p className="font-bold text-[#E0E0E0]">{event.description}</p>
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-[#666]">
                        <span>{event.date}</span>
                        {event.leadName && (
                          <>
                            <span>•</span>
                            <span className="text-[#888] font-mono italic">{event.leadName}</span>
                          </>
                        )}
                      </div>
                    </div>
                    <span className="font-bold text-amber-500 text-sm ml-2">+${event.amountUSD} USD</span>
                  </div>
              ))}
            </div>
          </div>

          <div className="text-[11px] text-center text-[#555] italic pt-3 border-t border-[#222]" id="safety_regulatory_label">
            Aviso Legal: Los importes registrados corresponden a ingresos y comisiones comerciales legítimas recibidas. El volumen y rentabilidad de su negocio dependerá de la correcta ejecución de sus campañas y del cumplimiento efectivo de sus contratos de servicio.
          </div>
        </div>
      </div>
    </div>
  );
}
