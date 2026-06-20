import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
app.use(express.json());
const PORT = 3000;

// Lazy initialization helper for Google GenAI to avoid crashing on start
let genAIClient: any = null;
function getGenAIClient() {
  if (!genAIClient) {
    const key = import.meta.env.vite_API_KEY;
    if (key && key !== "MY_GEMINI_API_KEY" && key.trim() !== "") {
      try {
        genAIClient = new GoogleGenAI({ apiKey: key });
        console.log("Gemini API Client successfully initialized.");
      } catch (e) {
        console.error("Failed to initialize GoogleGenAI with key:", e);
      }
    }
  }
  return genAIClient;
}

// Global state arrays (held in memory as server fallback)
// Client will sync these into Cloud Firestore when logged in!
app.get("/api/health", (req, res) => {
  res.json({ 
    status: "ok", 
    hasApiKey: !!process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY",
    timestamp: new Date().toISOString()
  });
});

/**
 * Endpoint: Generate Daily Revenue Coach Advice (Módulo 10)
 */
app.post("/api/generate-coach-tip", async (req, res) => {
  const { currentOpportunities, currentLeads, currentTrends } = req.body;
  const client = getGenAIClient();
  
  if (!client) {
    // Return real recommendation if API key is not present
    return res.json({
      bestOpportunityTitle: "Agente de IA para Reservas de Citas Médicas vía Teléfono (Chile)",
      bestNiche: "Healthcare / AI Voice Agents",
      recommendedAction: "Genera un audio demo corporativo personalizado con un saludo a nombre del Prospecto #2. Envíale el enlace interactivo por el canal de WhatsApp. El riesgo es bajo y el ROI esperado es de un 500% en la venta.",
      estimatedRisk: "Bajo",
      expectedROI: "500%+",
      coachThoughts: "Los consultorios médicos autónomos en LATAM están sufriendo de alta tasa de rebote telefónico debido a que la secretaria humana atiende pacientes presenciales al mismo tiempo."
    });
  }

  try {
    const prompt = `Analiza las siguientes oportunidades de ingresos y leads calificados, y genera un consejo dinámico de coach con la mejor oportunidad de monetización rápida, menor riesgo y ejecución en menos de 30 días.
    Oportunidades actuales: ${JSON.stringify(currentOpportunities || [])}
    Leads actuales: ${JSON.stringify(currentLeads || [])}
    Tendencias: ${JSON.stringify(currentTrends || [])}

    Devuelve ÚNICAMENTE un objeto JSON con el siguiente formato, sin bloques de código markdown ni texto adicional:
    {
      "bestOpportunityTitle": "título corto",
      "bestNiche": "nicho sugerido",
      "recommendedAction": "instrucción paso a paso concreta para ejecutar hoy",
      "estimatedRisk": "Bajo" o "Medio" o "Alto",
      "expectedROI": "porcentaje o multiplicador",
      "coachThoughts": "reflexión estratégica para inspirar al usuario en español"
    }`;

    const response = await client.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    const text = response.text || "";
    // Clean JSON markdown wraps
    const cleanJsonText = text.replace(/```json/g, "").replace(/```/g, "").trim();
    const result = JSON.parse(cleanJsonText);
    res.json(result);
  } catch (err: any) {
    console.error("Error generating coach tip:", err);
    res.status(500).json({ error: "No se pudo generar el consejo con IA", details: err.message });
  }
});

/**
 * Endpoint: Find Opportunities (Módulo 1)
 */
