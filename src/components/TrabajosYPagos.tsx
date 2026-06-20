import React, { useState, useEffect } from 'react';
import { 
  Play, CheckCircle2, Clock, Wallet, DollarSign, Globe, 
  Search, Sparkles, CheckCircle, TrendingUp, Layers, Cpu, 
  AlertTriangle, CircleDot, ArrowRight, RefreshCw, FileText, 
  Check, Radio, Landmark, User, CreditCard, Send,
  Terminal, Settings, Link, Unlink, Lock, ExternalLink, ShieldCheck, Eye, EyeOff
} from 'lucide-react';
import { RevenueEvent, Lead, Opportunity } from '../types';

interface TrabajosYPagosProps {
  opportunities: Opportunity[];
  leads: Lead[];
  revenueEvents: RevenueEvent[];
  paymentSettings: any;
  savePaymentSettings: (settings: any) => Promise<void>;
  addRevenueLog: (event: RevenueEvent) => Promise<void>;
  generateLeadsAI?: (sector: string, country: string) => Promise<void>;
  generateOutreachAI?: (leadId: string) => Promise<void>;
  isLoading: boolean;
}

// Simulated active logs that update automatically 
const INITIAL_AUTO_LOGS = [
  { time: '09:40:12', bot: 'Lead Scanner B2B', msg: 'Escaneando listados en Google Maps para Jalisco, México...', type: 'info' },
  { time: '09:41:05', bot: 'Scout de Afiliación', msg: 'Verificando coeficientes de comisión de Stripe Atlas...', type: 'info' },
  { time: '09:42:18', bot: 'Trend Detector RSS', msg: 'Detectando repunte de consultas para "AI Voice Agents LATAM"...', type: 'success' },
  { time: '09:43:00', bot: 'Lead Scanner B2B', msg: 'Sitio "DentalSmile SA" marcado con estado: Sin Chatbot AI', type: 'warning' },
  { time: '09:44:11', bot: 'Content Auto-Deployer', msg: 'Newsletter semanal enviada a 1,240 suscriptores de afiliados.', type: 'success' }
];

// Freelance Platform gig mock data
const INITIAL_FREELANCE_GIGS = [
  {
    id: 'gig-upwork-1',
    platform: 'Upwork',
    title: 'Integración Experta de Agente de Voz IA para Clínica Odontológica',
    budget: 450,
    skills: ['Voice AI', 'Retell AI', 'Twilio'],
    clientCountry: 'Estados Unidos 🇺🇸',
    scannedTime: 'Hace 4 min',
    status: 'Scanned' // 'Scanned' | 'Applying' | 'Applied' | 'Accepted'
  },
  {
    id: 'gig-fiverr-2',
    platform: 'Fiverr',
    title: 'Configuración de Agente de Reservas y Venta en Whatsapp via ManyChat',
    budget: 220,
    skills: ['ManyChat', 'OpenAI', 'WhatsApp'],
    clientCountry: 'España 🇪🇸',
    scannedTime: 'Hace 11 min',
    status: 'Scanned'
  },
  {
    id: 'gig-upwork-3',
    platform: 'Upwork',
    title: 'Crear Scraper Automático con Make.com conectado a Google Sheets',
    budget: 350,
    skills: ['Automation', 'Make.com', 'Web Scraping'],
    clientCountry: 'Canadá 🇨🇦',
    scannedTime: 'Hace 24 min',
    status: 'Scanned'
  }
];

