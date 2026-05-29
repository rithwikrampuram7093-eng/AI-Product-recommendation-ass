import React, { useState } from "react";
import { Terminal, Copy, Check, Play, BookOpen, AlertCircle, RefreshCw } from "lucide-react";

interface PythonPlaygroundProps {
  currentCategory?: string;
}

// Raw Python code string for syntax-colored display
const PYTHON_CODE_STRING = `# AI Product Recommendation Assistant (Prototype)
# Perfect for help with: Hotel Housekeeping, School Cleaning, Hospital Hygiene, or Office Cleaning.
# Written as a beginner-friendly Python script using a simple dictionary to map needs to products.

# 1. Define our database of needs, products, prices (in Indian Rupees - ₹), and high-value upsell recommendations.
CLEANING_PRODUCTS_DB = {
    "hotel housekeeping": {
        "need_description": "Luxury guest experience, streak-free shine, and soothing ambient fragrances.",
        "products": [
            {"id": "H1", "name": "Luxe Lavender Multi-Surface Cleaner (Bulk 5L)", "price": 3600.00, "category": "General Sanitizer"},
            {"id": "H2", "name": "Crystal Clear Premium Glass & Mirror Spray (Carton of 6)", "price": 2600.00, "category": "Glass Care"},
            {"id": "H3", "name": "Royal Satin Wood Polish & Conditioner (750ml)", "price": 1440.00, "category": "Furniture Care"},
            {"id": "H4", "name": "Fresh Linen Eco Odor Eliminator Spray (Carton of 12)", "price": 4000.00, "category": "Odour Control"}
        ],
        "upsell_recommendation": {
            "name": "Heavy-Duty Microfiber Buffing Cloths & Premium Trigger Spray Bottles Pack",
            "price": 2400.00,
            "benefit": "Enables staff to easily prep, dilute, and apply conditioners, reducing wasted chemical product by 15%."
        }
    },
    "school cleaning": {
        "need_description": "Child-safe, non-toxic, allergen-free cleanliness with maximum germ-killing action.",
        "products": [
            {"id": "S1", "name": "SafeT-Wash Non-Toxic Neutral Multi-Surface Cleaner (10L)", "price": 5440.00, "category": "Kid-Safe Cleaner"},
            {"id": "S2", "name": "ZeroGerm Eco Disinfecting Floor Wash (Bulk 20L)", "price": 7600.00, "category": "Floor Disinfectant"},
            {"id": "S3", "name": "GreenClean Biodegradable Hand Foam Refills (Pack of 4)", "price": 4400.00, "category": "Hand Hygiene"},
            {"id": "S4", "name": "Graffiti & Gum Scraper Spray (Plant-Based - 500ml)", "price": 1240.00, "category": "Specialty Cleaning"}
        ],
        "upsell_recommendation": {
            "name": "Wall-Mounted Automatic Foam Dispenser Stations Pack (Set of 4)",
            "price": 9600.00,
            "benefit": "Standardizes child hygiene, stops chemical over-dispensing, and improves sanitary conditions in dining areas."
        }
    },
    "hospital hygiene": {
        "need_description": "Medical-grade critical disinfection, pathogen control, and strict sanitary conformity.",
        "products": [
            {"id": "M1", "name": "MedShield Virucidal Hospital Disinfectant Concentrate (10L)", "price": 8800.00, "category": "Virucidal Disinfectant"},
            {"id": "M2", "name": "MediWipe EPA-Approved Disinfecting Alcohol Wipes (Tub of 200)", "price": 1960.00, "category": "Surface Wipes"},
            {"id": "M3", "name": "SterilGel 75% Alcohol Hand Sanitizer Gel (Carton of 12 x 500ml)", "price": 6400.00, "category": "Sanitization"},
            {"id": "M4", "name": "BioWash Heavy Duty Floor & Grout Sanitizer (5L)", "price": 3360.00, "category": "Floor Care"}
        ],
        "upsell_recommendation": {
            "name": "Medical Grade Nitrile Gloves (Box of 1000) & Spill Cleanup Solidifier Kit",
            "price": 5200.00,
            "benefit": "Guarantees full occupational safety compliance, limits cross-contamination risk, and handles biohazards rapidly."
        }
    },
    "office cleaning": {
        "need_description": "High-efficiency, screen-safe, and dust-repellent cleaning optimized for workspaces.",
        "products": [
            {"id": "O1", "name": "PureDesk Anti-Static Keyboard & Screen Gentle Spray (750ml)", "price": 1000.00, "category": "Tech Safety"},
            {"id": "O2", "name": "DustShield Micro-Residue Furniture Spray (Carton of 6)", "price": 2240.00, "category": "Dust Control"},
            {"id": "O3", "name": "BriteLoo Concentrated Washroom Sanitizer (10L)", "price": 3920.00, "category": "Washroom Care"},
            {"id": "O4", "name": "EcoFresh Bulk Hand Soap Refill (Forest Scent - 5L)", "price": 1760.00, "category": "Hand Hygiene"}
        ],
        "upsell_recommendation": {
            "name": "Ultra-Fine Dust Microfiber Duster & Ergonomic Handle Extension Pole",
            "price": 2760.00,
            "benefit": "Locks in airborne allergens during office hours, protecting sensitive electronics and reducing employee dust allergy complaints."
        }
    }
}

def search_requirement(user_query):
    query_clean = user_query.strip().lower()
    
    # Check for keywords matching (Beginner friendly dictionary logic)
    if "hotel" in query_clean or "housekeeping" in query_clean or "guest" in query_clean:
        return "hotel housekeeping"
    elif "school" in query_clean or "class" in query_clean or "child" in query_clean:
        return "school cleaning"
    elif "hospital" in query_clean or "hygiene" in query_clean or "medical" in query_clean:
        return "hospital hygiene"
    elif "office" in query_clean or "corporate" in query_clean or "desk" in query_clean:
        return "office cleaning"
    else:
        return None

# [The recommendation script runs this lookup and outputs the calculated averages...]`;