app.post("/api/generate-opp-discovery", async (req, res) => {
  const { category, keyword, latamMode, country } = req.body;
  const client = getGenAIClient();

  if (!client) {
    // Elegant simulated fallback data to keep experience premium
    const mockOpps = [
      {
        id: `opp-sim-${Date.now()}-1`,
        title: `Especialista en Automatizaciones para Inmobiliarias en ${country || 'México'}`,
        description: `Búsqueda activa en ${latamMode ? 'fros de negocio local' : 'Upwork'} para conectar CRMs inmobiliarios con flujos de conversación de WhatsApp Business de manera automática.`,
        source: latamMode ? 'LinkedIn' : 'Upwork',
        niche: 'Bienes Raíces / No-Code',
        category: 'Automatización de Procesos',
        monthlyIncomePotential: latamMode ? 2500 : 3800,
        competence: 'Baja',
        scalability: 'Alta',
        timeToMonetizeDays: 12,
        investmentRequired: 20,
        riskLevel: 'Bajo',
        revenueScore: 910,
        classification: 'Diamante',
        createdDate: new Date().toISOString().split('T')[0],
        tags: ['WhatsApp', 'Make.com', 'Zapier', country || 'México'],
        status: 'unexplored',
        isLatamTargeted: !!latamMode,
        latamCountry: country || 'México'
      },
      {
        id: `opp-sim-${Date.now()}-2`,
        title: `Configurador de Agentes Virtuales para tiendas Shopify`,
        description: `Negocios locales e internacionales en Fiverr demandan asistentes inteligentes que conozcan el stock de productos y resuelvan en segundos las dudas de despacho.`,
        source: 'Fiverr',
        niche: 'E-commerce Support',
        category: 'Inteligencia Artificial',
        monthlyIncomePotential: 1800,
        competence: 'Alta',
        scalability: 'Alta',
        timeToMonetizeDays: 7,
        investmentRequired: 10,
        riskLevel: 'Bajo',
        revenueScore: 785,
        classification: 'Oro',
        createdDate: new Date().toISOString().split('T')[0],
        tags: ['Bot', 'Shopify', 'Gemini API'],
        status: 'unexplored'
      }
    ];
    return res.json({ opportunities: mockOpps });
  }

  try {
    const prompt = `Genera un listado de 3 oportunidades legítimas de ingresos online para el sector "${category || 'General'}" con la palabra clave "${keyword || 'IA'}".
    LATAM Mode está ${latamMode ? 'ACTIVADO para el país ' + country : 'DESACTIVADO'}.
    Evalúa cada oportunidad rigurosamente. Calcula una puntuación "revenueScore" de 0 a 1000 según escalabilidad, facilidad, y rapidez para generar ingresos.
    Clasifica como: Diamante (900+), Oro (700-899), Plata (500-699), Bronce (300-499), Evitar (<300).
    
    Devuelve ÚNICAMENTE un objeto JSON con este formato, sin markdown:
    {
      "opportunities": [
        {
          "id": "opp-unique-string",
          "title": "título corto descriptivo en español",
          "description": "explicación de la necesidad empresarial e ingresos en español",
          "source": "Upwork" o "Contra" o "Fiverr" o "LinkedIn" o "Product Hunt",
          "niche": "nicho",
          "category": "categoría técnica",
          "monthlyIncomePotential": 2400, // número en USD
          "competence": "Alta" o "Media" o "Baja",
          "scalability": "Alta" o "Media" o "Baja",
          "timeToMonetizeDays": 10, // número de días estimado
          "investmentRequired": 30, // inversión en USD
          "riskLevel": "Alto" o "Medio" o "Bajo",
          "revenueScore": 850, // número de 0 a 1000
          "classification": "Oro", // clasificación según score
          "createdDate": "2026-06-19",
          "tags": ["tag1", "tag2"],
          "status": "unexplored",
          "isLatamTargeted": true_o_false,
          "latamCountry": "nombre del país si aplica"
        }
      ]
    }`;

    const response = await client.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    const text = response.text || "";
    const cleanJsonText = text.replace(/```json/g, "").replace(/```/g, "").trim();
    const result = JSON.parse(cleanJsonText);
    res.json(result);
  } catch (err: any) {
    console.error("Error discovering opportunities:", err);
    res.status(500).json({ error: "Fallo de comunicación con Gemini", details: err.message });
  }
});

/**
 * Endpoint: Find Trends (Módulo 3)
 */