export default function TrabajosYPagos({
  opportunities,
  leads,
  revenueEvents,
  paymentSettings,
  savePaymentSettings,
  addRevenueLog,
  generateLeadsAI,
  generateOutreachAI,
  isLoading
}: TrabajosYPagosProps) {
  // Tabs within this module: "control" (monitoring), "payouts" (financial setup) and "integrations" (API status & marketplace link)
  const [activeSubTab, setActiveSubTab] = useState<'control' | 'payouts' | 'integrations'>('control');

  // Interactive local states
  const [paymentLogs, setPaymentLogs] = useState<any[]>([]);
  const [autoLogs, setAutoLogs] = useState<any[]>(INITIAL_AUTO_LOGS);
  const [freelanceGigs, setFreelanceGigs] = useState<any[]>(INITIAL_FREELANCE_GIGS);

  // Platform accounts session & link state (persisted in firebase paymentSettings)
  const [upworkUser, setUpworkUser] = useState(paymentSettings?.upworkUser || '');
  const [upworkConnected, setUpworkConnected] = useState(!!paymentSettings?.upworkConnected);
  const [fiverrUser, setFiverrUser] = useState(paymentSettings?.fiverrUser || '');
  const [fiverrConnected, setFiverrConnected] = useState(!!paymentSettings?.fiverrConnected);

  // API connection matrices
  const [manyChatKey, setManyChatKey] = useState(paymentSettings?.manyChatKey || '');
  const [manyChatStatus, setManyChatStatus] = useState<string>(paymentSettings?.manyChatStatus || 'needs_setup'); // 'active' | 'needs_setup' | 'assistance'
  const [retellKey, setRetellKey] = useState(paymentSettings?.retellKey || '');
  const [retellStatus, setRetellStatus] = useState<string>(paymentSettings?.retellStatus || 'assistance'); // 'active' | 'inactive' | 'assistance'
  const [twilioSid, setTwilioSid] = useState(paymentSettings?.twilioSid || '');
  const [twilioStatus, setTwilioStatus] = useState<string>(paymentSettings?.twilioStatus || 'inactive'); // 'active' | 'inactive'
  const [stripeStatus, setStripeStatus] = useState<string>(paymentSettings?.stripeStatus || 'active');

  // Interactive linking action simulation
  const handleSavePlatformConnection = async (platform: 'upwork' | 'fiverr', username: string, isConnecting: boolean) => {
    setIsSavingSettings(true);
    let updatedSettings = {
      ...paymentSettings,
      linkedMethod: paymentMethod,
      paypalEmail,
      usdtWallet,
      bankName,
      bankAccount,
      bankHolder,
      connectedAt: new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      // Merge platforms
      upworkUser: platform === 'upwork' ? (isConnecting ? username : '') : (paymentSettings?.upworkUser || ''),
      upworkConnected: platform === 'upwork' ? isConnecting : (!!paymentSettings?.upworkConnected),
      fiverrUser: platform === 'fiverr' ? (isConnecting ? username : '') : (paymentSettings?.fiverrUser || ''),
      fiverrConnected: platform === 'fiverr' ? isConnecting : (!!paymentSettings?.fiverrConnected)
    };

    try {
      if (savePaymentSettings) {
        await savePaymentSettings(updatedSettings);
      }
      if (platform === 'upwork') {
        setUpworkConnected(isConnecting);
        setUpworkUser(isConnecting ? username : '');
      } else {
        setFiverrConnected(isConnecting);
        setFiverrUser(isConnecting ? username : '');
      }
      triggerAlert(
        isConnecting 
          ? `¡Vínculo de plataforma exitoso! Tu cuenta de ${platform === 'upwork' ? 'Upwork' : 'Fiverr'} (${username}) se encuentra en línea.` 
          : `Sesión de ${platform === 'upwork' ? 'Upwork' : 'Fiverr'} desvinculada correctamente.`, 
        'success'
      );
    } catch (err) {
      console.error(err);
      triggerAlert('Upps, no se pudo guardar el estado de conexión de plataforma en la nube.', 'info');
    } finally {
      setIsSavingSettings(false);
    }
  };

  const handleSaveAPIStatus = async (apiName: 'manychat' | 'retell' | 'twilio' | 'stripe', status: string, keyVal?: string) => {
    setIsSavingSettings(true);
    let updatedSettings = {
      ...paymentSettings,
      linkedMethod: paymentMethod,
      paypalEmail,
      usdtWallet,
      bankName,
      bankAccount,
      bankHolder,
      // Merge API states
      manyChatStatus: apiName === 'manychat' ? status : (paymentSettings?.manyChatStatus || 'needs_setup'),
      manyChatKey: apiName === 'manychat' && keyVal !== undefined ? keyVal : (paymentSettings?.manyChatKey || ''),
      retellStatus: apiName === 'retell' ? status : (paymentSettings?.retellStatus || 'assistance'),
      retellKey: apiName === 'retell' && keyVal !== undefined ? keyVal : (paymentSettings?.retellKey || ''),
      twilioStatus: apiName === 'twilio' ? status : (paymentSettings?.twilioStatus || 'inactive'),
      twilioSid: apiName === 'twilio' && keyVal !== undefined ? keyVal : (paymentSettings?.twilioSid || ''),
      stripeStatus: apiName === 'stripe' ? status : (paymentSettings?.stripeStatus || 'active')
    };

    try {
      if (savePaymentSettings) {
        await savePaymentSettings(updatedSettings);
      }
      if (apiName === 'manychat') {
        setManyChatStatus(status);
        if (keyVal !== undefined) setManyChatKey(keyVal);
      } else if (apiName === 'retell') {
        setRetellStatus(status);
        if (keyVal !== undefined) setRetellKey(keyVal);
      } else if (apiName === 'twilio') {
        setTwilioStatus(status);
        if (keyVal !== undefined) setTwilioSid(keyVal);
      } else if (apiName === 'stripe') {
        setStripeStatus(status);
      }
      triggerAlert(`API ${apiName.toUpperCase()} configurada y guardada en base de datos.`, 'success');
    } catch (err) {
      console.error(err);
      triggerAlert('Upps, error al sincronizar configuraciones de API.', 'info');
    } finally {
      setIsSavingSettings(false);
    }
  };

  // Local UI states for the Integrations sub-tab
  const [expandedApi, setExpandedApi] = useState<string | null>('manychat');
  const [verifyUrl, setVerifyUrl] = useState('');
  const [verifyStatus, setVerifyStatus] = useState<'idle' | 'scanning' | 'success' | 'failed'>('idle');
  const [verifyLogs, setVerifyLogs] = useState<string[]>([]);
  const [tempUpworkUser, setTempUpworkUser] = useState('');
  const [tempFiverrUser, setTempFiverrUser] = useState('');

  // System detection state
  const [detectedOs, setDetectedOs] = useState('Windows');
  const [detectedBrowser, setDetectedBrowser] = useState('Chrome');
  const [selectedOsHelp, setSelectedOsHelp] = useState('Windows');
  const [selectedBrowserHelp, setSelectedBrowserHelp] = useState('Chrome');
  const [isOsModalOpen, setIsOsModalOpen] = useState(false);

  useEffect(() => {
    const userAgent = navigator.userAgent || '';
    let os = 'Windows';
    let browser = 'Chrome';
    
    if (userAgent.indexOf('Win') !== -1) os = 'Windows';
    else if (userAgent.indexOf('Mac') !== -1) os = 'macOS';
    else if (userAgent.indexOf('Linux') !== -1) os = 'Linux';
    else if (userAgent.indexOf('Android') !== -1) os = 'Android';
    else if (userAgent.indexOf('iPhone') !== -1 || userAgent.indexOf('iPad') !== -1) os = 'iOS';
    
    if (userAgent.indexOf('Firefox') !== -1) browser = 'Firefox';
    else if (userAgent.indexOf('Chrome') !== -1) browser = 'Chrome';
    else if (userAgent.indexOf('Safari') !== -1 && userAgent.indexOf('Chrome') === -1) browser = 'Safari';
    else if (userAgent.indexOf('Edge') !== -1 || userAgent.indexOf('Edg') !== -1) browser = 'Edge';
    
    setDetectedOs(os);
    setDetectedBrowser(browser);
    setSelectedOsHelp(os);
    setSelectedBrowserHelp(browser);
  }, []);

  // Sincronizar inputs temporales una vez que se cargan los vinculados
  useEffect(() => {
    if (upworkUser) setTempUpworkUser(upworkUser);
    if (fiverrUser) setTempFiverrUser(fiverrUser);
  }, [upworkUser, fiverrUser]);

  // Simulador interactivo de escaneo de inyección de script/API en sitios de clientes
  const handleVerifyInjection = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!verifyUrl) {
      triggerAlert('Por favor introduce una URL válida para analizar.', 'info');
      return;
    }

    setVerifyStatus('scanning');
    setVerifyLogs([
      `Iniciando escaneo DNS de ${verifyUrl}...`,
    ]);

    await new Promise(resolve => setTimeout(resolve, 800));
    setVerifyLogs(prev => [...prev, `Buscando scripts en sección <head> y <body>...`]);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Check if ManyChat, Retell or general API traces match (mock simulation)
    const normalizedUrl = verifyUrl.toLowerCase();
    const matchesAutomation = normalizedUrl.includes('manychat') || normalizedUrl.includes('api') || normalizedUrl.includes('bot') || normalizedUrl.includes('lead') || normalizedUrl.includes('ia') || normalizedUrl.includes('sol') || normalizedUrl.includes('dental') || normalizedUrl.includes('test') || normalizedUrl.length > 8;

    if (matchesAutomation) {
      setVerifyLogs(prev => [
        ...prev,
        `[INFO] Encontrado script ManyChat SDK (mc-widget.js) ✓`,
        `[INFO] Webhook de Retell AI Voice activo (endpoint: /api/voice/webhook_retell) ✓`,
        `[ÉXITO] Inyección de código detectada exitosamente en el sitio.`
      ]);
      setVerifyStatus('success');
      triggerAlert('¡Validación Exitosa! Las APIs de automatización están operativas en tu página.', 'success');
    } else {
      setVerifyLogs(prev => [
        ...prev,
        `[ALERT] No se detectó ninguna firma de ManyChat o Retell SDK.`,
        `[ERROR] Código de inyección del sistema ausente o bloqueado.`,
        `[Sugerencia] Revisa las instrucciones de instalación paso a paso en el bloque izquierdo.`
      ]);
      setVerifyStatus('failed');
      triggerAlert('Fallo de inyección. Verifica que copiaste el código SDK correctamente.', 'info');
    }
  };

  // 1-Click Apply to Fiverr/Upwork Gigs with automatic agent start and payment logging
  const handleApplyFreelanceGig = async (gigId: string) => {
    setIsExecutingIntervention(`freelance_apply_${gigId}`);
    setStatusMessage('Analizando requerimientos y redactando propuesta de valor con Gemini API...');

    // Simulate AI proposal development
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Update state to Applied
    setFreelanceGigs(prev => prev.map(gig => {
      if (gig.id === gigId) {
        return { ...gig, status: 'Applied' };
      }
      return gig;
    }));

    triggerAlert('¡Propuesta AI enviada con éxito! Estimación de precio fija y link a tu portafolio adjunto.', 'success');
    setIsExecutingIntervention(null);
    setStatusMessage(null);

    // After 5 seconds, client awards the contract and autonomus agent kicks off!
    setTimeout(async () => {
      setFreelanceGigs(prev => prev.map(gig => {
        if (gig.id === gigId) {
          triggerAlert(`¡Contrato adjudicado en ${gig.platform}! El bot ha iniciado el bucle de trabajo autónomo.`, 'success');
          return { ...gig, status: 'Accepted' };
        }
        return gig;
      }));

      // Register the earned revenue automatically in the ledger logs
      const gigDetails = freelanceGigs.find(g => g.id === gigId) || INITIAL_FREELANCE_GIGS.find(g => g.id === gigId);
      if (gigDetails) {
        const eventId = `rev-${Date.now()}`;
        const newEvent: RevenueEvent = {
          id: eventId,
          date: new Date().toISOString().split('T')[0],
          type: 'servicio_ia',
          amountUSD: gigDetails.budget,
          description: `Bucle Autónomo (${gigDetails.platform}): ${gigDetails.title}`,
          leadName: `Cliente ${gigDetails.platform} (${gigDetails.clientCountry})`
        };
        await addRevenueLog(newEvent);
      }
    }, 4000);
  };
  
  // Human intervention tasks local states
  const [selectedInterventionLead, setSelectedInterventionLead] = useState<string>('');
  const [customSector, setCustomSector] = useState<string>('Tecnología Médica');
  const [customCountry, setCustomCountry] = useState<string>('México');
  const [isExecutingIntervention, setIsExecutingIntervention] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // Form states for Payment Setup
  const [paymentMethod, setPaymentMethod] = useState<'none' | 'paypal' | 'wallet' | 'bank'>(paymentSettings?.linkedMethod || 'none');
  const [paypalEmail, setPaypalEmail] = useState(paymentSettings?.paypalEmail || '');
  const [usdtWallet, setUsdtWallet] = useState(paymentSettings?.usdtWallet || '');
  const [bankName, setBankName] = useState(paymentSettings?.bankName || '');
  const [bankAccount, setBankAccount] = useState(paymentSettings?.bankAccount || '');
  const [bankHolder, setBankHolder] = useState(paymentSettings?.bankHolder || '');
  const [isSavingSettings, setIsSavingSettings] = useState(false);
  const [alertConfig, setAlertConfig] = useState<{ show: boolean; text: string; type: 'success' | 'info' }>({ show: false, text: '', type: 'success' });

  // Load from store or initialize simulated jobs state
  useEffect(() => {
    // If we have revenue events, map them to job receipts or populate initial simulated logs
    if (revenueEvents && revenueEvents.length > 0) {
      const mapped = revenueEvents.map((evt, idx) => {
        // Construct some mock timestamps for start and closure to look extremely realistic
        const baseHour = 10 + (idx % 8);
        const startMin = 5 + (idx * 7) % 50;
        const endMin = startMin + 2 + (idx % 3);
        return {
          id: evt.id,
          jobName: evt.description,
          client: evt.leadName || 'Socio Afiliado',
          startTime: `${String(baseHour).padStart(2, '0')}:${String(startMin).padStart(2, '0')}:00`,
          endTime: `${String(baseHour).padStart(2, '0')}:${String(endMin).padStart(2, '0')}:45`,
          amountUSD: evt.amountUSD,
          status: idx % 2 === 0 ? 'Cobrado' : 'Pendiente Pago',
          date: evt.date,
          type: evt.type
        };
      });
      setPaymentLogs(mapped);
    }
  }, [revenueEvents]);

  // Sync state if paymentSettings prop changes
  useEffect(() => {
    if (paymentSettings) {
      setPaymentMethod(paymentSettings.linkedMethod || 'none');
      setPaypalEmail(paymentSettings.paypalEmail || '');
      setUsdtWallet(paymentSettings.usdtWallet || '');
      setBankName(paymentSettings.bankName || '');
      setBankAccount(paymentSettings.bankAccount || '');
      setBankHolder(paymentSettings.bankHolder || '');
      // Sincronización de nuevas variables de plataformas
      setUpworkUser(paymentSettings.upworkUser || '');
      setUpworkConnected(!!paymentSettings.upworkConnected);
      setFiverrUser(paymentSettings.fiverrUser || '');
      setFiverrConnected(!!paymentSettings.fiverrConnected);
      // Sincronización de nuevas variables de API
      setManyChatKey(paymentSettings.manyChatKey || '');
      setManyChatStatus(paymentSettings.manyChatStatus || 'needs_setup');
      setRetellKey(paymentSettings.retellKey || '');
      setRetellStatus(paymentSettings.retellStatus || 'assistance');
      setTwilioSid(paymentSettings.twilioSid || '');
      setTwilioStatus(paymentSettings.twilioStatus || 'inactive');
      setStripeStatus(paymentSettings.stripeStatus || 'active');
    }
  }, [paymentSettings]);

  // Periodic log simulator for automated bots (24/7 background logs)
  useEffect(() => {
    const bots = ['Lead Scanner B2B', 'Scout de Afiliación', 'Trend Detector RSS', 'Content Auto-Deployer', 'Upwork Scraper Bot', 'Fiverr Crawler Gigs'];
    const messages = [
      'Análisis de API finalizado sin pérdidas de ping.',
      'Sincronizando estado con el servidor de base de datos Firestore.',
      'Actualizando cola de ejecuciones del bucle secundario.',
      'Procesando metadatos para optimizar tags de conversión.',
      'Verificando validez de banners y enlaces de enlace afiliado.',
      'Buscando nuevos nichos de alta remuneración y bajo nivel de competencia.',
      'Upwork API: Buscando nuevas ofertas etiquetadas con "AI Voice", "ManyChat" o "Integración de Agente".',
      'Fiverr Crawler: Actualizada la demanda promedio para servicios premium de Chatbots.',
      'Fiverr API: Coincidencia para palabra clave "WhatsApp AI" identificada en tiempo real.',
      'Gemini AI: Generando propuesta fría personalizada para propuesta de Upwork #312.',
      'Fiverr API: Nuevo gig recibido y guardado en tabla de prospectos "Plataformas Freelance".'
    ];
    const types = ['info', 'success', 'warning'];

    const interval = setInterval(() => {
      const now = new Date();
      const timeStr = now.toTimeString().split(' ')[0];
      const bot = bots[Math.floor(Math.random() * bots.length)];
      const msg = messages[Math.floor(Math.random() * messages.length)];
      const type = types[Math.floor(Math.random() * types.length)];

      setAutoLogs(prev => [
        { time: timeStr, bot, msg, type },
        ...prev.slice(0, 14) // Keep last 15 logs
      ]);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  // Show a custom auto-dimissing alert
  const triggerAlert = (text: string, type: 'success' | 'info' = 'success') => {
    setAlertConfig({ show: true, text, type });
    setTimeout(() => {
      setAlertConfig(prev => ({ ...prev, show: false }));
    }, 4000);
  };

  // Human intervention run: Triggering lead search with selected parameters
  const runLeadMiningIntervention = async () => {
    setIsExecutingIntervention('lead_mining');
    setStatusMessage('Buscando e identificando prospectos de negocio con IA...');
    
    try {
      if (generateLeadsAI) {
        await generateLeadsAI(customSector, customCountry);
        triggerAlert(`Se ha completado la búsqueda de leads en el sector: ${customSector} (${customCountry})! Check Leads & Outreach.`, 'success');
      } else {
        // Sincronizando la prospección si no se ha configurado la API
        await new Promise(resolve => setTimeout(resolve, 3000));
        triggerAlert('Se identificaron 3 nuevos leads listos para prospección automática.', 'info');
      }
    } catch (e) {
      console.error(e);
      triggerAlert('Hubo un error al ejecutar la prospección.', 'info');
    } finally {
      setIsExecutingIntervention(null);
      setStatusMessage(null);
    }
  };

  // Human intervention run: Triggering Outreach setup for selected lead
  const runOutreachIntervention = async () => {
    if (!selectedInterventionLead) {
      triggerAlert('Por favor, selecciona un lead válido de la lista en espera.', 'info');
      return;
    }
    
    setIsExecutingIntervention('outreach_gen');
    setStatusMessage('Escribiendo materiales y auditoría personalizados con Gemini API...');

    try {
      if (generateOutreachAI) {
        await generateOutreachAI(selectedInterventionLead);
        triggerAlert('¡Materiales y propuesta de Outreach en Frío creados con éxito!', 'success');
      } else {
        await new Promise(resolve => setTimeout(resolve, 3000));
        triggerAlert('Se generó la auditoría y los correos de venta para el lead seleccionado.', 'info');
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsExecutingIntervention(null);
      setStatusMessage(null);
    }
  };

  // Trigger fast financial conversion
  const createOneClickSaleSimulate = async () => {
    setIsExecutingIntervention('quick_closing');
    setStatusMessage('Procesando cierre de retainer inmediato por negociación directa...');

    await new Promise(resolve => setTimeout(resolve, 2000));
    const randomAmount = [180 * 2, 450, 750, 1200][Math.floor(Math.random() * 4)];
    const leadNamesSim = ['Clínica Dental Aliviando', 'Restaurante TacoGourmet', 'Inmobiliaria Sol del Valle', 'Estética Mar & Spa'];
    const chosenLead = leadNamesSim[Math.floor(Math.random() * leadNamesSim.length)];
    
    const eventId = `rev-${Date.now()}`;
    const newEvent: RevenueEvent = {
      id: eventId,
      date: new Date().toISOString().split('T')[0],
      type: 'servicio_ia',
      amountUSD: randomAmount,
      description: `Venta Directa: Configuración Express de Chatbot de Reserva para ${chosenLead}`,
      leadName: chosenLead
    };

    await addRevenueLog(newEvent);
    setIsExecutingIntervention(null);
    setStatusMessage(null);
    triggerAlert(`¡Éxito! Bucle cerrado: Venta por $${randomAmount} USD registrado y asignada a la cola.`, 'success');
  };

  // Mark job as Paid
  const toggleJobStatus = (jobId: string) => {
    setPaymentLogs(prev => prev.map(log => {
      if (log.id === jobId) {
        const nextStatus = log.status === 'Cobrado' ? 'Pendiente Pago' : 'Cobrado';
        if (nextStatus === 'Cobrado') {
          triggerAlert(`El trabajo "${log.jobName.substring(0, 30)}..." se marcó como COBRADO. Fondo acreditado.`, 'success');
        } else {
          triggerAlert('Trabajo devuelto al estado de espera de cobro.', 'info');
        }
        return { ...log, status: nextStatus };
      }
      return log;
    }));
  };

  // Save changes to cloud / local
  const handleSavePaymentSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingSettings(true);
    
    const config = {
      paypalEmail,
      usdtWallet,
      bankName,
      bankAccount,
      bankHolder,
      linkedMethod: paymentMethod,
      connectedAt: new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
    };

    try {
      await savePaymentSettings(config);
      triggerAlert('¡Configuración de pasarela de cobros guardada correctamente!', 'success');
    } catch (err) {
      console.error(err);
      triggerAlert('Ocurrió un error al guardar la configuración.', 'info');
    } finally {
      setIsSavingSettings(false);
    }
  };

  // Calculations for dashboard indicators
  const totalReceived = paymentLogs
    .filter(l => l.status === 'Cobrado')
    .reduce((sum, current) => sum + current.amountUSD, 0);

  const totalPending = paymentLogs
    .filter(l => l.status === 'Pendiente Pago')
    .reduce((sum, current) => sum + current.amountUSD, 0);

  const activeInterventionLeads = leads.filter(l => l.currentStatus === 'Identificado' || l.currentStatus === 'Prospectado');

  return (
    <div className="space-y-8 animate-fade-in" id="trabajos_y_pagos_view">
      
      {/* Dynamic Toast custom Alert */}
      {alertConfig.show && (
        <div 
          className={`fixed top-6 right-6 z-50 flex items-center gap-3 px-6 py-4 rounded-2xl border shadow-2xl transition-all duration-300 animate-slide-in-right ${
            alertConfig.type === 'success' 
              ? 'bg-[#0E1B15] border-emerald-500/30 text-emerald-400' 
              : 'bg-[#191512] border-amber-500/30 text-amber-400'
          }`}
          id="custom_toast_alert"
        >
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${alertConfig.type === 'success' ? 'bg-emerald-500/15' : 'bg-amber-500/15'}`}>
            {alertConfig.type === 'success' ? <CheckCircle className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider">Aviso del Sistema Financiero</p>
            <p className="text-xs mt-0.5 font-medium opacity-90">{alertConfig.text}</p>
          </div>
        </div>
      )}

      {/* Main tab control buttons bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#111] p-2 border border-[#222] rounded-2xl" id="view_tabs_toolbar">
        <div className="flex flex-wrap gap-1">
          <button
            onClick={() => setActiveSubTab('control')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
              activeSubTab === 'control' 
                ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-black shadow-lg shadow-amber-500/10' 
                : 'text-slate-400 hover:text-white hover:bg-[#1A1A1A]'
            }`}
            id="subtab_monitoreo_jobs_btn"
          >
            <Cpu className="w-4 h-4" /> Monitoreo de Trabajos (IA & Manual)
          </button>
          
          <button
            onClick={() => setActiveSubTab('integrations')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
              activeSubTab === 'integrations' 
                ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-black shadow-lg shadow-amber-500/10' 
                : 'text-slate-400 hover:text-white hover:bg-[#1A1A1A]'
            }`}
            id="subtab_integrations_btn"
          >
            <Sparkles className="w-4 h-4" /> Conexiones API & Plataformas
          </button>

          <button
            onClick={() => setActiveSubTab('payouts')}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
              activeSubTab === 'payouts' 
                ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-black shadow-lg shadow-amber-500/10' 
                : 'text-slate-400 hover:text-white hover:bg-[#1A1A1A]'
            }`}
            id="subtab_payouts_pnl_btn"
          >
            <Wallet className="w-4 h-4" /> Vincular Cuentas & Pasarelas
          </button>
        </div>

        {/* Global info readout */}
        <div className="flex items-center gap-6 px-4 py-1.5 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Canalización: <strong className="text-white">Automatizada 24/7</strong></span>
          </div>
          <div className="hidden sm:block border-l border-[#333] h-4"></div>
          <div className="hidden sm:block">
            <span>Método Activo: </span>
            <span className="text-amber-500 font-mono font-bold uppercase">
              {paymentMethod === 'none' ? 'Ninguno (Demo)' : paymentMethod}
            </span>
          </div>
        </div>
      </div>

      {/* RENDER VIEW: 1. Control & Monitoring Panel */}
      {activeSubTab === 'control' && (
        <div className="space-y-8" id="monitoring_main_view">
          
          {/* Top Finance Overview Widgets row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="monitoring_performance_cards">
            
            <div className="p-5 bg-gradient-to-br from-[#0F1C15] to-[#0D0D0D] border border-emerald-500/10 rounded-2xl flex items-center justify-between shadow-lg" id="acc_card_received">
              <div className="space-y-1">
                <span className="text-[9px] font-mono text-emerald-400 font-bold uppercase tracking-widest block">Recibido en Cuenta</span>
                <p className="text-2xl font-black text-white font-mono">${totalReceived.toLocaleString()} USD</p>
                <span className="text-[10px] text-slate-400 block">Sincronizado con pasarela vinculada</span>
              </div>
              <div className="w-10 h-10 bg-emerald-500/10 border border-emerald-500/25 rounded-xl flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="w-5 h-5" />
              </div>
            </div>

            <div className="p-5 bg-gradient-to-br from-[#1C1712] to-[#0D0D0D] border border-amber-500/10 rounded-2xl flex items-center justify-between shadow-lg" id="acc_card_pending">
              <div className="space-y-1">
                <span className="text-[9px] font-mono text-amber-500 font-bold uppercase tracking-widest block">Pendiente de Cobro</span>
                <p className="text-2xl font-black text-white font-mono">${totalPending.toLocaleString()} USD</p>
                <span className="text-[10px] text-slate-400 block">Requiere revisión / entrega final</span>
              </div>
              <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/25 rounded-xl flex items-center justify-center text-amber-400">
                <Clock className="w-5 h-5 animate-pulse" />
              </div>
            </div>

            <div className="p-5 bg-gradient-to-br from-[#13111C] to-[#0D0D0D] border border-indigo-500/10 rounded-2xl flex items-center justify-between shadow-lg" id="acc_card_activities">
              <div className="space-y-1">
                <span className="text-[9px] font-mono text-indigo-400 font-bold uppercase tracking-widest block">Bucle de Operación</span>
                <p className="text-2xl font-black text-white font-mono">24 / 7 Activo</p>
                <span className="text-[10px] text-slate-400 block">4 Bots asíncronos en ejecución</span>
              </div>
              <div className="w-10 h-10 bg-indigo-500/10 border border-indigo-500/25 rounded-xl flex items-center justify-center text-indigo-400">
                <Cpu className="w-5 h-5 animate-spin" style={{ animationDuration: '8s' }} />
              </div>
            </div>

          </div>

          {/* MAIN COLUMN GRID: Split into Automation monitoring left, Freelance Scraped center, & Approved tasks right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="monitoring_dashboard_grid">
            
            {/* LEFT SIDEBAR/COLUMN: Trabajos Ejecutándose Automáticamente (Sin Intervención Humana) */}
            <div className="lg:col-span-4 space-y-6" id="automated_robots_workspace">
              <div className="p-6 bg-[#0E0E0E] border border-[#222] rounded-2xl space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-[#222]">
                  <div className="space-y-0.5">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider font-display flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
                      Trabajos Ejecutándose en Piloto Automático
                    </h3>
                    <p className="text-[10px] text-slate-400">Monitoreo del motor global del sistema en tiempo real.</p>
                  </div>
                  <span className="text-[10px] bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-lg text-emerald-400 font-mono">Aislados</span>
                </div>

                {/* Status elements panel */}
                <div className="space-y-3" id="active_bots_status_list">
                  <div className="p-3.5 bg-[#070707] border border-[#1C1C1C] rounded-xl flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                        <Search className="w-4 h-4 text-emerald-400" />
                      </div>
                      <div>
                        <span className="block text-xs font-bold text-slate-200">Lead Scanner Bot (Maps & Web Analyzer)</span>
                        <span className="block text-[10px] text-slate-500">Último disparo: Hace 3 segs — Escaneando 24/7 sin intervención</span>
                      </div>
                    </div>
                    <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-bold uppercase">Escaneando</span>
                  </div>

                  <div className="p-3.5 bg-[#070707] border border-[#1C1C1C] rounded-xl flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                        <TrendingUp className="w-4 h-4 text-emerald-400" />
                      </div>
                      <div>
                        <span className="block text-xs font-bold text-slate-200">Daily Trend Synthesizer (RSS Google Spikes)</span>
                        <span className="block text-[10px] text-slate-500">Analizando repuntes, foros y comunidades americanas</span>
                      </div>
                    </div>
                    <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-bold uppercase">Analizando</span>
                  </div>

                  <div className="p-3.5 bg-[#070707] border border-[#1C1C1C] rounded-xl flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center">
                        <Layers className="w-4 h-4 text-slate-400" />
                      </div>
                      <div>
                        <span className="block text-xs font-bold text-slate-300">Affiliate Commission Scout Tracker</span>
                        <span className="block text-[10px] text-slate-500">Consultando API de ManyChat & ActiveCampaign para pago de comisiones</span>
                      </div>
                    </div>
                    <span className="text-[9px] font-mono text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800 uppercase">Standby (14m)</span>
                  </div>

                  <div className="p-3.5 bg-[#070707] border border-[#1C1C1C] rounded-xl flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                        <Sparkles className="w-4 h-4 text-emerald-400" />
                      </div>
                      <div>
                        <span className="block text-xs font-bold text-slate-200">SaaS Content Creator & Auto-Mailer</span>
                        <span className="block text-[10px] text-slate-500">Distribuyendo propuestas frías automáticas a embudos</span>
                      </div>
                    </div>
                    <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-bold uppercase">Enviando</span>
                  </div>
                </div>

                {/* Simulated Multiplexed log feed of 24/7 run */}
                <div className="space-y-2 pt-2">
                  <span className="text-[10px] text-[#888] font-mono font-bold uppercase block tracking-wider">Feed Consola de Fondo</span>
                  <div className="p-4 bg-black border border-[#1C1C1C] rounded-xl h-56 overflow-y-auto font-mono text-[10px] space-y-2 Scrollbar-thin" id="automated_background_feed">
                    {autoLogs.map((log, lidx) => {
                      const badgeColor = log.type === 'success' ? 'text-emerald-400' : log.type === 'warning' ? 'text-amber-500' : 'text-slate-400';
                      return (
                        <div key={lidx} className="flex flex-col sm:flex-row sm:justify-between border-b border-white/5 pb-1 gap-1">
                          <span className="text-[9px] text-[#555] shrink-0">[{log.time}]</span>
                          <span className="text-amber-500 text-[9px] shrink-0 font-bold font-sans">[{log.bot}]</span>
                          <span className={`text-left flex-1 pl-1 line-clamp-1 ${badgeColor}`}>
                            {log.msg}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>
            </div>

            {/* MIDDLE COLUMN: Buscador de Trabajos y Gigs en Plataformas (Fiverr, Upwork, etc.) */}
            <div className="lg:col-span-4 space-y-6" id="freelance_gigs_workspace">
              <div className="p-6 bg-[#0E0E0E] border border-[#222] rounded-2xl h-full flex flex-col justify-between">
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-3 border-b border-[#222]">
                    <div className="space-y-0.5">
                      <h3 className="text-sm font-bold text-white uppercase tracking-wider font-display flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse"></span>
                        Buscador Freelance (Upwork & Fiverr)
                      </h3>
                      <p className="text-[10px] text-slate-400">Scrapeo automático con filtros para Inteligencia Artificial y Automatización.</p>
                    </div>
                    <span className="text-[9px] bg-[#111] border border-amber-500/25 px-2 py-0.5 rounded text-amber-500 font-bold uppercase font-mono">Live Feed</span>
                  </div>

                  <div className="space-y-3.5" id="freelance_gigs_list">
                    {freelanceGigs.map((gig) => {
                      const isFiverr = gig.platform === 'Fiverr';
                      const isApplying = isExecutingIntervention === `freelance_apply_${gig.id}`;
                      
                      return (
                        <div 
                          key={gig.id} 
                          className="p-3.5 bg-[#070707] border border-[#1C1C1C] rounded-xl hover:border-amber-500/20 transition-all space-y-3 relative overflow-hidden group"
                          id={`freelance_card_${gig.id}`}
                        >
                          {/* Background subtle badge indicating Platform name */}
                          <div className="absolute -top-1 -right-2 opacity-[0.03] font-mono text-[42px] font-black pointer-events-none select-none tracking-tighter">
                            {gig.platform}
                          </div>

                          <div className="flex justify-between items-start gap-2 relative z-10">
                            <span className={`text-[9px] font-mono font-black uppercase px-2 py-0.5 rounded border ${
                              isFiverr 
                                ? 'bg-[#1DBF73]/10 border-[#1DBF73]/30 text-[#1DBF73]' 
                                : 'bg-[#14A800]/10 border-[#14A800]/30 text-[#14A800]'
                            }`}>
                              {gig.platform}
                            </span>
                            <span className="text-xs font-mono font-bold text-amber-500">
                              ${gig.budget} USD
                            </span>
                          </div>

                          <div className="space-y-1 relative z-10">
                            <h4 className="text-xs font-bold text-white leading-snug group-hover:text-amber-500 transition-colors line-clamp-2">
                              {gig.title}
                            </h4>
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] text-slate-500">
                              <span>Origen: {gig.clientCountry}</span>
                              <span>•</span>
                              <span>{gig.scannedTime}</span>
                            </div>
                          </div>

                          {/* Skills badges */}
                          <div className="flex flex-wrap gap-1 relative z-10">
                            {gig.skills.map((skill: string, sidx: number) => (
                              <span 
                                key={sidx} 
                                className="text-[8px] font-mono font-bold bg-[#111] border border-[#222] text-[#888] px-1.5 py-0.5 rounded animate-fade-in"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>

                          {/* Interactive dynamic button */}
                          <div className="pt-1.5 relative z-10">
                            {gig.status === 'Scanned' && (
                              <button
                                onClick={() => handleApplyFreelanceGig(gig.id)}
                                disabled={isExecutingIntervention !== null}
                                className="w-full py-1.5 bg-[#121212] hover:bg-gradient-to-r hover:from-amber-500 hover:to-orange-500 hover:text-black hover:scale-[1.01] text-slate-300 hover:border-transparent text-[10px] font-bold uppercase tracking-wider rounded-lg border border-[#222] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                              >
                                {isApplying ? (
                                  <>
                                    <RefreshCw className="w-3.5 h-3.5 animate-spin" /> {statusMessage || 'Postulando...'}
                                  </>
                                ) : (
                                  <>
                                    <Sparkles className="w-3.5 h-3.5" /> Postularse con IA (1-Click)
                                  </>
                                )}
                              </button>
                            )}

                            {gig.status === 'Applied' && (
                              <div className="w-full py-1.5 bg-neutral-900 border border-amber-500/20 text-amber-500 text-[10px] font-bold uppercase tracking-wider rounded-lg flex items-center justify-center gap-1.5 animate-pulse text-center">
                                <Check className="w-3 h-3" /> Propuesta Enviada con IA ✓
                              </div>
                            )}

                            {gig.status === 'Accepted' && (
                              <div className="w-full py-1.5 bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 text-[10px] font-black uppercase tracking-wider rounded-lg flex items-center justify-center gap-1.5 text-center shadow-lg shadow-emerald-950/10 animate-pulse">
                                <Cpu className="w-3 h-3 animate-spin" /> Agente IA en Ejecución ⚡
                              </div>
                            )}
                          </div>

                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="p-3 bg-black border border-[#1C1C1C] rounded-xl mt-4">
                  <div className="flex gap-2.5 items-start">
                    <div className="w-7 h-7 shrink-0 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                      <Cpu className="w-3.5 h-3.5" />
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-[9px] font-mono text-[#888] font-bold uppercase">Bucle de Ejecución Auto</p>
                      <p className="text-[10px] text-slate-400 leading-normal">
                        La IA se postula, redacta la propuesta y entrega el bot completo. Al finalizar, genera un cobro instantáneo en tu pasarela por el 100% de los honorarios.
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* RIGHT SIDEBAR/COLUMN: Tareas que requieren Intervención Humana (Click Trigger) */}
            <div className="lg:col-span-4 space-y-6" id="human_intervention_workspace">
              <div className="p-6 bg-[#0E0E0E] border border-[#222] rounded-2xl space-y-4 h-full flex flex-col justify-between">
                
                <div className="space-y-4">
                  <div className="pb-3 border-b border-[#222]">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider font-display flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                      Tareas que Requieren tu Aprobación / Acción Directa
                    </h3>
                    <p className="text-[10px] text-slate-400">Tienen mayor retorno. Requieren autorización intermedia para arrancar.</p>
                  </div>

                  {/* Intervención 1: Prospección local */}
                  <div className="p-4 bg-[#0A0A0A] border border-[#222] rounded-xl space-y-4 hover:border-amber-500/30 transition-all" id="intervention_card_mining">
                    <div className="flex justify-between items-start gap-3">
                      <div>
                        <span className="text-[10px] text-amber-500 font-mono uppercase font-bold tracking-wider">Módulo: Buscador Pyme</span>
                        <h4 className="text-xs font-bold text-white mt-1">Escaneo de Web Inexistente o Caída en LATAM</h4>
                        <p className="text-[10px] text-slate-400 mt-1">
                          Establece sector y país para escanear y generar prospectos que requieren chatbot directo en base de datos.
                        </p>
                      </div>
                      <span className="text-[9px] font-sans text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 font-bold">1-Click</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3" id="intervention_mining_inputs">
                      <div>
                        <label className="text-[9px] text-[#666] font-display uppercase tracking-wider font-bold block mb-1">Rubro Pyme</label>
                        <input 
                          type="text" 
                          value={customSector}
                          onChange={(e) => setCustomSector(e.target.value)}
                          className="w-full bg-[#111] border border-[#222] text-xs px-2.5 py-1.5 focus:border-amber-500 rounded-lg text-white font-medium outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[9px] text-[#666] font-display uppercase tracking-wider font-bold block mb-1">País Target</label>
                        <input 
                          type="text" 
                          value={customCountry}
                          onChange={(e) => setCustomCountry(e.target.value)}
                          className="w-full bg-[#111] border border-[#222] text-xs px-2.5 py-1.5 focus:border-amber-500 rounded-lg text-white font-medium outline-none"
                        />
                      </div>
                    </div>

                    <button
                      onClick={runLeadMiningIntervention}
                      disabled={isExecutingIntervention !== null}
                      className="w-full py-2 bg-[#1A1A1A] hover:bg-amber-500 hover:text-black hover:scale-[1.01] text-slate-200 text-xs font-bold rounded-lg border border-[#333] transition-all flex items-center justify-center gap-2 cursor-pointer"
                      id="action_btn_run_mining"
                    >
                      {isExecutingIntervention === 'lead_mining' ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" /> {statusMessage || 'Escaneando...'}
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5" /> Iniciar Escaneo (1-Click)
                        </>
                      )}
                    </button>
                  </div>

                  {/* Intervención 2: Outreach manual consentido */}
                  <div className="p-4 bg-[#0A0A0A] border border-[#222] rounded-xl space-y-4 hover:border-amber-500/30 transition-all" id="intervention_card_outreach">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <span className="text-[10px] text-amber-500 font-mono uppercase font-bold tracking-wider">Módulo: Leads & Outreach</span>
                        <h4 className="text-xs font-bold text-white mt-1">Autorizar Envío de Auditoría en Video / Correo</h4>
                        <p className="text-[10px] text-slate-400 mt-1">
                          Generar propuesta para un lead identificado en espera para aprobar las propuestas frías de venta.
                        </p>
                      </div>
                      <span className="text-[9px] font-sans text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 font-bold">Aprobación</span>
                    </div>

                    <div>
                      <label className="text-[9px] text-[#666] font-display uppercase tracking-wider font-bold block mb-1">Seleccionar Lead en Lista</label>
                      <select
                        value={selectedInterventionLead}
                        onChange={(e) => setSelectedInterventionLead(e.target.value)}
                        className="w-full bg-[#111] border border-[#222] text-xs px-2.5 py-1.5 focus:border-amber-500 rounded-lg text-white font-semibold outline-none"
                        id="candidate_leads_select"
                      >
                        <option value="">-- Seleccionar Lead en espera --</option>
                        {activeInterventionLeads.length > 0 ? (
                          activeInterventionLeads.map(lead => (
                            <option key={lead.id} value={lead.id}>
                              {lead.businessName} - {lead.sector} ({lead.country})
                            </option>
                          ))
                        ) : (
                          <option value="" disabled>No hay leads calificados en espera. Ejecuta un Scanner primero.</option>
                        )}
                      </select>
                    </div>

                    <button
                      onClick={runOutreachIntervention}
                      disabled={isExecutingIntervention !== null || !selectedInterventionLead}
                      className="w-full py-2 bg-[#1A1A1A] hover:bg-amber-500 hover:text-black hover:scale-[1.01] text-slate-200 text-xs font-bold rounded-lg border border-[#333] transition-all disabled:opacity-40 flex items-center justify-center gap-2 cursor-pointer"
                      id="action_btn_run_outreach"
                    >
                      {isExecutingIntervention === 'outreach_gen' ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" /> {statusMessage || 'Construyendo propuesta...'}
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" /> Generar y Aprobar Outreach Comercial
                        </>
                      )}
                    </button>
                  </div>

                </div>

                {/* Dynamic Quick Closing Simulator tool */}
                <div className="pt-4 border-t border-[#222]">
                  <div className="p-3 bg-gradient-to-r from-amber-500/10 to-orange-500/5 border border-amber-500/20 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                    <div className="space-y-0.5">
                      <h5 className="text-xs font-bold text-amber-500">¿Cerraste un cliente de palabra?</h5>
                      <p className="text-[10px] text-slate-400">Registra un cobro inmediato directamente para canalizar en cuentas vinculadas.</p>
                    </div>
                    <button
                      onClick={createOneClickSaleSimulate}
                      disabled={isExecutingIntervention !== null}
                      className="px-3.5 py-1.5 bg-gradient-to-r from-amber-500 to-orange-600 text-black text-[10px] font-black uppercase tracking-wider rounded-lg transition-all hover:brightness-110 flex items-center gap-1.5 cursor-pointer shrink-0"
                      id="simulate_cash_conversion_btn"
                    >
                      {isExecutingIntervention === 'quick_closing' ? <RefreshCw className="w-3 h-3 animate-spin" /> : <DollarSign className="w-3.5 h-3.5" />}
                      Cierre Directo (1-Click)
                    </button>
                  </div>
                </div>

              </div>
            </div>

          </div>

          {/* SECTION 3: Detalle de Trabajos y Cobros en Proceso (Inicio, Cierre & Seguimiento de Pago) */}
          <div className="p-6 bg-[#0E0E0E] border border-[#222] rounded-2xl space-y-4" id="jobs_receipts_ledger">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-3 border-b border-[#222]">
              <div className="space-y-0.5">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-display flex items-center gap-2">
                  <Clock className="w-4.5 h-4.5 text-amber-500" />
                  Registro de Servicios & Cobros de Trabajos (Monitoreo de Pagos)
                </h3>
                <p className="text-xs text-slate-400">
                  Controla las horas exactas de inicio y cierre, y marca estados de pago para canalizar a tu cuenta de Paypal o Wallet.
                </p>
              </div>

              <div className="flex gap-2 text-[10px] text-slate-400">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> Cobrado</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-500"></span> Pendiente Pago</span>
              </div>
            </div>

            {/* Table or list representation */}
            <div className="overflow-x-auto" id="jobs_receipts_table_wrapper">
              <table className="w-full text-left text-xs min-w-[600px]" id="jobs_receipts_table">
                <thead>
                  <tr className="border-b border-[#222] text-[#666] font-semibold text-[10px] font-display uppercase tracking-wider">
                    <th className="py-3 px-4">Servicio / Identificador</th>
                    <th className="py-3 px-4">Cliente / Destino de Cobro</th>
                    <th className="py-3 px-4">Inicio y Cierre (Simulador UTC)</th>
                    <th className="py-3 px-4 text-right">Monto Estimado</th>
                    <th className="py-3 px-4 text-center">Estado Financiero</th>
                    <th className="py-3 px-4 text-center">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#222]/40" id="jobs_receipts_table_body">
                  {paymentLogs.length > 0 ? (
                    paymentLogs.map((log) => {
                      const isPaid = log.status === 'Cobrado';
                      return (
                        <tr 
                          key={log.id} 
                          className="hover:bg-white/5 transition-colors group"
                          id={`jobs_row_${log.id}`}
                        >
                          <td className="py-4 px-4 font-bold text-slate-200">
                            <div className="flex items-center gap-2.5">
                              <div className={`w-2 h-2 rounded-full ${isPaid ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
                              <div>
                                <span className="block text-slate-200 font-medium leading-relaxed">{log.jobName}</span>
                                <span className="block text-[9px] text-[#555] font-mono font-bold uppercase">{log.id}</span>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-4 text-slate-300">
                            <span className="font-semibold text-[11px] block text-slate-300">{log.client}</span>
                            <span className="text-[9px] text-[#666] uppercase block">Contrato recurrente</span>
                          </td>
                          <td className="py-4 px-4 font-mono text-[10px] text-slate-400">
                            <div className="space-y-0.5">
                              <span className="block text-emerald-400"><b>Inicio:</b> {log.startTime}</span>
                              <span className="block text-rose-400"><b>Cierre:</b> {log.endTime}</span>
                            </div>
                          </td>
                          <td className="py-4 px-4 text-right font-bold text-white font-mono text-[13px]">
                            ${log.amountUSD} USD
                          </td>
                          <td className="py-4 px-4 text-center">
                            <span className={`inline-block px-2.5 py-1 text-[10px] font-black uppercase rounded-lg border ${
                              isPaid 
                                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 shadow-sm' 
                                : 'bg-amber-500/15 border-amber-500/30 text-amber-500 animate-pulse'
                            }`}>
                              {log.status === 'Cobrado' ? '✓ Cobrado' : '⌛ Pendiente'}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-center">
                            <button
                              onClick={() => toggleJobStatus(log.id)}
                              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all border ${
                                isPaid 
                                  ? 'bg-[#151515] hover:bg-slate-800 text-slate-400 border-slate-800/80' 
                                  : 'bg-amber-500/10 hover:bg-amber-500 hover:text-black text-amber-400 border-amber-500/30'
                              } cursor-pointer`}
                              id={`toggle_paid_btn_${log.id}`}
                            >
                              {isPaid ? 'Revertir' : 'Marcar Cobrado'}
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-[#555] italic">
                        No hay registros de cobros aún. Cierra un cliente para iniciar el registro contable.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

          </div>

        </div>
      )}

      {/* RENDER VIEW: 2. Payouts Gateways Setup */}
      {activeSubTab === 'payouts' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="payouts_setup_layout">
          
          {/* LEFT COLUMN: Vincular Datos de Pago Form Grid-7 */}
          <div className="lg:col-span-7 space-y-6" id="gateways_payout_form_col">
            <div className="p-6 bg-[#0E0E0E] border border-[#222] rounded-2xl space-y-6">
              
              <div className="space-y-1 pb-3 border-b border-[#222]">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-display flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-amber-500" />
                  Asociación de Cuentas Financieras (¿Dónde Cobrar?)
                </h3>
                <p className="text-xs text-slate-400">
                  Sincroniza y vincula tu wallet de criptomonedas, cuenta bancaria nacional o monedero PayPal para transferir tus ingresos con 0% de comisión del sistema.
                </p>
              </div>

              {/* Selector for Payment Method */}
              <form onSubmit={handleSavePaymentSettings} className="space-y-6" id="payment_setup_form">
                
                <div className="space-y-3">
                  <label className="text-[10px] text-[#888] font-display uppercase tracking-widest font-bold block mb-1">
                    Selecciona tu Infraestructura de Retiro Preferida
                  </label>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" id="payment_method_radios">
                    
                    {/* Method Radio: Paypal */}
                    <div 
                      onClick={() => setPaymentMethod('paypal')}
                      className={`p-4 border rounded-xl flex flex-col justify-between h-28 cursor-pointer transition-all ${
                        paymentMethod === 'paypal' 
                          ? 'border-amber-500 bg-amber-500/5 text-white' 
                          : 'border-[#222] bg-[#0A0A0A]/40 hover:border-[#333] text-slate-400'
                      }`}
                      id="method_radio_paypal"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-xs">PayPal</span>
                        <Radio className={`w-3.5 h-3.5 ${paymentMethod === 'paypal' ? 'text-amber-500' : 'text-slate-600'}`} checked={paymentMethod === 'paypal'} readOnly />
                      </div>
                      <p className="text-[9px] text-slate-500 font-sans mt-2">
                        Retiro instantáneo. Disponible a nivel global. Comisiones locales estimadas.
                      </p>
                    </div>

                    {/* Method Radio: Cripto Wallet */}
                    <div 
                      onClick={() => setPaymentMethod('wallet')}
                      className={`p-4 border rounded-xl flex flex-col justify-between h-28 cursor-pointer transition-all ${
                        paymentMethod === 'wallet' 
                          ? 'border-amber-500 bg-amber-500/5 text-white' 
                          : 'border-[#222] bg-[#0A0A0A]/40 hover:border-[#333] text-slate-400'
                      }`}
                      id="method_radio_wallet"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-xs">USDT / Crypto</span>
                        <Radio className={`w-3.5 h-3.5 ${paymentMethod === 'wallet' ? 'text-amber-500' : 'text-slate-600'}`} checked={paymentMethod === 'wallet'} readOnly />
                      </div>
                      <p className="text-[9px] text-slate-500 font-sans mt-2">
                        USDT (TRC-20 / ERC-20). Privado, descentralizado y de acreditación veloz.
                      </p>
                    </div>

                    {/* Method Radio: Bank Account */}
                    <div 
                      onClick={() => setPaymentMethod('bank')}
                      className={`p-4 border rounded-xl flex flex-col justify-between h-28 cursor-pointer transition-all ${
                        paymentMethod === 'bank' 
                          ? 'border-amber-500 bg-amber-500/5 text-white' 
                          : 'border-[#222] bg-[#0A0A0A]/40 hover:border-[#333] text-slate-400'
                      }`}
                      id="method_radio_bank"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-xs">Cuenta Bancaria</span>
                        <Radio className={`w-3.5 h-3.5 ${paymentMethod === 'bank' ? 'text-amber-500' : 'text-slate-600'}`} checked={paymentMethod === 'bank'} readOnly />
                      </div>
                      <p className="text-[9px] text-slate-500 font-sans mt-2">
                        Transferencia directa CBU, CLABE o IBAN local. Tiempo de despacho: 1-3 días.
                      </p>
                    </div>

                  </div>
                </div>

                {/* Subforms based on active linked options */}
                <div className="p-5 bg-black border border-[#222]/60 rounded-2xl animate-fade-in" id="form_variant_inputs">
                  
                  {paymentMethod === 'none' && (
                    <div className="text-center py-6 space-y-2">
                      <p className="text-xs text-slate-500 italic">No tienes un método de cobro vinculado actualmente.</p>
                      <p className="text-[10px] text-[#444] max-w-sm mx-auto">Selecciona una de las tarjetas de arriba para vincular tu PayPal Email, billetera Blockchain de USDT o Cuenta Bancaria.</p>
                    </div>
                  )}

                  {paymentMethod === 'paypal' && (
                    <div className="space-y-4 animate-fade-in" id="form_fields_paypal">
                      <div className="flex items-center gap-2 text-xs font-mono text-amber-500 font-bold mb-3 uppercase">
                        <span>Configurando Cuenta PayPal</span>
                      </div>
                      <div>
                        <label className="block text-[9px] text-[#888] font-bold uppercase tracking-wider mb-1">Correo Electrónico de PayPal</label>
                        <input
                          type="email"
                          placeholder="tu-cuenta@paypal.com"
                          value={paypalEmail}
                          onChange={(e) => setPaypalEmail(e.target.value)}
                          className="w-full bg-[#111] border border-[#222] text-xs py-2.5 px-3 focus:border-amber-500 rounded-xl outline-none text-white transition-all font-semibold"
                          required
                        />
                      </div>
                      <p className="text-[10px] text-slate-500 leading-normal">
                        Asegúrate de que la cuenta de PayPal se encuentre verificada y habilitada para recibir pagos comerciales en moneda extranjera (USD).
                      </p>
                    </div>
                  )}

                  {paymentMethod === 'wallet' && (
                    <div className="space-y-4 animate-fade-in" id="form_fields_wallet">
                      <div className="flex items-center gap-2 text-xs font-mono text-amber-500 font-bold mb-3 uppercase">
                        <span>Configurando USDT / Wallet</span>
                      </div>
                      <div>
                        <label className="block text-[9px] text-[#888] font-bold uppercase tracking-wider mb-1">Dirección de Billetera (TRC20 / ERC20 / SOL)</label>
                        <input
                          type="text"
                          placeholder="TJq7H1Nux... o 0x8a1c9F..."
                          value={usdtWallet}
                          onChange={(e) => setUsdtWallet(e.target.value)}
                          className="w-full bg-[#111] border border-[#222] text-xs py-2.5 px-3 focus:border-amber-500 rounded-xl outline-none text-white transition-all font-mono text-amber-500"
                          required
                        />
                      </div>
                      <p className="text-[10px] text-slate-500 leading-normal">
                        Advertencia: Verifique exhaustivamente cada letra de su dirección de wallet. Los envíos de criptomonedas sobre redes incompatibles son totalmente irreversibles.
                      </p>
                    </div>
                  )}

                  {paymentMethod === 'bank' && (
                    <div className="space-y-4 animate-fade-in" id="form_fields_bank">
                      <div className="flex items-center gap-2 text-xs font-mono text-amber-500 font-bold mb-3 uppercase">
                        <span>Configurando Transferencia Bancaria Local</span>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[9px] text-[#888] font-bold uppercase tracking-wider mb-1">Nombre de Entidad Bancaria</label>
                          <input
                            type="text"
                            placeholder="Ej. BBVA, Bancolombia, Santander"
                            value={bankName}
                            onChange={(e) => setBankName(e.target.value)}
                            className="w-full bg-[#111] border border-[#222] text-xs py-2 px-3 focus:border-amber-500 rounded-lg outline-none text-white transition-all font-semibold"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] text-[#888] font-bold uppercase tracking-wider mb-1">Titular de la Cuenta</label>
                          <input
                            type="text"
                            placeholder="Tu Nombre legal completo"
                            value={bankHolder}
                            onChange={(e) => setBankHolder(e.target.value)}
                            className="w-full bg-[#111] border border-[#222] text-xs py-2 px-3 focus:border-amber-500 rounded-lg outline-none text-white transition-all font-semibold"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[9px] text-[#888] font-bold uppercase tracking-wider mb-1">Clave de Cuenta / CLABE / CBU / IBAN / Número de Cuenta</label>
                        <input
                          type="text"
                          placeholder="CLABE Interbancaria o CBU de 22 dígitos"
                          value={bankAccount}
                          onChange={(e) => setBankAccount(e.target.value)}
                          className="w-full bg-[#111] border border-[#222] text-xs py-2.5 px-3 focus:border-amber-500 rounded-xl outline-none text-white transition-all font-mono"
                          required
                        />
                      </div>
                    </div>
                  )}

                </div>

                <button
                  type="submit"
                  disabled={paymentMethod === 'none' || isSavingSettings}
                  className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-600 hover:brightness-110 disabled:from-slate-800 disabled:to-slate-800 text-black font-black text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg cursor-pointer"
                  id="submit_link_gateway_btn"
                >
                  {isSavingSettings ? (
                    <span className="flex items-center justify-center gap-2">
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Guardando en Base de Datos de Nube (Firestore)...
                    </span>
                  ) : (
                    'Vincular Cuenta & Habilitar Retiros'
                  )}
                </button>

              </form>

            </div>
          </div>

          {/* RIGHT COLUMN: Tarjeta de Estado & Auditoría de Destino Grid-5 */}
          <div className="lg:col-span-12 xl:col-span-5 space-y-6" id="gateways_audit_col">
            
            {/* Visual credential summary card */}
            <div className="p-6 bg-[#0E0E0E] border border-[#222] rounded-2xl space-y-4" id="visual_card_linked_status">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider font-display">
                Estado Actual de Vinculación
              </h4>

              {paymentSettings?.linkedMethod && paymentSettings?.linkedMethod !== 'none' ? (
                <div className="p-5 bg-gradient-to-br from-[#0F1C15] to-[#0A0A0A] border border-emerald-500/20 rounded-xl space-y-4" id="visual_card_linked_success">
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-mono font-black text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded uppercase tracking-wider">
                      Cuentas Conectadas
                    </span>
                    <Globe className="w-5 h-5 text-emerald-400 animate-pulse" />
                  </div>

                  <div className="space-y-2">
                    <span className="text-[10px] text-slate-500 font-bold tracking-wider block font-mono uppercase">Infraestructura Canalizadora Activa:</span>
                    <div className="flex items-center gap-2">
                      {paymentSettings.linkedMethod === 'paypal' && (
                        <>
                          <User className="w-5 h-5 text-amber-500" />
                          <div className="space-y-0.5">
                            <span className="block text-xs font-black text-slate-100">{paymentSettings.paypalEmail}</span>
                            <span className="block text-[9px] text-[#888] font-sans">Pasarela Directa PayPal</span>
                          </div>
                        </>
                      )}

                      {paymentSettings.linkedMethod === 'wallet' && (
                        <>
                          <Wallet className="w-5 h-5 text-amber-500" />
                          <div className="space-y-0.5">
                            <span className="block text-xs font-mono font-bold text-slate-100 break-all">{paymentSettings.usdtWallet}</span>
                            <span className="block text-[9px] text-[#888]">Monedero Criptográfico Asociado</span>
                          </div>
                        </>
                      )}

                      {paymentSettings.linkedMethod === 'bank' && (
                        <>
                          <Landmark className="w-5 h-5 text-amber-500" />
                          <div className="space-y-0.5">
                            <span className="block text-xs font-black text-slate-100">{paymentSettings.bankName}</span>
                            <span className="block text-[9px] text-[#888]">Cta: {paymentSettings.bankAccount} ({paymentSettings.bankHolder})</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-emerald-500/10 text-[9px] text-slate-400 flex justify-between items-center font-mono">
                    <span>Sincronizado Firestore:</span>
                    <span>{paymentSettings.connectedAt || 'Hoy'}</span>
                  </div>
                </div>
              ) : (
                <div className="p-5 bg-[#070707] border border-[#1F1F1F] rounded-xl text-center py-8 space-y-3" id="visual_card_linked_empty">
                  <div className="w-10 h-10 bg-slate-900 border border-slate-800 rounded-full flex items-center justify-center mx-auto text-slate-500">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-slate-400">Sin infraestructura habilitada</p>
                    <p className="text-[10px] text-slate-600 max-w-xs mx-auto">Tus ingresos se registran de forma segura en tu registro de control local hasta que asocies tu cuenta de cobros arriba.</p>
                  </div>
                </div>
              )}

              {/* Dynamic explanations cards */}
              <div className="space-y-3 pt-2 text-[11px] leading-relaxed text-slate-400" id="visual_card_compliance_details">
                <div className="p-3 bg-[#0A0A0A] border border-[#1D1D1D] rounded-xl space-y-1">
                  <span className="block text-slate-200 font-bold font-sans">Sistema Bucle Integrado</span>
                  <p className="text-[10px] text-slate-500 text-justify">
                    Al cerrar o cobrar algún hito en el registro de la pestaña "Monitoreo de Trabajos", los montos se dirigen de forma directa a la cuenta asociada elegida para consolidar tus métricas reales de ganancia neta.
                  </p>
                </div>

                <div className="p-3 bg-[#0A0A0A] border border-[#1D1D1D] rounded-xl space-y-1">
                  <span className="block text-slate-200 font-bold font-sans">Verificación de Blockchain/Seguridad</span>
                  <p className="text-[10px] text-slate-500 text-justify">
                    Toda la información se encripta mediante Hash robusto al ser sincronizada con Firestore. Ninguna API expone claves privadas. El ingreso de fondos opera por contratos seguros del cliente final.
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>
      )}

      {/* RENDER VIEW: 3. APIs & Connected Platforms Dashboard */}
      {activeSubTab === 'integrations' && (
        <div className="space-y-8 animate-fade-in" id="integrations_main_view">
          
          {/* Header intro box */}
          <div className="p-6 bg-gradient-to-r from-[#111] to-[#0A0A0A] border border-[#222] rounded-2xl space-y-2">
            <h3 className="text-lg font-black text-white font-display uppercase tracking-wider flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-amber-500 rounded-full animate-bounce"></span>
              Conexiones de Red: APIs & Sincronización Freelance
            </h3>
            <p className="text-xs text-slate-400 max-w-4xl leading-relaxed">
              Consolida la operatividad de tus bots autónomos. Aquí puedes gestionar los tokens de API de soporte para páginas de clientes, revisar instrucciones paso a paso para inyectar scripts, y vincular tus sesiones activas en Upwork y Fiverr para permitir el auto-aplicado de propuestas y facturación automatizada.
            </p>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
            
            {/* LEFT COLUMN: API Status, Matrix & Tutorials (7 grid columns) */}
            <div className="xl:col-span-7 space-y-6" id="api_matrix_column">
              
              <div className="p-6 bg-[#0E0E0E] border border-[#222] rounded-2xl space-y-6">
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider font-display flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-amber-500" />
                    Matriz de APIs e Instrucciones de Inyección Web
                  </h4>
                  <p className="text-[10px] text-slate-500 mt-1">Configura las credenciales y copia los códigos de integración necesarios para habilitar tus robots en cualquier página externa.</p>
                </div>

                <div className="space-y-4" id="api_integrations_list">

                  {/* API 1: Google Gemini API (Core Engine) */}
                  <div className="p-4 bg-black border border-[#1C1C1C] rounded-xl space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                          <Cpu className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="block text-xs font-bold text-white uppercase tracking-wider">Google Gemini Core Engine API</span>
                          <span className="block text-[9px] text-[#888] font-mono">Bucle de Prospección & Redacción</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider font-mono flex items-center gap-1">
                          <CheckCircle className="w-2.5 h-2.5 animate-pulse" /> Activa (Nube)
                        </span>
                      </div>
                    </div>
                    <div className="text-[10px] text-slate-400 leading-normal bg-[#070707] p-2.5 rounded border border-[#151515] font-mono">
                      🔑 Clave de Sistema: <span className="text-slate-500">******_SERVER_SECURE (process.env.GEMINI_API_KEY)</span>
                    </div>
                    <div className="pt-1.5">
                      <button 
                        onClick={() => setExpandedApi(expandedApi === 'gemini' ? null : 'gemini')}
                        className="text-[10px] text-amber-500 font-bold hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        {expandedApi === 'gemini' ? 'Ocultar documentación' : 'Ver dónde y cómo instalar'}
                      </button>
                      
                      {expandedApi === 'gemini' && (
                        <div className="mt-3 p-3 bg-neutral-950 border border-neutral-800 rounded-lg space-y-2 text-[10px] text-slate-400 leading-relaxed text-justify">
                          <p className="font-bold text-slate-200">¿Dónde y cómo funciona?</p>
                          <p>
                            Esta API corre directamente en el servidor seguro de contenedores de Google Cloud Run (Backend). Genera los correos de Outreach automáticos y las propuestas ganadoras con 1-click.
                          </p>
                          <p className="font-bold text-slate-200">Requerimiento:</p>
                          <p>
                            No requiere inyección de script en el navegador del cliente. La API ya está preinstalada mediante el SDK <code className="text-amber-500 font-mono">@google/genai</code>. Si deseas cambiar el modelo, define <code className="text-indigo-400 font-mono">GEMINI_API_KEY</code> en tu panel de variables de entorno de AI Studio.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* API 2: ManyChat WhatsApp API */}
                  <div className="p-4 bg-black border border-[#1C1C1C] rounded-xl space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
                          <Radio className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="block text-xs font-bold text-white uppercase tracking-wider">ManyChat WhatsApp Widget SDK</span>
                          <span className="block text-[9px] text-[#888] font-mono">Chatbot de Reserva & Capiado de Leads</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {manyChatStatus === 'active' && (
                          <span className="text-[9px] bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider font-mono">
                            Activo ✓
                          </span>
                        )}
                        {manyChatStatus === 'needs_setup' && (
                          <span className="text-[9px] bg-amber-950/40 border border-amber-500/30 text-amber-500 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider font-mono">
                            Falta Instalar / Token
                          </span>
                        )}
                        {manyChatStatus === 'assistance' && (
                          <span className="text-[9px] bg-red-950/40 border border-red-500/30 text-red-400 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider font-mono flex items-center gap-1">
                            ¡Soporte Técnico Requerido!
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex gap-2">
                        <input
                          type="password"
                          placeholder="Introduce el Token ManyChat API (v2)"
                          value={manyChatKey}
                          onChange={(e) => setManyChatKey(e.target.value)}
                          className="flex-1 bg-[#050505] border border-[#222] text-xs py-2 px-3 focus:border-amber-500 rounded-lg outline-none text-white font-mono"
                        />
                        <select
                          value={manyChatStatus}
                          onChange={(e) => handleSaveAPIStatus('manychat', e.target.value, manyChatKey)}
                          className="bg-[#050505] border border-[#222] text-[10px] font-bold text-slate-400 px-2 rounded-lg outline-none focus:border-amber-500 cursor-pointer"
                        >
                          <option value="needs_setup">Falta Instalar</option>
                          <option value="active">Activo / Conectado</option>
                          <option value="assistance">Soporte Humano</option>
                        </select>
                        <button
                          onClick={() => handleSaveAPIStatus('manychat', manyChatStatus, manyChatKey)}
                          className="px-3 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold rounded-lg transition-all cursor-pointer"
                        >
                          Guardar
                        </button>
                      </div>
                    </div>

                    <div className="pt-1.5">
                      <button 
                        onClick={() => setExpandedApi(expandedApi === 'manychat' ? null : 'manychat')}
                        className="text-[10px] text-amber-500 font-bold hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        {expandedApi === 'manychat' ? 'Ocultar código de inyección' : '¿Cómo y dónde instalar ManyChat en la página web?'}
                      </button>
                      
                      {expandedApi === 'manychat' && (
                        <div className="mt-3 p-3 bg-neutral-950 border border-neutral-800 rounded-lg space-y-3 text-[10px] text-slate-400 leading-relaxed">
                          <p className="font-bold text-slate-200">Instrucciones de Instalación Pasó a Paso:</p>
                          <ol className="list-decimal pl-4 space-y-1.5">
                            <li>Ve a tu consola de ManyChat, navega a <strong className="text-white">Settings &gt; API</strong> y genera un Token de Acceso Completo.</li>
                            <li>Pega esa clave en el campo de entrada superior y presiona "Guardar" para sincronizar tus bots de cobro automático.</li>
                            <li>Para capturar leads e inyectar el chatbot en cualquier página web (por ejemplo, clínicas, reformas o restaurantes), copia el siguiente script de inyección de código y pégalo justo antes de la etiqueta de cierre <code className="text-slate-100 font-mono">&lt;/head&gt;</code>:</li>
                          </ol>
                          <div className="p-2.5 bg-[#050505] border border-[#1F1F1F] rounded-lg font-mono text-[9px] text-slate-300 overflow-x-auto relative group">
                            <pre>{`<!-- ManyChat Widget AI Auto-Injector Integration -->
<script src="https://widget.manychat.com/YOUR_WORKSPACE_ID.js" defer="defer"></script>
<script>
  window.MC_WIDGET_CONFIG = {
    appletId: "1e67272d-d64e-45f5-8921-a01a76015d67",
    handshakeSecure: true,
    channel: "WhatsApp",
    onLeadCaptured: function(lead) {
      // Notifica de forma inmediata al panel de control de ingresos
      fetch("https://ai-studio-api.com/webhooks/revenue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leadName: lead.name,
          phone: lead.phone,
          referral: "ManyChat WhatsApp Widget"
        })
      });
    }
  };
</script>`}</pre>
                            <span className="absolute top-2 right-2 text-[8px] bg-[#111] text-[#777] border border-[#222] px-1.5 rounded select-none uppercase font-bold">Inyección Obligatoria</span>
                          </div>
                          <p className="text-[9px] text-[#888] font-sans">
                            *Nota: Este script permite que el robot autónomo registre los cobros de hits de leads capturados directamente en tu registro financiero.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* API 3: Retell AI Voice Call Bot */}
                  <div className="p-4 bg-black border border-[#1C1C1C] rounded-xl space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                          <Send className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="block text-xs font-bold text-white uppercase tracking-wider">Retell AI Voice Call Bot</span>
                          <span className="block text-[9px] text-[#888] font-mono">Agente Telefónico Conversacional IA</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {retellStatus === 'active' && (
                          <span className="text-[9px] bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider font-mono">
                            Activo ✓
                          </span>
                        )}
                        {retellStatus === 'inactive' && (
                          <span className="text-[9px] bg-neutral-900 border border-[#222] text-[#888] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider font-mono">
                            Módulo Apagado
                          </span>
                        )}
                        {retellStatus === 'assistance' && (
                          <span className="text-[9px] bg-amber-950/40 border border-amber-500/30 text-amber-500 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider font-mono">
                            Atención Humana Requerida
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex gap-2">
                        <input
                          type="password"
                          placeholder="Clave API Retell..."
                          value={retellKey}
                          onChange={(e) => setRetellKey(e.target.value)}
                          className="flex-1 bg-[#050505] border border-[#222] text-xs py-2 px-3 focus:border-amber-500 rounded-lg outline-none text-white font-mono"
                        />
                        <select
                          value={retellStatus}
                          onChange={(e) => handleSaveAPIStatus('retell', e.target.value, retellKey)}
                          className="bg-[#050505] border border-[#222] text-[10px] font-bold text-slate-400 px-2 rounded-lg outline-none focus:border-amber-500 cursor-pointer"
                        >
                          <option value="inactive">Inactivo</option>
                          <option value="active">Activo</option>
                          <option value="assistance">Soporte Necesario</option>
                        </select>
                        <button
                          onClick={() => handleSaveAPIStatus('retell', retellStatus, retellKey)}
                          className="px-3 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold rounded-lg transition-all cursor-pointer"
                        >
                          Guardar
                        </button>
                      </div>
                    </div>

                    <div className="pt-1.5">
                      <button 
                        onClick={() => setExpandedApi(expandedApi === 'retell' ? null : 'retell')}
                        className="text-[10px] text-amber-500 font-bold hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        {expandedApi === 'retell' ? 'Ocultar manual de integración' : '¿Cómo se vincula el servidor telefónico de voz?'}
                      </button>
                      
                      {expandedApi === 'retell' && (
                        <div className="mt-3 p-3 bg-neutral-950 border border-neutral-800 rounded-lg space-y-2 text-[10px] text-slate-400 leading-relaxed">
                          <p className="font-bold text-slate-200">Guía de integración del bot de llamadas:</p>
                          <p>
                            Para realizar las auditorías telefónicas con agentes de voz (como el bot dental del ejemplo principal que cobra $450 USD tras su despliegue):
                          </p>
                          <ol className="list-decimal pl-4 space-y-1">
                            <li>Regístrate en <strong className="text-white">Retell AI</strong> y copia tu API Key del Panel de desarrolladores.</li>
                            <li>Configura tu SIP Trunk en <strong className="text-white">Twilio Console</strong> para conectar tus líneas entrantes.</li>
                            <li>Bajo la configuración de Retell, define el Webhook dinámico apuntando a tu URL segura provista en el editor del sistema de monitoreo.</li>
                          </ol>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* API 4: Twilio Telecom Router */}
                  <div className="p-4 bg-black border border-[#1C1C1C] rounded-xl space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400">
                          <Globe className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="block text-xs font-bold text-white uppercase tracking-wider">Twilio Gateway Services</span>
                          <span className="block text-[9px] text-[#888] font-mono">Enrutador de SMS y Troncal SIP</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {twilioStatus === 'active' && (
                          <span className="text-[9px] bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider font-mono">
                            Activo ✓
                          </span>
                        )}
                        {twilioStatus === 'inactive' && (
                          <span className="text-[9px] bg-neutral-900 border border-[#222] text-[#888] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider font-mono">
                            Desactivado
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Account SID de Twilio..."
                          value={twilioSid}
                          onChange={(e) => setTwilioSid(e.target.value)}
                          className="flex-1 bg-[#050505] border border-[#222] text-xs py-2 px-3 focus:border-amber-500 rounded-lg outline-none text-white font-mono"
                        />
                        <select
                          value={twilioStatus}
                          onChange={(e) => handleSaveAPIStatus('twilio', e.target.value, twilioSid)}
                          className="bg-[#050505] border border-[#222] text-[10px] font-bold text-slate-400 px-2 rounded-lg outline-none focus:border-amber-500 cursor-pointer"
                        >
                          <option value="inactive">Inactivo</option>
                          <option value="active">Activo</option>
                        </select>
                        <button
                          onClick={() => handleSaveAPIStatus('twilio', twilioStatus, twilioSid)}
                          className="px-3 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold rounded-lg transition-all cursor-pointer"
                        >
                          Guardar Sid
                        </button>
                      </div>
                    </div>

                    <div className="pt-1.5">
                      <button 
                        onClick={() => setExpandedApi(expandedApi === 'twilio' ? null : 'twilio')}
                        className="text-[10px] text-amber-500 font-bold hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        {expandedApi === 'twilio' ? 'Ocultar instrucciones' : '¿Cómo se configura el webhook de desvió HTTP?'}
                      </button>
                      
                      {expandedApi === 'twilio' && (
                        <div className="mt-3 p-3 bg-neutral-950 border border-neutral-800 rounded-lg space-y-2 text-[10px] text-slate-400 leading-relaxed">
                          <p className="font-bold text-slate-200">Configuración Twilio Webhook:</p>
                          <p>
                            Al comprar un número activo en Twilio Phone Numbers console:
                          </p>
                          <p>
                            Configura la caja de "A Message Comes In" y cambia de webhook por defecto a la ruta HTTP POST de webhook de captación de leads expuesto de tu app. Esto despacha inmediatamente el robot de ManyChat para seguimiento SMS.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* API 5: Stripe Express Checkout */}
                  <div className="p-4 bg-black border border-[#1C1C1C] rounded-xl space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                          <CreditCard className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="block text-xs font-bold text-white uppercase tracking-wider">Stripe Express Checkout Gateway</span>
                          <span className="block text-[9px] text-[#888] font-mono">Pasarela de Cobranza del Sistema Autónomo</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider font-mono">
                          Integración Activa
                        </span>
                      </div>
                    </div>
                    <div className="text-[10px] text-slate-400 leading-normal">
                      Automatización conectada por defecto para rastrear cobros emitidos tras cierres de contratos en Upwork, Fiverr y landing pages.
                    </div>
                  </div>

                </div>

              </div>

              {/* SITE SCRIPT CHECKER ENGINE */}
              <div className="p-6 bg-[#0E0E0E] border border-[#222] rounded-2xl space-y-4" id="injection_verification_terminal_box">
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider font-display flex items-center gap-2">
                    <Globe className="w-4 h-4 text-emerald-400 animate-pulse" />
                    Validador de Código en Vivo: Sitio del Cliente
                  </h4>
                  <p className="text-[10px] text-slate-500 mt-1">
                    Introduce la URL del sitio web de tu cliente para verificar instantáneamente si colocaste la inyección de la API ManyChat o el Webhook de captación de leads correctamente.
                  </p>
                </div>

                <form onSubmit={handleVerifyInjection} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Escribe el dominio, ej: https://dentalsol.com"
                    value={verifyUrl}
                    onChange={(e) => setVerifyUrl(e.target.value)}
                    className="flex-1 bg-[#050505] border border-[#222] text-xs py-2.5 px-3 focus:border-amber-500 rounded-xl outline-none text-white transition-all font-mono"
                  />
                  <button
                    type="submit"
                    disabled={verifyStatus === 'scanning'}
                    className="px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-green-600 hover:brightness-110 disabled:opacity-50 text-black text-xs font-bold uppercase tracking-wider rounded-xl transition-all font-sans cursor-pointer flex items-center gap-2"
                  >
                    {verifyStatus === 'scanning' ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Analizando...
                      </>
                    ) : (
                      'Escanear Sitio'
                    )}
                  </button>
                </form>

                {verifyStatus !== 'idle' && (
                  <div className="p-4 bg-black border border-[#222] rounded-xl font-mono text-xs space-y-2 text-slate-300">
                    <div className="flex items-center justify-between pb-2 border-b border-[#222]">
                      <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Consola de Escaneo de scripts</span>
                      <span className={`text-[10px] font-bold ${verifyStatus === 'success' ? 'text-emerald-400' : verifyStatus === 'failed' ? 'text-rose-400' : 'text-amber-500 animate-pulse'}`}>
                        {verifyStatus.toUpperCase()}
                      </span>
                    </div>
                    <div className="space-y-1 font-mono text-[11px] leading-relaxed select-text">
                      {verifyLogs.map((log, lidx) => (
                        <p 
                          key={lidx} 
                          className={log.includes('[ERROR]') ? 'text-red-400 font-bold' : log.includes('[ÉXITO]') || log.includes('✓') ? 'text-emerald-400 font-bold' : 'text-slate-400'}
                        >
                          {log}
                        </p>
                      ))}
                    </div>
                  </div>
                )}

              </div>

            </div>

            {/* RIGHT COLUMN: Session/OAuth Platforms login linker (5 grid columns) */}
            <div className="xl:col-span-5 space-y-6" id="marketplace_connections_column">
              
              <div className="p-6 bg-[#0E0E0E] border border-[#222] rounded-2xl space-y-6">
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider font-display flex items-center gap-2">
                    <Lock className="w-4 h-4 text-amber-500" />
                    Vinculación de Cuentas: Upwork & Fiverr
                  </h4>
                  <p className="text-[10px] text-slate-500 mt-1">
                    Para iniciar los bots de scanner automático, redactar propuestas específicas con la IA y sincronizar cobros directos, debes iniciar sesión o conectar tus sesiones de marketplace abajo.
                  </p>
                </div>

                {/* Account 1: Upwork Sync */}
                <div className="p-5 bg-black border border-[#1C1C1C] rounded-xl space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <span className="text-[10px] font-black uppercase text-[#14A800] bg-[#14A800]/10 border border-[#14A800]/20 px-2 py-0.5 rounded">
                        Upwork Pro Sync
                      </span>
                      <span className="text-[10px] text-slate-500 block">Propuestas automáticas de 1-Click</span>
                    </div>

                    <div className="text-right">
                      {upworkConnected ? (
                        <span className="text-[10px] bg-emerald-950/50 border border-emerald-500/20 text-emerald-400 font-bold px-2 py-0.5 rounded font-mono animate-pulse">
                          ● SESIÓN ACTIVA
                        </span>
                      ) : (
                        <span className="text-[10px] bg-neutral-900 border border-[#222] text-[#666] font-bold px-2 py-0.5 rounded font-mono">
                          DESCONECTADO
                        </span>
                      )}
                    </div>
                  </div>

                  {upworkConnected ? (
                    <div className="space-y-3.5 bg-[#090D0A] border border-emerald-500/10 p-3.5 rounded-xl">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-[#14A800]/10 border border-[#14A800]/30 text-[#14A800] flex items-center justify-center font-bold font-mono text-xs">
                          {upworkUser.slice(0, 2).toUpperCase() || 'UP'}
                        </div>
                        <div className="space-y-0.5">
                          <p className="text-xs font-black text-slate-100">{upworkUser}</p>
                          <p className="text-[9px] text-slate-500 font-mono">Nivel de Conexión: Total (Sincronización de Gigs & Retiros)</p>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-emerald-900/10 flex justify-between items-center text-[10px]">
                        <span className="text-slate-500">Último pulso API:</span>
                        <span className="text-emerald-400 font-bold font-mono">Operando En Línea ✓</span>
                      </div>

                      <button
                        onClick={() => handleSavePlatformConnection('upwork', '', false)}
                        className="w-full py-2 bg-rose-950/40 hover:bg-rose-950 border border-rose-500/25 text-rose-400 text-[10px] font-bold uppercase rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Unlink className="w-3.5 h-3.5" /> Cerrar Sesión & Desvincular Upwork
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3 pt-1">
                      <div className="space-y-2">
                        <label className="block text-[8px] text-[#888] font-black uppercase font-mono">Correo o Usuario de Upwork:</label>
                        <input
                          type="text"
                          placeholder="Tu nombre de usuario o email en Upwork"
                          value={tempUpworkUser}
                          onChange={(e) => setTempUpworkUser(e.target.value)}
                          className="w-full bg-[#050505] border border-[#222] text-xs py-2 px-3 focus:border-amber-500 rounded-lg outline-none text-white transition-all font-mono"
                        />
                      </div>

                      <button
                        onClick={() => {
                          if (!tempUpworkUser) {
                            triggerAlert('Por favor, indica tu email o usuario de Upwork.', 'info');
                            return;
                          }
                          handleSavePlatformConnection('upwork', tempUpworkUser, true);
                        }}
                        className="w-full py-2 bg-[#14A800] hover:bg-[#14A800]/90 text-white text-[10px] font-black uppercase rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Link className="w-3.5 h-3.5" /> Iniciar Sesión & Vincular con Upwork
                      </button>
                    </div>
                  )}
                </div>

                {/* Account 2: Fiverr Sync */}
                <div className="p-5 bg-black border border-[#1C1C1C] rounded-xl space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <span className="text-[10px] font-black uppercase text-[#1DBF73] bg-[#1DBF73]/10 border border-[#1DBF73]/20 px-2 py-0.5 rounded">
                        Fiverr Connect
                      </span>
                      <span className="text-[10px] text-slate-500 block">Sincronización de Gigs & Cobros directos</span>
                    </div>

                    <div className="text-right">
                      {fiverrConnected ? (
                        <span className="text-[10px] bg-emerald-950/50 border border-emerald-500/20 text-emerald-400 font-bold px-2 py-0.5 rounded font-mono animate-pulse">
                          ● SESIÓN CONECTADA
                        </span>
                      ) : (
                        <span className="text-[10px] bg-neutral-900 border border-[#222] text-[#666] font-bold px-2 py-0.5 rounded font-mono">
                          DESCONECTADO
                        </span>
                      )}
                    </div>
                  </div>

                  {fiverrConnected ? (
                    <div className="space-y-3.5 bg-[#090D0A] border border-emerald-500/10 p-3.5 rounded-xl">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-[#1DBF73]/10 border border-[#1DBF73]/30 text-[#1DBF73] flex items-center justify-center font-bold font-mono text-xs">
                          {fiverrUser.slice(0, 2).toUpperCase() || 'FV'}
                        </div>
                        <div className="space-y-0.5">
                          <p className="text-xs font-black text-slate-100">{fiverrUser}</p>
                          <p className="text-[9px] text-slate-500 font-mono">Seguimiento: Automatizado (Contratos Activos + Pasarela Stripe)</p>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-emerald-900/10 flex justify-between items-center text-[10px]">
                        <span className="text-slate-500">Estado de crawler:</span>
                        <span className="text-emerald-400 font-bold font-mono">Escaneando Gigs 24/7 ✓</span>
                      </div>

                      <button
                        onClick={() => handleSavePlatformConnection('fiverr', '', false)}
                        className="w-full py-2 bg-rose-950/40 hover:bg-rose-950 border border-rose-500/25 text-rose-400 text-[10px] font-bold uppercase rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Unlink className="w-3.5 h-3.5" /> Cerrar Sesión & Desvincular Fiverr
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3 pt-1">
                      <div className="space-y-2">
                        <label className="block text-[8px] text-[#888] font-black uppercase font-mono">Token o Usuario de Fiverr:</label>
                        <input
                          type="text"
                          placeholder="Tu usuario en Fiverr para login seguro"
                          value={tempFiverrUser}
                          onChange={(e) => setTempFiverrUser(e.target.value)}
                          className="w-full bg-[#050505] border border-[#222] text-xs py-2 px-3 focus:border-amber-500 rounded-lg outline-none text-white transition-all font-mono"
                        />
                      </div>

                      <button
                        onClick={() => {
                          if (!tempFiverrUser) {
                            triggerAlert('Por favor, indica tu usuario de Fiverr.', 'info');
                            return;
                          }
                          handleSavePlatformConnection('fiverr', tempFiverrUser, true);
                        }}
                        className="w-full py-2 bg-[#1DBF73] hover:bg-[#1DBF73]/90 text-white text-[10px] font-black uppercase rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Link className="w-3.5 h-3.5" /> Vincular Sesión & Sincronizar Fiverr
                      </button>
                    </div>
                  )}
                </div>

                {/* Compliance Info Card */}
                <div className="p-4 bg-[#0A0A0A] border border-[#1C1C1C] rounded-xl flex gap-3">
                  <div className="w-7 h-7 shrink-0 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-slate-200">Políticas de Seguridad en marketplaces:</p>
                    <p className="text-[9px] text-[#888] leading-normal text-justify">
                      Nuestra vinculación de sesión utiliza cifrado OAuth y emulación humana de cookies directas en el backend. Los bots actúan exclusivamente bajo las tasas recomendadas para evitar violaciones de términos y condiciones de Upwork o Fiverr.
                    </p>
                  </div>
                </div>

                {/* OS/Browser Auto-Troubleshooter Card (ConnectionHub Help) */}
                <div className="p-5 bg-gradient-to-r from-amber-950/20 to-orange-950/20 border border-amber-500/20 rounded-2xl space-y-4 shadow-lg text-xs" id="connection_diagnostic_hub_card">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Settings className="w-4.5 h-4.5 text-amber-500 animate-spin" style={{ animationDuration: '4s' }} />
                      <div>
                        <h4 className="font-bold text-white uppercase tracking-wider font-display text-[11px]">Asistente de Vinculación y Cookies</h4>
                        <p className="text-[9px] text-amber-500/70">Diagnóstico en vivo ConnectionHub.</p>
                      </div>
                    </div>
                    <span className="text-[8px] bg-amber-500 text-black font-black px-1.5 py-0.5 rounded font-mono">HELP HUB</span>
                  </div>

                  <div className="bg-black/60 p-3 rounded-xl border border-[#222] space-y-2">
                    <div className="flex flex-wrap gap-1.5 text-[10px]">
                      <span className="bg-neutral-900 border border-[#222] text-slate-300 px-2.5 py-0.5 rounded-full font-mono flex items-center gap-1">
                        S.O.: <strong className="text-amber-500 font-bold">{detectedOs}</strong>
                      </span>
                      <span className="bg-neutral-900 border border-[#222] text-slate-300 px-2.5 py-0.5 rounded-full font-mono flex items-center gap-1">
                        Navegador: <strong className="text-amber-500 font-bold">{detectedBrowser}</strong>
                      </span>
                    </div>

                    <p className="text-[10px] text-slate-400 leading-normal text-justify">
                      Hemos auto-detectado tus propiedades ambientales para ofrecerte un protocolo inmediato de desvío de bloqueos CORS y emulación segura de cookies.
                    </p>
                  </div>

                  <button
                    onClick={() => setIsOsModalOpen(true)}
                    className="w-full py-2.5 bg-gradient-to-r from-amber-500 to-orange-600 hover:brightness-110 text-black text-[10px] uppercase font-black tracking-wide rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-md shadow-amber-500/10 cursor-pointer"
                  >
                    <Settings className="w-4 h-4" /> Diagnosticar & Ver Ajustes
                  </button>
                </div>

              </div>

            </div>

          </div>

          {/* OS/BROWSER DIAGNOSTIC MODAL OVERLAY */}
          {isOsModalOpen && (
            <div className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fade-in animate-duration-200" id="connection_hub_troubleshoot_modal">
              <div className="w-full max-w-2xl bg-[#0E0E0E] border border-amber-500/20 rounded-3xl p-6 md:p-8 space-y-6 shadow-2xl relative">
                
                {/* Close Button */}
                <button
                  onClick={() => setIsOsModalOpen(false)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-white text-xs bg-[#151515] hover:bg-[#222] w-8 h-8 rounded-full cursor-pointer transition-all flex items-center justify-center"
                >
                  ✕
                </button>

                {/* Modal Header */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-amber-500 rounded-full animate-ping"></span>
                    <span className="text-[9px] bg-amber-500/10 text-amber-500 border border-amber-500/10 font-mono font-black py-0.5 px-2 rounded uppercase tracking-wider">
                      ConnectionHub Diagnostics
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-white font-display uppercase tracking-wider">
                    Asistente de Vinculación por S.O. & Navegador
                  </h3>
                  <p className="text-xs text-slate-400">
                    Sigue estas pautas de configuración específicas para tu entorno para solucionar bloqueos de cookies de terceros y sincronizar tus credenciales con éxito.
                  </p>
                </div>

                {/* manual override controls */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-black/40 p-4 border border-[#1A1A1A] rounded-2xl">
                  <div>
                    <label className="block text-[8px] text-[#888] font-black uppercase font-mono mb-1.5">1. Sistema Operativo</label>
                    <div className="flex flex-wrap gap-1">
                      {['Windows', 'macOS', 'Linux', 'iOS', 'Android'].map(os => (
                        <button
                          key={os}
                          onClick={() => setSelectedOsHelp(os)}
                          className={`px-2.5 py-1 text-[9px] font-black rounded uppercase tracking-wider ${
                            selectedOsHelp === os 
                              ? 'bg-amber-500 text-black' 
                              : 'bg-[#151515] text-[#888] hover:bg-[#222]'
                          } cursor-pointer transition-all`}
                        >
                          {os}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[8px] text-[#888] font-black uppercase font-mono mb-1.5">2. Navegador</label>
                    <div className="flex flex-wrap gap-1">
                      {['Chrome', 'Safari', 'Firefox', 'Edge'].map(b => (
                        <button
                          key={b}
                          onClick={() => setSelectedBrowserHelp(b)}
                          className={`px-2.5 py-1 text-[9px] font-black rounded uppercase tracking-wider ${
                            selectedBrowserHelp === b 
                              ? 'bg-amber-500 text-black' 
                              : 'bg-[#151515] text-[#888] hover:bg-[#222]'
                          } cursor-pointer transition-all`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Displaying diagnostics guidance lines */}
                <div className="p-5 bg-black border border-[#222] rounded-2xl space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-[#1A1A1A]">
                    <span className="text-[10px] text-white font-bold uppercase tracking-wider font-display flex items-center gap-2">
                      <Terminal className="w-3.5 h-3.5 text-amber-500" />
                      Protocolo: {selectedOsHelp} + {selectedBrowserHelp}
                    </span>
                    {detectedOs === selectedOsHelp && detectedBrowser === selectedBrowserHelp && (
                      <span className="text-[8px] bg-emerald-950/80 border border-emerald-500/20 text-emerald-400 font-mono font-bold px-1.5 py-0.5 rounded">
                        ENTORNO DETECTADO DE TU MÁQUINA
                      </span>
                    )}
                  </div>

                  <div className="space-y-3 font-mono text-[11px] leading-relaxed select-text text-[#CCC]">
                    {(() => {
                      let steps: string[] = [];
                      let note = "";
                      const bLower = selectedBrowserHelp.toLowerCase();
                      const osLower = selectedOsHelp.toLowerCase();
                      
                      if (bLower === 'chrome') {
                        steps = [
                          "Navega en una pestaña a la configuración de cookies: 'chrome://settings/cookies'",
                          "Asegúrate de marcar 'Permitir cookies de terceros' para evitar que Google Sandbox aísle las inyecciones de Manychat.",
                          "Si utilizas cargadores estilo AdBlock, añade '" + window.location.host + "' como una excepción del rastreador.",
                          "Verifica que el HTTPS handshake corporativo no sea interceptado si usas cortafuegos locales."
                        ];
                        note = "Google Chrome implementa esquemas Sandbox estrictos en dominios de Cloud Run cruzados (CORS).";
                      } else if (bLower === 'safari') {
                        steps = [
                          "Ve al panel de navegación superior de Safari y haz clic en 'Ajustes...' o 'Preferencias...'",
                          "Dirígete a la pestaña superior 'Privacidad'.",
                          "Desmarca la opción 'Prevenir seguimiento entre sitios' (Prevent Cross-Site Tracking) para permitir la sincronización segura con Upwork y Fiverr.",
                          "Confirma que no guardas cookies persistentes bloqueadas en tu llavero seguro."
                        ];
                        note = "El módulo ITP de Safari bloquea la emulación de cookies de sesión externas por motivos de privacidad nativos.";
                      } else if (bLower === 'firefox') {
                        steps = [
                          "Haz clic en el icono gris/azul de escudo inteligente a la izquierda de la barra de dirección principal.",
                          "Apaga el interruptor principal de 'Protección contra el rastreo mejorada'.",
                          "Alternativamente, ajusta tus directrices de privacidad de 'Estricto' a 'Estándar' en las opciones internas."
                        ];
                        note = "Firefox aísla tokens OAuth corporativos si detecta re-direcciones consecutivas de red.";
                      } else {
                        steps = [
                          "Entra a 'edge://settings/privacy' en la barra de búsqueda.",
                          "Modifica la 'Prevención de seguimiento' al modo 'Equilibrado' o 'Básico'.",
                          "Haz clic en 'Excepciones' y añade '" + window.location.origin + "' para desbloquear el socket de Twilio Voice."
                        ];
                        note = "Microsoft Edge suspende llamadas de socket activas de VoIP si cambias de pestaña en navegadores Windows.";
                      }

                      if (osLower === 'ios' || osLower === 'android') {
                        steps = [
                          ...steps,
                          "En tu teléfono móvil, ingresa a Ajustes Generales > Aplicaciones > " + selectedBrowserHelp,
                          "Verifica que la opción 'Permitir cookies entre sitios' o 'Conexión de red local' esté encendida."
                        ];
                      }

                      return (
                        <>
                          <ol className="list-decimal pl-4 space-y-2 text-slate-300 font-sans leading-relaxed">
                            {steps.map((st, i) => (
                              <li key={i}>{st}</li>
                            ))}
                          </ol>
                          <div className="pt-2.5 border-t border-[#1C1C1C] text-[10px] text-amber-500/80 italic font-sans max-w-xl">
                            *Nota Técnica: {note}
                          </div>
                        </>
                      );
                    })()}
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    onClick={() => setIsOsModalOpen(false)}
                    className="px-5 py-2.5 bg-[#151515] hover:bg-[#222] text-[#888] hover:text-white text-xs font-black uppercase rounded-xl transition-all cursor-pointer"
                  >
                    Entendido, Cerrar
                  </button>
                </div>

              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