// Helper objects mimicking the Python DB dictionary for frontend terminal simulation execution
const SIMULATED_DB: Record<string, any> = {
  "hotel housekeeping": {
    desc: "Luxury guest experience, streak-free shine, and soothing ambient fragrances.",
    products: [
      { id: "H1", name: "Luxe Lavender Multi-Surface Cleaner (Bulk 5L)", price: 3600.00 },
      { id: "H2", name: "Crystal Clear Premium Glass & Mirror Spray (Carton of 6)", price: 2600.00 },
      { id: "H3", name: "Royal Satin Wood Polish & Conditioner (750ml)", price: 1440.00 },
      { id: "H4", name: "Fresh Linen Eco Odor Eliminator Spray (Carton of 12)", price: 4000.00 }
    ],
    upsell: {
      name: "Heavy-Duty Microfiber Buffing Cloths & Premium Trigger Spray Bottles Pack",
      price: 2400.00,
      benefit: "Enables staff to easily prep, dilute, and apply conditioners, reducing wasted product by 15%."
    }
  },
  "school cleaning": {
    desc: "Child-safe, non-toxic, allergen-free cleanliness with maximum germ-killing action.",
    products: [
      { id: "S1", name: "SafeT-Wash Non-Toxic Neutral Multi-Surface Cleaner (10L)", price: 5440.00 },
      { id: "S2", name: "ZeroGerm Eco Disinfecting Floor Wash (Bulk 20L)", price: 7600.00 },
      { id: "S3", name: "GreenClean Biodegradable Hand Foam Refills (Pack of 4)", price: 4400.00 },
      { id: "S4", name: "Graffiti & Gum Scraper Spray (Plant-Based - 500ml)", price: 1240.00 }
    ],
    upsell: {
      name: "Wall-Mounted Automatic Foam Dispenser Stations Pack (Set of 4)",
      price: 9600.00,
      benefit: "Standardizes child hygiene, stops chemical over-dispensing, and improves sanitary conditions in dining areas."
    }
  },
  "hospital hygiene": {
    desc: "Medical-grade critical disinfection, pathogen control, and strict sanitary conformity.",
    products: [
      { id: "M1", name: "MedShield Virucidal Hospital Disinfectant Concentrate (10L)", price: 8800.00 },
      { id: "M2", name: "MediWipe EPA-Approved Disinfecting Alcohol Wipes (Tub of 200)", price: 1960.00 },
      { id: "M3", name: "SterilGel 75% Alcohol Hand Sanitizer Gel (Carton of 12 x 500ml)", price: 6400.00 },
      { id: "M4", name: "BioWash Heavy Duty Floor & Grout Sanitizer (5L)", price: 3360.00 }
    ],
    upsell: {
      name: "Medical Grade Nitrile Gloves (Box of 1000) & Spill Cleanup Solidifier Kit",
      price: 5200.00,
      benefit: "Guarantees full occupational safety compliance, limits cross-contamination risk, and handles biohazards rapidly."
    }
  },
  "office cleaning": {
    desc: "High-efficiency, screen-safe, and dust-repellent cleaning optimized for workspaces.",
    products: [
      { id: "O1", name: "PureDesk Anti-Static Keyboard & Screen Gentle Spray (750ml)", price: 1000.00 },
      { id: "O2", name: "DustShield Micro-Residue Furniture Spray (Carton of 6)", price: 2240.00 },
      { id: "O3", name: "BriteLoo Concentrated Washroom Sanitizer (10L)", price: 3920.00 },
      { id: "O4", name: "EcoFresh Bulk Hand Soap Refill (Forest Scent - 5L)", price: 1760.00 }
    ],
    upsell: {
      name: "Ultra-Fine Dust Microfiber Duster & Ergonomic Handle Extension Pole",
      price: 2760.00,
      benefit: "Locks in airborne allergens during office hours, protecting sensitive electronics and reducing dust allergy complaints."
    }
  }
};

