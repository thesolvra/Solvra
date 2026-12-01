import React, { useState, useMemo } from 'react';
import {
  BarChart3,
  MessageSquare,
  Users,
  Megaphone,
  Truck,
  Zap,
  FileSpreadsheet,
  Package,
  ShoppingBag,
  TrendingUp,
  DollarSign,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Send,
  Search,
  Filter,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw,
  Plus,
  Play,
  Pause,
  Copy,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Check,
  Sparkles,
  Phone,
  Instagram,
  Facebook,
  Youtube,
  Twitter,
  Sliders,
  Percent,
  Download,
  Flame,
  Droplets,
  Layers,
  Key,
  Lock,
  LogOut,
  UserCheck,
  Link2,
  Unlink,
  Settings,
  Globe,
  Database,
  Trash2
} from 'lucide-react';

// ==========================================
// 1. SOLVRA BRAND DATA & PRODUCTS
// ==========================================
const SOLVRA_PRODUCTS = [
  {
    id: 'prod_1',
    name: '15% Vitamin C + Ferulic Acid Glow Serum',
    tagline: 'Brightening & Anti-Pigmentation Formula (30ml)',
    mrp: 699,
    stock: 1420,
    lowStockThreshold: 300,
    sku: 'SLV-VTC-30',
    color: 'from-amber-400 to-orange-500',
    salesCount: '4,820 units',
    revenue: '₹33,69,180',
    iconBg: 'bg-amber-500/10 text-amber-500 border-amber-500/20'
  },
  {
    id: 'prod_2',
    name: '10% Niacinamide + 1% Zinc Blemish Serum',
    tagline: 'Pore Minimizing & Oil Balance Control (30ml)',
    mrp: 599,
    stock: 890,
    lowStockThreshold: 250,
    sku: 'SLV-NIA-30',
    color: 'from-blue-400 to-indigo-500',
    salesCount: '5,140 units',
    revenue: '₹30,78,860',
    iconBg: 'bg-blue-500/10 text-blue-500 border-blue-500/20'
  },
  {
    id: 'prod_3',
    name: '2% Hyaluronic Acid + B5 Barrier Hydration',
    tagline: 'Multi-Molecular Deep Hydration Infusion (30ml)',
    mrp: 649,
    stock: 210, // Trigger low stock alert
    lowStockThreshold: 300,
    sku: 'SLV-HYA-30',
    color: 'from-cyan-400 to-teal-500',
    salesCount: '3,910 units',
    revenue: '₹25,37,590',
    iconBg: 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20'
  },
  {
    id: 'prod_4',
    name: '2% Salicylic Acid BHA Exfoliating Serum',
    tagline: 'Blackhead, Whiteheads & Acne Clearing (30ml)',
    mrp: 549,
    stock: 1150,
    lowStockThreshold: 200,
    sku: 'SLV-SAL-30',
    color: 'from-emerald-400 to-teal-600',
    salesCount: '3,480 units',
    revenue: '₹19,10,520',
    iconBg: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
  }
];

// Initial Unified Inbox Threads
const INITIAL_CONVERSATIONS = [
  {
    id: 'c1',
    customer: 'Kavya Singhania',
    platform: 'instagram',
    handle: '@kavyasingh_glow',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
    sentiment: 'inquiry',
    unread: 1,
    time: '2m ago',
    stage: 'High Intent (Cart Drop)',
    skinType: 'Oily & Acne-Prone',
    recommendedSerum: '2% Salicylic Acid Serum',
    messages: [
      { id: 1, sender: 'customer', text: 'Hey Solvra team! I have active hormonal acne and stubborn blackheads around my nose. Can I use your Salicylic acid serum every night?', time: '11:15 AM' },
      { id: 2, sender: 'agent', text: 'Hi Kavya! ✨ For beginners, we recommend starting 2-3 nights a week followed by a lightweight moisturizer. It unclogs pores without stripping your barrier!', time: '11:18 AM' },
      { id: 3, sender: 'customer', text: 'Amazing! Can you send me a quick payment link with the 10% first-order discount code?', time: '11:21 AM' }
    ]
  },
  {
    id: 'c2',
    customer: 'Dr. Rohan Mathur',
    platform: 'whatsapp',
    handle: '+91 98114 82910',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
    sentiment: 'positive',
    unread: 0,
    time: '18m ago',
    stage: 'Repeat Customer (3 Orders)',
    skinType: 'Normal / Hyperpigmentation',
    recommendedSerum: '15% Vitamin C + Ferulic',
    messages: [
      { id: 1, sender: 'customer', text: 'Received the 15% Vitamin C serum yesterday. The packaging and amber glass bottle stability is top-notch! Does it oxidize under sunlight?', time: '10:45 AM' },
      { id: 2, sender: 'agent', text: 'Thank you Dr. Rohan! Our formula is stabilized with Ferulic acid & packaged in UV-protective amber glass. Still, store in a cool place & always wear SPF 50 during daytime ☀️', time: '10:52 AM' }
    ]
  },
  {
    id: 'c3',
    customer: 'Pooja Deshmukh',
    platform: 'meta_leads',
    handle: 'pooja.d@gmail.com',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80',
    sentiment: 'enquiry',
    unread: 1,
    time: '42m ago',
    stage: 'Meta Ad Lead (IG Story Form)',
    skinType: 'Dry & Dehydrated Skin',
    recommendedSerum: '2% Hyaluronic Acid + B5',
    messages: [
      { id: 1, sender: 'customer', text: 'Submitted lead form from Instagram Ad: "Dewy Glass Skin Starter Kit". I want to know delivery timeline to Pune.', time: '09:50 AM' }
    ]
  },
  {
    id: 'c4',
    customer: 'Aarav Nair',
    platform: 'youtube',
    handle: 'Comment on "Vitamin C vs Niacinamide"',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80',
    sentiment: 'inquiry',
    unread: 0,
    time: '1h ago',
    stage: 'Top of Funnel',
    skinType: 'Combination',
    recommendedSerum: '10% Niacinamide Serum',
    messages: [
      { id: 1, sender: 'customer', text: 'Can I layer Solvra 15% Vitamin C in the morning and 10% Niacinamide at night?', time: '09:10 AM' },
      { id: 2, sender: 'agent', text: 'Yes absolutely Aarav! Vit C AM protects from UV free-radicals, and Niacinamide PM calms sebum and restores your lipid barrier.', time: '09:25 AM' }
    ]
  }
];

// Initial Centralized Leads
const INITIAL_LEADS = [
  { id: 'LD-901', name: 'Riya Sen', phone: '+91 97182 33412', email: 'riya.sen@yahoo.com', source: 'Meta Lead Ad (IG Reel)', interestedIn: '15% Vit C Glow Serum', stage: 'Sample Sent', date: 'Today, 10:30 AM', value: '₹699' },
  { id: 'LD-902', name: 'Tanmay Bhatt', phone: '+91 98201 99281', email: 'tanmay.b@outlook.com', source: 'Website Popup (Quiz)', interestedIn: '2% Salicylic BHA Serum', stage: 'New Lead', date: 'Today, 11:10 AM', value: '₹549' },
  { id: 'LD-903', name: 'Megha Arora', phone: '+91 98402 11092', email: 'megha.a@gmail.com', source: 'Amazon Storefront DM', interestedIn: 'Solvra 4-Serum Glow Box', stage: 'Contacted', date: 'Yesterday', value: '₹2,199' },
  { id: 'LD-904', name: 'Ananya Pillai', phone: '+91 99120 44510', email: 'ananya.p@gmail.com', source: 'Influencer Referral (@komal)', interestedIn: '10% Niacinamide + Zinc', stage: 'Converted', date: 'Yesterday', value: '₹599' }
];

// Live Simulated Ad Campaigns
const INITIAL_CAMPAIGNS = [
  { id: 'cmp_1', name: '[Meta] Vit C Summer Radiance D2C Retargeting', channel: 'Instagram/FB', status: 'Active', spend: 84500, roas: 4.82, purchases: 610, revenue: 407290, ctr: '3.42%', cpc: '₹14.2' },
  { id: 'cmp_2', name: '[Meta] Salicylic Acid BHA Acne Buster - Reels', channel: 'Instagram Reels', status: 'Active', spend: 62000, roas: 3.91, purchases: 442, revenue: 242410, ctr: '4.10%', cpc: '₹11.8' },
  { id: 'cmp_3', name: '[Google/YouTube] Niacinamide Pore Minimizer Search', channel: 'YouTube Ads', status: 'Active', spend: 41000, roas: 3.45, purchases: 236, revenue: 141450, ctr: '2.80%', cpc: '₹22.5' },
  { id: 'cmp_4', name: '[Amazon Sponsored] Solvra 4-Serum Discovery Set', channel: 'Amazon Ads', status: 'Paused', spend: 28000, roas: 2.95, purchases: 130, revenue: 82600, ctr: '1.92%', cpc: '₹18.9' }
];