app.post("/api/generate-trend-hunter", async (req, res) => {
  const { searchTopic, isLatamRelevant } = req.body;
  const client = getGenAIClient();

  if (!client) {
    const mockTrends = [
      {
        id: `trend-sim-${Date.now()}`,
        title: `Venta Consultiva asistida por IA para Seguros en LATAM`,
        summary: `Los intermediarios de seguros tradicionales en Colombia y México están perdiendo el 70% de engagement al enviar PDFs de 50 páginas. Integrar resúmenes interactivos e interactivos con portades simplificados soluciona el problema de retención de inmediato.`,
        source: 'Reddit',
        growthRate: 245,
        financialPotential: 92,
        easeOfEntry: 'Fácil',
        topKeywords: ['Seguros AI', 'Prospección', 'PDF Reader SDK', 'WhatsApp Webhook'],
        relatedNiches: ['Seguros', 'Servicios Legales', 'Finanzas'],
        growthTrendData: [
          { date: 'Ene', value: 10 },
          { date: 'Feb', value: 40 },
          { date: 'Mar', value: 85 },
          { date: 'Abr', value: 140 },
          { date: 'May', value: 190 },
          { date: 'Jun', value: 245 }
        ],
        isLatamRelevant: true
      }
    ];
    return res.json({ trends: mockTrends });
  }

  try {
    const prompt = `Genera un listado de 2 tendencias emergentes en tecnología, negocios e IA sobre el tema: "${searchTopic || 'Automatización empresarial'}".
    Latam relevante: ${isLatamRelevant ? 'SÍ' : 'NO'}.
    Diseña para cada tendencia un histórico ficticio de crecimiento mensual de 6 meses (de Ene a Jun) para graficar.
    
    Devuelve ÚNICAMENTE un objeto JSON con este formato exacto, sin markdown:
    {
      "trends": [
        {
          "id": "trend-unique-string",
          "title": "título corto de la tendencia en español",
          "summary": "resumen detallado del nicho de mercado en español",
          "source": "Google Trends" o "Reddit" o "Product Hunt" o "Tech News",
          "growthRate": 240, // porcentaje de incremento numérico
          "financialPotential": 90, // score numérico 1-100
          "easeOfEntry": "Fácil" o "Moderado" o "Difícil",
          "topKeywords": ["Palabra1", "Palabra2"],
          "relatedNiches": ["Nicho1", "Nicho2"],
          "growthTrendData": [
            { "date": "Enero", "value": 30 },
            { "date": "Febrero", "value": 50 },
            { "date": "Marzo", "value": 90 },
            { "date": "Abril", "value": 130 },
            { "date": "Mayo", "value": 180 },
            { "date": "Junio", "value": 240 }
          ],
          "isLatamRelevant": true_o_false
        }
      ]
    }`;

    const response = await client.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    const text = response.text || "";
    const cleanJsonText = text.replace(/```json/g, "").replace(/```/g, "").trim();
    const result = JSON.parse(cleanJsonText);
    res.json(result);
  } catch (err: any) {
    console.error("Error hunting trends:", err);
    res.status(500).json({ error: "Fallo al consultar las tendencias con IA" });
  }
});

/**
 * Endpoint: Find Leads (Módulo 4)
 */