export default function PythonPlayground({ currentCategory = "hotel housekeeping" }: PythonPlaygroundProps) {
  const [copied, setCopied] = useState(false);
  const [terminalInput, setTerminalInput] = useState("");
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "Python 3.10.4 (default, May 29 2026)",
    "Type 'help' or 'source' for details. Sparkle Hygiene Co. Script loaded.",
    "Ready to execute recommendation_assistant.py",
    "Enter a requirement to simulate dictionary mapping lookup..."
  ]);
  const [running, setRunning] = useState(false);
  const [activeTab, setActiveTab] = useState<"code" | "playground">("playground");
  
  // Script state simulation
  const [simStep, setSimStep] = useState<"input" | "upsell" | "done">("input");
  const [simMatchedCategory, setSimMatchedCategory] = useState<string | null>(null);

  const handleCopy = () => {
    navigator.clipboard.writeText(PYTHON_CODE_STRING);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTerminalInputSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (running || !terminalInput.trim()) return;

    const query = terminalInput.trim();
    setTerminalInput("");
    setTerminalLogs(prev => [...prev, `\n$ python recommendation_assistant.py`, `Enter your cleaning requirement: ${query}`]);
    setRunning(true);

    setTimeout(() => {
      const qClean = query.toLowerCase();
      let matched: string | null = null;
      
      if (qClean.includes("hotel") || qClean.includes("housekeeping") || qClean.includes("guest") || qClean.includes("hospitality")) {
        matched = "hotel housekeeping";
      } else if (qClean.includes("school") || qClean.includes("class") || qClean.includes("child") || qClean.includes("educat")) {
        matched = "school cleaning";
      } else if (qClean.includes("hospital") || qClean.includes("hygiene") || qClean.includes("medical") || qClean.includes("clinic") || qClean.includes("doctor")) {
        matched = "hospital hygiene";
      } else if (qClean.includes("office") || qClean.includes("corporate") || qClean.includes("desk") || qClean.includes("workplace") || qClean.includes("business")) {
        matched = "office cleaning";
      }

      const logs: string[] = [
        "[AI Assistant] Processing your requirements against our catalog..."
      ];

      if (matched) {
        const item = SIMULATED_DB[matched];
        let subtotal = 0;
        item.products.forEach((p: any) => subtotal += p.price);

        logs.push(
          `\nMATCH FOUND: "${matched.toUpperCase()}"`,
          `Target Focus: ${item.desc}`,
          `----------------------------------------------------------------------`,
          `RECOMMENDED PRODUCT LIST:`,
          ...item.products.map((p: any, i: number) => `  ${i+1}. [${p.id}] ${p.name} - ₹${p.price.toFixed(2)}`),
          `Subtotal for standard pack: ₹${subtotal.toFixed(2)}`,
          `----------------------------------------------------------------------`,
          `💡 SMART ORDER OPTIMIZATION (Boost Efficiency & Safety):`,
          `  Suggested Add-on: ${item.upsell.name}`,
          `  Price: ₹${item.upsell.price.toFixed(2)}`,
          `  Benefit: ${item.upsell.benefit}`,
          `----------------------------------------------------------------------`,
          `>> Would you like to include the suggested add-on for ₹${item.upsell.price.toFixed(2)}? (Type: Y / N)`
        );

        setSimMatchedCategory(matched);
        setSimStep("upsell");
      } else {
        logs.push(
          `\n🛑 Custom Requirement Deep-Search:`,
          `Your query didn't match a direct industry category.`,
          `We recommend checking out our 'Multi-Surface Cleaner' and 'Microfiber Packs' as universal starting points,`,
          `or run our online React interface where our live full-scale Gemini AI creates custom tailored guides!`
        );
        setSimStep("input");
      }

      setTerminalLogs(prev => [...prev, ...logs]);
      setRunning(false);
    }, 800);
  };

  const handleUpsellChoice = (choice: "y" | "n") => {
    if (!simMatchedCategory) return;
    const item = SIMULATED_DB[simMatchedCategory];
    let subtotal = 0;
    item.products.forEach((p: any) => subtotal += p.price);
    
    const choiceLetter = choice.toUpperCase();
    const isY = choice === "y";
    const finalTotal = isY ? subtotal + item.upsell.price : subtotal;

    const endLogs = [
      `>> Choose: ${choiceLetter}`,
      isY ? `\n✅ Added! New Total Order Value: ₹${finalTotal.toFixed(2)}` : `\nOrder kept with standard items. Total Order Value: ₹${finalTotal.toFixed(2)}`,
      isY ? `Excellent choice. This accessory maximizes the efficiency of your products!` : `Standard pack kept.`,
      `\nThank you for choosing Sparkle Hygiene Co.! Your facility will shine.`,
      `======================================================================`,
      `Ready for next simulation. Enter a requirement to start again.`
    ];

    setTerminalLogs(prev => [...prev, ...endLogs]);
    setSimStep("input");
    setSimMatchedCategory(null);
  };

  const clearTerminal = () => {
    setTerminalLogs([
      "Terminal logs cleared. Sparkle Hygiene Co. Script rebooted.",
      "Enter a cleaning requirement (e.g., 'hotel suite' or 'school washroom') to test dictionary mapping..."
    ]);
    setSimStep("input");
    setSimMatchedCategory(null);
  };

  return (
    <div className="border border-slate-200 rounded-2xl bg-white shadow-sm overflow-hidden" id="python-playground-container">
      {/* Header Tabs */}
      <div className="flex border-b border-slate-100 bg-slate-50 items-center justify-between px-6 py-4">
        <div className="flex items-center space-x-3">
          <CommandLineIcon className="w-5 h-5 text-emerald-600" />
          <h2 className="text-base font-semibold text-slate-800 font-sans">Beginner Python Script & Playground</h2>
        </div>

        <div className="flex items-center space-x-1 bg-slate-250 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab("playground")}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all flex items-center space-x-1.5 ${
              activeTab === "playground" ? "bg-white text-slate-800 shadow-xs" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <Play className="w-3.5 h-3.5 text-emerald-500" />
            <span>Interactive Terminal Simulator</span>
          </button>
          <button
            onClick={() => setActiveTab("code")}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all flex items-center space-x-1.5 ${
              activeTab === "code" ? "bg-white text-slate-800 shadow-xs" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 text-blue-500" />
            <span>View Python Code</span>
          </button>
        </div>
      </div>

      {/* Tab Contents */}
      {activeTab === "code" ? (
        <div className="relative">
          {/* Copy float */}
          <div className="absolute right-4 top-4 z-10">
            <button
              onClick={handleCopy}
              className="flex items-center space-x-1.5 bg-slate-900 border border-slate-700 hover:bg-slate-800 text-slate-250 px-3 py-1 rounded-md text-xs font-mono transition-all font-medium py-1.5 cursor-pointer shadow-md"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
              <span>{copied ? "Copied!" : "Copy Python File"}</span>
            </button>
          </div>

          <div className="bg-slate-950 p-6 overflow-auto max-h-[480px] font-mono text-xs text-slate-300 leading-relaxed rounded-b-2xl select-all">
            <pre className="whitespace-pre">{PYTHON_CODE_STRING}</pre>
          </div>

          <div className="bg-slate-50 border-t border-slate-100 p-4 flex items-start space-x-3 text-xs text-slate-600">
            <AlertCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <p>
              <strong>Beginner friendly dict lookup explained:</strong> The python script lives right in root folder as <code className="bg-slate-150 px-1 py-0.5 rounded text-indigo-700">recommendation_assistant.py</code>. It uses raw keyword conditional matching loops mapped directly into high-fidelity dictionary structures ensuring 100% offline predictability and speedy terminal operations.
            </p>
          </div>
        </div>
      ) : (
        <div className="bg-slate-950 p-6 flex flex-col font-mono text-xs text-emerald-400 leading-relaxed rounded-b-2xl">
          {/* Terminal Box */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-red-500 block"></span>
              <span className="w-3 h-3 rounded-full bg-yellow-500 block"></span>
              <span className="w-3 h-3 rounded-full bg-emerald-500 block"></span>
              <span className="text-[11px] text-slate-500 font-sans font-medium pl-2 select-none">Python Console Simulator</span>
            </div>
            <button
              onClick={clearTerminal}
              className="text-slate-500 hover:text-slate-350 cursor-pointer flex items-center space-x-1 text-[11px]"
              title="Reset Terminal"
            >
              <RefreshCw className="w-3 h-3" />
              <span className="font-sans font-medium">Reset Console</span>
            </button>
          </div>

          <div className="space-y-2 overflow-y-auto mb-4 max-h-[300px] h-[300px] font-mono pr-2 scrollbar-thin scrollbar-thumb-slate-800">
            {terminalLogs.map((log, index) => (
              <div key={index} className="whitespace-pre-wrap leading-relaxed text-slate-300">
                {log.startsWith("$") ? (
                  <span className="text-cyan-400">{log}</span>
                ) : log.includes("MATCH FOUND") || log.includes("Added") ? (
                  <span className="text-emerald-400">{log}</span>
                ) : log.includes("🛑") || log.includes("Error") ? (
                  <span className="text-rose-400">{log}</span>
                ) : (
                  <span>{log}</span>
                )}
              </div>
            ))}
            {running && (
              <div className="flex items-center space-x-1 text-slate-400">
                <span className="animate-pulse">Analyzing dictionary indexes...</span>
              </div>
            )}
          </div>

          {/* Simulated prompt input */}
          <div className="border-t border-slate-900 pt-4 mt-auto">
            {simStep === "input" ? (
              <form onSubmit={handleTerminalInputSubmit} className="flex items-center space-x-2 bg-slate-900/60 rounded-lg p-2.5 border border-slate-800/80 focus-within:border-emerald-600/50 transition-all">
                <span className="text-cyan-400 font-bold select-none">$ python lookup:</span>
                <input
                  type="text"
                  value={terminalInput}
                  onChange={(e) => setTerminalInput(e.target.value)}
                  placeholder="e.g. hotel room washroom / hospital / school / office desk..."
                  className="bg-transparent text-slate-100 flex-1 border-0 focus:outline-none placeholder-slate-600"
                  disabled={running}
                  autoComplete="off"
                />
                <button
                  type="submit"
                  disabled={running || !terminalInput.trim()}
                  className="bg-emerald-600/90 text-white font-sans px-3.5 py-1.5 rounded-md hover:bg-emerald-500 font-medium text-xs transition-colors shrink-0 cursor-pointer flex items-center space-x-1 disabled:opacity-50"
                >
                  <Play className="w-3 h-3 fill-white" />
                  <span>Run</span>
                </button>
              </form>
            ) : (
              <div className="bg-emerald-950/20 border border-emerald-900/50 p-4 rounded-xl flex flex-col md:flex-row items-center justify-between space-y-3 md:space-y-0">
                <div className="text-slate-200">
                  <p className="font-semibold text-emerald-400">Prompt: Add recommended Upsell item inside Terminal DB?</p>
                  <p className="text-[11px] text-slate-400 font-sans mt-0.5">Increases average basket size and ensures total facility support.</p>
                </div>
                <div className="flex items-center space-x-2.5 shrink-0">
                  <button
                    onClick={() => handleUpsellChoice("y")}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-sans px-4 py-1.5 rounded-lg font-semibold text-xs cursor-pointer transition-all active:scale-[0.98] px-5"
                  >
                    Yes (Y)
                  </button>
                  <button
                    onClick={() => handleUpsellChoice("n")}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-sans px-4 py-1.5 rounded-lg font-semibold text-xs cursor-pointer transition-all active:scale-[0.98] px-5"
                  >
                    No (N)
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

function CommandLineIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m10 10-2 2 2 2" />
      <line x1="14" x2="18" y1="14" y2="14" />
    </svg>
  );
}
