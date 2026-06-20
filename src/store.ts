import { useState, useEffect } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { 
  auth, 
  loginWithGoogle, 
  logoutUser, 
  loginWithEmail,
  registerWithEmail,
  db, 
  collection, 
  getDocs, 
  addDoc, 
  setDoc, 
  doc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where 
} from './firebase';
import { 
  Opportunity, 
  Trend, 
  Lead, 
  SaaSProgram, 
  MicroSaaS, 
  DailyCoachTip, 
  AutonomousAgent, 
  RevenueEvent 
} from './types';
import { 
  SEED_OPPORTUNITIES, 
  SEED_TRENDS, 
  SEED_LEADS, 
  SEED_AFFILIATES, 
  SEED_MICRO_SAAS, 
  SEED_REVENUE_EVENTS, 
  SEED_AGENTS, 
  SEED_COACH_TIP 
} from './seedData';

export function useRevenueEngine() {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Core Data Lists
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [trends, setTrends] = useState<Trend[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [affiliates, setAffiliates] = useState<SaaSProgram[]>([]);
  const [microSaas, setMicroSaas] = useState<MicroSaaS[]>([]);
  const [revenueEvents, setRevenueEvents] = useState<RevenueEvent[]>([]);
  const [agents, setAgents] = useState<AutonomousAgent[]>(SEED_AGENTS);
  const [coachTip, setCoachTip] = useState<DailyCoachTip>(SEED_COACH_TIP);
  const [paymentSettings, setPaymentSettings] = useState<any>({
    paypalEmail: '',
    usdtWallet: '',
    bankName: '',
    bankAccount: '',
    bankHolder: '',
    linkedMethod: 'none',
    connectedAt: ''
  });
  
  // App UI Helpers
  const [backendLoading, setBackendLoading] = useState(false);
  const [hasServerConnection, setHasServerConnection] = useState(true);

  // Monitor Auth Status
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthLoading(false);
    });
    return unsubscribe;
  }, []);

  // Check server connection
  useEffect(() => {
    fetch('/api/health')
      .then(res => res.json())
      .then(data => {
        setHasServerConnection(data.status === 'ok');
      })
      .catch(() => {
        setHasServerConnection(false);
      });
  }, []);

  // Load Data with Fallback
  useEffect(() => {
    async function loadData() {
      if (user) {
        // Authenticated users get their own dynamic data from Firestore!
        try {
          // Opportunities
          const oppsSnap = await getDocs(collection(db, `users/${user.uid}/opportunities`));
          const oppsList = oppsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Opportunity[];
          
          // Trends
          const trendsSnap = await getDocs(collection(db, `users/${user.uid}/trends`));
          const trendsList = trendsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Trend[];

          // Leads
          const leadsSnap = await getDocs(collection(db, `users/${user.uid}/leads`));
          const leadsList = leadsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Lead[];

          // Affiliates
          const affSnap = await getDocs(collection(db, `users/${user.uid}/affiliates`));
          const affList = affSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })) as SaaSProgram[];

          // Micro SaaS
          const msSnap = await getDocs(collection(db, `users/${user.uid}/microSaas`));
          const msList = msSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })) as MicroSaaS[];

          // Revenue events
          const revSnap = await getDocs(collection(db, `users/${user.uid}/revenueEvents`));
          const revList = revSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })) as RevenueEvent[];

          // Coach tip
          const coachSnap = await getDocs(collection(db, `users/${user.uid}/coachTip`));
          let dbCoachTip = SEED_COACH_TIP;
          if (!coachSnap.empty) {
            dbCoachTip = coachSnap.docs[0].data() as DailyCoachTip;
          }

          // Payment settings
          const paySnap = await getDocs(collection(db, `users/${user.uid}/paymentSettings`));
          let dbPaymentSettings = {
            paypalEmail: '',
            usdtWallet: '',
            bankName: '',
            bankAccount: '',
            bankHolder: '',
            linkedMethod: 'none',
            connectedAt: ''
          };
          if (!paySnap.empty) {
            dbPaymentSettings = paySnap.docs[0].data() as any;
          }

          // Default seeding if cloud DB is brand new
          if (oppsList.length === 0 && leadsList.length === 0) {
            console.log("Seeding initial Firestore database for the user...");
            // Seed Opportunities
            for (const item of SEED_OPPORTUNITIES) {
              await setDoc(doc(db, `users/${user.uid}/opportunities`, item.id), item);
            }
            // Seed Trends
            for (const item of SEED_TRENDS) {
              await setDoc(doc(db, `users/${user.uid}/trends`, item.id), item);
            }
            // Seed Leads
            for (const item of SEED_LEADS) {
              await setDoc(doc(db, `users/${user.uid}/leads`, item.id), item);
            }
            // Seed Affiliates
            for (const item of SEED_AFFILIATES) {
              await setDoc(doc(db, `users/${user.uid}/affiliates`, item.id), item);
            }
            // Seed Micro SaaS
            for (const item of SEED_MICRO_SAAS) {
              await setDoc(doc(db, `users/${user.uid}/microSaas`, item.id), item);
            }
            // Seed Revenue
            for (const item of SEED_REVENUE_EVENTS) {
              await setDoc(doc(db, `users/${user.uid}/revenueEvents`, item.id), item);
            }
            // Seed Coach Tip
            await setDoc(doc(db, `users/${user.uid}/coachTip`, "daily"), SEED_COACH_TIP);
            // Seed Payment settings
            const defaultPayment = {
              paypalEmail: '',
              usdtWallet: '',
              bankName: '',
              bankAccount: '',
              bankHolder: '',
              linkedMethod: 'none',
              connectedAt: ''
            };
            await setDoc(doc(db, `users/${user.uid}/paymentSettings`, "main"), defaultPayment);

            setOpportunities(SEED_OPPORTUNITIES);
            setTrends(SEED_TRENDS);
            setLeads(SEED_LEADS);
            setAffiliates(SEED_AFFILIATES);
            setMicroSaas(SEED_MICRO_SAAS);
            setRevenueEvents(SEED_REVENUE_EVENTS);
            setCoachTip(SEED_COACH_TIP);
            setPaymentSettings(defaultPayment);
          } else {
            setOpportunities(oppsList);
            setTrends(trendsList);
            setLeads(leadsList);
            setAffiliates(affList);
            setMicroSaas(msList);
            setRevenueEvents(revList);
            setCoachTip(dbCoachTip);
            setPaymentSettings(dbPaymentSettings);
          }
        } catch (error) {
          console.error("Error loading secure Firestore data, using cached locally: ", error);
          loadLocalFallback();
        }
      } else {
        // Guest mode loads from LocalStorage with seed fallback
        loadLocalFallback();
      }
    }

    loadData();
  }, [user]);

  function loadLocalFallback() {
    const cachedOpps = localStorage.getItem('rev_opportunities');
    const cachedTrends = localStorage.getItem('rev_trends');
    const cachedLeads = localStorage.getItem('rev_leads');
    const cachedAffs = localStorage.getItem('rev_affiliates');
    const cachedMicro = localStorage.getItem('rev_micro_saas');
    const cachedRev = localStorage.getItem('rev_events');
    const cachedCoach = localStorage.getItem('rev_coach_tip');
    const cachedPayment = localStorage.getItem('rev_payment_settings');

    setOpportunities(cachedOpps ? JSON.parse(cachedOpps) : SEED_OPPORTUNITIES);
    setTrends(cachedTrends ? JSON.parse(cachedTrends) : SEED_TRENDS);
    setLeads(cachedLeads ? JSON.parse(cachedLeads) : SEED_LEADS);
    setAffiliates(cachedAffs ? JSON.parse(cachedAffs) : SEED_AFFILIATES);
    setMicroSaas(cachedMicro ? JSON.parse(cachedMicro) : SEED_MICRO_SAAS);
    setRevenueEvents(cachedRev ? JSON.parse(cachedRev) : SEED_REVENUE_EVENTS);
    setCoachTip(cachedCoach ? JSON.parse(cachedCoach) : SEED_COACH_TIP);
    setPaymentSettings(cachedPayment ? JSON.parse(cachedPayment) : {
      paypalEmail: '',
      usdtWallet: '',
      bankName: '',
      bankAccount: '',
      bankHolder: '',
      linkedMethod: 'none',
      connectedAt: ''
    });
  }

  // Save changes locally in guest mode
  const syncToLocal = (key: string, data: any) => {
    if (!user) {
      localStorage.setItem(key, JSON.stringify(data));
    }
  };

  // Generic Create / Save Action
  const saveOpportunity = async (opp: Opportunity) => {
    const updated = [opp, ...opportunities.filter(o => o.id !== opp.id)];
    setOpportunities(updated);
    syncToLocal('rev_opportunities', updated);
    if (user) {
      await setDoc(doc(db, `users/${user.uid}/opportunities`, opp.id), opp);
    }
  };

  const deleteOpportunity = async (id: string) => {
    const updated = opportunities.filter(o => o.id !== id);
    setOpportunities(updated);
    syncToLocal('rev_opportunities', updated);
    if (user) {
      await deleteDoc(doc(db, `users/${user.uid}/opportunities`, id));
    }
  };

  const saveLead = async (lead: Lead) => {
    const updated = [lead, ...leads.filter(l => l.id !== lead.id)];
    setLeads(updated);
    syncToLocal('rev_leads', updated);
    if (user) {
      await setDoc(doc(db, `users/${user.uid}/leads`, lead.id), lead);
    }
  };

  const deleteLead = async (id: string) => {
    const updated = leads.filter(l => l.id !== id);
    setLeads(updated);
    syncToLocal('rev_leads', updated);
    if (user) {
      await deleteDoc(doc(db, `users/${user.uid}/leads`, id));
    }
  };

  const saveTrend = async (trend: Trend) => {
    const updated = [trend, ...trends.filter(t => t.id !== trend.id)];
    setTrends(updated);
    syncToLocal('rev_trends', updated);
    if (user) {
      await setDoc(doc(db, `users/${user.uid}/trends`, trend.id), trend);
    }
  };

  const saveAffiliate = async (aff: SaaSProgram) => {
    const updated = [aff, ...affiliates.filter(a => a.id !== aff.id)];
    setAffiliates(updated);
    syncToLocal('rev_affiliates', updated);
    if (user) {
      await setDoc(doc(db, `users/${user.uid}/affiliates`, aff.id), aff);
    }
  };

  const saveMicroSaaS = async (ms: MicroSaaS) => {
    const updated = [ms, ...microSaas.filter(m => m.id !== ms.id)];
    setMicroSaas(updated);
    syncToLocal('rev_micro_saas', updated);
    if (user) {
      await setDoc(doc(db, `users/${user.uid}/microSaas`, ms.id), ms);
    }
  };

  const saveCoachTip = async (tip: DailyCoachTip) => {
    setCoachTip(tip);
    syncToLocal('rev_coach_tip', tip);
    if (user) {
      await setDoc(doc(db, `users/${user.uid}/coachTip`, "daily"), tip);
    }
  };

  const savePaymentSettings = async (settings: any) => {
    setPaymentSettings(settings);
    syncToLocal('rev_payment_settings', settings);
    if (user) {
      await setDoc(doc(db, `users/${user.uid}/paymentSettings`, "main"), settings);
    }
  };

  const addRevenueLog = async (event: RevenueEvent) => {
    const updated = [event, ...revenueEvents];
    setRevenueEvents(updated);
    syncToLocal('rev_events', updated);
    if (user) {
      await setDoc(doc(db, `users/${user.uid}/revenueEvents`, event.id), event);
    }
  };

  const triggerGoogleSignIn = async () => {
    await loginWithGoogle();
  };

  const triggerEmailSignIn = async (email: string, password: string) => {
    await loginWithEmail(email, password);
  };

  const triggerEmailSignUp = async (email: string, password: string) => {
    await registerWithEmail(email, password);
  };

  const triggerSignOut = async () => {
    await logoutUser();
  };

  const [isOutreachLoading, setIsOutreachLoading] = useState(false);

  // generateOpportunitiesAI
  const generateOpportunitiesAI = async (category: string, keyword: string, latamMode: boolean, country: string) => {
    setBackendLoading(true);
    try {
      const response = await fetch('/api/get-opportunities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category, keyword, latamMode, country })
      });
      const data = await response.json();
      if (data.opportunities && Array.isArray(data.opportunities)) {
        for (const opp of data.opportunities) {
          await saveOpportunity(opp);
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setBackendLoading(false);
    }
  };

  // generateLeadsAI
  const generateLeadsAI = async (sector: string, country: string) => {
    setBackendLoading(true);
    try {
      const response = await fetch('/api/get-leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sector, country })
      });
      const data = await response.json();
      if (data.leads && Array.isArray(data.leads)) {
        for (const lead of data.leads) {
          await saveLead(lead);
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setBackendLoading(false);
    }
  };

  // generateOutreachAI
  const generateOutreachAI = async (leadId: string) => {
    setIsOutreachLoading(true);
    const leadObj = leads.find(l => l.id === leadId);
    if (!leadObj) {
      setIsOutreachLoading(false);
      return;
    }
    try {
      const response = await fetch('/api/generate-outreach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lead: leadObj })
      });
      const data = await response.json();
      if (data.materials) {
        const updatedLead: Lead = {
          ...leadObj,
          generatedMaterials: data.materials
        };
        await saveLead(updatedLead);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsOutreachLoading(false);
    }
  };

  // generateTrendAI
  const generateTrendAI = async (searchTopic: string, isLatamRelevant: boolean) => {
    setBackendLoading(true);
    try {
      const response = await fetch('/api/generate-trends', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ searchTopic, isLatamRelevant })
      });
      const data = await response.json();
      if (data.trends && Array.isArray(data.trends)) {
        for (const trend of data.trends) {
          await saveTrend(trend);
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setBackendLoading(false);
    }
  };

  // generateAffiliateAI
  const generateAffiliateAI = async (keyword: string) => {
    setBackendLoading(true);
    try {
      const response = await fetch('/api/generate-saas-affiliate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ keyword })
      });
      const data = await response.json();
      if (data.programs && Array.isArray(data.programs)) {
        for (const prog of data.programs) {
          await saveAffiliate(prog);
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setBackendLoading(false);
    }
  };

  // generateMicroSaaSAI
  const generateMicroSaaSAI = async (painPoint: string) => {
    setBackendLoading(true);
    try {
      const response = await fetch('/api/generate-micro-saas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ selectedPainPoint: painPoint })
      });
      const data = await response.json();
      if (data.idea) {
        await saveMicroSaaS(data.idea);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setBackendLoading(false);
    }
  };

  // generateBusinessAsset
  const generateBusinessAsset = async (type: string, nicheOrTopic: string, leadName?: string) => {
    setBackendLoading(true);
    try {
      const response = await fetch('/api/generate-business-builder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, nicheOrTopic, leadName })
      });
      const data = await response.json();
      return data;
    } catch (e) {
      console.error(e);
      return null;
    } finally {
      setBackendLoading(false);
    }
  };

  return {
    user,
    authLoading,
    opportunities,
    trends,
    leads,
    affiliates,
    microSaas,
    revenueEvents,
    agents,
    setAgents,
    coachTip,
    paymentSettings,
    backendLoading,
    isOutreachLoading,
    hasServerConnection,
    
    // Actions
    saveOpportunity,
    deleteOpportunity,
    saveLead,
    deleteLead,
    saveTrend,
    saveAffiliate,
    saveMicroSaaS,
    saveCoachTip,
    savePaymentSettings,
    addRevenueLog,
    triggerGoogleSignIn,
    triggerEmailSignIn,
    triggerEmailSignUp,
    triggerSignOut,
    generateLeadsAI,
    generateOutreachAI,
    generateTrendAI,
    generateAffiliateAI,
    generateMicroSaaSAI,
    generateBusinessAsset,
    generateOpportunitiesAI
  };
}
