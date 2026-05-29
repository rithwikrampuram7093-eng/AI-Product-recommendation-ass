import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const PORT = 3000;

// Initialize Gemini safely with lazy setup and fallback checks
let aiInstance: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiInstance) {
    const key = process.env.GEMINI_API_KEY;
    if (key) {
      aiInstance = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    } else {
      console.warn("GEMINI_API_KEY environment variable is not defined. The app will run in offline dictionary-fallback mode.");
    }
  }
  return aiInstance;
}

// Built-in rule-based dictionary values matching recommendation_assistant.py
const PREDEFINED_DATABASE: Record<string, any> = {
  "hotel housekeeping": {
    categoryName: "Hotel Housekeeping",
    needDescription: "Luxury guest experience, streak-free pristine shine, and calming ambient fragrances.",
    products: [
      { id: "H1", name: "Luxe Lavender Multi-Surface Cleaner (Bulk 5L)", price: 3600.00, category: "General Sanitizer" },
      { id: "H2", name: "Crystal Clear Premium Glass & Mirror Spray (Carton of 6)", price: 2600.00, category: "Glass Care" },
      { id: "H3", name: "Royal Satin Wood Polish & Conditioner (750ml)", price: 1440.00, category: "Furniture Care" },
      { id: "H4", name: "Fresh Linen Eco Odor Eliminator Spray (Carton of 12)", price: 4000.00, category: "Odour Control" }
    ],
    upsellRecommendation: {
      name: "Heavy-Duty Microfiber Buffing Cloths & Premium Trigger Spray Bottles Pack",
      price: 2400.00,
      benefit: "Enables staff to easily prep, dilute, and apply conditioners, reducing wasted chemical product by 15%."
    }
  },
  "school cleaning": {
    categoryName: "School Cleaning",
    needDescription: "Child-safe, non-toxic, allergen-free cleanliness with maximum germ-killing action.",
    products: [
      { id: "S1", name: "SafeT-Wash Non-Toxic Neutral Multi-Surface Cleaner (10L)", price: 5440.00, category: "Kid-Safe Cleaner" },
      { id: "S2", name: "ZeroGerm Eco Disinfecting Floor Wash (Bulk 20L)", price: 7600.00, category: "Floor Disinfectant" },
      { id: "S3", name: "GreenClean Biodegradable Hand Foam Refills (Pack of 4)", price: 4400.00, category: "Hand Hygiene" },
      { id: "S4", name: "Graffiti & Gum Scraper Spray (Plant-Based - 500ml)", price: 1240.00, category: "Specialty Cleaning" }
    ],
    upsellRecommendation: {
      name: "Wall-Mounted Automatic Foam Dispenser Stations Pack (Set of 4)",
      price: 9600.00,
      benefit: "Standardizes child hygiene, stops chemical over-dispensing, and improves sanitary conditions in dining areas."
    }
  },
  "hospital hygiene": {
    categoryName: "Hospital Hygiene",
    needDescription: "Medical-grade critical disinfection, pathogen control, and strict sanitary conformity.",
    products: [
      { id: "M1", name: "MedShield Virucidal Hospital Disinfectant Concentrate (10L)", price: 8800.00, category: "Virucidal Disinfectant" },
      { id: "M2", name: "MediWipe EPA-Approved Disinfecting Alcohol Wipes (Tub of 200)", price: 1960.00, category: "Surface Wipes" },
      { id: "M3", name: "SterilGel 75% Alcohol Hand Sanitizer Gel (Carton of 12 x 500ml)", price: 6400.00, category: "Sanitization" },
      { id: "M4", name: "BioWash Heavy Duty Floor & Grout Sanitizer (5L)", price: 3360.00, category: "Floor Care" }
    ],
    upsellRecommendation: {
      name: "Medical Grade Nitrile Gloves (Box of 1000) & Spill Cleanup Solidifier Kit",
      price: 5200.00,
      benefit: "Guarantees full occupational safety compliance, limits cross-contamination risk, and handles biohazards rapidly."
    }
  },
  "office cleaning": {
    categoryName: "Office Cleaning",
    needDescription: "High-efficiency, screen-safe, and dust-repellent cleaning optimized for offices and computer workspaces.",
    products: [
      { id: "O1", name: "PureDesk Anti-Static Keyboard & Screen Gentle Spray (750ml)", price: 1000.00, category: "Tech Safety" },
      { id: "O2", name: "DustShield Micro-Residue Furniture Spray (Carton of 6)", price: 2240.00, category: "Dust Control" },
      { id: "O3", name: "BriteLoo Concentrated Washroom Sanitizer (10L)", price: 3920.00, category: "Washroom Care" },
      { id: "O4", name: "EcoFresh Bulk Hand Soap Refill (Forest Scent - 5L)", price: 1760.00, category: "Hand Hygiene" }
    ],
    upsellRecommendation: {
      name: "Ultra-Fine Dust Microfiber Duster & Ergonomic Handle Extension Pole",
      price: 2760.00,
      benefit: "Locks in airborne allergens during office hours, protecting sensitive electronics and reducing employee dust allergy complaints."
    }
  }
};

