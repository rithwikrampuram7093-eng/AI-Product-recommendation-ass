# AI Product Recommendation Assistant (Prototype)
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

def display_welcome_banner():
    """Prints a beautiful title banner in the terminal."""
    print("=" * 70)
    print("      🌟 SPARKLE HYGIENE CO. - PRODUCT RECOMMENDATION ASSISTANT 🌟")
    print("======================================================================")
    print("  This assistant matches your cleaning requirements with high-quality")
    print("  formulations to keep your facility pristine and maximize safety.")
    print("=" * 70)

def search_requirement(user_query):
    """
    Searches the dictionary based on the user's requirements.
    Uses simple and friendly keywords matching to handle broad inputs.
    """
    query_clean = user_query.strip().lower()
    
    # Check for direct keyword matches (Beginner friendly matching logic)
    if "hotel" in query_clean or "housekeeping" in query_clean or "guest" in query_clean or "hospitality" in query_clean:
        return "hotel housekeeping"
    elif "school" in query_clean or "class" in query_clean or "child" in query_clean or "university" in query_clean:
        return "school cleaning"
    elif "hospital" in query_clean or "hygiene" in query_clean or "medical" in query_clean or "clinic" in query_clean or "doctor" in query_clean:
        return "hospital hygiene"
    elif "office" in query_clean or "corporate" in query_clean or "desk" in query_clean or "workplace" in query_clean:
        return "office cleaning"
    else:
        return None

def recommend_products():
    display_welcome_banner()
    
    # Display the standard pre-defined options for general guidance
    print("Standard industries we support:")
    print("  1. Hotel Housekeeping")
    print("  2. School Cleaning")
    print("  3. Hospital Hygiene")
    print("  4. Office Cleaning")
    print("-" * 70)
    
    # Get user requirement
    user_input = input("Enter your cleaning requirement (or mention your facility type): ")
    print("\n[AI Assistant] Processing your requirements against our catalog...")
    
    # Core lookup using dictionary matches
    category_key = search_requirement(user_input)
    
    if category_key:
        data = CLEANING_PRODUCTS_DB[category_key]
        print("\n" + "🌱 MATCH FOUND: " + category_key.upper() + " 🌱")
        print(f"Target Focus: {data['need_description']}")
        print("-" * 70)
        
        # Display main product recommendation list
        print("RECOMMENDED PRODUCT LIST:")
        total_value = 0.0
        for i, product in enumerate(data["products"], 1):
            print(f"  {i}. [{product['id']}] {product['name']} - ₹{product['price']:.2f}")
            total_value += product["price"]
            
        print(f"Subtotal for standard pack: ₹{total_value:.2f}")
        print("-" * 70)
        
        # Upsell/Value Add recommendation to increase average order value
        upsell = data["upsell_recommendation"]
        print("💡 SMART ORDER OPTIMIZATION (Boost Efficiency & Safety):")
        print(f"  Suggested Add-on: {upsell['name']}")
        print(f"  Price: ₹{upsell['price']:.2f}")
        print(f"  Benefit: {upsell['benefit']}")
        print("-" * 70)
        
        # Ask if they'd like to add the upsell item
        upsell_choice = input(f"Would you like to include the suggested add-on for ₹{upsell['price']:.2f}? (yes/no): ").strip().lower()
        
        if upsell_choice in ["yes", "y"]:
            total_value += upsell["price"]
            print(f"\n✅ Added! New Total Order Value: ₹{total_value:.2f}")
            print("Excellent choice. This accessory maximizes the efficiency of your products!")
        else:
            print(f"\nOrder kept with standard items. Total Order Value: ₹{total_value:.2f}")
            
        print("\nThank you for choosing Sparkle Hygiene Co.! Your facility will shine.")
    else:
        # Fallback response for unhandled facility requests
        print("\n🛑 Custom Requirement Deep-Search:")
        print("Your query didn't match a direct industry category.")
        print("We recommend checking out our 'Multi-Surface Cleaner' and 'Microfiber Packs' as universal starting points,")
        print("or run this prototype online where our full-scale Gemini AI creates custom tailored guides!")

if __name__ == "__main__":
    recommend_products()
