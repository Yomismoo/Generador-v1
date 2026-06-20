import { Opportunity, Trend, Lead, SaaSProgram, MicroSaaS, DailyCoachTip, AutonomousAgent, RevenueEvent } from './types';

export const SEED_OPPORTUNITIES: Opportunity[] = [
  {
    id: 'opp-1',
    title: 'Automatización de Facturación y Cobros para Pymes en LATAM',
    description: 'Empresas locales en México y Colombia necesitan automatizar la conciliación bancaria y el envío de facturas electrónicas a través de APIs locales e integraciones con WhatsApp API.',
    source: 'LinkedIn',
    niche: 'FinTech / SaaS B2B',
    category: 'Integraciones de APIs',
    monthlyIncomePotential: 3400,
    competence: 'Baja',
    scalability: 'Alta',
    timeToMonetizeDays: 14,
    investmentRequired: 50,
    riskLevel: 'Bajo',
    revenueScore: 920,
    classification: 'Diamante',
    createdDate: '2026-06-19',
    tags: ['WhatsApp Business', 'Facturacion', 'Stripe', 'Make.com'],
    status: 'unexplored',
    isLatamTargeted: true,
    latamCountry: 'México'
  },
  {
    id: 'opp-2',
    title: 'Migración Completa de Shopify a e-Commerce headless',
    description: 'Cliente busca experto para rediseñar su e-commerce de moda en Contra para acelerar velocidad y mejorar SEO técnico usando Next.js y Tailwind.',
    source: 'Contra',
    niche: 'E-commerce',
    category: 'Desarrollo Frontend',
    monthlyIncomePotential: 4500,
    competence: 'Media',
    scalability: 'Media',
    timeToMonetizeDays: 20,
    investmentRequired: 0,
    riskLevel: 'Medio',
    revenueScore: 810,
    classification: 'Oro',
    createdDate: '2026-06-18',
    tags: ['Shopify', 'Next.js', 'React', 'Tailwind'],
    status: 'unexplored'
  },
  {
    id: 'opp-3',
    title: 'Agente de IA para Reservas de Citas Médicas vía Teléfono',
    description: 'Desarrollar un sistema de voz interactivo con Gemini Live API o Vapi para clínicas dentales de Santiago de Chile que automatice el 100% de la agenda diaria.',
    source: 'Upwork',
    niche: 'Healthcare / AI Agents',
    category: 'Inteligencia Artificial',
    monthlyIncomePotential: 6200,
    competence: 'Baja',
    scalability: 'Alta',
    timeToMonetizeDays: 15,
    investmentRequired: 120,
    riskLevel: 'Bajo',
    revenueScore: 955,
    classification: 'Diamante',
    createdDate: '2026-06-19',
    tags: ['Gemini API', 'Vapi', 'Healthcare', 'Appointments'],
    status: 'unexplored',
    isLatamTargeted: true,
    latamCountry: 'Chile'
  },
  {
    id: 'opp-4',
    title: 'Servicio de Copywriting de Emails con IA Personalizada',
    description: 'Redacción sistemática de boletines informativos semanales y flujos de bienvenida hiper-personalizados para marcas de eC-ommerce en España y Argentina.',
    source: 'Fiverr',
    niche: 'Marketing Digital',
    category: 'Copywriting AI',
    monthlyIncomePotential: 1800,
    competence: 'Alta',
    scalability: 'Baja',
    timeToMonetizeDays: 7,
    investmentRequired: 20,
    riskLevel: 'Bajo',
    revenueScore: 580,
    classification: 'Plata',
    createdDate: '2026-06-17',
    tags: ['E-mail Marketing', 'Gemini', 'Klaviyo'],
    status: 'unexplored',
    isLatamTargeted: true,
    latamCountry: 'Argentina'
  },
  {
    id: 'opp-5',
    title: 'Creación de Videos Cortos para TikTok usando Avatares de IA',
    description: 'Campañas automatizadas mensuales para empresas inmobiliarias en Lima que carecen de presencia en video. Retenedor recurrente.',
    source: 'PeoplePerHour',
    niche: 'Real Estate Marketing',
    category: 'Video Generation AI',
    monthlyIncomePotential: 2500,
    competence: 'Media',
    scalability: 'Alta',
    timeToMonetizeDays: 10,
    investmentRequired: 40,
    riskLevel: 'Bajo',
    revenueScore: 780,
    classification: 'Oro',
    createdDate: '2026-06-19',
    tags: ['TikTok', 'HeyGen', 'Inmobiliarias'],
    status: 'unexplored',
    isLatamTargeted: true,
    latamCountry: 'Perú'
  }
];