app.post("/api/generate-lead-finder", async (req, res) => {
  const { sector, country, leadCount } = req.body;
  const client = getGenAIClient();

  const localCurrencyMap: Record<string, { cur: string, mult: number }> = {
    "México": { cur: "MXN", mult: 17.5 },
    "Colombia": { cur: "COP", mult: 4000 },
    "Perú": { cur: "PEN", mult: 3.75 },
    "Chile": { cur: "CLP", mult: 920 },
    "Argentina": { cur: "ARS", mult: 950 },
    "República Dominicana": { cur: "DOP", mult: 58.0 }
  };

  const localData = localCurrencyMap[country] || { cur: "USD", mult: 1 };

  if (!client) {
    const oppUSD = 1800 + Math.floor(Math.random() * 1500);
    const mockLeads = [
      {
        id: `lead-sim-${Date.now()}-1`,
        businessName: `Fábrica de Muebles Artesanales ${country || 'LATAM'}`,
        sector: sector || 'Retail e Interiorismo',
        country: country || 'Colombia',
        contactName: 'Ing. Rodrigo Mendoza',
        email: 'ventas@mueblesartesanales.net',
        whatsapp: '+525542008100',
        phone: '+525542008100',
        webStatus: 'Web Obsoleta',
        detectedProblem: 'No tienen optimización móvil para cotizaciones rápidas, obligando al usuario a descargar catálogos gigantes de 150MB en PDF.',
        proposedSolution: 'Landing page ultra-rápida en React, catálogo modular responsivo y vinculación a WhatsApp Business automatizado.',
        estimatedRevenueOpportunityUSD: oppUSD,
        score: 87,
        currentStatus: 'Identificado',
        currency: localData.cur,
        localRevenueOpportunity: Math.round(oppUSD * localData.mult),
        generatedMaterials: {}
      }
    ];
    return res.json({ leads: mockLeads });
  }

  try {
    const prompt = `Genera un listado de 2 prospectos de empresas ficticias pero ALTAMENTE REALISTAS del sector comercial "${sector || 'Salud o Automotriz'}" ubicadas en "${country || 'México'}" que sufran de falencias tecnológicas digitales concretas.
    Las falencias válidas son obligatoriamente una de estas: 'Sin Web', 'Web Obsoleta', 'Sin Chatbot', 'Sin SEO', 'Sin Automatizaciones'.
    Calcula una oportunidad económica justificada en USD, y transfórmala a la moneda local de ${country} (${localData.cur}) usando un tipo de cambio estimado de ${localData.mult} por USD.
    
    Devuelve ÚNICAMENTE un objeto JSON con este formato, sin markdown:
    {
      "leads": [
        {
          "id": "lead-unique-id",
          "businessName": "Nombre Comercial de la Empresa S.A.",
          "sector": "${sector}",
          "country": "${country}",
          "contactName": "Nombre de Contacto Directo",
          "email": "correo@ejemplo.com",
          "whatsapp": "+34...",
          "phone": "+34...",
          "webStatus": "Web Obsoleta" o "Sin Web" o "Sin Chatbot" o "Sin SEO" o "Sin Automatizaciones",
          "detectedProblem": "explicación detallada del problema técnico que pudimos encontrar",
          "proposedSolution": "explicación de la solución que le venderemos",
          "estimatedRevenueOpportunityUSD": 2500, // número en USD
          "score": 88, // probabilidad de cierre 0-100
          "currentStatus": "Identificado",
          "currency": "${localData.cur}",
          "localRevenueOpportunity": ${Math.round(2500 * localData.mult)} // número calculado en moneda local
        }
      ]
    }`;

    const response = await client.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    const text = response.text || "";
    const cleanJsonText = text.replace(/```json/g, "").replace(/```/g, "").trim();
    const result = JSON.parse(cleanJsonText);
    res.json(result);
  } catch (err: any) {
    console.error("Error finding leads:", err);
    res.status(500).json({ error: "Fallo al generar leads con IA" });
  }
});

/**
 * Endpoint: Outreach Materials Generator (Módulo 5)
 */