// Orders & Logistics Pipeline
const INITIAL_ORDERS = [
  { id: 'SLV-8941', customer: 'Sana Sheikh', items: '15% Vit C Serum (30ml) x 1', amount: '₹629', channel: 'Website D2C', type: 'Prepaid (UPI)', status: 'In-Transit', courier: 'Delhivery Air', awb: 'DL-98219482', rtoRisk: 'Low (Verified)' },
  { id: 'SLV-8942', customer: 'Nikhil Kashyap', items: 'Salicylic 2% + Niacinamide 10%', amount: '₹1,098', channel: 'Instagram DM', type: 'COD', status: 'COD Confirmed', courier: 'Shiprocket / Bluedart', awb: 'SR-11029481', rtoRisk: 'Medium (Auto-WhatsApp Yes)' },
  { id: 'SLV-8943', customer: 'Varun Joshi', items: 'Hyaluronic Acid 2% + B5 x 2', amount: '₹1,298', channel: 'Amazon India', type: 'FBA', status: 'Delivered', courier: 'Amazon Logistics', awb: 'AZ-4820199', rtoRisk: 'Zero (FBA)' },
  { id: 'SLV-8944', customer: 'Ayesha Khan', items: '15% Vit C Glow Serum (30ml)', amount: '₹699', channel: 'Website D2C', type: 'COD', status: 'Pending Verification', courier: 'Pending Dispatch', awb: 'Awaiting Confirm', rtoRisk: 'High (Unverified COD)' }
];

// Integrations & API One-Time Connection Statuses
const INITIAL_INTEGRATIONS = [
  {
    id: 'meta',
    name: 'Meta Business Suite (Graph API)',
    description: 'Instagram Direct DMs, Facebook Messenger, Page Comments & Meta Lead Ads Auto-Sync.',
    status: 'connected',
    lastSync: '1 min ago',
    tokenExpiry: '58 days remaining',
    account: 'Solvra Skincare Official (ID: 894029104)',
    color: 'from-blue-600 to-indigo-600'
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp Cloud API (Meta)',
    description: 'Official WhatsApp Business number for COD confirmations, abandoned cart recovery & routine drip.',
    status: 'connected',
    lastSync: 'Real-time Webhook Active',
    tokenExpiry: 'Permanent System Token',
    account: '+91 98200 SOLVR (Verified Green Tick)',
    color: 'from-emerald-600 to-teal-600'
  },
  {
    id: 'store',
    name: 'D2C E-Commerce Store (Shopify / WooCommerce)',
    description: 'Live inventory sync, product catalog, customer profiles & checkout webhook integration.',
    status: 'connected',
    lastSync: '3 mins ago',
    tokenExpiry: 'OAuth App Active',
    account: 'solvra-skincare.myshopify.com',
    color: 'from-green-600 to-emerald-700'
  },
  {
    id: 'marketplaces',
    name: 'Amazon SP-API & Flipkart Marketplace',
    description: 'Bi-directional order intake, FBA/FBF status sync, and review sentiment monitoring.',
    status: 'connected',
    lastSync: '12 mins ago',
    tokenExpiry: 'AWS IAM Role Connected',
    account: 'Merchant: SOLVRA_BEAUTY_IN',
    color: 'from-amber-600 to-orange-600'
  },
  {
    id: 'payments',
    name: 'Razorpay / Cashfree Gateway',
    description: 'Generates instant 1-click in-chat UPI/Card payment links directly inside Instagram & WhatsApp.',
    status: 'connected',
    lastSync: 'Active (Webhooks 200 OK)',
    tokenExpiry: 'API Key Pair Linked',
    account: 'MID: rzp_live_solvra9921',
    color: 'from-cyan-600 to-blue-700'
  },
  {
    id: 'logistics',
    name: 'Shiprocket & Delhivery 3PL API',
    description: 'Automated AWB generation, NDR calling, live courier tracking and COD to Prepaid conversion.',
    status: 'connected',
    lastSync: 'Real-time AWB Push Active',
    tokenExpiry: 'Token Refresh OK',
    account: 'Shiprocket Enterprise Hub #184',
    color: 'from-purple-600 to-indigo-700'
  }
];