export const SEED_TRENDS: Trend[] = [
  {
    id: 'trend-1',
    title: 'Agentes de Voz en Tiempo Real para Atención en WhatsApp',
    summary: 'La liberación de SDKs de baja latencia permite a pequeñas empresas rurales y urbanas de LATAM tener recepcionistas automáticos que conversan por audio con clientes reales.',
    source: 'Tech News',
    growthRate: 340,
    financialPotential: 95,
    easeOfEntry: 'Moderado',
    topKeywords: ['Gemini Live API', 'WhatsApp Audio Agent', 'Vapi', 'Retell AI'],
    relatedNiches: ['Servicio al cliente', 'Agendamiento médico', 'Restaurantes'],
    growthTrendData: [
      { date: 'Enero', value: 20 },
      { date: 'Febrero', value: 35 },
      { date: 'Marzo', value: 60 },
      { date: 'Abril', value: 110 },
      { date: 'Mayo', value: 210 },
      { date: 'Junio', value: 340 }
    ],
    isLatamRelevant: true
  },
  {
    id: 'trend-2',
    title: 'Automatización No-Code para Despachos Legales de LATAM',
    summary: 'Los abogados en México, Colombia y Perú enfrentan altos volúmenes de documentos notariales y regulatorios. Buscan automatizar la extracción de datos de PDFs y generar contratos dinámicos.',
    source: 'Reddit',
    growthRate: 185,
    financialPotential: 88,
    easeOfEntry: 'Fácil',
    topKeywords: ['Document AI', 'Make.com', 'Google Drive automation', 'Notaría Digital'],
    relatedNiches: ['Propiedad intelectual', 'Real estate legal', 'Contratos'],
    growthTrendData: [
      { date: 'Enero', value: 45 },
      { date: 'Febrero', value: 55 },
      { date: 'Marzo', value: 80 },
      { date: 'Abril', value: 95 },
      { date: 'Mayo', value: 140 },
      { date: 'Junio', value: 185 }
    ],
    isLatamRelevant: true
  },
  {
    id: 'trend-3',
    title: 'SaaS de Micro-Afiliación para Marcas Locales de E-commerce',
    summary: 'Herramientas ligeras que ayudan a influencers de nicho o micro-creadores a promocionar marcas locales de moda y diseño a cambio de checkout inmediato por WhatsApp.',
    source: 'Product Hunt',
    growthRate: 120,
    financialPotential: 75,
    easeOfEntry: 'Fácil',
    topKeywords: ['WhatsApp Checkout', 'Influencer code tracker', 'Simple Affiliate'],
    relatedNiches: ['E-commerce', 'Moda local', 'Social commerce'],
    growthTrendData: [
      { date: 'Enero', value: 30 },
      { date: 'Febrero', value: 40 },
      { date: 'Marzo', value: 50 },
      { date: 'Abril', value: 75 },
      { date: 'Mayo', value: 100 },
      { date: 'Junio', value: 120 }
    ],
    isLatamRelevant: false
  }
];