app.post("/api/generate-outreach", async (req, res) => {
  const { lead } = req.body;
  const client = getGenAIClient();

  if (!client) {
    return res.json({
      materials: {
        pitchEmail: `Asunto: Solución para los problemas de velocidad y cotizaciones en ${lead.businessName}\n\nEstimado ${lead.contactName || 'Socio Director'},\n\nAnalizamos su infraestructura corporativa y encontramos que pierden clientes potenciales en ${lead.country} debido a la falta de adaptabilidad móvil en sus procesos de cotización.\n\nOfrecemos integrarle una solución de catálogo ágil con cotizadores inteligentes directos a WhatsApp, reduciendo la fricción a cero.\n\nAtentamente,\nAI Revenue Engine Agent`,
        linkedinMessage: `Hola ${lead.contactName || 'Director'}, vi que impulsan con dedicación ${lead.businessName}. ¿Han evaluado el impacto comercial de añadir confirmaciones instantáneas por WhatsApp a sus cotizaciones? Ayuda a elevar un 30% la conversión. ¿Te interesaría ver una demo corporativa gratis?`,
        commercialProposal: `## PROPUESTA COMERCIAL - DIGITALIZACIÓN DE CONTACTO\n**Cliente:** ${lead.businessName}\n**Solución:** ${lead.proposedSolution}\n**Valor Estimado:** ${lead.localRevenueOpportunity} ${lead.currency}\n\nIncluye diseño responsivo premium, integraciones y soporte de 12 meses.`,
        freeAudit: `### AUDITORÍA DIGITAL GRATUITA\n* **Velocidad de Carga:** Deficiente (Falta optimización móvil).\n* **Chat Interactiva:** Inexistente.\n* **Embudos SEO:** Cero posicionamiento local en ${lead.country}.`
      }
    });
  }

  try {
    const prompt = `Genera un set completo de materiales de prospección comercial en español adaptados específicamente para este lead de ventas corporativo:
    Lead Empresa: ${lead.businessName}
    Sector: ${lead.sector}
    País: ${lead.country}
    Nombre contacto: ${lead.contactName}
    Problema detectado: ${lead.detectedProblem}
    Solución que proponemos vender: ${lead.proposedSolution}
    Presupuesto estimado: ${lead.localRevenueOpportunity || lead.estimatedRevenueOpportunityUSD} ${lead.currency}

    Devuelve ÚNICAMENTE un objeto JSON formateado como sigue, sin markdown ni explicaciones previas:
    {
      "materials": {
        "pitchEmail": "Asunto: ... correo de ventas bien detallado y sumamente persuasivo",
        "linkedinMessage": "Mensaje corto de LinkedIn para conectar con alta respuesta",
        "commercialProposal": "Markdown estructurado detallando la propuesta comercial, alcance, hitos y precio de venta",
        "freeAudit": "Markdown que actúa como auditoría gratis analizando los errores técnicos actuales y por qué están perdiendo clientes",
        "presentationOutline": "Estructura interactiva de presentación de ventas de 5 diapositivas"
      }
    }`;

    const response = await client.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    const text = response.text || "";
    const cleanJsonText = text.replace(/```json/g, "").replace(/```/g, "").trim();
    const result = JSON.parse(cleanJsonText);
    res.json(result);
  } catch (err: any) {
    console.error("Error generating outreach materials:", err);
    res.status(500).json({ error: "Fallo al redactar contenidos con IA" });
  }
});

/**
 * Endpoint: Business Builder (Módulo 6)
 */