export default function App() {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [currentUser, setCurrentUser] = useState({
    name: 'Siddharth Verma',
    email: 'siddharth@solvra.in',
    role: 'Founder & Head of Growth',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
    initials: 'SV'
  });
  const [loginForm, setLoginForm] = useState({
    email: 'admin@solvra.in',
    password: '••••••••••••',
    role: 'Founder & Admin'
  });

  // App Navigation & Data State
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isDemoMode, setIsDemoMode] = useState(true); // Toggle between Sample Data vs Empty Slate
  const [conversations, setConversations] = useState(INITIAL_CONVERSATIONS);
  const [activeConvId, setActiveConvId] = useState('c1');
  const [leads, setLeads] = useState(INITIAL_LEADS);
  const [campaigns, setCampaigns] = useState(INITIAL_CAMPAIGNS);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [integrations, setIntegrations] = useState(INITIAL_INTEGRATIONS);
  const [channelFilter, setChannelFilter] = useState('all');

  // Interactive States
  const [messageText, setMessageText] = useState('');
  const [paymentLinkModal, setPaymentLinkModal] = useState(false);
  const [createAdModal, setCreateAdModal] = useState(false);
  const [configureIntegrationModal, setConfigureIntegrationModal] = useState(null);
  const [generatedLinkNotification, setGeneratedLinkNotification] = useState('');
  const [aiSkinSuggestion, setAiSkinSuggestion] = useState(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [newAdSerum, setNewAdSerum] = useState('prod_1');
  const [newAdBudget, setNewAdBudget] = useState(3000);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  // Toggle Demo vs Empty Slate
  const handleToggleDataMode = () => {
    if (isDemoMode) {
      // Clear data to show clean slate
      setConversations([]);
      setLeads([]);
      setCampaigns([]);
      setOrders([]);
      setIsDemoMode(false);
      setGeneratedLinkNotification('Switched to Clean Slate: Ready for live webhook events!');
    } else {
      // Restore sample demo
      setConversations(INITIAL_CONVERSATIONS);
      setActiveConvId('c1');
      setLeads(INITIAL_LEADS);
      setCampaigns(INITIAL_CAMPAIGNS);
      setOrders(INITIAL_ORDERS);
      setIsDemoMode(true);
      setGeneratedLinkNotification('Loaded Solvra demo sample data.');
    }
    setTimeout(() => setGeneratedLinkNotification(''), 4000);
  };

  // Toggle Integration Connect/Disconnect
  const handleToggleIntegration = (id) => {
    setIntegrations(prev =>
      prev.map(item => {
        if (item.id === id) {
          const nextStatus = item.status === 'connected' ? 'disconnected' : 'connected';
          return {
            ...item,
            status: nextStatus,
            lastSync: nextStatus === 'connected' ? 'Just now (Synced)' : 'Inactive'
          };
        }
        return item;
      })
    );
  };

  // Login handler
  const handleLogin = (e) => {
    e.preventDefault();
    setCurrentUser({
      name: loginForm.role.includes('Founder') ? 'Siddharth Verma' : 'Priya Nambiar',
      email: loginForm.email,
      role: loginForm.role,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
      initials: loginForm.role.includes('Founder') ? 'SV' : 'PN'
    });
    setIsAuthenticated(true);
  };

  // Active Chat Selection
  const activeConversation = useMemo(() => {
    return conversations.find(c => c.id === activeConvId) || conversations[0] || null;
  }, [conversations, activeConvId]);

  // Filtered Chats
  const filteredConversations = useMemo(() => {
    if (channelFilter === 'all') return conversations;
    return conversations.filter(c => c.platform === channelFilter);
  }, [conversations, channelFilter]);

  // Send Message Handler
  const handleSendMessage = () => {
    if (!messageText.trim() || !activeConversation) return;
    const newMsg = {
      id: Date.now(),
      sender: 'agent',
      text: messageText,
      time: 'Just now'
    };
    setConversations(prev =>
      prev.map(c => c.id === activeConversation.id ? { ...c, messages: [...c.messages, newMsg] } : c)
    );
    setMessageText('');
  };

  // Generate In-Chat Payment Link (Razorpay / Instant UPI)
  const handleSendPaymentLink = (serum) => {
    if (!activeConversation) return;
    const discountedPrice = Math.round(serum.mrp * 0.9);
    const linkMsg = {
      id: Date.now(),
      sender: 'agent',
      text: `🛒 Instant Pre-Filled Checkout Link for ${serum.name} (Special 10% Off: ₹${discountedPrice}): https://solvra.in/pay/quick?sku=${serum.sku}&amt=${discountedPrice}&ref=dm`,
      time: 'Just now'
    };
    setConversations(prev =>
      prev.map(c => c.id === activeConversation.id ? { ...c, messages: [...c.messages, linkMsg] } : c)
    );
    setPaymentLinkModal(false);
    setGeneratedLinkNotification(`Generated ₹${discountedPrice} checkout link for ${serum.name}`);
    setTimeout(() => setGeneratedLinkNotification(''), 4000);
  };

  // AI Dermatologist / Skincare Routine Recommender
  const handleGenerateAiRecommendation = () => {
    setIsAiLoading(true);
    setTimeout(() => {
      setIsAiLoading(false);
      setAiSkinSuggestion({
        diagnosedNeed: 'Active Acne + Sebum Congestion + Post-Acne Marks',
        amRoutine: 'Cleanse with lukewarm water ➔ 10% Niacinamide Serum ➔ Oil-free gel moisturizer ➔ SPF 50 Mineral Sunscreen',
        pmRoutine: 'Double cleanse ➔ 2% Salicylic Acid Serum (Alternate days) ➔ 2% Hyaluronic Acid for skin barrier repair',
        suggestedCrossSell: 'Recommend "The Clear & Glow Duo" (Salicylic + Niacinamide Bundle at ₹1,049)'
      });
    }, 600);
  };

  // Create Simulated Meta Campaign
  const handleCreateAd = () => {
    const selectedProd = SOLVRA_PRODUCTS.find(p => p.id === newAdSerum);
    const newCamp = {
      id: `cmp_${Date.now()}`,
      name: `[Meta IG Reel] ${selectedProd.name} Direct Checkout`,
      channel: 'Instagram Reels',
      status: 'Active',
      spend: newAdBudget,
      roas: 4.25,
      purchases: Math.round(newAdBudget / 140),
      revenue: Math.round((newAdBudget / 140) * selectedProd.mrp),
      ctr: '3.88%',
      cpc: '₹12.4'
    };
    setCampaigns([newCamp, ...campaigns]);
    setCreateAdModal(false);
    setGeneratedLinkNotification(`Launched Meta Ad campaign for ${selectedProd.name}`);
    setTimeout(() => setGeneratedLinkNotification(''), 4000);
  };

  // Trigger WhatsApp COD Confirmation
  const handleConfirmCod = (orderId) => {
    setOrders(prev =>
      prev.map(o => o.id === orderId ? { ...o, status: 'COD Confirmed', rtoRisk: 'Low (Confirmed via WhatsApp)' } : o)
    );
  };

  // ==========================================
  // AUTHENTICATION GATE (LOGIN SCREEN)
  // ==========================================
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen w-full bg-[#080c0f] flex items-center justify-center p-6 text-slate-100 font-sans relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="relative w-full max-w-md bg-[#0e151a] border border-emerald-950/80 rounded-3xl p-8 shadow-2xl backdrop-blur-xl">
          {/* Logo Header */}
          <div className="text-center space-y-2 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 via-teal-500 to-emerald-400 mx-auto flex items-center justify-center shadow-lg shadow-emerald-500/30">
              <Droplets className="w-6 h-6 text-black stroke-[2.5]" />
            </div>
            <h1 className="text-2xl font-black tracking-wider text-white">SOLVRA</h1>
            <p className="text-xs text-emerald-400 font-semibold tracking-widest uppercase">
              All-in-One D2C & Social CRM
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Sign in to manage the 4 face serums, Meta lead sync, omnichannel DMs & P&L.
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Business Work Email</label>
              <div className="flex items-center space-x-2 bg-slate-900/90 border border-slate-800 rounded-xl px-3.5 py-2.5 focus-within:border-emerald-500">
                <Users className="w-4 h-4 text-slate-500" />
                <input
                  type="email"
                  value={loginForm.email}
                  onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                  placeholder="name@solvra.in"
                  className="bg-transparent text-xs text-white focus:outline-none flex-1"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Password / Secure Key</label>
              <div className="flex items-center space-x-2 bg-slate-900/90 border border-slate-800 rounded-xl px-3.5 py-2.5 focus-within:border-emerald-500">
                <Lock className="w-4 h-4 text-slate-500" />
                <input
                  type="password"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                  placeholder="••••••••••••"
                  className="bg-transparent text-xs text-white focus:outline-none flex-1"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Select Role & Access Level</label>
              <select
                value={loginForm.role}
                onChange={(e) => setLoginForm({ ...loginForm, role: e.target.value })}
                className="w-full bg-slate-900/90 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
              >
                <option value="Founder & Admin">Founder & Admin (Full Access: P&L + Ads + Team)</option>
                <option value="Customer Support Lead">Customer Support Lead (Inbox + Orders + COD)</option>
                <option value="Growth Marketing Manager">Growth Marketing Manager (Meta Ads + Leads Hub)</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-black font-extrabold text-xs py-3 rounded-xl shadow-lg shadow-emerald-900/40 transition-all flex items-center justify-center space-x-2 mt-2"
            >
              <Key className="w-4 h-4 text-black" />
              <span>Sign In to Solvra Workspace</span>
            </button>
          </form>

          {/* Quick Demo Login Preset Button */}
          <div className="mt-6 pt-6 border-t border-slate-800 text-center">
            <p className="text-[11px] text-slate-400 mb-2.5">Testing or exploring features?</p>
            <button
              onClick={() => {
                setCurrentUser({
                  name: 'Siddharth Verma',
                  email: 'founder@solvra.in',
                  role: 'Founder & Head of Growth',
                  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
                  initials: 'SV'
                });
                setIsAuthenticated(true);
              }}
              className="w-full bg-slate-900 hover:bg-slate-800 border border-emerald-900/50 text-emerald-300 text-xs py-2.5 rounded-xl font-semibold transition-all flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>1-Click Quick Demo Sign In (Founder Access)</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // MAIN CRM APPLICATION
  // ==========================================
  return (
    <div className="flex h-screen w-full bg-[#090d10] text-slate-100 font-sans overflow-hidden">
      {/* ==================================================== */}
      {/* 2. SOLVRA BRAND SIDEBAR */}
      {/* ==================================================== */}
      <aside className="w-64 border-r border-emerald-950/60 bg-[#0c1216] flex flex-col justify-between shrink-0 select-none">
        <div>
          {/* Brand Header */}
          <div className="p-4 border-b border-emerald-950/50 flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-500 to-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-600/30">
                <Droplets className="w-5 h-5 text-black stroke-[2.5]" />
              </div>
              <div>
                <h1 className="font-extrabold text-sm tracking-wider text-white">SOLVRA</h1>
                <p className="text-[10px] text-emerald-400 uppercase tracking-widest font-semibold">Active Face Serums</p>
              </div>
            </div>
            <span className="text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-800/60 px-2 py-0.5 rounded-full font-bold">
              D2C 360°
            </span>
          </div>

          {/* Module Navigation */}
          <nav className="p-3 space-y-1">
            <p className="text-[10px] font-bold text-slate-500 px-2.5 py-1 uppercase tracking-wider">Command Center</p>
            
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <BarChart3 className="w-4 h-4 text-emerald-400" />
                <span>Executive Dashboard</span>
              </div>
              <span className="text-[9px] bg-emerald-900/60 text-emerald-300 px-1.5 py-0.5 rounded font-mono">LIVE</span>
            </button>

            <button
              onClick={() => setActiveTab('inbox')}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                activeTab === 'inbox'
                  ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/40'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <MessageSquare className="w-4 h-4 text-teal-400" />
                <span>Omnichannel Social Inbox</span>
              </div>
              <span className="text-[10px] bg-rose-500 text-white font-bold px-1.5 py-0.2 rounded-full">
                {conversations.length > 0 ? '2' : '0'}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('leads')}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                activeTab === 'leads'
                  ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/40'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <Users className="w-4 h-4 text-blue-400" />
                <span>Centralized Lead Hub</span>
              </div>
              <span className="text-[10px] bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded-full font-mono">Meta</span>
            </button>

            <button
              onClick={() => setActiveTab('ads')}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                activeTab === 'ads'
                  ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/40'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <Megaphone className="w-4 h-4 text-purple-400" />
                <span>Ad Campaign Manager</span>
              </div>
              <span className="text-[10px] text-emerald-400 font-semibold">4.82 ROAS</span>
            </button>

            <p className="text-[10px] font-bold text-slate-500 px-2.5 pt-3 pb-1 uppercase tracking-wider">Fulfillment & Operations</p>

            <button
              onClick={() => setActiveTab('orders')}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                activeTab === 'orders'
                  ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/40'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <Truck className="w-4 h-4 text-amber-400" />
                <span>Orders & COD / RTO Guard</span>
              </div>
              <span className="text-[10px] bg-amber-950 text-amber-400 px-1.5 py-0.5 rounded-full">RTO 4.8%</span>
            </button>

            <button
              onClick={() => setActiveTab('products')}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                activeTab === 'products'
                  ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/40'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <Package className="w-4 h-4 text-cyan-400" />
                <span>4-Serum Inventory & SKUs</span>
              </div>
              <span className="text-[10px] text-amber-400">1 Low</span>
            </button>

            <button
              onClick={() => setActiveTab('automations')}
              className={`w-full flex items-center space-x-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                activeTab === 'automations'
                  ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/40'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
              }`}
            >
              <Zap className="w-4 h-4 text-rose-400" />
              <span>WhatsApp Drip & Abandoned</span>
            </button>

            <button
              onClick={() => setActiveTab('pnl')}
              className={`w-full flex items-center space-x-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                activeTab === 'pnl'
                  ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/40'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
              }`}
            >
              <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
              <span>P&L & Business Reports</span>
            </button>

            <p className="text-[10px] font-bold text-slate-500 px-2.5 pt-3 pb-1 uppercase tracking-wider">Configuration</p>

            {/* NEW: INTEGRATIONS TAB */}
            <button
              onClick={() => setActiveTab('integrations')}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                activeTab === 'integrations'
                  ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/40'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <Link2 className="w-4 h-4 text-emerald-400" />
                <span>Connected APIs & OAuth</span>
              </div>
              <span className="text-[10px] bg-emerald-950 text-emerald-400 px-1.5 py-0.5 rounded-full font-mono">
                {integrations.filter(i => i.status === 'connected').length}/6
              </span>
            </button>
          </nav>
        </div>

        {/* Data State Switcher (Sample Demo vs Live Clean Slate) */}
        <div className="p-3 mx-3 mb-4 rounded-xl bg-gradient-to-b from-[#111c21] to-[#0c1418] border border-emerald-900/40 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-300">
            <span className="flex items-center space-x-1.5">
              <Database className="w-3.5 h-3.5 text-emerald-400" />
              <span>Data Mode</span>
            </span>
            <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
              isDemoMode ? 'bg-blue-950 text-blue-300 border border-blue-800' : 'bg-emerald-950 text-emerald-300 border border-emerald-800'
            }`}>
              {isDemoMode ? 'Demo Preset' : 'Clean Live Slate'}
            </span>
          </div>
          <button
            onClick={handleToggleDataMode}
            className="w-full bg-slate-900/90 hover:bg-slate-800 text-slate-300 hover:text-white text-[11px] py-1.5 px-2 rounded-lg border border-slate-800 flex items-center justify-center space-x-1.5 transition-all"
          >
            {isDemoMode ? <Trash2 className="w-3 h-3 text-amber-400" /> : <RefreshCw className="w-3 h-3 text-emerald-400" />}
            <span>{isDemoMode ? 'Clear Sample Data' : 'Restore Demo Data'}</span>
          </button>
        </div>
      </aside>

      {/* ==================================================== */}
      {/* 3. MAIN WORKSPACE */}
      {/* ==================================================== */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Top Header */}
        <header className="h-14 border-b border-emerald-950/60 bg-[#0b1014]/90 px-6 flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-slate-900/80 px-3 py-1.5 rounded-xl border border-slate-800">
              <span className="text-[11px] text-slate-400">Sales Channels:</span>
              <span className="text-xs font-semibold text-emerald-400">Website • Amazon • Flipkart • Meta DMs</span>
            </div>
            {generatedLinkNotification && (
              <div className="flex items-center space-x-2 bg-emerald-950/80 text-emerald-300 border border-emerald-700/60 px-3 py-1.5 rounded-xl text-xs animate-fade-in">
                <Check className="w-3.5 h-3.5" />
                <span>{generatedLinkNotification}</span>
              </div>
            )}
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setCreateAdModal(true)}
              className="flex items-center space-x-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-black font-bold text-xs px-3.5 py-2 rounded-xl shadow-lg shadow-emerald-900/30 transition-all"
            >
              <Megaphone className="w-3.5 h-3.5 text-black" />
              <span>Launch Meta Ad</span>
            </button>

            {/* User Profile & Logout Dropdown */}
            <div className="relative">
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center space-x-2 bg-slate-900/90 border border-slate-800 hover:border-emerald-600/50 p-1.5 pr-3 rounded-xl transition-all"
              >
                <div className="w-7 h-7 rounded-lg bg-emerald-900/60 border border-emerald-600/40 flex items-center justify-center text-xs font-bold text-emerald-300">
                  {currentUser.initials}
                </div>
                <div className="text-left text-xs">
                  <p className="font-bold text-white text-[11px] leading-tight">{currentUser.name}</p>
                  <p className="text-[9px] text-emerald-400 leading-tight">{currentUser.role.split(' ')[0]}</p>
                </div>
              </button>

              {userDropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-[#0e161c] border border-emerald-950 rounded-2xl shadow-2xl p-3 space-y-2 z-50">
                  <div className="p-2 border-b border-slate-800">
                    <p className="text-xs font-bold text-white">{currentUser.name}</p>
                    <p className="text-[10px] text-slate-400">{currentUser.email}</p>
                    <span className="inline-block mt-1 text-[9px] bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded font-mono">
                      {currentUser.role}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      setActiveTab('integrations');
                      setUserDropdownOpen(false);
                    }}
                    className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-slate-300 hover:bg-slate-800/60 flex items-center space-x-2"
                  >
                    <Link2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Connected APIs & OAuth</span>
                  </button>

                  <button
                    onClick={() => {
                      setUserDropdownOpen(false);
                      setIsAuthenticated(false);
                    }}
                    className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-rose-400 hover:bg-rose-950/40 flex items-center space-x-2 border-t border-slate-800/60 pt-2"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out & Lock Workspace</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* DYNAMIC VIEWS */}
        <main className="flex-1 overflow-hidden bg-[#090d10]">
          {/* TAB 1: EXECUTIVE DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="p-6 h-full overflow-y-auto space-y-6">
              {/* Header Title */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-white tracking-tight">Solvra Business 360 Command Center</h2>
                  <p className="text-xs text-slate-400">Consolidated analytics across D2C Web, Marketplaces, Meta Ads, and Delivery RTO.</p>
                </div>
                <div className="flex items-center space-x-2 text-xs">
                  <span className="bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl text-slate-300 font-medium">
                    Date Range: Last 30 Days (November 2026)
                  </span>
                </div>
              </div>

              {/* Core Metric KPI Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-3.5">
                <div className="bg-[#0f171c] border border-emerald-950/80 p-4 rounded-2xl">
                  <span className="text-[11px] text-slate-400 uppercase font-semibold">Total Revenue</span>
                  <p className="text-2xl font-black text-white mt-1">₹1,08,96,150</p>
                  <p className="text-[11px] text-emerald-400 flex items-center space-x-1 mt-1 font-semibold">
                    <ArrowUpRight className="w-3 h-3" />
                    <span>+24.6% vs last mo</span>
                  </p>
                </div>

                <div className="bg-[#0f171c] border border-emerald-950/80 p-4 rounded-2xl">
                  <span className="text-[11px] text-slate-400 uppercase font-semibold">Blended ROAS</span>
                  <p className="text-2xl font-black text-emerald-400 mt-1">4.35x</p>
                  <p className="text-[11px] text-slate-400 mt-1 font-medium">Meta + Google Ads</p>
                </div>

                <div className="bg-[#0f171c] border border-emerald-950/80 p-4 rounded-2xl">
                  <span className="text-[11px] text-slate-400 uppercase font-semibold">Blended CAC</span>
                  <p className="text-2xl font-black text-white mt-1">₹148.2</p>
                  <p className="text-[11px] text-emerald-400 flex items-center space-x-1 mt-1 font-semibold">
                    <ArrowDownRight className="w-3 h-3" />
                    <span>-12% acquisition cost</span>
                  </p>
                </div>

                <div className="bg-[#0f171c] border border-emerald-950/80 p-4 rounded-2xl">
                  <span className="text-[11px] text-slate-400 uppercase font-semibold">Total Orders</span>
                  <p className="text-2xl font-black text-white mt-1">17,350</p>
                  <p className="text-[11px] text-slate-400 mt-1 font-medium">Avg Basket: ₹628</p>
                </div>

                <div className="bg-[#0f171c] border border-emerald-950/80 p-4 rounded-2xl">
                  <span className="text-[11px] text-slate-400 uppercase font-semibold">Return to Origin (RTO)</span>
                  <p className="text-2xl font-black text-teal-300 mt-1">4.8%</p>
                  <p className="text-[11px] text-emerald-400 mt-1 font-medium">Industry avg: 18-24%</p>
                </div>

                <div className="bg-[#0f171c] border border-emerald-950/80 p-4 rounded-2xl">
                  <span className="text-[11px] text-slate-400 uppercase font-semibold">Repeat Customer Rate</span>
                  <p className="text-2xl font-black text-white mt-1">31.4%</p>
                  <p className="text-[11px] text-emerald-400 mt-1 font-semibold">+8% from WhatsApp Drip</p>
                </div>
              </div>

              {/* Channel Breakdown & 4 Serums Performance */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Channel Split */}
                <div className="bg-[#0f171c] border border-emerald-950/80 rounded-2xl p-5 space-y-4">
                  <h3 className="text-sm font-bold text-white flex items-center justify-between">
                    <span>Revenue by Sales Channel</span>
                    <span className="text-[11px] text-slate-400 font-normal">Multi-Platform Sync</span>
                  </h3>

                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-300 font-medium">Solvra.in Official Website (Shopify D2C)</span>
                        <span className="text-white font-bold">54% (₹58,83,920)</span>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-emerald-500 h-full w-[54%]"></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-300 font-medium">Amazon Brand Storefront</span>
                        <span className="text-white font-bold">28% (₹30,50,920)</span>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-amber-500 h-full w-[28%]"></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-300 font-medium">Flipkart Supermart / D2C</span>
                        <span className="text-white font-bold">11% (₹11,98,570)</span>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-blue-500 h-full w-[11%]"></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-300 font-medium">Instagram / WhatsApp In-Chat DM Sales</span>
                        <span className="text-white font-bold">7% (₹7,62,740)</span>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-purple-500 h-full w-[7%]"></div>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-emerald-950/30 rounded-xl border border-emerald-900/40 text-xs text-slate-300">
                    <p className="font-semibold text-emerald-400">🔥 Omnichannel DM Lift</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">Direct chat checkout links added ₹7.6L this month with zero marketplace commissions.</p>
                  </div>
                </div>

                {/* 4 Serum Sales Matrix */}
                <div className="lg:col-span-2 bg-[#0f171c] border border-emerald-950/80 rounded-2xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-white">Solvra 4 Signature Face Serums Track</h3>
                      <p className="text-xs text-slate-400">Inventory levels, reorder alerts, and 30-day top grossers.</p>
                    </div>
                    <button
                      onClick={() => setActiveTab('products')}
                      className="text-xs text-emerald-400 hover:text-emerald-300 font-medium flex items-center space-x-1"
                    >
                      <span>Manage All SKUs</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {SOLVRA_PRODUCTS.map((p) => (
                      <div key={p.id} className="p-3.5 bg-slate-900/60 border border-slate-800 rounded-xl flex items-start justify-between">
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${p.iconBg}`}>
                              ₹{p.mrp}
                            </span>
                            <span className="text-[10px] text-slate-400 font-mono">{p.sku}</span>
                          </div>
                          <h4 className="text-xs font-bold text-white mt-1.5">{p.name}</h4>
                          <p className="text-[10px] text-slate-400 mt-0.5">{p.salesCount} sold • {p.revenue}</p>
                          <div className="mt-2 flex items-center space-x-2">
                            <span className={`text-[10px] font-semibold ${
                              p.stock < p.lowStockThreshold ? 'text-amber-400 animate-pulse' : 'text-emerald-400'
                            }`}>
                              Stock: {p.stock} units
                            </span>
                            {p.stock < p.lowStockThreshold && (
                              <span className="text-[9px] bg-amber-950 text-amber-300 border border-amber-800/80 px-1.5 py-0.2 rounded font-bold">
                                REORDER NOW
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: OMNICHANNEL SOCIAL INBOX */}
          {activeTab === 'inbox' && (
            <div className="flex h-full">
              {conversations.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-950/40 border border-emerald-800/60 flex items-center justify-center">
                    <MessageSquare className="w-8 h-8 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">No Inbound Messages (Clean State)</h3>
                    <p className="text-xs text-slate-400 max-w-sm mt-1">
                      Your Meta Graph & WhatsApp webhooks are active. Incoming Instagram DMs and WhatsApp messages will appear here in real-time.
                    </p>
                  </div>
                  <button
                    onClick={handleToggleDataMode}
                    className="bg-emerald-600 hover:bg-emerald-500 text-black text-xs font-bold px-4 py-2 rounded-xl"
                  >
                    Load Sample Conversations
                  </button>
                </div>
              ) : (
                <>
                  {/* Channel Conversations List */}
                  <div className="w-80 border-r border-emerald-950/60 bg-[#0a0f12] flex flex-col shrink-0">
                    <div className="p-3.5 border-b border-emerald-950/60 space-y-2">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xs font-bold text-white uppercase tracking-wider">Social Feed Sync</h3>
                        <span className="text-[10px] bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded-full font-mono">Meta + WA</span>
                      </div>

                      {/* Channel Filter Pills */}
                      <div className="flex space-x-1 overflow-x-auto pb-1 text-[11px]">
                        {[
                          { id: 'all', label: 'All' },
                          { id: 'instagram', icon: Instagram },
                          { id: 'whatsapp', icon: Phone },
                          { id: 'meta_leads', icon: Facebook },
                          { id: 'youtube', icon: Youtube }
                        ].map((tab) => (
                          <button
                            key={tab.id}
                            onClick={() => setChannelFilter(tab.id)}
                            className={`px-2.5 py-1 rounded-lg font-medium flex items-center space-x-1 transition-all ${
                              channelFilter === tab.id
                                ? 'bg-emerald-600 text-black font-bold'
                                : 'bg-slate-800/60 text-slate-400 hover:text-white'
                            }`}
                          >
                            {tab.icon ? <tab.icon className="w-3 h-3" /> : tab.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Conversation List */}
                    <div className="flex-1 overflow-y-auto divide-y divide-slate-800/40">
                      {filteredConversations.map((c) => (
                        <div
                          key={c.id}
                          onClick={() => setActiveConvId(c.id)}
                          className={`p-3.5 cursor-pointer transition-colors ${
                            activeConvId === c.id
                              ? 'bg-[#10191f] border-l-4 border-emerald-500'
                              : 'hover:bg-slate-900/40'
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex items-center space-x-2.5">
                              <img src={c.avatar} alt={c.customer} className="w-9 h-9 rounded-full object-cover border border-slate-700" />
                              <div>
                                <div className="flex items-center space-x-1.5">
                                  <h4 className="text-xs font-bold text-white">{c.customer}</h4>
                                </div>
                                <p className="text-[10px] text-slate-400">{c.handle}</p>
                              </div>
                            </div>
                            <span className="text-[10px] text-slate-400">{c.time}</span>
                          </div>

                          <p className="text-xs text-slate-300 mt-2 line-clamp-1">
                            {c.messages[c.messages.length - 1]?.text}
                          </p>

                          <div className="mt-2.5 flex items-center justify-between">
                            <span className="text-[10px] bg-slate-800/80 text-emerald-300 border border-slate-700 px-2 py-0.5 rounded-full font-medium">
                              {c.skinType}
                            </span>
                            <span className="text-[10px] bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded-full font-semibold">
                              {c.stage}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Chat Thread Panel */}
                  <div className="flex-1 flex flex-col bg-[#090d10]">
                    {activeConversation && (
                      <>
                        {/* Chat Top Banner */}
                        <div className="h-14 px-6 border-b border-emerald-950/60 flex items-center justify-between bg-[#0b1014]">
                          <div className="flex items-center space-x-3">
                            <img src={activeConversation.avatar} alt={activeConversation.customer} className="w-8 h-8 rounded-full object-cover" />
                            <div>
                              <div className="flex items-center space-x-2">
                                <h4 className="text-xs font-bold text-white">{activeConversation.customer}</h4>
                                <span className="text-[10px] text-slate-400">{activeConversation.handle}</span>
                              </div>
                              <p className="text-[10px] text-slate-400">Skin Profile: <span className="text-emerald-400 font-medium">{activeConversation.skinType}</span></p>
                            </div>
                          </div>

                          <div className="flex items-center space-x-2">
                            <button
                              onClick={handleGenerateAiRecommendation}
                              disabled={isAiLoading}
                              className="flex items-center space-x-1.5 bg-gradient-to-r from-emerald-950 to-teal-950 border border-emerald-700/60 text-emerald-300 text-xs px-3 py-1.5 rounded-xl hover:bg-emerald-900 transition-colors font-medium"
                            >
                              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                              <span>{isAiLoading ? 'Analyzing Skin Profile...' : 'AI Routine Suggestion'}</span>
                            </button>
                            <button
                              onClick={() => setPaymentLinkModal(true)}
                              className="flex items-center space-x-1.5 bg-emerald-600 hover:bg-emerald-500 text-black text-xs px-3 py-1.5 rounded-xl font-bold shadow-md transition-all"
                            >
                              <ShoppingBag className="w-3.5 h-3.5 text-black" />
                              <span>Generate Payment Link</span>
                            </button>
                          </div>
                        </div>

                        {/* AI Dermatology Assistant Suggestion Banner */}
                        {aiSkinSuggestion && (
                          <div className="bg-gradient-to-r from-emerald-950/90 via-[#0a1b18] to-slate-900 border-b border-emerald-700/50 p-4 px-6 relative">
                            <button onClick={() => setAiSkinSuggestion(null)} className="absolute top-3 right-4 text-slate-400 hover:text-white text-xs">✕</button>
                            <div className="space-y-1.5 text-xs">
                              <div className="flex items-center space-x-2 text-emerald-300 font-bold">
                                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                                <span>Solvra AI Clinical Engine Diagnosis</span>
                              </div>
                              <p className="text-slate-300"><span className="text-slate-400 font-semibold">AM Protocol:</span> {aiSkinSuggestion.amRoutine}</p>
                              <p className="text-slate-300"><span className="text-slate-400 font-semibold">PM Protocol:</span> {aiSkinSuggestion.pmRoutine}</p>
                              <p className="text-emerald-300 font-semibold">{aiSkinSuggestion.suggestedCrossSell}</p>
                            </div>
                          </div>
                        )}

                        {/* Messages Feed */}
                        <div className="flex-1 p-6 overflow-y-auto space-y-3.5">
                          {activeConversation.messages.map((m) => (
                            <div
                              key={m.id}
                              className={`flex flex-col ${m.sender === 'agent' ? 'items-end' : 'items-start'}`}
                            >
                              <div
                                className={`max-w-lg rounded-2xl px-4 py-2.5 text-xs leading-relaxed ${
                                  m.sender === 'agent'
                                    ? 'bg-emerald-600 text-black font-medium rounded-br-none shadow-md shadow-emerald-900/30'
                                    : 'bg-[#121a20] text-slate-200 border border-emerald-950/90 rounded-bl-none'
                                }`}
                              >
                                <p>{m.text}</p>
                                <span className={`text-[9px] mt-1 block ${m.sender === 'agent' ? 'text-emerald-950 text-right' : 'text-slate-500'}`}>
                                  {m.time}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Quick Solvra Serum Action Bar */}
                        <div className="px-6 py-2 bg-[#0c1216] border-t border-emerald-950/60 flex items-center space-x-2 overflow-x-auto text-xs">
                          <span className="text-slate-400 font-semibold text-[11px] shrink-0">1-Tap Recommendations:</span>
                          {SOLVRA_PRODUCTS.map((prod) => (
                            <button
                              key={prod.id}
                              onClick={() => handleSendPaymentLink(prod)}
                              className="px-2.5 py-1 bg-slate-800/80 hover:bg-slate-700 text-slate-200 rounded-lg text-xs whitespace-nowrap border border-slate-700 flex items-center space-x-1"
                            >
                              <span>Send {prod.name.split(' ')[1]} Link (₹{Math.round(prod.mrp * 0.9)})</span>
                            </button>
                          ))}
                        </div>

                        {/* Input Bar */}
                        <div className="p-4 px-6 border-t border-emerald-950/60 bg-[#0b1014]">
                          <div className="flex items-center space-x-3 bg-slate-900/90 rounded-xl px-4 py-2 border border-slate-800 focus-within:border-emerald-500">
                            <input
                              type="text"
                              value={messageText}
                              onChange={(e) => setMessageText(e.target.value)}
                              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                              placeholder="Type medical guidance, skincare instructions, or discount voucher..."
                              className="flex-1 bg-transparent text-xs text-white placeholder-slate-500 focus:outline-none"
                            />
                            <button
                              onClick={handleSendMessage}
                              className="bg-emerald-600 hover:bg-emerald-500 text-black p-2 rounded-lg font-bold transition-all shadow-md"
                            >
                              <Send className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </>
              )}
            </div>
          )}

          {/* TAB 3: CENTRALIZED LEADS HUB */}
          {activeTab === 'leads' && (
            <div className="p-6 h-full overflow-y-auto space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-white tracking-tight">Solvra Centralized Lead Sync Hub</h2>
                  <p className="text-xs text-slate-400">Auto-synced from Meta Instant Lead Forms, Website Skin Quizzes, and Amazon Brand Store DMs.</p>
                </div>
                <div className="flex space-x-2">
                  <button className="bg-emerald-600 hover:bg-emerald-500 text-black text-xs font-bold px-3 py-1.5 rounded-xl flex items-center space-x-1.5">
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Sync Meta Forms (Instant)</span>
                  </button>
                </div>
              </div>

              {leads.length === 0 ? (
                <div className="p-12 text-center bg-[#0f171c] border border-emerald-950/80 rounded-2xl">
                  <p className="text-sm font-bold text-white">No Inbound Leads Yet (Clean State)</p>
                  <p className="text-xs text-slate-400 mt-1">Lead Ads submitted on Facebook & Instagram will populate here automatically.</p>
                </div>
              ) : (
                <div className="bg-[#0f171c] border border-emerald-950/80 rounded-2xl overflow-hidden shadow-xl">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#0b1014] text-slate-400 border-b border-emerald-950 uppercase font-bold tracking-wider">
                      <tr>
                        <th className="p-4">Lead Info</th>
                        <th className="p-4">Acquisition Source</th>
                        <th className="p-4">Target Serum Interest</th>
                        <th className="p-4">Est. Cart Value</th>
                        <th className="p-4">Lead Status Stage</th>
                        <th className="p-4 text-right">Instant Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {leads.map((l) => (
                        <tr key={l.id} className="hover:bg-slate-900/40">
                          <td className="p-4">
                            <p className="font-bold text-white">{l.name}</p>
                            <p className="text-[11px] text-slate-400">{l.phone} • {l.email}</p>
                          </td>
                          <td className="p-4">
                            <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-[11px] font-medium border border-slate-700">
                              {l.source}
                            </span>
                          </td>
                          <td className="p-4 text-emerald-400 font-semibold">{l.interestedIn}</td>
                          <td className="p-4 text-white font-bold">{l.value}</td>
                          <td className="p-4">
                            <span className={`text-[10px] px-2.5 py-1 rounded-full font-semibold ${
                              l.stage === 'Converted' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' :
                              l.stage === 'Sample Sent' ? 'bg-blue-950 text-blue-400 border border-blue-800' :
                              l.stage === 'Contacted' ? 'bg-amber-950 text-amber-400 border border-amber-800' :
                              'bg-slate-800 text-slate-300'
                            }`}>
                              {l.stage}
                            </span>
                          </td>
                          <td className="p-4 text-right space-x-2">
                            <button
                              onClick={() => {
                                setActiveTab('inbox');
                                setGeneratedLinkNotification(`Triggered WhatsApp 1-click template to ${l.name}`);
                              }}
                              className="bg-emerald-600/20 hover:bg-emerald-600 hover:text-black text-emerald-300 border border-emerald-500/40 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                            >
                              Send WA Catalog
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: AD CAMPAIGN COMMAND CENTER */}
          {activeTab === 'ads' && (
            <div className="p-6 h-full overflow-y-auto space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-white tracking-tight">Solvra Ad Command Center (Meta & Cross-Platform)</h2>
                  <p className="text-xs text-slate-400">Track ROAS, scale winning creatives across the 4 Serums, and trigger instant ad campaigns.</p>
                </div>
                <button
                  onClick={() => setCreateAdModal(true)}
                  className="bg-emerald-600 hover:bg-emerald-500 text-black text-xs font-bold px-4 py-2 rounded-xl flex items-center space-x-1.5 shadow-lg shadow-emerald-900/30"
                >
                  <Plus className="w-4 h-4 text-black" />
                  <span>Create Serum Ad</span>
                </button>
              </div>

              {/* ROAS Summary */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-[#0f171c] border border-emerald-950/80 p-4 rounded-2xl">
                  <span className="text-[11px] text-slate-400 uppercase font-semibold">Total Ad Spend (30d)</span>
                  <p className="text-2xl font-black text-white mt-1">₹2,15,500</p>
                  <p className="text-xs text-slate-400 mt-1">Across Meta, Google & Amazon</p>
                </div>
                <div className="bg-[#0f171c] border border-emerald-950/80 p-4 rounded-2xl">
                  <span className="text-[11px] text-slate-400 uppercase font-semibold">Tracked Ad Revenue</span>
                  <p className="text-2xl font-black text-emerald-400 mt-1">₹8,73,750</p>
                  <p className="text-xs text-emerald-400 font-semibold mt-1">Overall ROAS: 4.05x</p>
                </div>
                <div className="bg-[#0f171c] border border-emerald-950/80 p-4 rounded-2xl">
                  <span className="text-[11px] text-slate-400 uppercase font-semibold">Total Conversions</span>
                  <p className="text-2xl font-black text-white mt-1">1,418 Purchases</p>
                  <p className="text-xs text-slate-400 mt-1">Avg Order Value: ₹616</p>
                </div>
                <div className="bg-[#0f171c] border border-emerald-950/80 p-4 rounded-2xl">
                  <span className="text-[11px] text-slate-400 uppercase font-semibold">Avg Cost Per Acquisition (CPA)</span>
                  <p className="text-2xl font-black text-teal-300 mt-1">₹151.9</p>
                  <p className="text-xs text-emerald-400 font-semibold mt-1">Target &lt; ₹180 (Healthy)</p>
                </div>
              </div>

              {/* Campaigns Table */}
              <div className="bg-[#0f171c] border border-emerald-950/80 rounded-2xl overflow-hidden">
                <div className="p-4 border-b border-emerald-950 flex items-center justify-between">
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">Live Active Campaigns</h3>
                  <span className="text-xs text-slate-400">Synced via Meta Marketing API</span>
                </div>
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#0b1014] text-slate-400 uppercase font-bold text-[11px]">
                    <tr>
                      <th className="p-4">Campaign Name & Product</th>
                      <th className="p-4">Channel</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Spend</th>
                      <th className="p-4">ROAS</th>
                      <th className="p-4">Purchases</th>
                      <th className="p-4">CTR / CPC</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {campaigns.map((c) => (
                      <tr key={c.id} className="hover:bg-slate-900/40">
                        <td className="p-4 font-bold text-white">{c.name}</td>
                        <td className="p-4 text-slate-300">{c.channel}</td>
                        <td className="p-4">
                          <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-semibold ${
                            c.status === 'Active' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-slate-800 text-slate-400'
                          }`}>
                            {c.status}
                          </span>
                        </td>
                        <td className="p-4 text-white font-mono font-bold">₹{c.spend.toLocaleString()}</td>
                        <td className="p-4 font-bold text-emerald-400">{c.roas}x</td>
                        <td className="p-4 text-white font-bold">{c.purchases} units</td>
                        <td className="p-4 text-slate-400 text-[11px]">{c.ctr} • {c.cpc}</td>
                        <td className="p-4 text-right">
                          <button className="text-xs text-emerald-400 hover:text-emerald-300 font-semibold">Scale Budget (+20%)</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 5: ORDERS, LOGISTICS & COD/RTO GUARD */}
          {activeTab === 'orders' && (
            <div className="p-6 h-full overflow-y-auto space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-white tracking-tight">Order Fulfillment & COD / RTO Protection Engine</h2>
                  <p className="text-xs text-slate-400">Automated WhatsApp OTP/COD address confirmations to keep D2C return-to-origin under 5%.</p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs bg-emerald-950 text-emerald-400 border border-emerald-800 px-3 py-1.5 rounded-xl font-bold">
                    Automated COD Verification: Active
                  </span>
                </div>
              </div>

              {/* RTO Reduction Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-[#0f171c] border border-emerald-950/80 p-4 rounded-2xl">
                  <span className="text-[11px] text-slate-400 uppercase font-semibold">Blended COD vs Prepaid</span>
                  <p className="text-2xl font-black text-white mt-1">62% Prepaid / 38% COD</p>
                  <p className="text-xs text-emerald-400 mt-1">Prepaid discount incentive enabled</p>
                </div>

                <div className="bg-[#0f171c] border border-emerald-950/80 p-4 rounded-2xl">
                  <span className="text-[11px] text-slate-400 uppercase font-semibold">Saved by COD Pre-Verification</span>
                  <p className="text-2xl font-black text-emerald-400 mt-1">₹1,84,200</p>
                  <p className="text-xs text-slate-400 mt-1">214 bogus / unverified shipments aborted</p>
                </div>

                <div className="bg-[#0f171c] border border-emerald-950/80 p-4 rounded-2xl">
                  <span className="text-[11px] text-slate-400 uppercase font-semibold">Average Delivery TAT</span>
                  <p className="text-2xl font-black text-white mt-1">2.4 Days</p>
                  <p className="text-xs text-teal-400 mt-1">Bluedart & Delhivery Surface/Air</p>
                </div>
              </div>

              {/* Orders Table */}
              <div className="bg-[#0f171c] border border-emerald-950/80 rounded-2xl overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#0b1014] text-slate-400 uppercase font-bold text-[11px]">
                    <tr>
                      <th className="p-4">Order ID & Customer</th>
                      <th className="p-4">Serum Items</th>
                      <th className="p-4">Amount & Payment</th>
                      <th className="p-4">Channel</th>
                      <th className="p-4">RTO Risk Score</th>
                      <th className="p-4">Courier / AWB</th>
                      <th className="p-4 text-right">Verification Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {orders.map((o) => (
                      <tr key={o.id} className="hover:bg-slate-900/40">
                        <td className="p-4">
                          <p className="font-bold text-white">{o.id}</p>
                          <p className="text-slate-400 text-[11px]">{o.customer}</p>
                        </td>
                        <td className="p-4 text-emerald-300 font-medium">{o.items}</td>
                        <td className="p-4">
                          <p className="font-bold text-white">{o.amount}</p>
                          <span className={`text-[10px] font-semibold ${o.type.includes('Prepaid') ? 'text-emerald-400' : 'text-amber-400'}`}>
                            {o.type}
                          </span>
                        </td>
                        <td className="p-4 text-slate-300">{o.channel}</td>
                        <td className="p-4">
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                            o.rtoRisk.includes('Low') || o.rtoRisk.includes('Zero')
                              ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                              : o.rtoRisk.includes('Medium')
                              ? 'bg-amber-950 text-amber-400 border border-amber-800'
                              : 'bg-rose-950 text-rose-400 border border-rose-800 animate-pulse'
                          }`}>
                            {o.rtoRisk}
                          </span>
                        </td>
                        <td className="p-4">
                          <p className="text-white font-medium">{o.courier}</p>
                          <p className="text-[10px] text-slate-500 font-mono">{o.awb}</p>
                        </td>
                        <td className="p-4 text-right">
                          {o.status === 'Pending Verification' ? (
                            <button
                              onClick={() => handleConfirmCod(o.id)}
                              className="bg-amber-600 hover:bg-amber-500 text-black text-xs font-bold px-3 py-1.5 rounded-lg transition-all"
                            >
                              Verify COD via WhatsApp
                            </button>
                          ) : (
                            <span className="text-xs text-emerald-400 font-bold flex items-center justify-end space-x-1">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Verified</span>
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 6: 4 SERUMS INVENTORY */}
          {activeTab === 'products' && (
            <div className="p-6 h-full overflow-y-auto space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-white tracking-tight">Solvra 4 Signature Face Serums Inventory</h2>
                  <p className="text-xs text-slate-400">Direct warehouse sync, formulation batch info, and automatic reorder thresholds.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {SOLVRA_PRODUCTS.map((prod) => (
                  <div key={prod.id} className="bg-[#0f171c] border border-emerald-950/80 rounded-2xl p-5 space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-black text-xl border ${prod.iconBg}`}>
                          💧
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-white">{prod.name}</h3>
                          <p className="text-xs text-slate-400">{prod.tagline}</p>
                          <p className="text-[11px] font-mono text-emerald-400 mt-0.5">SKU: {prod.sku}</p>
                        </div>
                      </div>
                      <span className="text-base font-extrabold text-white">₹{prod.mrp}</span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-center text-xs pt-2 border-t border-slate-800">
                      <div className="bg-slate-900/60 p-2 rounded-xl">
                        <span className="text-slate-400 text-[10px]">Live Stock</span>
                        <p className={`font-bold text-sm mt-0.5 ${prod.stock < prod.lowStockThreshold ? 'text-amber-400 font-black' : 'text-white'}`}>
                          {prod.stock} units
                        </p>
                      </div>
                      <div className="bg-slate-900/60 p-2 rounded-xl">
                        <span className="text-slate-400 text-[10px]">30-Day Velocity</span>
                        <p className="font-bold text-sm text-emerald-400 mt-0.5">{prod.salesCount}</p>
                      </div>
                      <div className="bg-slate-900/60 p-2 rounded-xl">
                        <span className="text-slate-400 text-[10px]">Revenue Gross</span>
                        <p className="font-bold text-sm text-white mt-0.5">{prod.revenue}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs pt-1">
                      <span className="text-slate-400">Reorder trigger at &lt; {prod.lowStockThreshold} units</span>
                      <button
                        onClick={() => {
                          setPaymentLinkModal(true);
                          setNewAdSerum(prod.id);
                        }}
                        className="text-emerald-400 hover:text-emerald-300 font-semibold"
                      >
                        Create Flash Promo Link
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: AUTOMATIONS & DRIP JOURNEY */}
          {activeTab === 'automations' && (
            <div className="p-6 h-full overflow-y-auto space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-white tracking-tight">Automated WhatsApp Workflows & Drip Campaigns</h2>
                  <p className="text-xs text-slate-400">Automated abandoned cart recovery, post-purchase serum routine guides, and replenishment reminders.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-[#0f171c] border border-emerald-950/80 rounded-2xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-400 uppercase">Trigger 1: 15 Mins</span>
                    <span className="text-[10px] bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded font-mono">ACTIVE</span>
                  </div>
                  <h3 className="text-sm font-bold text-white">Abandoned Cart Recovery (10% Off)</h3>
                  <p className="text-xs text-slate-400">
                    "Hey [Name]! Your skin deserves Solvra. Complete your order for [Serum Name] with pre-applied code SOLVRA10."
                  </p>
                  <p className="text-xs text-emerald-300 font-semibold">Recovery Rate: 28.4%</p>
                </div>

                <div className="bg-[#0f171c] border border-emerald-950/80 rounded-2xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-teal-400 uppercase">Trigger 2: Day 3 Post-Delivery</span>
                    <span className="text-[10px] bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded font-mono">ACTIVE</span>
                  </div>
                  <h3 className="text-sm font-bold text-white">7-Day Clear Skin Journey Guide</h3>
                  <p className="text-xs text-slate-400">
                    Sends step-by-step video instructions on how to patch test & layer the specific serum to prevent purging.
                  </p>
                  <p className="text-xs text-emerald-300 font-semibold">Open Rate: 84.1%</p>
                </div>

                <div className="bg-[#0f171c] border border-emerald-950/80 rounded-2xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-blue-400 uppercase">Trigger 3: Day 25 Replenishment</span>
                    <span className="text-[10px] bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded font-mono">ACTIVE</span>
                  </div>
                  <h3 className="text-sm font-bold text-white">Serum Refill Auto-Prompt</h3>
                  <p className="text-xs text-slate-400">
                    "Running low on your 30ml bottle? Click here to reorder with free expedited shipping and VIP refill pricing."
                  </p>
                  <p className="text-xs text-emerald-300 font-semibold">Repeat Conversion: 21.6%</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 8: P&L & FULL BUSINESS REPORTS */}
          {activeTab === 'pnl' && (
            <div className="p-6 h-full overflow-y-auto space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-white tracking-tight">Solvra P&L & Business Balance Sheet</h2>
                  <p className="text-xs text-slate-400">Exportable consolidated financial health: COGS, Ad Burn, Courier Cost, and Net EBITDA.</p>
                </div>
                <button
                  onClick={() => {
                    setGeneratedLinkNotification('Generated Solvra_Monthly_Financials_Report.csv');
                    setTimeout(() => setGeneratedLinkNotification(''), 4000);
                  }}
                  className="bg-emerald-600 hover:bg-emerald-500 text-black text-xs font-bold px-3.5 py-2 rounded-xl flex items-center space-x-1.5"
                >
                  <Download className="w-4 h-4 text-black" />
                  <span>Export Financial Report (.CSV)</span>
                </button>
              </div>

              <div className="bg-[#0f171c] border border-emerald-950/80 rounded-2xl p-6 space-y-4">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">November 2026 Monthly Breakdown</h3>

                <div className="space-y-3 text-xs">
                  <div className="flex justify-between py-2 border-b border-slate-800">
                    <span className="text-slate-300 font-medium">Gross Sales (All 4 Serums Across Channels)</span>
                    <span className="text-white font-bold font-mono">₹1,08,96,150</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-800 text-rose-400">
                    <span>Cost of Goods Sold (Formulation, Amber Glass Bottles, Droppers @ ₹88/unit avg)</span>
                    <span className="font-mono font-bold">- ₹15,26,800</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-800 text-rose-400">
                    <span>Performance Marketing Burn (Meta + Google + Amazon Sponsored Ads)</span>
                    <span className="font-mono font-bold">- ₹25,05,000</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-800 text-rose-400">
                    <span>Logistics & 3PL Shipping (Shiprocket + Delhivery Air @ ₹64/parcel avg)</span>
                    <span className="font-mono font-bold">- ₹11,10,400</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-800 text-rose-400">
                    <span>Payment Gateway Fees (Razorpay / Cashfree @ 1.8%)</span>
                    <span className="font-mono font-bold">- ₹1,96,130</span>
                  </div>
                  <div className="flex justify-between py-3 border-t-2 border-emerald-500 text-emerald-400 text-sm font-extrabold">
                    <span>Net Contribution Margin 3 (EBITDA Profit Before Tax)</span>
                    <span className="font-mono text-base">₹55,57,820 (51.0% Net Margin)</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 9: CONNECTED APIS & OAUTH HUB */}
          {activeTab === 'integrations' && (
            <div className="p-6 h-full overflow-y-auto space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-white tracking-tight">Connected APIs & One-Time OAuth Hub</h2>
                  <p className="text-xs text-slate-400">
                    Authorizations for Meta Graph, WhatsApp Cloud API, Shopify/WooCommerce, Amazon, and Payment Gateways.
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs bg-emerald-950 text-emerald-300 border border-emerald-800 px-3 py-1.5 rounded-xl font-mono">
                    All Webhooks Active (Status 200 OK)
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {integrations.map((item) => (
                  <div
                    key={item.id}
                    className="bg-[#0f171c] border border-emerald-950/80 rounded-2xl p-5 flex flex-col justify-between space-y-4 shadow-lg"
                  >
                    <div>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white font-bold`}>
                            <Link2 className="w-5 h-5" />
                          </div>
                          <div>
                            <h3 className="text-sm font-bold text-white">{item.name}</h3>
                            <span className={`inline-block mt-0.5 text-[9px] px-2 py-0.5 rounded-full font-bold uppercase ${
                              item.status === 'connected'
                                ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                                : 'bg-slate-800 text-slate-400 border border-slate-700'
                            }`}>
                              {item.status === 'connected' ? '● Connected & Syncing' : '○ Disconnected'}
                            </span>
                          </div>
                        </div>

                        <button
                          onClick={() => handleToggleIntegration(item.id)}
                          className={`text-xs px-3 py-1.5 rounded-xl font-bold transition-all ${
                            item.status === 'connected'
                              ? 'bg-rose-950/60 hover:bg-rose-900 text-rose-300 border border-rose-800/60'
                              : 'bg-emerald-600 hover:bg-emerald-500 text-black'
                          }`}
                        >
                          {item.status === 'connected' ? 'Disconnect' : 'Connect / Authorize'}
                        </button>
                      </div>

                      <p className="text-xs text-slate-400 mt-3 leading-relaxed">{item.description}</p>
                    </div>

                    <div className="pt-3 border-t border-slate-800/80 space-y-1.5 text-[11px]">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Connected Account:</span>
                        <span className="text-slate-200 font-mono font-medium">{item.account}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Last Synced:</span>
                        <span className="text-emerald-400 font-medium">{item.lastSync}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Token Status:</span>
                        <span className="text-slate-300 font-medium">{item.tokenExpiry}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Security Banner */}
              <div className="p-4 bg-emerald-950/30 border border-emerald-900/40 rounded-2xl flex items-center space-x-3 text-xs text-slate-300">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                <p>
                  <strong className="text-emerald-300">Enterprise Grade Encryption:</strong> All OAuth tokens and API secrets are stored with AES-256 bank-level encryption. CRM only requests read/reply permissions without write access to your financial accounts.
                </p>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ==================================================== */}
      {/* 4. MODALS (Payment Link Generator & Ad Creator) */}
      {/* ==================================================== */}
      {/* PAYMENT LINK MODAL */}
      {paymentLinkModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#0f171c] border border-emerald-900 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                <ShoppingBag className="w-4 h-4 text-emerald-400" />
                <span>Instant In-Chat Payment Link Generator</span>
              </h3>
              <button onClick={() => setPaymentLinkModal(false)} className="text-slate-400 hover:text-white text-xs">✕</button>
            </div>
            <p className="text-xs text-slate-400">
              Select which serum to send directly to the customer's DM with auto-applied pre-filled checkout link.
            </p>

            <div className="space-y-2">
              {SOLVRA_PRODUCTS.map((prod) => (
                <div
                  key={prod.id}
                  onClick={() => handleSendPaymentLink(prod)}
                  className="p-3 bg-slate-900/80 hover:bg-emerald-950/40 border border-slate-800 hover:border-emerald-600 rounded-xl cursor-pointer flex items-center justify-between transition-all"
                >
                  <div>
                    <h4 className="text-xs font-bold text-white">{prod.name}</h4>
                    <p className="text-[10px] text-slate-400">SKU: {prod.sku} • Stock: {prod.stock}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-emerald-400">₹{Math.round(prod.mrp * 0.9)}</span>
                    <span className="block text-[9px] text-slate-500 line-through">₹{prod.mrp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* LAUNCH AD CAMPAIGN MODAL */}
      {createAdModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#0f171c] border border-emerald-900 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                <Megaphone className="w-4 h-4 text-emerald-400" />
                <span>Launch Targeted Meta Ad for Solvra</span>
              </h3>
              <button onClick={() => setCreateAdModal(false)} className="text-slate-400 hover:text-white text-xs">✕</button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-semibold mb-1">Select Featured Face Serum:</label>
                <select
                  value={newAdSerum}
                  onChange={(e) => setNewAdSerum(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-emerald-500"
                >
                  {SOLVRA_PRODUCTS.map((p) => (
                    <option key={p.id} value={p.id}>{p.name} (₹{p.mrp})</option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex justify-between text-slate-400 font-semibold mb-1">
                  <span>Daily Ad Budget:</span>
                  <span className="text-emerald-400 font-bold">₹{newAdBudget.toLocaleString()}/day</span>
                </div>
                <input
                  type="range"
                  min="1000"
                  max="25000"
                  step="500"
                  value={newAdBudget}
                  onChange={(e) => setNewAdBudget(Number(e.target.value))}
                  className="w-full accent-emerald-500"
                />
              </div>

              <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800 space-y-1">
                <p className="text-emerald-400 font-bold">AI Recommended Targeting Hook:</p>
                <p className="text-slate-300 text-[11px]">
                  "Say goodbye to dull skin & stubborn pigmentation. Solvra's pure actives formula delivers visible barrier repair in 14 days. Shop with 10% off today."
                </p>
              </div>
            </div>

            <div className="flex justify-end space-x-2 pt-2">
              <button
                onClick={() => setCreateAdModal(false)}
                className="px-4 py-2 rounded-xl text-xs text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateAd}
                className="px-5 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-black shadow-lg shadow-emerald-900/40"
              >
                Publish Campaign to Meta
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}