export const SEED_LEADS: Lead[] = [
  {
    id: 'lead-1',
    businessName: 'Distribuidora de Alimentos Doña Juana S.A.',
    sector: 'Distribución y Logística',
    country: 'Perú',
    contactName: 'Carlos Villacorta',
    email: 'carlos.villacorta@donajuana.pe',
    whatsapp: '+51987654321',
    phone: '+5114567890',
    webStatus: 'Web Obsoleta',
    detectedProblem: 'Su web fue hecha en Flash en 2012, no tiene adaptabilidad móvil ni catálogo digital, y pierden un 40% de leads de restaurantes por falta de pedidos en línea.',
    proposedSolution: 'Crear un Landing Page responsivo en Next.js con catálogo digital sincronizado con WhatsApp, catálogo PDF autogenerado y un chatbot de reservas automatizado con IA.',
    estimatedRevenueOpportunityUSD: 2200,
    score: 85,
    currentStatus: 'Identificado',
    currency: 'PEN',
    localRevenueOpportunity: 8200,
    generatedMaterials: {
      pitchEmail: `Asunto: Optimización de pedidos online para Alimentos Doña Juana - Incremento estimado del 35% en canales digitales

Estimado Carlos Villacorta,

He revisado el canal digital de Alimentos Doña Juana. Tienen un excelente renombre en el sector de la distribución de alimentos en Perú. Sin embargo, hemos detectado que su sitio web actual no facilita la toma de pedidos rápida desde dispositivos móviles, lo cual hoy en día causa un embudo de retraso en la captación de nuevos restaurantes y hoteles clientes.

Hemos diseñado una propuesta modular específica para Doña Juana:
1. Catálogo interactivo de productos adaptado a smartphones con vinculación inmediata a su departamento de ventas vía WhatsApp.
2. Agente de IA capaz de pre-calificar pedidos entrantes 24/7 y agendar despachos sin necesidad de llamadas manuales.

Esto reduciría el tiempo administrativo de ventas a la mitad e incrementaría sus márgenes en un 30% en los próximos 30 días.

¿Dispone de 10 minutos la próxima semana para una breve demo técnica interactiva totalmente gratuita?

Atentamente,
AI Revenue Engine - Executive Team`,
      linkedinMessage: `Hola Carlos, excelente trabajo liderando la expansión de Alimentos Doña Juana. Analizamos su infraestructura web y vimos la oportunidad de reducir un 45% los tiempos muertos en pedidos de restaurantes incorporando un selector ágil integrado con WhatsApp. ¿Te gustaría ver un demo funcional de 2 minutos sin compromiso por este canal?`,
      commercialProposal: `## PROPUESTA COMERCIAL COMPLETA: DIGITALIZACIÓN DOÑA JUANA
      
**Cliente:** Distribuidora de Alimentos Doña Juana S.A.
**Líder de Proyecto:** Carlos Villacorta
**Proveedor:** AI Revenue Engine Autonomous System

### 1. ALCANCE
* **Rediseño Completo:** Creación de One-Page interactivo ultrarrápido optimizado para mobile (Next.js/Tailwind).
* **Catálogo por WhatsApp:** Sincronización de pedidos directa para que los tenderos compren con 3 clics.
* **Chatbot Pre-cualificador:** Inteligencia artificial entrenada en su catálogo de precios y stocks que atiende incidentes.

### 2. RESULTADO ESPERADO
* Incremento proyectado de leads calificados por mes: +30-40%.
* Cero pérdida de oportunidades fuera del horario comercial.

### 3. VALOR Y RETORNO (ROI)
* **Inversión Única:** S/. 8,200 PEN (equiv. $2,200 USD).
* **Entrega rápida:** 12 días laborables de inicio a fin.`
    }
  },
  {
    id: 'lead-2',
    businessName: 'Clínica Dental DentalEstetik S.A.S.',
    sector: 'Salud y Odontología',
    country: 'Colombia',
    contactName: 'Dra. María Paula Gómez',
    email: 'contacto@dentalestetik.co',
    whatsapp: '+573105558888',
    phone: '+576013456789',
    webStatus: 'Sin Chatbot',
    detectedProblem: 'Incapacidad de responder mensajes de pacientes por la noche para agendar citas estéticas de alto valor procesadas en Bogotá y Medellín. Pierden más de 12 pacientes por semana.',
    proposedSolution: 'Integración de un Agente de Voz e Hilo de WhatsApp con Inteligencia Artificial conectado con la agenda de la clínica en tiempo real (Google Calendar o Calendly) y automatización del recordatorio de citas.',
    estimatedRevenueOpportunityUSD: 1600,
    score: 92,
    currentStatus: 'Prospectado',
    currency: 'COP',
    localRevenueOpportunity: 6400000,
    generatedMaterials: {
      pitchEmail: `Asunto: Automatización de agenda odontológica - DentalEstetik S.A.S. (Bogotá/Medellín)

Apreciada Dra. María Paula Gómez,

Esperamos que se encuentre excelente. Felicidades por la impecable reputación de DentalEstetik en tratamientos de ortodoncia invisible y estética dental.

Notamos que su portal digital recibe alto interés de potenciales pacientes ansiosos por agendar valoraciones médicas, especialmente entre las 8:00 PM y las 11:30 PM. Sin embargo, al no disponer de un asistente interactivo capaz de reservar estas citas en tiempo real sobre su agenda directa, es muy probable que una buena cuota de ese tráfico termine agendando con competidores de la zona.

Le proponemos integrar nuestro **Agente Autónomo de Citas Dentales AI**:
- Atiende de forma natural e inmediata vía WhatsApp y Chat web.
- Integra de forma segura sus calendarios existentes en la clínica.
- Envía recordatorios personalizados automáticos, eliminando la tasa de inasistencia en un 25%.

El retorno se amortiza en el primer mes captando tan solo 2 ó 3 pacientes adicionales de diseño de sonrisa.

¿Podríamos agendar una breve llamada de 5 minutos el próximo martes para mostrarle un simulador en tiempo real con su propio nombre corporativo?

Un cordial saludo,
AI Revenue Engine Agent`,
      linkedinMessage: `Hola Dra. María Paula Gómez, un gusto saludarla. Vi que impulsan con éxito DentalEstetik. ¿Han considerado integrar un asistente inteligente en WhatsApp que agende automáticamente citas dentales por fuera de horario de oficina? Hemos observado que puede aumentar las reservas exitosas en un 32%. Estaré encantado de enviarle un minidemo interactivo.`
    }
  },
  {
    id: 'lead-3',
    businessName: 'Immobiliaria Bosques del Norte',
    sector: 'Bienes Raíces',
    country: 'México',
    contactName: 'Lic. Alejandro Ruiz',
    email: 'ruiz@bosquesnorte.com.mx',
    whatsapp: '+525512345678',
    phone: '+525540001000',
    webStatus: 'Sin Web',
    detectedProblem: 'La empresa comercializa terrenos residenciales en Querétaro y Tulum únicamente a través de Facebook Marketplace. No tienen una página de aterrizaje seria ni embudo para retener el interés del inversionista.',
    proposedSolution: 'Arquitectura de un Landing Page dinámico de captura con renderización de videos automatizados de los lotes terrestres y descarga inmediata de folleto técnico (Lead Magnet interactivo) tras suscripción del lead.',
    estimatedRevenueOpportunityUSD: 3100,
    score: 95,
    currentStatus: 'Identificado',
    currency: 'MXN',
    localRevenueOpportunity: 53000,
    generatedMaterials: {
      pitchEmail: `Asunto: Landing Page e Inteligencia de Captación para Desarrollos Bosques del Norte

Lic. Alejandro Ruiz,

Hemos observado con mucho entusiasmo el crecimiento de sus fraccionamientos en Querétaro y Tulum. Su catálogo en redes tiene un potencial de visualización sumamente alto.

La ausencia de un embudo centralizado y un sitio web corporativo de alta conversión, sin embargo, limita el filtrado de sus inversionistas y le obliga a invertir excesivo tiempo filtrando Leads de baja calidad o "curiosos" en Facebook Messenger.

Le proponemos desplegar una **Landing Page de Captación y Calificación en Bienes Raíces**:
1. Portada premium de sus desarrollos inmobiliarios con formularios dinámicos interactivos.
2. Descarga automatizada guiada del folleto técnico que filtra niveles de ingresos y urgencia de compra del inversionista en tiempo real.
3. Notificaciones instantáneas SMS o WhatsApp a sus agentes inmobiliarios con los datos clave del cliente potencial listo para la firma.

Esto le permitirá enfocar su equipo comercial únicamente en llamadas de cierre de alto impacto.

¿Le interesaría recibir un prototipo interactivo visual de su Landing Page esta misma semana sin compromiso comercial alguno?

Saludos cordiales,
Soporte Técnico de AI Revenue Engine`,
      linkedinMessage: `Hola Alejandro, sigo de cerca sus desarrollos inmobiliarios en Tulum. Diseñamos un embudo automatizado específico para precalificar inversionistas de terrenos residenciales con entrega inmediata de folletos de inversión. ¿Te gustaría ver un demo interactivo aplicado a tus proyectos de Querétaro?`
    }
  }
];