async function startServer() {
  const app = express();
  app.use(express.json());

  // 1. API: Get predefined categories structure
  app.get("/api/categories", (req, res) => {
    res.json(PREDEFINED_DATABASE);
  });

  // 2. API: Recommend cleaning products (AI-driven with offline fallback dictionary lookup)
  app.post("/api/recommend", async (req, res) => {
    const { query } = req.body;
    if (!query || typeof query !== "string") {
      return res.status(400).json({ error: "Invalid requirement text provided." });
    }

    const queryLower = query.toLowerCase().trim();

    // Perform beginner-friendly category matching first to see if we can do a rapid exact database match
    let exactKey = "";
    if (queryLower.includes("hotel") || queryLower.includes("housekeeping") || queryLower.includes("guest") || queryLower.includes("hospitality") || queryLower.includes("resort") || queryLower.includes("room")) {
      exactKey = "hotel housekeeping";
    } else if (queryLower.includes("school") || queryLower.includes("class") || queryLower.includes("child") || queryLower.includes("university") || queryLower.includes("college") || queryLower.includes("kid")) {
      exactKey = "school cleaning";
    } else if (queryLower.includes("hospital") || queryLower.includes("hygiene") || queryLower.includes("medical") || queryLower.includes("clinic") || queryLower.includes("dentist") || queryLower.includes("patient")) {
      exactKey = "hospital hygiene";
    } else if (queryLower.includes("office") || queryLower.includes("corporate") || queryLower.includes("desk") || queryLower.includes("workplace") || queryLower.includes("building")) {
      exactKey = "office cleaning";
    }

    // Try live Gemini API for custom analysis if an API key is present
    const ai = getGeminiClient();
    if (ai && !exactKey) {
      try {
        console.log(`Analyzing custom industry query with Gemini: "${query}"`);
        const response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: `You are Sparkle Hygiene Co.'s expert bulk B2B Clean-Sanitation AI Assistant. 
Analyze the customer's facility requirement: "${query}".
Suggest a matching specialized category name, target facility explanation, 4 specific heavy-duty cleaning products suited for this requirement, and 1 higher-value accessory upsell item that increases their operational efficiency AND order value.
Each product should have a logical, clean description, a realistic bulk wholesale price in Indian Rupees (INR) represented as a standard number (often in the range of ₹1,000 to ₹12,000 depending on volume), and its category subclass.
Return the recommendation structured precisely inside the requested JSON schema with all values in Indian Rupees (INR).`,
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                categoryName: {
                  type: Type.STRING,
                  description: "A short professional name of the specialized sanitization category (e.g., 'Spa & Wellness Sanctuary', 'Industrial Cleanroom Hygiene').",
                },
                needDescription: {
                  type: Type.STRING,
                  description: "A summary of the core sanitation and chemical demands for this specific facility.",
                },
                products: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING, description: "A unique code (e.g., 'C1', 'C2')." },
                      name: { type: Type.STRING, description: "A highly descriptive, professional cleaning product title (include package volumes like 10L, Bulk, or Pack of 12)." },
                      price: { type: Type.NUMBER, description: "Realistic wholesale bulk B2B price in Indian Rupees (INR)." },
                      category: { type: Type.STRING, description: "Cleaning category class." }
                    },
                    required: ["id", "name", "price", "category"]
                  },
                  description: "Precisely 4 premium products."
                },
                upsellRecommendation: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING, description: "A highly premium hardware, accessory, or bundle that dramatically optimizes standard application of the items above (e.g., Automatic Dispenser kit, Electrostatic Sprayer, High-Density microfiber bundle)." },
                    price: { type: Type.NUMBER, description: "Premium accessory bulk wholesale price in Indian Rupees (INR)." },
                    benefit: { type: Type.STRING, description: "How this upsell adds incredible convenience, saves labor costs, limits chemical waste, and increases safety." }
                  },
                  required: ["name", "price", "benefit"]
                }
              },
              required: ["categoryName", "needDescription", "products", "upsellRecommendation"]
            }
          }
        });

        const textOutput = response.text;
        if (textOutput) {
          const result = JSON.parse(textOutput.trim());
          return res.json({
            success: true,
            source: "Gemini AI Custom Intelligence",
            data: result
          });
        }
      } catch (gemError) {
        console.error("Gemini suggestion failed:", gemError);
        // Fallback to offline rule matching if Gemini failed
      }
    }

    // Default Fallback mapping (either exact matching or general office default fallback)
    const activeKey = exactKey || "office cleaning";
    const sourceLabel = exactKey ? "Rule-Based Dictionary Match" : "Default General Office (Fallback)";
    
    return res.json({
      success: true,
      source: sourceLabel,
      data: PREDEFINED_DATABASE[activeKey]
    });
  });

  // 3. Mount Vite middleware for asset bundling during development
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

  // Use app.listen
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server successfully started on http://localhost:${PORT}`);
  });
}

startServer();
