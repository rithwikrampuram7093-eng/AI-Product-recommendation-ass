import React, { useState, useEffect } from "react";
import { 
  Building2, 
  School, 
  HeartPulse, 
  Hotel, 
  Sparkles, 
  ArrowRight, 
  ShoppingCart, 
  FileText, 
  HelpCircle, 
  TrendingUp, 
  Plus, 
  Minus, 
  Trash2, 
  CheckCircle2, 
  RefreshCw, 
  Terminal as CodeTerminal, 
  Lightbulb, 
  ChevronRight,
  ShieldAlert,
  Info,
  IndianRupee
} from "lucide-react";
import { Product, UpsellRecommendation, CategoryRecommendation, CartItem } from "./types";
import PythonPlayground from "./components/PythonPlayground";

const DEFAULT_CATEGORIES = [
  {
    key: "hotel housekeeping",
    name: "Hotel Housekeeping",
    icon: Hotel,
    brief: "Focuses on high-gloss finishes, fabric refreshers, glass protection, and premium soothing room scenting.",
    queryStr: "hotel housekeeping guest rooms luxury suite bathroom cleaning"
  },
  {
    key: "school cleaning",
    name: "School Cleaning",
    icon: School,
    brief: "Prioritizes non-toxic kid-safe surfaces, neutral pH cleaners, heavy duty bulk floor washing and safety sanitizer.",
    queryStr: "school cleaning classroom kindergarten safe sanitization child safety"
  },
  {
    key: "hospital hygiene",
    name: "Hospital Hygiene",
    icon: HeartPulse,
    brief: "Requires critical medical-grade virucidal disinfections, EPA compliance, gloves, and ultra high hygiene controls.",
    queryStr: "hospital hygiene infection control medical clinic sterilization dental high traffic"
  },
  {
    key: "office cleaning",
    name: "Office Cleaning",
    icon: Building2,
    brief: "Optimizes dust-repelling multi-surface finishes, touchpoint sanitizers, bulk hand soaps, and screen-safe tech sprays.",
    queryStr: "office cleaning desk workspace corporate washroom high efficiency"
  }
];