export const SEED_AFFILIATES: SaaSProgram[] = [
  {
    id: 'aff-1',
    saasName: 'ManyChat Professional Partner',
    description: 'La plataforma líder en mensajería automatizada por WhatsApp, Instagram y Facebook Messenger. Muy requerida para lanzar embudos de marketing interactivos en tiempo real.',
    websiteUrl: 'https://manychat.com',
    commissionPercentage: 40,
    recurrence: 'Mensual',
    avgConversionRate: 4.8,
    trackingLink: 'https://manychat.pxf.io/ai-revenue',
    niche: 'Chatbots / Mensajería',
    promotionalContent: {
      socialPosts: [
        '🚀 ¿Sigues respondiendo cada mensaje de Instagram y WhatsApp de forma manual en tu negocio? Estás perdiendo el 60% de tus ventas calientes nocturnas. Descubre cómo ManyChat automatiza el flujo completo mientras duermes.',
        '🔥 Caso de estudio: Cómo esta tienda de e-commerce local triplicó sus leads cualificados de WhatsApp instalando un flujo interactivo de 10 minutos con ManyChat. Agenda gratis aquí: [Tu link]'
      ],
      emailBlast: `Asunto: El truco simple de WhatsApp para duplicar tus ventas este fin de semana... 📲

Hola emprendedor,

¿Sabías que un cliente potencial promedio no espera más de 5 minutos por una respuesta digital antes de irse al sitio de tu competidor directo?

Si dependes de que tú o tu equipo estén pegados a la pantalla del móvil las 24 horas del día, tienes un cuello de botella grave.

Por suerte, hay una plataforma confiable que le permite a tu negocio automatizar totalmente Instagram DM, Facebook Messenger y WhatsApp de extremo a extremo: ManyChat.

✅ Envía respuestas instantáneas las 24/7.
✅ Califica leads preguntando presupuestos de forma totalmente interactiva.
✅ Entrega cupones de descuento o e-books automáticos de forma interactiva.

Lo mejor de todo: la configuración es arrastrar y soltar, sin programar una sola línea de código.

👉 Empieza hoy mismo tu prueba gratuita y acelera tu automatización: https://manychat.pxf.io/ai-revenue`,
      pitchScript: 'ManyChat es ideal para cualquier negocio de servicios en LATAM. Le permite cerrar el bucle de atención de inmediato eliminando la fricción humana de primer contacto.'
    }
  },
  {
    id: 'aff-2',
    saasName: 'ActiveCampaign CRM & Sales Automation',
    description: 'Poderoso motor de email marketing, automatización, CRM de ventas dinámico y puntuación de clientes potenciales para agencias e integradores corporativos.',
    websiteUrl: 'https://activecampaign.com',
    commissionPercentage: 30,
    recurrence: 'Mensual',
    avgConversionRate: 3.1,
    trackingLink: 'https://activecampaign.com/?acr=airevenue',
    niche: 'E-mail Marketing / CRM',
    promotionalContent: {
      socialPosts: [
        '⚡ Automatiza tus ventas y segmenta a tus clientes exactamente según sus intereses con ActiveCampaign. La forma inteligente de enviar correos relevantes.',
        '¿Inviertes horas persiguiendo prospectos manualmente? Deja que un CRM automatizado envíe los correos de seguimiento perfectos según su comportamiento.'
      ],
      emailBlast: `Asunto: Deja de adivinar lo que quieren tus leads (Empieza a automatizar) 🎯

Hola,

Enviar un correo genérico masivo a toda tu base de datos es la receta para que termines en la carpeta de Spam.

Los mejores negocios triunfan porque personalizan la oferta. Conocen qué producto vio el usuario, si descargó el folleto o si solicitó una demo técnica.

ActiveCampaign te permite hacer exactamente eso en piloto automático:
- Sigue el comportamiento del usuario en tu web.
- Envía campañas de emails hiper-personalizadas de forma condicional.
- Alerta a tu agente de ventas en el momento exacto en el que un lead premium está listo para comprar.

👉 Consigue tu demo y empieza tu viaje comercial aquí: https://activecampaign.com/?acr=airevenue`,
      pitchScript: 'Ofrece esto como el "Cerebro Central" de la empresa cliente y cobra una tarifa mensual por administrar su embudo de seguimiento automatizado.'
    }
  }
];