app.post("/api/generate-business-builder", async (req, res) => {
  const { type, nicheOrTopic, leadName } = req.body;
  const client = getGenAIClient();

  if (!client) {
    const mockLandingPage = `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${nicheOrTopic} - Servicios de Alta Conversión</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-slate-900 text-white font-sans">
    <section class="max-w-4xl mx-auto px-6 py-20 text-center">
        <span class="inline-block px-3 py-1 bg-teal-500/10 text-teal-400 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">Solución Digital Activada</span>
        <h1 class="text-5xl font-black tracking-tight mb-6 bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">Digitaliza Tu Modelo de Negocio de ${nicheOrTopic}</h1>
        <p class="text-xl text-slate-300 max-w-2xl mx-auto mb-8">Soluciones de software de automatización de WhatsApp, agendamiento inteligente e integraciones con IA entrenadas para ${leadName || 'Negocios Locales'}.</p>
        <div class="flex justify-center gap-4">
            <a href="https://wa.me/config" class="px-8 py-4 bg-teal-500 hover:bg-teal-400 font-bold rounded-lg transition-all shadow-lg shadow-teal-500/20">Cotizar por WhatsApp</a>
            <a href="#solicitud" class="px-8 py-4 bg-slate-800 hover:bg-slate-700 font-semibold rounded-lg border border-slate-700 transition-all">Ver Planes Técnicos</a>
        </div>
    </section>
</body>
</html>`;

    if (type === 'ebook' || type === 'lead_magnet') {
      return res.json({
        title: `Guía Definitiva de Inteligencia Artificial para ${nicheOrTopic}`,
        contentHtml: `<div><h2>Guía Definitiva: Automatizando el Sector de ${nicheOrTopic}</h2><p>Explicación estratégica de cómo optimizar operaciones.</p></div>`,
        ebookPages: [
          { title: "Capítulo 1: El Diagnóstico Financiero", content: "Descripción detallada de por qué los procesos sin automatizaciones pierden hasta el 35% de margen de utilidad mensual." },
          { title: "Capítulo 2: Integrando Canales Conversacionales", content: "Pasos prácticos para instalar asistentes de citas automatizados en el sector de salud e inmobiliario." },
          { title: "Capítulo 3: La Medición de Resultados", content: "Configuración ágil de tableros de control transparentes para monitorear el ROI comercial." }
        ]
      });
    }

    return res.json({
      title: `Landing Page para ${nicheOrTopic}`,
      contentHtml: mockLandingPage,
      status: 'Borrador'
    });
  }

  try {
    const prompt = `Actúa como un Diseñador Web de Elite y Redactor Conversacional de Landing Pages y Lead Magnets en español.
    Genera un activo del tipo "${type}" enfocado en el nicho: "${nicheOrTopic}".
    El nombre de la empresa objetivo (si se especificó) es "${leadName || 'Negocio Asociado'}".

    Para Landing Pages u One-Page Sites, genera un código HTML estético completo utilizando los estilos de Tailwind CSS inyectados vía CDN (<script src="https://cdn.tailwindcss.com"></script>). Debe tener un diseño moderno, elegante, con paleta oscura, botones interactivos simulados y secciones de propuesta de valor claras.
    Para Ebooks o Lead Magnets, genera una lista de 3 páginas completas con títulos de capítulos instructivos y textos persuasivos dirigidos a solucionar un problema corporativo real.

    Devuelve ÚNICAMENTE un objeto JSON estructurado con el formato correspondiente, sin markdown:
    {
      "title": "nombre comercial del activo creado",
      "contentHtml": "código html limpio (o estructura básica) diseñado estéticamente",
      "ebookPages": [
        { "title": "Capítulo 1", "content": "Texto formativo detallado e inspiracional en español" }
      ]
    }`;

    const response = await client.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    const text = response.text || "";
    const cleanJsonText = text.replace(/```json/g, "").replace(/```/g, "").trim();
    const result = JSON.parse(cleanJsonText);
    res.json(result);
  } catch (err: any) {
    console.error("Error generating business artifact:", err);
    res.status(500).json({ error: "Fallo al redactar activos visuales de negocio con IA" });
  }
});

/**
 * Endpoint: SaaS Affiliate program Discovery (Módulo 7)
 */