export default function App() {
  const [selectedSub, setSelectedSub] = useState<string>("hotel housekeeping");
  const [customInput, setCustomInput] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>("");
  const [recommendation, setRecommendation] = useState<CategoryRecommendation | null>(null);
  const [source, setSource] = useState<string>("Local Standard Dictionary");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCheckoutModal, setShowCheckoutModal] = useState<boolean>(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState<boolean>(false);

  // Load general categories index on mount
  useEffect(() => {
    fetchRecommendation("hotel housekeeping guest rooms luxury suite bathroom cleaning", "hotel housekeeping");
  }, []);

  const loadingMessages = [
    "Scrubbing database keywords...",
    "Aligning formulas with EPA regulatory compliance standards...",
    "Evaluating facility contamination risk quotients...",
    "Validating Smart Upsell configurations to maximize order efficiency...",
    "Interrogating Gemini 3.5 Flash server-side deep learning layers..."
  ];

  const fetchRecommendation = async (queryText: string, exactKey?: string) => {
    setLoading(true);
    let msgIndex = 0;
    setLoadingMessage(loadingMessages[0]);
    
    const interval = setInterval(() => {
      msgIndex = (msgIndex + 1) % loadingMessages.length;
      setLoadingMessage(loadingMessages[msgIndex]);
    }, 900);

    try {
      const response = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: queryText })
      });
      const resData = await response.json();
      
      if (resData.success) {
        const data: CategoryRecommendation = resData.data;
        setRecommendation(data);
        setSource(resData.source);

        // Prepopulate the cart with the standard suite of items recommended to facilitate rapid purchase!
        const itemsToSet: CartItem[] = data.products.map(p => ({
          product: p,
          quantity: 2 // default to 2 packages for standard commercial setups
        }));
        
        setCart(itemsToSet);
      }
    } catch (err) {
      console.error("Failed to load recommendation:", err);
    } finally {
      clearInterval(interval);
      setLoading(false);
    }
  };

  const handleCategorySelect = (key: string, queryStr: string) => {
    setSelectedSub(key);
    fetchRecommendation(queryStr, key);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customInput.trim()) return;
    setSelectedSub("custom");
    fetchRecommendation(customInput);
  };

  // Quantity controllers
  const updateProductQty = (productId: string, delta: number) => {
    setCart(prev => {
      const item = prev.find(i => i.product.id === productId);
      if (!item) {
        // If not in cart, find it in the recommendation state and add it
        const originalProd = recommendation?.products.find(p => p.id === productId) || 
                             (recommendation?.upsellRecommendation.name === productId ? { id: productId, name: recommendation.upsellRecommendation.name, price: recommendation.upsellRecommendation.price, category: "Accessory" } : null);
        if (originalProd && delta > 0) {
          return [...prev, { product: originalProd, quantity: delta, isUpsell: originalProd.id === recommendation?.upsellRecommendation.name }];
        }
        return prev;
      }
      
      const nextQty = item.quantity + delta;
      if (nextQty <= 0) {
        return prev.filter(i => i.product.id !== productId);
      }
      return prev.map(i => i.product.id === productId ? { ...i, quantity: nextQty } : i);
    });
  };

  const isProductInCart = (id: string) => {
    return cart.some(item => item.product.id === id);
  };

  const getProductQty = (id: string) => {
    return cart.find(item => item.product.id === id)?.quantity || 0;
  };

  // Check if upsell recommendation accessory is in the cart
  const hasAddedUpsell = () => {
    if (!recommendation) return false;
    return cart.some(item => item.product.name === recommendation.upsellRecommendation.name);
  };

  // Toggle upsell item in cart
  const handleToggleUpsell = () => {
    if (!recommendation) return;
    const upsell = recommendation.upsellRecommendation;
    
    if (hasAddedUpsell()) {
      // Remove
      setCart(prev => prev.filter(i => i.product.name !== upsell.name));
    } else {
      // Add
      const upsellProd = {
        id: upsell.name, // use the name as id
        name: upsell.name,
        price: upsell.price,
        category: "Accessory Block"
      };
      setCart(prev => [...prev, { product: upsellProd, quantity: 1, isUpsell: true }]);
    }
  };

  // Calculate dynamic pricing metrics
  const getSubtotal = () => {
    return cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  };

  const containsUpsellItem = hasAddedUpsell();
  const subtotal = getSubtotal();
  const originalSubtotalWithoutUpsell = containsUpsellItem && recommendation ? subtotal - recommendation.upsellRecommendation.price : subtotal;
  
  // Calculate dynamic simulated shipping or discount value based on upselling
  const shippingCost = subtotal >= 12000 ? 0 : 2000.00;
  const totalCost = subtotal + shippingCost;

  const handleCheckoutSubmit = () => {
    setCheckoutSuccess(true);
    setTimeout(() => {
      setShowCheckoutModal(false);
      setCheckoutSuccess(false);
      setCart([]);
    }, 3500);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans" id="sparkle-corporate-builder">
      {/* Dynamic Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20 shadow-xs" id="applet-nav-header">
        <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-emerald-600 p-2.5 rounded-xl text-white shadow-sm flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-emerald-50 fill-emerald-100" />
            </div>
            <div>
              <span className="text-[10px] tracking-widest text-emerald-700 font-bold uppercase block font-display">B2B Facility Portal</span>
              <h1 className="text-[17px] font-bold text-slate-900 tracking-tight leading-none">Sparkle Hygiene Co.</h1>
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <div className="hidden lg:flex items-center space-x-1 font-mono text-[11px] text-slate-500 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse mr-1"></span>
              <span>Workspace Server: LIVE</span>
            </div>
            
            <a 
              href="#sandbox-cli"
              className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center space-x-1 px-3 py-1.5 rounded-lg hover:bg-emerald-50 transition-colors"
            >
              <CodeTerminal className="w-3.5 h-3.5" />
              <span>Python Script Console</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8" id="portal-grid">
        
        {/* Left Side: selectors and products (Col: 8) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Welcome Intro Section */}
          <section className="bg-white rounded-2xl border border-slate-200/80 p-6 md:p-8 shadow-xs relative overflow-hidden" id="commercial-intro">
            <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none select-none">
              <Sparkles className="w-60 h-60 text-emerald-800" />
            </div>

            <div className="max-w-2xl">
              <span className="inline-flex items-center space-x-1 bg-emerald-50 text-emerald-700 text-[11px] font-bold px-2.5 py-1 rounded-full mb-3 uppercase tracking-wider">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                <span>Smart Sanitation Advisor</span>
              </span>
              <h2 className="text-2xl md:text-3xl font-bold font-display tracking-tight text-slate-900 leading-tight">
                AI Product Recommendation Assistant
              </h2>
              <p className="mt-3 text-slate-600 text-sm md:text-base leading-relaxed">
                Choose an industry category to run dictionary mapping structures natively, or enter custom requirements. 
                Our AI analyzes contamination matrices, recommends correct premium products, and optimizes average order counts to protect your facilities.
              </p>
            </div>
          </section>

          {/* Selector Segment */}
          <section className="space-y-4" id="standard-selector-container">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider font-display">Step 1: Choose Sector or Facility</h3>
              <span className="text-xs text-slate-400">Dictionary mapping is safe & fast</span>
            </div>

            {/* Grid of standard preset categories */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {DEFAULT_CATEGORIES.map((cat) => {
                const IconComp = cat.icon;
                const isSelected = selectedSub === cat.key;
                return (
                  <button
                    key={cat.key}
                    onClick={() => handleCategorySelect(cat.key, cat.queryStr)}
                    className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between h-40 group relative overflow-hidden ${
                      isSelected
                        ? "bg-white border-emerald-600 shadow-sm ring-1 ring-emerald-500"
                        : "bg-white border-slate-200 hover:border-slate-350 hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className={`p-2 rounded-xl transition-all ${
                        isSelected ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500 group-hover:bg-slate-200"
                      }`}>
                        <IconComp className="w-5 h-5" />
                      </div>
                      
                      {isSelected && (
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-50"></span>
                      )}
                    </div>

                    <div className="mt-4">
                      <p className="text-xs text-slate-400 font-medium tracking-tight">Requirement Type</p>
                      <h4 className="font-bold text-slate-800 text-sm mt-0.5 group-hover:text-emerald-700 transition-colors">{cat.name}</h4>
                    </div>

                    {/* Quick highlight bar */}
                    <div className={`absolute bottom-0 left-0 right-0 h-1 transition-all ${
                      isSelected ? "bg-emerald-600" : "bg-transparent"
                    }`}></div>
                  </button>
                );
              })}
            </div>

            {/* Custom facility descriptor form */}
            <form onSubmit={handleCustomSubmit} className="bg-white border border-slate-250 p-5 rounded-2xl shadow-xs space-y-3.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700 flex items-center space-x-1.5">
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-1.5 py-0.5 rounded">Deep-AI</span>
                  <span>Describe Custom Facility or Complex Specifications:</span>
                </label>
                <span className="text-[10px] text-slate-400 font-mono">Requires API Key</span>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch gap-2">
                <input
                  type="text"
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  placeholder="e.g., A busy dentist clinic with sensitive monitors and children playroom..."
                  className="bg-slate-50 border border-slate-250 rounded-xl px-4 py-3 placeholder-slate-400 text-slate-800 flex-1 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:bg-white transition-all focus:border-emerald-600"
                />
                <button
                  type="submit"
                  disabled={loading || !customInput.trim()}
                  className="bg-slate-900 border border-slate-850 hover:bg-slate-800 text-white px-5 py-3 rounded-xl text-sm font-semibold flex items-center justify-center space-x-2 transition-all active:scale-[0.98] cursor-pointer disabled:opacity-50 shrink-0 select-none shadow-sm"
                >
                  <Sparkles className="w-4 h-4 text-amber-400 fill-amber-300" />
                  <span>Generate AI Suitability Pack</span>
                </button>
              </div>

              <p className="text-[11px] text-slate-400 flex items-center space-x-1">
                <Info className="w-3 h-3 text-slate-400 shrink-0" />
                <span>Custom facility input connects directly to Gemini 3.5 Flash server-side parser. Try setting up clinical parameters.</span>
              </p>
            </form>
          </section>

          {/* Loading Overlays & Solutions Display */}
          {loading ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-16 flex flex-col items-center justify-center space-y-4 text-center min-h-[350px]">
              <div className="p-4 bg-emerald-50 rounded-full animate-spin">
                <RefreshCw className="w-8 h-8 text-emerald-600" />
              </div>
              <h4 className="text-base font-bold text-slate-850 font-display">Assembling High-Compatibility Catalog</h4>
              <p className="text-slate-500 text-xs w-80 leading-relaxed font-mono animate-pulse">{loadingMessage}</p>
            </div>
          ) : recommendation ? (
            <div className="space-y-6 animate-fade-in" id="recommendation-results">
              
              {/* Target Explanation Banner */}
              <div className="bg-emerald-50/50 border border-emerald-100 rounded-xl p-5 flex items-start space-x-3.5">
                <div className="bg-emerald-600 text-white p-2 rounded-lg mt-0.5">
                  <Sparkles className="w-4 h-4 text-emerald-50 fill-emerald-100" />
                </div>
                <div>
                  <div className="flex items-center space-x-2.5">
                    <h4 className="font-bold text-emerald-950 font-display text-base">
                      {recommendation.categoryName} Pack Suggestions
                    </h4>
                    <span className="text-[10px] font-mono bg-emerald-100 text-emerald-800 font-semibold px-2 py-0.5 rounded-full">
                      Source: {source}
                    </span>
                  </div>
                  <p className="text-emerald-900 text-xs mt-1.5 leading-relaxed font-medium">
                    {recommendation.needDescription}
                  </p>
                </div>
              </div>

              {/* Step 2: The customized product lists */}
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider font-display">Step 2: Recommended Sanitation Product Suite</h3>
                  <span className="text-xs text-slate-400 font-mono">Set values below to match floor scale</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {recommendation.products.map((product) => {
                    const inCart = isProductInCart(product.id);
                    const qty = getProductQty(product.id);
                    
                    return (
                      <div
                        key={product.id}
                        className={`bg-white border rounded-xl p-4.5 transition-all flex flex-col justify-between ${
                          inCart 
                            ? "border-emerald-250 shadow-xs bg-emerald-50/10" 
                            : "border-slate-200"
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between">
                            <span className="font-mono text-[10px] font-bold bg-slate-100 text-slate-500 px-2 py-0.5 rounded">
                              {product.id}
                            </span>
                            <span className="text-[10px] text-emerald-700 bg-emerald-50 font-medium px-2 py-0.5 rounded-full">
                              {product.category}
                            </span>
                          </div>

                          <h4 className="font-bold text-slate-850 text-sm mt-3 leading-snug">
                            {product.name}
                          </h4>
                        </div>

                        <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between">
                          <div>
                            <span className="text-[10px] text-slate-400 font-medium block">Commercial Price (INR)</span>
                            <span className="text-[15px] font-bold text-slate-900 font-mono">₹{product.price.toFixed(2)}</span>
                          </div>

                          <div className="flex items-center space-x-2.5">
                            {inCart ? (
                              <div className="flex items-center bg-slate-100 rounded-lg p-0.5 border border-slate-250">
                                <button
                                  onClick={() => updateProductQty(product.id, -1)}
                                  className="p-1.5 hover:bg-white text-slate-600 rounded-md transition-colors cursor-pointer"
                                  title="Decrease quantity"
                                >
                                  <Minus className="w-3.5 h-3.5" />
                                </button>
                                <span className="px-3.5 font-bold font-mono text-slate-800 text-xs">
                                  {qty}
                                </span>
                                <button
                                  onClick={() => updateProductQty(product.id, 1)}
                                  className="p-1.5 hover:bg-white text-slate-600 rounded-md transition-colors cursor-pointer"
                                  title="Increase quantity"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => updateProductQty(product.id, 1)}
                                className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2 rounded-lg cursor-pointer transition-colors"
                              >
                                Add to Quote
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Increase Order Value: Smart Upsell component */}
              <div className="border border-slate-250 rounded-2xl bg-white p-6 shadow-xs relative overflow-hidden" id="smart-upsell-aov-card">
                
                {/* Background Accent glow representing value optimizer */}
                <div className="absolute right-0 top-0 w-44 h-44 bg-emerald-100 rounded-full blur-3xl opacity-30 mt-[-50px] mr-[-50px]"></div>

                <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6 relative z-10">
                  <div className="p-3 bg-indigo-50 text-indigo-700 rounded-2xl self-start">
                    <TrendingUp className="w-6 h-6 text-indigo-600 stroke-[2.5]" />
                  </div>
                  
                  <div className="flex-1 space-y-1.5 text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-start space-x-2">
                      <span className="text-[11px] font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                        Smart Order Optimization (High ROI)
                      </span>
                      <span className="text-[10px] text-zinc-400 font-mono">Value Booster</span>
                    </div>
                    
                    <h4 className="text-base md:text-lg font-bold text-slate-900 font-display">
                      {recommendation.upsellRecommendation.name}
                    </h4>
                    
                    <div className="bg-slate-50 border border-slate-100 p-3.5 rounded-xl text-xs text-slate-600 leading-relaxed max-w-xl flex items-start space-x-2.5">
                      <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <p>
                        <strong>Operational Benefit:</strong> {recommendation.upsellRecommendation.benefit}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 text-center md:text-right flex flex-col items-center md:items-end space-y-2.5 w-full md:w-auto border-t md:border-t-0 pt-4 md:pt-0">
                    <div>
                      <span className="text-[10px] text-slate-400 block font-medium">Accessories Price (INR)</span>
                      <span className="text-xl font-bold font-mono text-indigo-950">₹{recommendation.upsellRecommendation.price.toFixed(2)}</span>
                    </div>

                    <button
                      onClick={handleToggleUpsell}
                      className={`w-full md:w-auto px-5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer select-none active:scale-[0.98] flex items-center justify-center space-x-2 ${
                        containsUpsellItem
                          ? "bg-slate-150 border border-slate-200 text-slate-700 hover:bg-slate-200"
                          : "bg-indigo-600 hover:bg-indigo-500 text-white shadow-xs hover:shadow-sm"
                      }`}
                    >
                      {containsUpsellItem ? (
                        <>
                          <span>✓ Added as Value Add-on</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>Optimize Order & Add</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Micro badge telling them why this is here */}
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                  <span className="flex items-center space-x-1">
                    <Info className="w-3.5 h-3.5 text-zinc-400" />
                    <span>Adding bulk accessories decreases waste and increases B2B purchase loyalty ratings.</span>
                  </span>
                  <span>Wholesale catalog price matched</span>
                </div>
              </div>

            </div>
          ) : (
            <div className="bg-white border rounded-2xl p-12 text-center text-slate-400">
              Select or describe a facility standard to get recommendations.
            </div>
          )}

          {/* PYTHON SCRIPT PREVIEW / INTEGRATOR */}
          <section id="sandbox-cli" className="scroll-mt-24">
            <PythonPlayground currentCategory={selectedSub} />
          </section>

        </div>

        {/* Right Side: e-commerce quote summary (Col: 4) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* B2B Quote Panel */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 md:p-6 shadow-sm sticky top-24" id="order-quote-summary-panel">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
              <div className="flex items-center space-x-2">
                <div className="bg-emerald-50 text-emerald-700 p-2 rounded-lg">
                  <ShoppingCart className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-slate-850 font-display">B2B Quote Proposal</h3>
              </div>
              <span className="text-[10px] font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-500">
                {cart.length} unique items
              </span>
            </div>

            {/* In-cart list */}
            {cart.length === 0 ? (
              <div className="py-12 text-center text-slate-400 flex flex-col items-center justify-center space-y-2.5">
                <ShoppingCart className="w-8 h-8 text-slate-200" />
                <p className="text-xs">Your commercial quote is empty.</p>
                <p className="text-[11px] text-slate-400 max-w-44">Select a category or trigger deep search to pre-load solutions.</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                  {cart.map((item, index) => (
                    <div key={index} className="flex items-start justify-between text-xs py-1 border-b border-dashed border-slate-100 pb-3 last:border-0 last:pb-0">
                      <div className="space-y-0.5 max-w-[200px]">
                        <p className="font-semibold text-slate-800 leading-snug line-clamp-2">
                          {item.product.name}
                        </p>
                        <p className="text-[10px] text-slate-400 font-mono">
                          {item.product.id} • Unit: ₹{item.product.price.toFixed(2)}
                        </p>
                      </div>
                      
                      <div className="text-right shrink-0">
                        <span className="font-bold text-slate-850 font-mono">₹{(item.product.price * item.quantity).toFixed(2)}</span>
                        
                        <div className="flex items-center space-x-1.5 mt-2 justify-end">
                          <button
                            onClick={() => updateProductQty(item.product.id, -1)}
                            className="p-1 hover:bg-slate-100 text-slate-400 hover:text-slate-700 rounded transition-colors cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-semibold font-mono text-slate-700 text-[11px]">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateProductQty(item.product.id, 1)}
                            className="p-1 hover:bg-slate-100 text-slate-400 hover:text-slate-700 rounded transition-colors cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* UPSM SMART ORDER VALUE TARGET GAUGES */}
                <div className="bg-slate-50 border border-slate-150 p-4 rounded-xl space-y-2.5">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] bg-indigo-50 text-indigo-700 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider block w-max mb-1">
                        Average Order Goal
                      </span>
                      <h5 className="font-bold text-xs text-slate-805">AOV Optimization Guard</h5>
                    </div>
                    <span className="font-mono text-xs font-semibold text-slate-500">
                      Goal: ₹12,000+
                    </span>
                  </div>

                  {/* Dynamic Progress indicator */}
                  <div>
                    <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-500 ${
                          subtotal >= 12000 ? "bg-emerald-500" : "bg-indigo-500 animate-pulse"
                        }`} 
                        style={{ width: `${Math.min((subtotal / 12000) * 100, 100)}%` }}
                      ></div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-500 mt-1.5">
                      {subtotal >= 12000 ? (
                        <span className="text-emerald-700 font-semibold flex items-center space-x-1">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-600" />
                          <span>Goal Reached! Free B2B freight shipping applied.</span>
                        </span>
                      ) : (
                        <span>₹{(12000 - subtotal).toFixed(2)} more to reach free shipping target!</span>
                      )}
                    </div>
                  </div>

                  {/* Show upsell card shortcut in cart if not added */}
                  {!containsUpsellItem && recommendation && (
                    <button
                      onClick={handleToggleUpsell}
                      className="w-full bg-white/85 hover:bg-white text-indigo-700 font-sans p-2.5 rounded-lg border border-dashed border-indigo-200/80 hover:border-indigo-300 text-[11px] font-semibold text-left transition-all flex items-center justify-between group cursor-pointer"
                    >
                      <div className="flex items-center space-x-1.5 min-w-0">
                        <TrendingUp className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                        <span className="truncate">Add {recommendation.upsellRecommendation.name} (+₹{recommendation.upsellRecommendation.price})</span>
                      </div>
                      <ChevronRight className="w-3 h-3 text-indigo-400 group-hover:translate-x-0.5 transition-transform shrink-0" />
                    </button>
                  )}
                </div>

                {/* Invoice Totals */}
                <div className="space-y-1.5 pt-3 border-t border-slate-100 text-xs text-slate-600">
                  <div className="flex items-center justify-between">
                    <span>Clean Products Subtotal</span>
                    <span className="font-mono text-slate-800 font-semibold">₹{subtotal.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span>B2B Freight Cargo Shipping</span>
                    <span className="font-mono text-slate-800 font-semibold">
                      {shippingCost === 0 ? "FREE" : `₹${shippingCost.toFixed(2)}`}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-slate-900 font-semibold text-sm">
                    <span>Total Bid Amount</span>
                    <span className="font-mono text-emerald-700 text-base font-bold">₹{totalCost.toFixed(2)}</span>
                  </div>
                </div>

                {/* Primary Button */}
                <button
                  onClick={() => setShowCheckoutModal(true)}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-sans py-3 px-4 rounded-xl font-bold text-sm transition-all focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 shadow-sm cursor-pointer hover:shadow flex items-center justify-center space-x-2.5 active:scale-[0.98] select-none"
                >
                  <FileText className="w-4 h-4 fill-emerald-100 stroke-emerald-50 text-white" />
                  <span>Generate B2B Invoice Proposal</span>
                </button>

                <p className="text-[10px] text-center text-slate-400 font-mono">
                  Guaranteed safe B2B fulfillment advisor.
                </p>

              </div>
            )}
          </div>

        </div>

      </main>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 py-10 px-6 mt-16 font-sans">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 text-xs">
          <div>
            <div className="flex items-center space-x-2 text-white font-bold text-sm mb-3">
              <Sparkles className="w-4 h-4 text-emerald-400 fill-emerald-300" />
              <span>Sparkle Hygiene Co. (Prototype Workflow)</span>
            </div>
            <p className="max-w-md leading-relaxed text-slate-450">
              Assisting operations directors in configuring perfect chemical dilution ratios, regulatory EPA disinfections, and accessory upselling matrices. Uses client-local state preservation combined with live Gemini API microlearning interfaces to boost average transaction value metrics.
            </p>
          </div>

          <div className="md:text-right space-y-2">
            <p className="text-slate-300"><strong>Python Script Details:</strong></p>
            <p className="text-slate-500 max-w-sm md:ml-auto leading-relaxed">
              Matching relies on beginner-friendly Python dictionaries loaded locally as <code className="bg-slate-800/80 text-teal-400 px-1 py-0.5 rounded text-[11px] font-mono">recommendation_assistant.py</code>. Code files can be viewed and copied in the tab above.
            </p>
          </div>
        </div>
      </footer>

      {/* POPUP PROPOSAL MODAL */}
      {showCheckoutModal && (
        <div className="fixed inset-0 bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl w-full max-w-lg border border-slate-200 shadow-2xl relative overflow-hidden animate-scale-up p-6 md:p-8">
            
            {checkoutSuccess ? (
              <div className="py-8 flex flex-col items-center justify-center space-y-4 text-center">
                <div className="p-4 bg-emerald-50 rounded-full text-emerald-600 animate-bounce">
                  <CheckCircle2 className="w-12 h-12 stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 font-display">B2B Invoice Proposal Saved!</h3>
                  <p className="text-slate-500 text-xs max-w-xs leading-relaxed mt-2">
                    Sparkle Hygiene Co. order generated. Standard pack & auxiliary upselling bundles are locked. 
                    Calculations outputted to local warehouse buffers.
                  </p>
                </div>

                <div className="bg-slate-50 w-full p-4 border border-dashed border-slate-250 rounded-xl font-mono text-[11px] text-slate-600 text-left space-y-2 select-all">
                  <p className="text-indigo-700 font-bold">📄 ORDER RECORD METRICS:</p>
                  <p>Order Total: ₹{totalCost.toFixed(2)}</p>
                  {containsUpsellItem ? (
                    <p className="text-emerald-700 font-bold">✓ Included AOV Upsell Accessory Bundle (Unlocked Target Freight)</p>
                  ) : (
                    <p className="text-amber-700">✗ No Upsell accessories added to invoice</p>
                  )}
                  <p>Status: Dispatched to Terminal (Offline Queue)</p>
                </div>
                
                <p className="text-[10px] text-slate-400 animate-pulse">This window will close automatically shortly...</p>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 font-display">Review B2B Invoice Proposal</h3>
                    <p className="text-[11px] text-slate-400">Please verify product mappings to confirm EPA safety compliance.</p>
                  </div>
                  <button 
                    onClick={() => setShowCheckoutModal(false)}
                    className="p-1.5 text-slate-400 hover:text-slate-650 hover:bg-slate-100 rounded-lg cursor-pointer transition-colors"
                  >
                    ×
                  </button>
                </div>

                <div className="space-y-3 max-h-[180px] overflow-y-auto font-sans pr-1">
                  {cart.map((item, id) => (
                    <div key={id} className="flex justify-between items-center text-xs text-slate-800 border-b border-slate-100/60 pb-2">
                       <div className="pr-3">
                        <span className="font-semibold block line-clamp-1">{item.product.name}</span>
                        <span className="text-[10px] text-slate-400">{item.product.category}</span>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-bold text-slate-900 font-mono">₹{(item.product.price * item.quantity).toFixed(2)}</span>
                        <span className="text-[10px] text-slate-400 block font-mono">Q: {item.quantity}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Order Summary Recap Cards */}
                <div className="bg-emerald-50/50 border border-emerald-100 p-4 rounded-xl space-y-2.5">
                  <div className="flex justify-between text-xs text-emerald-950 font-semibold">
                    <span>Invoice Bid Value</span>
                    <span className="font-mono text-emerald-800 font-bold">₹{subtotal.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between text-xs text-emerald-950">
                    <span>Freight Logistics Cargo</span>
                    <span className="font-mono font-semibold">{shippingCost === 0 ? "FREE" : `₹${shippingCost.toFixed(2)}`}</span>
                  </div>

                  <div className="border-t border-emerald-200/50 pt-2.5 flex justify-between text-sm text-emerald-950 font-bold">
                    <span>Grand Total Due</span>
                    <span className="font-mono text-emerald-900 text-base font-extrabold">₹{totalCost.toFixed(2)}</span>
                  </div>
                  
                  {containsUpsellItem ? (
                    <div className="text-[10.5px] text-emerald-800 bg-emerald-100/50 p-2 rounded-lg flex items-center space-x-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span><strong>AOV Target Met:</strong> Included recommended accessories bundle!</span>
                    </div>
                  ) : (
                    <div className="text-[10.5px] text-slate-600 bg-amber-50 p-2 rounded-lg flex items-center space-x-1.5 border border-amber-200/40">
                      <Info className="w-3.5 h-3.5 text-amber-600 shrink-0" strokeWidth={2.5} />
                      <span>AOV optimization target is missing. Add accessories for cargo discounts.</span>
                    </div>
                  )}
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => setShowCheckoutModal(false)}
                    className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-2.5 rounded-xl text-xs transition-colors cursor-pointer text-center"
                  >
                    Cancel Draft
                  </button>
                  <button
                    onClick={handleCheckoutSubmit}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-2.5 rounded-xl text-xs transition-all shadow-xs shrink-0 cursor-pointer text-center flex items-center justify-center space-x-2"
                  >
                    <span>Authorize Quote Contract</span>
                  </button>
                </div>

              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