export const SEED_MICRO_SAAS: MicroSaaS[] = [
  {
    id: 'ms-1',
    ideaName: 'RestoMenu QR Inteligente AI',
    painPoint: 'Restaurantes locales en Bogotá o Monterrey pagan comisiones de hasta 30% a plataformas como Rappi u UberEats para tener pedidos interactivos en mesa, sin base de datos de clientes.',
    solutionDescription: 'Una plataforma web de menús QR ultralijera donde la IA interactiva sugiere maridajes o postres adicionales basados en la selección del comensal. Permite pedir directo por WhatsApp vinculando la cocina corporativa.',
    targetAudience: 'Restaurantes independientes, cafeterías y bodegas de vino locales en LATAM.',
    recommendedPriceUSD: 29,
    mvpFeatures: [
      'Generador de Códigos QR para mesas.',
      'Panel de menú digital en React optimizado para móviles.',
      'Sincronizador de pedidos por WhatsApp.',
      'Asistente IA de recomendaciones cruzadas de platos.'
    ],
    marketingChannels: [
      'Visitas presenciales ("door-to-door") a restaurantes con un prototipo móvil ya construido en la mano.',
      'Anuncios hiper-locales dirigidos a gestores de gastronomía en Instagram.',
      'Prospección masiva fría en Google Maps.'
    ],
    revenuePotentialUSD: 4500
  },
  {
    id: 'ms-2',
    ideaName: 'InmoCopilot - Generador de Fichas Técnicas AI',
    painPoint: 'Corredores autónomos de bienes raíces gastan un promedio de 2 a 3 horas redactando descripciones de propiedades para portales como PortalInmobiliario o MetrosCúbicos y formateando folletos de imagen.',
    solutionDescription: 'Generador instantáneo Web que a partir de 5 fotos de la propiedad y características breves, redacta descripciones con SEO local optimizado, guiones persuasivos de TikTok, y un PDF estético descargable.',
    targetAudience: 'Corredores de Bienes Raíces y Agencias Inmobiliarias independientes.',
    recommendedPriceUSD: 19,
    mvpFeatures: [
      'Subidor de imágenes múltiples.',
      'Generación de textos persuasivos con Gemini API especializada en real estate.',
      'Plantillas PDF estéticas e interactivas listas para imprimir o enviar.',
      'Organizador de links de propiedades para enviar rápido a WhatsApp.'
    ],
    marketingChannels: [
      'Prospección fría a agentes independientes en listados de portales web existentes.',
      'Tiktok e Instagram orgánico mostrando el ahorro de tiempo real del agente (antes vs después).'
    ],
    revenuePotentialUSD: 3000
  }
];

