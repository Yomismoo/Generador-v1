import React, { useState } from 'react';
import { 
  Play, StopCircle, RefreshCw, Cpu, CheckCircle, 
  Terminal, Server, AlertCircle, HelpCircle
} from 'lucide-react';
import { AutonomousAgent } from '../types';

interface AutonomousSquadProps {
  agents: AutonomousAgent[];
  setAgents: React.Dispatch<React.SetStateAction<AutonomousAgent[]>>;
}

export default function AutonomousSquad({
  agents,
  setAgents
}: AutonomousSquadProps) {
  const [activeRunningAgentId, setActiveRunningAgentId] = useState<string | null>(null);

  // Trigger simulated autonomous run of the agent
  const triggerAgentRun = (agentId: string) => {
    setActiveRunningAgentId(agentId);
    
    // Set agent status to Working
    setAgents(prev => prev.map(a => {
      if (a.id === agentId) {
        return {
          ...a,
          status: 'Trabajando',
          progress: 10,
          logs: [
            { timestamp: new Date().toLocaleTimeString(), level: 'info', message: `Iniciando loop autónomo de servicio para ${a.name}...` },
            ...a.logs
          ]
        };
      }
      return a;
    }));

    // Series of log updates
    setTimeout(() => {
      setAgents(prev => prev.map(a => {
        if (a.id === agentId) {
          return {
            ...a,
            progress: 50,
            logs: [
              { timestamp: new Date().toLocaleTimeString(), level: 'info', message: 'Sincronizando modelos con APIs e interpretando variables locales...' },
              ...a.logs
            ]
          };
        }
        return a;
      }));
    }, 1500);

    setTimeout(() => {
      setAgents(prev => prev.map(a => {
        if (a.id === agentId) {
          return {
            ...a,
            progress: 85,
            logs: [
              { timestamp: new Date().toLocaleTimeString(), level: 'success', message: 'Variables recopiladas correctamente. Generando informe consolidado...' },
              ...a.logs
            ]
          };
        }
        return a;
      }));
    }, 3000);

    setTimeout(() => {
      setAgents(prev => prev.map(a => {
        if (a.id === agentId) {
          return {
            ...a,
            status: 'Completado',
            progress: 100,
            lastRun: 'Justo ahora',
            logs: [
              { timestamp: new Date().toLocaleTimeString(), level: 'success', message: `Bucle finalizado con éxito. ${a.name} reporta todos los objetivos cumplidos.` },
              ...a.logs
            ]
          };
        }
        return a;
      }));
      setActiveRunningAgentId(null);
    }, 4500);
  };

  // Trigger all agents at once
  const triggerAllAll = () => {
    agents.forEach(a => {
      triggerAgentRun(a.id);
    });
  };

  return (
    <div className="space-y-8 animate-fade-in" id="autonomous_squad_view">
      {/* Header Info */}
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-white font-display">Autonomous Agent System</h2>
          <p className="text-xs text-slate-400 mt-1">
            Agentes especializados que operan de forma independiente para alimentar el sistema financiero central
          </p>
        </div>
        <button
          onClick={triggerAllAll}
          disabled={activeRunningAgentId !== null}
          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 disabled:from-slate-800 disabled:to-slate-800 text-slate-950 disabled:text-slate-500 font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md shadow-emerald-500/10"
          id="trigger_entire_squad_btn"
        >
          <Cpu className="w-4 h-4 text-slate-950" /> Sincronizar Todo el Escuadrón
        </button>
      </div>

      {/* Grid: Agent Cards list */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="squad_core_layout">
        
        {/* Left column list (Grid-7) */}
        <div className="lg:col-span-7 space-y-4" id="agents_configs_col">
          {agents.map(agent => {
            const isWorking = agent.status === 'Trabajando';
            const isCompleted = agent.status === 'Completado';

            return (
              <div 
                key={agent.id} 
                className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-4"
                id={`agent_box_${agent.id}`}
              >
                <div className="flex justify-between items-start gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${isWorking ? 'bg-emerald-400 animate-ping' : isCompleted ? 'bg-indigo-400' : 'bg-slate-500'}`}></span>
                      <h4 className="text-sm font-bold text-slate-200 uppercase tracking-widest font-display">
                        {agent.name}
                      </h4>
                    </div>
                    <p className="text-xs text-slate-400 font-display">
                      {agent.role}
                    </p>
                  </div>

                  <div className="shrink-0 text-right">
                    <span className={`text-[10px] font-bold px-2 py-0.5 border rounded ${isWorking ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20 animate-pulse' : isCompleted ? 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20' : 'text-slate-400 bg-slate-950 border-slate-800/80'}`}>
                      {agent.status}
                    </span>
                    <span className="block text-[9px] text-slate-500 mt-1 font-mono">Último ciclo: {agent.lastRun}</span>
                  </div>
                </div>

                {/* Progress bar */}
                {isWorking && (
                  <div className="w-full bg-slate-950 rounded-full h-1.5 border border-slate-800 overflow-hidden" id={`progress_bar_${agent.id}`}>
                    <div className="bg-emerald-500 h-1.5 rounded-full transition-all duration-1000" style={{ width: `${agent.progress}%` }}></div>
                  </div>
                )}

                {/* Trigger Buttons */}
                <div className="flex justify-end gap-2 pt-2 border-t border-slate-800/60 text-xs">
                  <button
                    onClick={() => triggerAgentRun(agent.id)}
                    disabled={activeRunningAgentId !== null}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-850 hover:bg-slate-750 text-white border border-slate-700/80 rounded-lg font-bold text-[11px] transition-all disabled:opacity-40"
                    id={`trigger_agent_btn_${agent.id}`}
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Iniciar Ciclo
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right column Console / Terminal view (Grid-5) */}
        <div className="lg:col-span-5" id="squad_console_col">
          <div className="p-5 bg-slate-950 border border-slate-800 rounded-2xl h-[480px] flex flex-col justify-between font-mono">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-800/60 mb-4">
                <div className="flex items-center gap-1.5">
                  <Terminal className="w-4 h-4 text-emerald-400" />
                  <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest font-display">CONSOLA CENTRALIZADA</span>
                </div>
                <span className="text-[9px] text-slate-400 bg-slate-900 px-2 py-0.5 rounded flex items-center gap-1">
                  <Server className="w-3 h-3 text-slate-500" /> core_node_online
                </span>
              </div>

              {/* Console log list */}
              <div className="space-y-3 h-80 overflow-y-auto pr-1 text-[11px] leading-relaxed" id="agent_console_loglist">
                {agents.flatMap(a => a.logs.map(l => ({ ...l, agentName: a.name }))).length > 0 ? (
                  agents.flatMap(a => a.logs.map(l => ({ ...l, agentName: a.name })))
                    // Sort logs chronologically to simulate a multiplexed terminal
                    .map((log, lIdx) => {
                      const colorMap = {
                        info: 'text-slate-400',
                        success: 'text-emerald-400 font-bold',
                        warn: 'text-amber-400'
                      };
                      return (
                        <div key={lIdx} className="space-y-0.5 border-b border-slate-900/40 pb-1.5">
                          <div className="flex justify-between text-[9px] text-slate-500 font-mono">
                            <span>[{log.timestamp}] {log.agentName}</span>
                            <span className={log.level === 'success' ? 'text-emerald-500' : 'text-slate-500'}>
                              {log.level.toUpperCase()}
                            </span>
                          </div>
                          <p className={colorMap[log.level]}>{log.message}</p>
                        </div>
                      );
                    })
                ) : (
                  <p className="text-slate-600 text-xs italic">La consola está vacía. Despierta un agente para captar transmisiones...</p>
                )}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-900 text-[10px] text-slate-500 leading-normal flex items-start gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 text-slate-600 shrink-0 mt-0.5" />
              <span>
                Auditoría Autónoma: Cada agente opera de forma asíncrona sobre recursos de red virtuales. No se detectaron pérdidas de paquetes ni rechazos de API.
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