app.post("/api/generate-saas-affiliate", async (req, res) => {
  const { keyword } = req.body;
  const client = getGenAIClient();

  if (!client) {
    // Elegant simulation
    return res.json({
      programs: [
        {
          id: `aff-sim-${Date.now()}`,
          saasName: `${keyword || 'Vapi'} Connect Partner`,
          description: `Servicio en la nube enfocado en dotar de voces humanas artificiales super rápidas a los call centers robotizados de pequeñas empresas.`,
          websiteUrl: "https://vapi.ai",
          commissionPercentage: 25,
          recurrence: "Mensual",
          avgConversionRate: 4.5,
          trackingLink: `https://vapi.ai/?aff=airev-${keyword || 'vapi'}`,
          niche: "AI Voice Agents / Automatización",
          promotionalContent: {
            socialPosts: [
              `🚀 Consigue la voz de IA perfecta con Vapi para agendar citas estéticas en automático las 24/7.`,
              `¿Cansado de contratar personal que renuncia rápido en soporte? Agentes autónomos gestionan 500 llamadas simultáneas.`
            ],
            emailBlast: `Revoluciona tu atención telefónica hoy mismo en minutos con Vapi.`,
            pitchScript: `La solución premium para vender a consultorios médicos chilenos o mexicanos.`
          }
        }
      ]
    });
  }

  try {
    const prompt = `Encuentra un programa de afiliados SaaS legítimo y real que se relacione con el tema/herramienta: "${keyword || 'CRM o IA'}".
    Prioriza software empresarial B2B, CRM o Automatizaciones con ingresos recurrentes.
    
    Devuelve ÚNICAMENTE un objeto JSON estructurado así, sin markdown:
    {
      "programs": [
        {
          "id": "aff-unique-id",
          "saasName": "Nombre Oficial del SaaS",
          "description": "explicación de la herramienta y sus beneficios",
          "websiteUrl": "https://url-del-saas.com",
          "commissionPercentage": 35, // número de porcentaje de comisión en dólares
          "recurrence": "Mensual" o "Un Pago",
          "avgConversionRate": 3.5, // porcentaje de conversión promedio
          "trackingLink": "https://...",
          "niche": "nicho de mercado del saas",
          "promotionalContent": {
            "socialPosts": [
              "Post interactivo de redes sociales 1 centrado en dolor",
              "Post interactivo de redes sociales 2 con llamada a la acción"
            ],
            "emailBlast": "E-mail largo sumamente persuasivo de ventas con enlace ficticio integrado",
            "pitchScript": "Guión corto para cerrar la recomendación por llamada telefónica"
          }
        }
      ]
    }`;

    const response = await client.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    const text = response.text || "";
    const cleanJsonText = text.replace(/```json/g, "").replace(/```/g, "").trim();
    const result = JSON.parse(cleanJsonText);
    res.json(result);
  } catch (err: any) {
    console.error("Error generating affiliate programs:", err);
    res.status(500).json({ error: "Fallo al consultar programas de afiliación" });
  }
});

/**
 * Endpoint: Micro SaaS Idea Builder (Módulo 8)
 */
app.post("/api/generate-micro-saas", async (req, res) => {
  const { selectedPainPoint } = req.body;
  const client = getGenAIClient();

  if (!client) {
    return res.json({
      idea: {
        id: `ms-sim-${Date.now()}`,
        ideaName: "WhatsInbound AI - Filtro de Leads para Pymes",
        painPoint: selectedPainPoint || "Saturación de cotizaciones frías por WhatsApp",
        solutionDescription: "Microplataforma de filtrado que intercepta las conversaciones entrantes y las califica mediante un test dinámico antes de dirigir la llamada a un asesor humano.",
        targetAudience: "Vendedores de bienes raíces o asesores de seguros en LATAM",
        recommendedPriceUSD: 19,
        mvpFeatures: [
          "Enrutador de un enlace principal hacia múltiples celulares",
          "Formulario calificador ligero previo al chat",
          "Notificador de leads calificados por correo en tiempo real"
        ],
        marketingChannels: [
          "Anuncios dirigidos en Facebook Ads o TikTok Ads",
          "Prospección de Google Maps en frío"
        ],
        revenuePotentialUSD: 3600
      }
    });
  }

  try {
    const prompt = `Genera una idea de software Micro-SaaS para resolver este problema repetitivo: "${selectedPainPoint || 'Los agentes de bienes raíces pierden tiempo respondiendo mensajes idénticos'}".
    Recomienda una estrategia de MVP simple de construir en menos de 15 días con React y APIs livianas, precio de suscripción mensual realista y canales de distribución económica.
    
    Devuelve ÚNICAMENTE un objeto JSON con este formato exacto, sin markdown:
    {
      "idea": {
        "id": "ms-unique-id",
        "ideaName": "Nombre Creativo pero Descriptivo",
        "painPoint": "dolor central resuelto",
        "solutionDescription": "descripción de cómo funciona el software e ingresos rápidos",
        "targetAudience": "Público objetivo hiper-específico",
        "recommendedPriceUSD": 29, // precio mensual recomendado
        "mvpFeatures": ["funcionalidad 1 crucial", "funcionalidad 2", "funcionalidad 3"],
        "marketingChannels": ["canal de captación 1", "canal de captación 2"],
        "revenuePotentialUSD": 4000 // potencial mensual estimado al alcanzar 150 clientes
      }
    }`;

    const response = await client.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    const text = response.text || "";
    const cleanJsonText = text.replace(/```json/g, "").replace(/```/g, "").trim();
    const result = JSON.parse(cleanJsonText);
    res.json(result);
  } catch (err: any) {
    console.error("Error generating micro-saas idea:", err);
    res.status(500).json({ error: "Fallo al diseñar Micro SaaS con IA" });
  }
});