export const SEED_REVENUE_EVENTS: RevenueEvent[] = [
  {
    id: 'rev-1',
    date: '2026-06-15',
    type: 'servicio_ia',
    amountUSD: 550,
    description: 'Hito inicial: Integración de automatización de WhatsApp e IA en DentalEstetik S.A.S.',
    leadName: 'Clínica Dental DentalEstetik S.A.S.'
  },
  {
    id: 'rev-2',
    date: '2026-06-17',
    type: 'afiliacion',
    amountUSD: 160,
    description: 'Pago de comisión recurrente - Suscripciones ManyChat Pro de 10 clientes referidos',
  },
  {
    id: 'rev-3',
    date: '2026-06-18',
    type: 'venta_directa',
    amountUSD: 1200,
    description: 'Diseño de Landing Page Premium y Automatización para Bosques del Norte',
    leadName: 'Immobiliaria Bosques del Norte'
  },
  {
    id: 'rev-4',
    date: '2026-06-19',
    type: 'servicio_ia',
    amountUSD: 300,
    description: 'Auditoría avanzada de SEO e Inteligencia Artificial corporativa para distribuidora',
    leadName: 'Distribuidora de Alimentos Doña Juana S.A.'
  }
];

export const SEED_AGENTS: AutonomousAgent[] = [
  {
    id: 'agent_lead_hunter',
    name: 'Lead Hunter Agent',
    role: 'Escanea el ecosistema digital business-to-business para identificar webs obsoletas o negocios sin chatbot configurado.',
    status: 'Inactivo',
    progress: 100,
    logs: [
      { timestamp: '09:00:23', level: 'info', message: 'Iniciando escaneo de listados comerciales en Google Maps...' },
      { timestamp: '09:01:10', level: 'info', message: 'Analizando webs en Bogotá, Ciudad de México y Lima...' },
      { timestamp: '09:02:45', level: 'success', message: 'Detectado: Clínica Dental DentalEstetik S.A.S. no dispone de Chatbot AI en su web principal.' },
      { timestamp: '09:03:15', level: 'success', message: 'Detectado: Distribuidora Doña Juana tiene un sitio web desactualizado desde 2012.' },
      { timestamp: '09:04:00', level: 'info', message: 'Procesando leads calificados e inyectando al sistema central...' }
    ],
    lastRun: 'Hace 8 minutos'
  },
  {
    id: 'agent_affiliate',
    name: 'Affiliate Agent',
    role: 'Rastrea y evalúa permanentemente las tasas de comisión y cookies de SaaS B2B de primer nivel para afiliación rápida.',
    status: 'Inactivo',
    progress: 100,
    logs: [
      { timestamp: '08:30:11', level: 'info', message: 'Verificando novedades de comisiones recurrentes de e-mail marketing...' },
      { timestamp: '08:31:15', level: 'info', message: 'Calculando retorno estimado para programas asociados de IA de voz...' },
      { timestamp: '08:32:00', level: 'success', message: 'ManyChat Partner Programa re-calificado con comisión del 40% mensual con alto factor de conversión.' },
      { timestamp: '08:32:45', level: 'info', message: 'Guardados 2 activos de marketing promocional optimizados.' }
    ],
    lastRun: 'Hace 38 minutos'
  },
  {
    id: 'agent_trend_hunter',
    name: 'Trend Hunter Agent',
    role: 'Monitorea foros globales, Product Hunt y Reddit en busca de micro-nichos tecnológicos y de automatización en crecimiento exponencial.',
    status: 'Inactivo',
    progress: 100,
    logs: [
      { timestamp: '09:05:00', level: 'info', message: 'Anclándose a feeds RSS y búsquedas con filtro de alta frecuencia de Google Trends...' },
      { timestamp: '09:06:12', level: 'info', message: 'Encontrado aumento de +340% de búsquedas en "vapi voice agent" e "integraciones whatsapp con voz"...' },
      { timestamp: '09:07:05', level: 'success', message: 'Nueva tendencia detectada para LATAM: Agentes de Voz para agendas odontológicas.' }
    ],
    lastRun: 'Hace 3 minutos'
  },
  {
    id: 'agent_micro_saas',
    name: 'Micro SaaS Agent',
    role: 'Idea soluciones de software autocontenidos y de alta viabilidad comercial enfocadas en resolver un dolor puntual rápido.',
    status: 'Inactivo',
    progress: 100,
    logs: [
      { timestamp: '07:15:32', level: 'info', message: 'Analizando problemas recurrentes reportados por micro-vendedores en LATAM...' },
      { timestamp: '07:16:45', level: 'success', message: 'Sintetizando idea viable: QR Inteligente para menús de restaurantes con órdenes directas al WhatsApp de cocina.' },
      { timestamp: '07:17:20', level: 'info', message: 'Calculando MVP estimado y modelo de precios recomendado.' }
    ],
    lastRun: 'Hace 2 horas'
  },
  {
    id: 'agent_content',
    name: 'Content Agent',
    role: 'Genera textos de prospección comercial fría, copys para redes y artículos instructivos altamente persuasivos.',
    status: 'Inactivo',
    progress: 100,
    logs: [
      { timestamp: '09:07:15', level: 'info', message: 'Recibiendo información de leads identificados de Bienes Raíces...' },
      { timestamp: '09:08:01', level: 'success', message: 'Generada auditoría y borrador de Pitch Email comercial para Lic. Alejandro Ruiz (Bosques del Norte).' },
      { timestamp: '09:08:20', level: 'success', message: 'Generado guión persuasivo e hilo de LinkedIn enfocado en conversión inmediata.' }
    ],
    lastRun: 'Hace 1 minuto'
  }
];

export const SEED_COACH_TIP: DailyCoachTip = {
  bestOpportunityId: 'opp-3',
  bestOpportunityTitle: 'Agente de IA para Reservas de Citas Médicas vía Teléfono (Chile)',
  bestNiche: 'Healthcare / AI Voice Agents',
  recommendedAction: 'Genera un audio demo corporativo personalizado con un saludo a nombre de DentalEstetik o una clínica local ficticia. Envíale el enlace interactivo interactivo por el canal de WhatsApp al Prospecto #2 (María Paula Gómez). El riesgo de rechazo es bajo y el ROI esperado de la venta de este servicio de configuración es mayor al 500%',
  estimatedRisk: 'Bajo',
  expectedROI: '500%+',
  coachThoughts: 'Los consultorios médicos autónomos en LATAM están sufriendo de alta tasa de rebote telefónico debido a que la secretaria humana atiende pacientes presenciales al mismo tiempo. Un agente de voz automatizado inteligente no duerme, tiene empatía artificial perfecta y cuesta menos de un 10% del salario de oficina. ¡Esta es la oportunidad líquida más veloz para monetizar hoy mismo!'
};