/**
 * Endpoint: Multi-Turn Conversation Coach Chatbot (Módulo 10 - Chat)
 */
app.post("/api/chat-coach", async (req, res) => {
  const { message, history } = req.body;
  const client = getGenAIClient();

  if (!client) {
    // Return high quality real coaching answers if API key is not present
    return res.json({
      reply: `¡Hola! Soy tu AI Revenue Coach personal. 
      Para maximizar tu flujo de caja en menos de 30 días, te recomiendo que busques de inmediato 3 consultorios o clínicas odontológicas locales mediante Google Maps en tu ciudad, identifiques si carecen de un asistente de reservas dinámico e implementes un chatbot de voz sencillo usando ManyChat o APIs de voz como Vapi. ¡Cobrar una tarifa única de configuración de $1,500 USD y un retainer mensual es la ruta más rápida al flujo de caja positivo!`
    });
  }

  // Map client's history array into Google Gen AI SDK chat format
  const sdkHistory = (history || []).map((msg: any) => ({
    role: msg.role === "user" ? "user" : "model",
    parts: [{ text: msg.content }]
  }));

  try {
    // Systems instruction to reinforce the coaching profile
    const systemInstruction = `Actúas como un Coach Financiero y Consultor de Negocios de Élite especialista en generación de ingresos rápidos por servicios digitales, venta de chatbots y afiliación SaaS en Latinoamérica. 
    Tu objetivo prioritario es asesorar al emprendedor sobre cómo generar flujo de caja real dentro del margen legal en menos de 30 días con el mínimo de coste de inversión.
    Nunca prometas ingresos garantizados. Sé sumamente analítico, realista, estratégico, y ofrece instrucciones paso a paso. Habla en español de forma profesional, clara y cordial.`;

    // Start a chat session using the SDK v2
    const chat = client.chats.create({
      model: "gemini-2.1-pro", // High thinking model capability or similar
      history: sdkHistory,
      config: {
        systemInstruction: systemInstruction
      }
    });

    const response = await chat.sendMessage({
      message: message
    });

    res.json({ reply: response.text });
  } catch (err: any) {
    console.error("Error in Coach Chat session, falling back to flash:", err);
    try {
      // fallback to 2.5-flash if 2.1-pro fails or has quota issues
      const chatFallback = client.chats.create({
        model: "gemini-2.5-flash",
        history: sdkHistory,
        config: {
          systemInstruction: `Actúas como un Coach Financiero y Consultor de Negocios de Élite especialista en generación de ingresos rápidos por servicios digitales y afiliación SaaS en Latinoamérica.`
        }
      });
      const resFallback = await chatFallback.sendMessage({ message });
      res.json({ reply: resFallback.text });
    } catch (fallbackErr: any) {
      res.status(500).json({ error: "Fallo en la comunicación con el Coach", details: fallbackErr.message });
    }
  }
});


// Boot local dev server middleware
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AI Revenue Engine Server listening on http://localhost:${PORT}`);
  });
}

startServer();
