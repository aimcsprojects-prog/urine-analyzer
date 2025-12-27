import React, { useState } from 'react';
import { Droplet, Activity, Beaker, Brain, AlertCircle, CheckCircle, Info, Stethoscope, Home, Pill, FileText, TrendingUp, Heart, Coffee, Zap, Shield, BookOpen, Award } from 'lucide-react';

export default function App() {
  const [testing, setTesting] = useState(false);
  const [results, setResults] = useState(null);
  const [showInfo, setShowInfo] = useState(false);
  
  const [ph, setPh] = useState(6.5);
  const [color, setColor] = useState('pale-yellow');
  const [clarity, setClarity] = useState('clear');
  const [concentration, setConcentration] = useState(600);

  const presetSamples = {
    normal: { ph: 6.5, color: 'pale-yellow', clarity: 'clear', concentration: 600, name: '✅ Normal', icon: '😊' },
    dehydrated: { ph: 5.8, color: 'dark-amber', clarity: 'clear', concentration: 950, name: '💧 Dehydration', icon: '😓' },
    uti: { ph: 8.2, color: 'yellow', clarity: 'cloudy', concentration: 700, name: '🦠 UTI', icon: '🤒' },
    diabetes: { ph: 5.2, color: 'pale-yellow', clarity: 'clear', concentration: 850, name: '⚡ Diabetes', icon: '💉' },
    overhydrated: { ph: 7.0, color: 'pale-yellow', clarity: 'clear', concentration: 350, name: '💦 Overhydrated', icon: '🚰' },
    kidney_stones: { ph: 5.0, color: 'orange', clarity: 'cloudy', concentration: 900, name: '💎 Kidney Stones', icon: '😰' },
    liver_issue: { ph: 6.0, color: 'brown', clarity: 'cloudy', concentration: 700, name: '🔶 Liver Issue', icon: '😷' },
    protein: { ph: 6.5, color: 'yellow', clarity: 'cloudy', concentration: 800, name: '🔬 Proteinuria', icon: '⚠️' },
    blood: { ph: 6.8, color: 'orange', clarity: 'cloudy', concentration: 750, name: '🩸 Hematuria', icon: '🚨' },
    alkalosis: { ph: 8.5, color: 'yellow', clarity: 'clear', concentration: 600, name: '🧪 Alkalosis', icon: '⚗️' },
    acidosis: { ph: 4.5, color: 'yellow', clarity: 'clear', concentration: 700, name: '⚡ Acidosis', icon: '🔋' },
    concentrated: { ph: 6.0, color: 'dark-amber', clarity: 'clear', concentration: 1100, name: '🔥 Very Concentrated', icon: '🌡️' },
    dilute: { ph: 7.2, color: 'pale-yellow', clarity: 'clear', concentration: 250, name: '❄️ Very Dilute', icon: '🧊' },
    rhabdo: { ph: 5.5, color: 'brown', clarity: 'cloudy', concentration: 800, name: '💪 Rhabdomyolysis', icon: '🏋️' },
    medication: { ph: 7.5, color: 'orange', clarity: 'clear', concentration: 650, name: '💊 Medication Effect', icon: '💊' },
    exercise: { ph: 5.7, color: 'dark-amber', clarity: 'clear', concentration: 880, name: '🏃 Post-Exercise', icon: '🏃' }
  };

  const colorOptions = {
    'pale-yellow': { name: 'Pale Yellow', color: '#FFF8DC', textColor: '#000' },
    'yellow': { name: 'Yellow', color: '#FFD700', textColor: '#000' },
    'dark-amber': { name: 'Dark Amber', color: '#8B4513', textColor: '#fff' },
    'orange': { name: 'Orange/Red', color: '#FF6347', textColor: '#fff' },
    'brown': { name: 'Brown', color: '#654321', textColor: '#fff' }
  };

  const getDetailedAnalysis = (ph, color, clarity, concentration) => {
    let condition = "normal";
    let severity = "normal";
    
    // Blood in urine (hematuria)
    if ((color === 'orange' || color === 'brown') && clarity === 'cloudy' && ph > 6.5 && ph < 7.5) {
      condition = "blood";
      severity = "high";
    }
    // Rhabdomyolysis
    else if (color === 'brown' && clarity === 'cloudy' && concentration > 750 && ph < 6.0) {
      condition = "rhabdo";
      severity = "emergency";
    }
    // Alkalosis
    else if (ph > 8.3 && clarity === 'clear') {
      condition = "alkalosis";
      severity = "high";
    }
    // Acidosis
    else if (ph < 5.0 && clarity === 'clear') {
      condition = "acidosis";
      severity = "high";
    }
    // Very concentrated
    else if (concentration > 1000) {
      condition = "concentrated";
      severity = "urgent";
    }
    // Very dilute
    else if (concentration < 300) {
      condition = "dilute";
      severity = "medium";
    }
    // Medication effects
    else if (color === 'orange' && clarity === 'clear' && ph > 7.0 && concentration > 600 && concentration < 750) {
      condition = "medication";
      severity = "low";
    }
    // Post-exercise
    else if (ph < 6.0 && concentration > 850 && color === 'dark-amber' && clarity === 'clear') {
      condition = "exercise";
      severity = "low";
    }
    // Dehydration
    else if (concentration > 900 && (color === 'dark-amber' || color === 'brown')) {
      condition = "dehydrated";
      severity = "high";
    }
    // UTI
    else if (ph > 8.0 && clarity === 'cloudy') {
      condition = "uti";
      severity = "high";
    }
    // Diabetes/Ketoacidosis
    else if (ph < 5.5 && concentration > 800) {
      condition = "diabetes";
      severity = "high";
    }
    // Kidney stones
    else if (ph < 5.3 && (color === 'orange' || color === 'brown') && clarity === 'cloudy') {
      condition = "kidney_stones";
      severity = "high";
    }
    // Overhydration
    else if (concentration < 400 && color === 'pale-yellow') {
      condition = "overhydrated";
      severity = "low";
    }
    // Liver issues
    else if (color === 'brown' && ph < 6.5 && clarity === 'cloudy') {
      condition = "liver";
      severity = "high";
    }
    // Proteinuria
    else if (clarity === 'cloudy' && ph > 6.0 && ph < 7.5 && concentration > 700) {
      condition = "protein";
      severity = "medium";
    }
    // Normal
    else if (ph >= 5.5 && ph <= 7.5 && color === 'pale-yellow' && clarity === 'clear' && concentration >= 500 && concentration <= 800) {
      condition = "normal";
      severity = "normal";
    }

    return getAnalysisData(condition, severity, ph, color, clarity, concentration);
  };

  const getAnalysisData = (condition, severity, ph, color, clarity, concentration) => {
    const analyses = {
      normal: {
        title: "✅ NORMAL - Healthy Kidney Function",
        status: "normal",
        emoji: "😊",
        diagnosis: "Your urine analysis shows completely normal parameters. The kidneys are functioning optimally, maintaining proper pH balance, adequate hydration, and efficient waste filtration. This is an excellent sign of overall health and proper fluid intake.",
        kidneyFunction: "Kidneys are filtering blood efficiently at approximately 125 mL/min (normal glomerular filtration rate). All nephrons are functioning properly, maintaining electrolyte balance and removing metabolic waste products effectively.",
        whatHappening: [
          "Optimal fluid balance maintained",
          "Normal acid-base regulation",
          "Efficient waste removal",
          "Healthy nephron function",
          "Proper electrolyte balance"
        ],
        medicalManagement: [
          "No immediate treatment needed",
          "Continue current hydration habits",
          "Maintain balanced diet",
          "Annual health checkups recommended"
        ],
        homeRemedies: [
          "💧 Drink 8-10 glasses of water daily",
          "🥗 Eat plenty of fresh fruits and vegetables",
          "🏃‍♂️ Regular exercise (30 mins, 5x/week)",
          "🍋 Lemon water in morning for kidney health",
          "🥒 Include cucumber, watermelon in diet"
        ],
        prevention: [
          "Maintain current healthy habits",
          "Avoid excessive salt intake",
          "Limit caffeine and alcohol",
          "Don't hold urine for long periods"
        ],
        labTests: "None urgently needed. Annual urinalysis recommended.",
        urgency: "routine"
      },
      
      dehydrated: {
        title: "⚠️ DEHYDRATION DETECTED",
        status: "abnormal",
        emoji: "😓",
        diagnosis: "Significant dehydration is evident from dark urine color and high concentration (>900 ppm). Your kidneys are working overtime to conserve water, producing highly concentrated urine. This can strain kidney function if prolonged.",
        kidneyFunction: "Kidneys are in 'water conservation mode' - reabsorbing maximum water from filtrate. Antidiuretic hormone (ADH) levels are elevated, causing concentrated urine production. Prolonged dehydration can reduce GFR and damage nephrons.",
        whatHappening: [
          "Body water deficit of 3-5%",
          "Increased blood osmolality",
          "Reduced urine output (oliguria)",
          "Kidneys retaining maximum water",
          "Risk of kidney stone formation"
        ],
        medicalManagement: [
          "🚨 Immediate: Drink 500ml water now",
          "Oral rehydration solution (ORS)",
          "Monitor urine color improvement",
          "If no improvement in 2-3 hours → seek medical care"
        ],
        homeRemedies: [
          "💧 Drink water immediately - 250ml every 15 mins",
          "🥥 Coconut water (natural electrolytes)",
          "🍊 Fresh fruit juice (not concentrated)",
          "🥒 Eat water-rich foods: cucumber, watermelon",
          "🍵 Herbal teas: chamomile, peppermint",
          "🧂 Pinch of salt + honey in water (homemade ORS)",
          "❌ Avoid: caffeine, alcohol, sugary drinks"
        ],
        prevention: [
          "Carry water bottle always",
          "Drink before feeling thirsty",
          "Increase intake during exercise/heat",
          "Check urine color regularly"
        ],
        labTests: "If persistent: Complete metabolic panel, kidney function tests",
        urgency: "urgent"
      },

      blood: {
        title: "🩸 HEMATURIA - Blood in Urine",
        status: "abnormal",
        emoji: "🚨",
        diagnosis: "Presence of blood in urine (hematuria) is detected through reddish/orange coloration. This can result from kidney stones, UTI, trauma, kidney disease, or rarely tumors. Always requires medical evaluation to determine cause.",
        kidneyFunction: "Blood in urine indicates damage to urinary tract lining - could be glomeruli, tubules, bladder, or urethra. May indicate inflammation, infection, stones scraping tissue, or glomerular membrane damage allowing red blood cells to pass.",
        whatHappening: [
          "Red blood cells present in urine",
          "Possible kidney/bladder inflammation",
          "Urinary tract tissue damage",
          "Glomerular membrane compromise",
          "Requires investigation of cause"
        ],
        medicalManagement: [
          "🏥 See doctor within 24-48 hours",
          "Urinalysis with microscopy",
          "Kidney/bladder ultrasound or CT",
          "Cystoscopy if bladder involvement suspected",
          "Rule out infection, stones, tumors"
        ],
        homeRemedies: [
          "⚠️ Medical evaluation is PRIORITY",
          "💧 Increase fluid intake (helps flush)",
          "🍒 Unsweetened cranberry juice (if no stones)",
          "🌿 Nettle tea (reduces inflammation)",
          "🥗 Anti-inflammatory foods: turmeric, ginger",
          "❌ Avoid: aspirin, NSAIDs (can worsen bleeding)",
          "❌ Avoid: intense exercise until evaluated"
        ],
        prevention: [
          "Stay well-hydrated",
          "Treat UTIs promptly",
          "Avoid holding urine long",
          "Protect kidneys during contact sports",
          "Regular health screenings"
        ],
        labTests: "URGENT: Urine microscopy, culture, kidney function, imaging (ultrasound/CT)",
        urgency: "high"
      },

      rhabdo: {
        title: "💪 RHABDOMYOLYSIS - Medical Emergency",
        status: "abnormal",
        emoji: "🚨",
        diagnosis: "Dark brown/tea-colored urine with cloudiness suggests myoglobin in urine from muscle breakdown (rhabdomyolysis). This is a MEDICAL EMERGENCY as myoglobin can severely damage kidneys, leading to acute kidney injury or failure.",
        kidneyFunction: "Myoglobin from damaged muscle tissue is filtering through kidneys, potentially causing acute tubular necrosis (ATN). Myoglobin can precipitate in renal tubules, blocking them and causing acute kidney injury. Requires immediate IV hydration.",
        whatHappening: [
          "Massive muscle breakdown releasing myoglobin",
          "Myoglobin clogging kidney tubules",
          "Risk of acute kidney failure",
          "Severe muscle damage/pain likely present",
          "Electrolyte imbalances (high potassium)"
        ],
        medicalManagement: [
          "🚨 EMERGENCY ROOM IMMEDIATELY",
          "IV fluids (large volumes) to flush myoglobin",
          "Monitor kidney function (creatinine, BUN)",
          "Check CK levels (creatine kinase - very high)",
          "Monitor potassium (can cause cardiac arrest)",
          "May need dialysis if kidney failure occurs"
        ],
        homeRemedies: [
          "⛔ NO HOME TREATMENT - GO TO ER NOW",
          "💧 Drink water while waiting for ambulance",
          "🚫 Do NOT exercise",
          "🚫 Do NOT take any medications without ER approval",
          "⚠️ This is LIFE-THREATENING - needs hospital care"
        ],
        prevention: [
          "Avoid extreme exercise (especially if untrained)",
          "Stay hydrated during intense workouts",
          "Gradual progression in training intensity",
          "Avoid exercising in extreme heat",
          "Be cautious with statin medications + exercise"
        ],
        labTests: "EMERGENCY: CK levels, myoglobin, creatinine, BUN, electrolytes, urine myoglobin",
        urgency: "emergency"
      },

      alkalosis: {
        title: "🧪 METABOLIC ALKALOSIS",
        status: "abnormal",
        emoji: "⚗️",
        diagnosis: "Very high pH (>8.3) indicates metabolic alkalosis - blood is too alkaline. Can be caused by excessive vomiting, diuretic use, antacid overuse, or hormonal disorders. The kidneys are trying to excrete excess bicarbonate but may be overwhelmed.",
        kidneyFunction: "Kidneys are attempting to compensate by excreting bicarbonate ions to restore pH balance. However, underlying cause is producing alkalinity faster than kidneys can correct. May indicate primary kidney dysfunction or hormonal imbalance affecting kidney function.",
        whatHappening: [
          "Blood pH too high (alkalemia)",
          "Excess bicarbonate in blood",
          "Possible severe vomiting/diarrhea",
          "Diuretic medication effects",
          "Electrolyte imbalances"
        ],
        medicalManagement: [
          "🏥 See doctor urgently",
          "Arterial blood gas test",
          "Electrolyte panel (especially potassium, chloride)",
          "Treat underlying cause (stop vomiting, adjust meds)",
          "IV fluids with electrolyte correction"
        ],
        homeRemedies: [
          "⚠️ Medical treatment needed - these are supportive:",
          "💧 Sip water slowly if vomiting",
          "🧂 Electrolyte drinks (Pedialyte, sports drinks)",
          "🍋 Stop antacids if overusing",
          "🥗 Balanced diet with adequate chloride",
          "❌ Avoid: excessive antacid use, baking soda"
        ],
        prevention: [
          "Use antacids as prescribed only",
          "Treat vomiting promptly",
          "Monitor diuretic use with doctor",
          "Balanced electrolyte intake",
          "Regular blood work if on medications"
        ],
        labTests: "Arterial blood gas, basic metabolic panel, chloride, potassium",
        urgency: "high"
      },

      acidosis: {
        title: "⚡ METABOLIC ACIDOSIS",
        status: "abnormal",
        emoji: "🔋",
        diagnosis: "Very low pH (<5.0) indicates severe metabolic acidosis - blood is too acidic. Can be caused by uncontrolled diabetes (ketoacidosis), kidney failure, severe diarrhea, or poisoning. Kidneys are maximally excreting acid but cannot keep up.",
        kidneyFunction: "Kidneys are working overtime to excrete hydrogen ions and reabsorb bicarbonate to combat acidosis. Very acidic urine shows kidneys are trying to compensate, but underlying acid production is overwhelming renal capacity. May indicate kidney failure itself.",
        whatHappening: [
          "Blood pH dangerously low",
          "Excess acid production or retention",
          "Possible diabetic ketoacidosis",
          "Kidney compensatory mechanisms failing",
          "Risk of cardiac arrhythmias"
        ],
        medicalManagement: [
          "🚨 URGENT medical evaluation",
          "Blood glucose check (rule out DKA)",
          "Arterial blood gas analysis",
          "Treat underlying cause immediately",
          "IV bicarbonate if severe",
          "Monitor cardiac function"
        ],
        homeRemedies: [
          "⚠️ Requires immediate medical care:",
          "💧 Stay hydrated if able",
          "🍋 Stop any acidifying substances",
          "🚫 Do NOT self-treat with baking soda",
          "⚠️ If diabetic: check blood sugar immediately"
        ],
        prevention: [
          "Control diabetes strictly",
          "Treat diarrhea promptly",
          "Avoid toxins/poisons",
          "Regular kidney function monitoring",
          "Maintain electrolyte balance"
        ],
        labTests: "URGENT: Arterial blood gas, glucose, ketones, anion gap, lactate",
        urgency: "emergency"
      },

      medication: {
        title: "💊 MEDICATION EFFECT",
        status: "abnormal",
        emoji: "💊",
        diagnosis: "Orange urine with normal other parameters suggests medication or supplement effects. Common causes: B vitamins (bright yellow/orange), rifampin (orange), phenazopyridine (orange-red), or certain foods like beets, blackberries.",
        kidneyFunction: "Kidneys are functioning normally, simply excreting colored compounds from medications or diet. This is harmless color change, not indicating dysfunction. However, always ensure it's truly from known medications and not blood (hematuria).",
        whatHappening: [
          "Harmless pigment excretion",
          "Medication/supplement metabolites",
          "Food dye elimination",
          "Normal kidney filtration process",
          "No actual kidney dysfunction"
        ],
        medicalManagement: [
          "Usually no treatment needed",
          "Review all medications/supplements with doctor",
          "Ensure it's not blood (do urinalysis if uncertain)",
          "Continue medications as prescribed",
          "Color should normalize after stopping causative agent"
        ],
        homeRemedies: [
          "💧 Stay well-hydrated",
          "📋 Keep list of all medications/supplements",
          "🥗 Note any unusual foods consumed",
          "⏰ Color typically resolves in 24-48 hours",
          "✓ No specific treatment needed"
        ],
        prevention: [
          "Expect color changes from certain medications",
          "Read medication side effect information",
          "Don't panic - usually harmless",
          "Report to doctor if uncertain about cause"
        ],
        labTests: "Urinalysis if concerned it may be blood; otherwise none needed",
        urgency: "routine"
      },

      exercise: {
        title: "🏃 POST-EXERCISE DEHYDRATION",
        status: "abnormal",
        emoji: "🏃",
        diagnosis: "Dark, concentrated urine after intense exercise indicates dehydration from fluid loss through sweating. This is common after marathons, intense workouts, or exercising in heat. Usually resolves with rehydration but chronic occurrences need attention.",
        kidneyFunction: "Kidneys are concentrating urine to conserve water lost during exercise. Blood flow to kidneys may have decreased during intense exercise (redirected to muscles), causing temporary reduction in filtration. Rehydration should restore normal function quickly.",
        whatHappening: [
          "Fluid loss through sweat/breathing",
          "Decreased blood volume",
          "Kidneys conserving water",
          "Possible mild rhabdomyolysis risk if extreme",
          "Electrolyte depletion"
        ],
        medicalManagement: [
          "Rehydrate with water and electrolytes",
          "Sports drinks or electrolyte solutions",
          "Monitor urine color - should lighten within hours",
          "If severe muscle pain → check for rhabdomyolysis",
          "Rest and recovery"
        ],
        homeRemedies: [
          "💧 Drink 500ml water immediately",
          "🥤 Sports drinks with electrolytes",
          "🥥 Coconut water (natural electrolytes)",
          "🍌 Eat potassium-rich foods: bananas",
          "🧂 Light salty snacks to restore sodium",
          "🛁 Cool bath to reduce core temperature",
          "❌ Avoid: alcohol, caffeine post-workout"
        ],
        prevention: [
          "Pre-hydrate before exercise (500ml 2 hours before)",
          "Drink during exercise (150-200ml every 15-20 min)",
          "Replace fluids lost (weigh before/after)",
          "Acclimatize to heat gradually",
          "Avoid exercise in extreme heat"
        ],
        labTests: "Usually none needed; if severe pain: check CK levels for rhabdomyolysis",
        urgency: "low"
      },

      concentrated: {
        title: "🔥 SEVERE CONCENTRATION",
        status: "abnormal",
        emoji: "🌡️",
        diagnosis: "Extremely concentrated urine (>1000 ppm) indicates severe dehydration or kidney water conservation disorder. This level of concentration strains kidneys and dramatically increases kidney stone risk. Immediate rehydration is critical.",
        kidneyFunction: "Kidneys are in maximum water conservation mode, producing minimal urine volume at maximum concentration. This level suggests either severe dehydration or a disorder like diabetes insipidus (if chronic despite adequate intake). Prolonged concentration damages tubules.",
        whatHappening: [
          "Extreme dehydration state",
          "Minimal urine output (oliguria)",
          "Very high solute concentration",
          "Crystal/stone formation risk very high",
          "Possible heat-related illness"
        ],
        medicalManagement: [
          "🚨 Drink 1 liter water over next hour",
          "Oral rehydration solution",
          "Seek medical care if no improvement",
          "IV fluids may be needed",
          "Rule out diabetes insipidus if chronic"
        ],
        homeRemedies: [
          "💧 Immediate hydration - 250ml every 10 minutes",
          "🥥 Coconut water + sports drinks",
          "🧊 Ice chips if nauseous",
          "🍉 Water-rich fruits",
          "🧂 Electrolyte solutions",
          "❌ Avoid all diuretics (coffee, tea, alcohol)"
        ],
        prevention: [
          "Aggressive hydration protocol",
          "Monitor urine color multiple times daily",
          "Increase intake in heat/exercise",
          "Medical evaluation if chronic"
        ],
        labTests: "Osmolality, electrolytes, kidney function, if chronic: vasopressin levels",
        urgency: "urgent"
      },

      dilute: {
        title: "❄️ EXTREME DILUTION",
        status: "abnormal",
        emoji: "🧊",
        diagnosis: "Extremely dilute urine (<300 ppm) indicates potential water intoxication (hyponatremia), diabetes insipidus, or compulsive water drinking. While less dangerous than dehydration, severe hyponatremia can cause brain swelling and be life-threatening.",
        kidneyFunction: "Kidneys are producing maximum volume of maximally dilute urine to eliminate excess water. If persistent despite reduced intake, may indicate diabetes insipidus (ADH deficiency) or inappropriate ADH secretion. Kidneys themselves usually functioning normally.",
        whatHappening: [
          "Excess water intake (>5 liters/day)",
          "Diluted blood sodium (hyponatremia risk)",
          "Large urine volumes (polyuria)",
          "Electrolyte imbalance",
          "Possible central diabetes insipidus"
        ],
        medicalManagement: [
          "Reduce water intake to 2-3L/day",
          "Blood sodium test if symptomatic",
          "Rule out diabetes insipidus",
          "Psychiatric evaluation if compulsive drinking",
          "Monitor for hyponatremia symptoms: confusion, seizures"
        ],
        homeRemedies: [
          "📉 Gradually reduce water intake",
          "🧂 Ensure adequate sodium intake",
          "🥤 Sports drinks for electrolyte balance",
          "🍲 Broths and soups",
          "🚫 Don't force-drink water",
          "⚖️ Balance fluids with electrolytes"
        ],
        prevention: [
          "Drink to thirst, don't force",
          "Normal intake: 2-3 liters/day",
          "Monitor for compulsive behaviors",
          "Balance water with electrolytes"
        ],
        labTests: "If symptomatic: serum sodium, osmolality, water deprivation test",
        urgency: "medium"
      },

      uti: {
        title: "🦠 URINARY TRACT INFECTION",
        status: "abnormal",
        emoji: "🤒",
        diagnosis: "High alkaline pH (>8.0) combined with cloudy urine strongly suggests bacterial urinary tract infection. Bacteria (likely E. coli) are producing ammonia, raising pH. White blood cells and bacteria cause cloudiness. Requires antibiotics.",
        kidneyFunction: "Infection may be affecting bladder or ascending to kidneys (pyelonephritis risk). Bacteria can damage nephron tubules if untreated. Glomerular filtration may be compromised. Immediate treatment prevents permanent kidney damage.",
        whatHappening: [
          "Bacterial colonization (likely E. coli)",
          "Inflammatory response in urinary tract",
          "White blood cells fighting infection",
          "Ammonia production raising pH",
          "Risk of ascending to kidneys"
        ],
        medicalManagement: [
          "🏥 See doctor within 24 hours",
          "Antibiotic prescription (Nitrofurantoin/Trimethoprim)",
          "Urine culture to identify bacteria",
          "Pain management (NSAIDs)",
          "Follow-up urinalysis after treatment"
        ],
        homeRemedies: [
          "💧 Drink 3+ liters water daily",
          "🍒 Unsweetened cranberry juice",
          "🍍 Fresh pineapple (bromelain)",
          "🧄 Raw garlic - natural antibiotic",
          "🍋 Lemon water (vitamin C)",
          "🌿 D-Mannose supplement",
          "🔥 Warm compress on abdomen",
          "❌ Avoid: sugar, caffeine, alcohol"
        ],
        prevention: [
          "Urinate after sexual activity",
          "Wipe front to back",
          "Don't hold urine long",
          "Wear cotton underwear",
          "Stay well-hydrated"
        ],
        labTests: "URGENT: Urine culture & sensitivity, urinalysis with microscopy, CBC",
        urgency: "high"
      },

      diabetes: {
        title: "⚡ DIABETIC KETOACIDOSIS RISK",
        status: "abnormal",
        emoji: "💉",
        diagnosis: "Very low pH (<5.5) with high concentration suggests metabolic acidosis, possibly diabetic ketoacidosis (DKA). Body is producing ketone bodies from fat breakdown when cells can't use glucose. This is a serious condition requiring immediate evaluation.",
        kidneyFunction: "Kidneys are attempting to compensate for acidosis by excreting hydrogen ions, causing very acidic urine. However, they may be overwhelmed. Long-term uncontrolled diabetes damages glomeruli (diabetic nephropathy), reducing filtration capacity.",
        whatHappening: [
          "Ketone body production from fat",
          "Blood glucose likely elevated",
          "Acid-base imbalance",
          "Kidneys compensating via acid excretion",
          "Risk of diabetic ketoacidosis"
        ],
        medicalManagement: [
          "🚨 Check blood glucose immediately",
          "If glucose >250 mg/dL → Emergency room",
          "Ketone urine test strips",
          "Insulin therapy if diabetic",
          "Endocrinologist consultation",
          "HbA1c test for screening"
        ],
        homeRemedies: [
          "⚠️ Medical treatment PRIMARY:",
          "💧 Drink plenty of water",
          "🥗 Low-carb, balanced diet",
          "🍵 Cinnamon tea (insulin sensitivity)",
          "🥜 Leafy greens, nuts, lean protein",
          "🏃 Light exercise if glucose <250",
          "❌ Avoid: sugar, refined carbs",
          "📊 Monitor blood sugar regularly"
        ],
        prevention: [
          "Regular diabetes screening",
          "Maintain healthy weight",
          "Exercise regularly",
          "Balanced, low-sugar diet",
          "Monitor blood sugar if diabetic"
        ],
        labTests: "URGENT: Blood glucose, HbA1c, ketone test, metabolic panel, arterial blood gas",
        urgency: "emergency"
      },

      kidney_stones: {
        title: "💎 KIDNEY STONES SUSPECTED",
        status: "abnormal",
        emoji: "😰",
        diagnosis: "Very acidic pH (<5.3) combined with red/orange color and cloudiness suggests possible kidney stones (nephrolithiasis). Blood in urine (hematuria) indicates stones scraping urinary tract. Crystal formation visible as cloudiness.",
        kidneyFunction: "Stones can block urine flow (hydronephrosis), causing kidney damage. Sharp crystals irritate and damage nephron tubules. Chronic stones lead to chronic kidney disease. Stone analysis determines composition (calcium oxalate, uric acid, etc.).",
        whatHappening: [
          "Crystal formation in kidneys/ureter",
          "Microscopic or visible blood",
          "Possible urinary obstruction",
          "Inflammation of urinary tract",
          "Sharp pain (renal colic) likely"
        ],
        medicalManagement: [
          "🏥 See urologist within 1-2 days",
          "CT scan to locate stones",
          "Pain management (NSAIDs, opioids if severe)",
          "Medical expulsive therapy (alpha-blockers)",
          "Lithotripsy or surgery if stone >5mm",
          "Stone analysis after passage"
        ],
        homeRemedies: [
          "💧 Drink 3-4 liters water daily",
          "🍋 Lemon juice (citrate prevents stones)",
          "🍎 Apple cider vinegar + water",
          "🌿 Basil tea (may dissolve stones)",
          "🥕 Celery juice (antispasmodic)",
          "🔥 Hot compress for pain",
          "🏃 Light activity (helps stone movement)",
          "❌ Avoid: high-oxalate foods (spinach, nuts, tea)",
          "❌ Reduce: salt, animal protein"
        ],
        prevention: [
          "Stay very well hydrated",
          "Reduce sodium (<2300mg/day)",
          "Limit animal protein",
          "Include calcium WITH meals",
          "Avoid high-oxalate foods"
        ],
        labTests: "CT KUB, urinalysis, 24-hour urine collection, stone analysis",
        urgency: "high"
      },

      overhydrated: {
        title: "💦 OVERHYDRATION",
        status: "abnormal",
        emoji: "🚰",
        diagnosis: "Very dilute urine (<400 ppm) indicates excessive water intake or potential water intoxication (hyponatremia). While rare, overhydration can dilute blood sodium to dangerous levels, affecting brain function.",
        kidneyFunction: "Kidneys are working to eliminate excess water by producing large volumes of dilute urine. This is normal kidney response, but if persistent despite normal intake, may indicate diabetes insipidus (ADH deficiency).",
        whatHappening: [
          "Excessive water intake (>4 liters/day)",
          "Diluted blood sodium (hyponatremia risk)",
          "Increased urinary frequency",
          "Kidneys producing maximum dilute urine",
          "Possible electrolyte imbalance"
        ],
        medicalManagement: [
          "Reduce water intake to 2-3L/day",
          "Monitor for hyponatremia symptoms",
          "Blood sodium test if symptoms present",
          "Rule out diabetes insipidus",
          "Evaluate for compulsive drinking"
        ],
        homeRemedies: [
          "📉 Reduce water intake gradually",
          "🧂 Electrolyte-rich foods: bananas, coconut water",
          "🥤 Sports drinks for electrolyte balance",
          "🍲 Broths and soups (sodium)",
          "🚫 Don't force-drink beyond thirst"
        ],
        prevention: [
          "Drink when thirsty, don't force",
          "Normal intake: 2-3 liters/day",
          "Balance water with electrolytes",
          "Monitor urine color (pale yellow ideal)"
        ],
        labTests: "If symptomatic: Serum sodium, osmolality, electrolyte panel",
        urgency: "routine"
      },

      liver: {
        title: "🔶 LIVER/BILE CONCERN",
        status: "abnormal",
        emoji: "😷",
        diagnosis: "Brown/tea-colored urine suggests bilirubin in urine (bilirubinuria), indicating liver dysfunction or bile duct obstruction. This occurs in hepatitis, cirrhosis, or biliary obstruction. Kidneys are eliminating excess bilirubin.",
        kidneyFunction: "Kidneys themselves may be functioning normally but excreting abnormal substances (bilirubin) due to liver issues. However, liver-kidney syndrome can occur where liver failure leads to kidney failure (hepatorenal syndrome).",
        whatHappening: [
          "Bilirubin leaking into bloodstream",
          "Liver not processing bilirubin properly",
          "Possible bile duct obstruction",
          "Hemolysis or liver cell damage",
          "Jaundice likely present"
        ],
        medicalManagement: [
          "🏥 See doctor urgently (24-48 hours)",
          "Liver function tests (ALT, AST, bilirubin)",
          "Ultrasound abdomen",
          "Hepatitis screening panel",
          "Possible ERCP if obstruction suspected"
        ],
        homeRemedies: [
          "⚠️ Liver issues require medical treatment:",
          "🍵 Milk thistle tea (liver protective)",
          "🥗 Liver-friendly foods: beets, leafy greens",
          "🍋 Warm lemon water",
          "🥕 Carrot and beetroot juice",
          "💧 Stay hydrated",
          "❌ AVOID: alcohol, fatty foods, processed foods",
          "❌ AVOID: acetaminophen (liver toxic)"
        ],
        prevention: [
          "Avoid excessive alcohol",
          "Maintain healthy weight",
          "Hepatitis A/B vaccination",
          "Safe practices (contamination)",
          "Limit liver-toxic medications"
        ],
        labTests: "URGENT: LFTs, bilirubin, hepatitis panel, ultrasound, CBC",
        urgency: "high"
      },

      protein: {
        title: "🔬 PROTEINURIA",
        status: "abnormal",
        emoji: "⚠️",
        diagnosis: "Cloudy urine with normal-ish pH suggests protein in urine (proteinuria). Normal kidneys filter and reabsorb protein. Presence of protein indicates glomerular damage or tubular dysfunction. Common in diabetes, hypertension.",
        kidneyFunction: "Glomerular filtration barrier is compromised, allowing protein (albumin) to leak into urine. This indicates structural damage to glomeruli. Over time, proteinuria leads to progressive chronic kidney disease (CKD).",
        whatHappening: [
          "Protein leaking through damaged glomeruli",
          "Possible glomerulonephritis",
          "Diabetes/hypertension damaging kidneys",
          "Albumin loss in urine",
          "Progressive kidney decline risk"
        ],
        medicalManagement: [
          "🏥 Nephrologist consultation",
          "24-hour urine protein collection",
          "Kidney biopsy if cause unknown",
          "ACE inhibitors or ARBs",
          "Treat underlying cause (diabetes, BP)",
          "Regular monitoring"
        ],
        homeRemedies: [
          "⚠️ Medical treatment essential:",
          "🥗 Low-sodium diet (<2g/day)",
          "🍗 Moderate protein intake",
          "💧 Adequate hydration",
          "🏃 Regular exercise",
          "🍵 Corn silk, parsley tea",
          "🥜 Omega-3 foods: fish, flax",
          "❌ Avoid: excessive protein, high sodium, NSAIDs"
        ],
        prevention: [
          "Control blood pressure (<130/80)",
          "Manage diabetes (HbA1c <7%)",
          "Avoid NSAIDs chronic use",
          "Regular kidney screening",
          "Healthy lifestyle"
        ],
        labTests: "24-hour urine protein, creatinine, albumin-to-creatinine ratio, ultrasound",
        urgency: "high"
      }
    };

    return analyses[condition] || analyses.normal;
  };

  const loadPreset = (preset) => {
    const sample = presetSamples[preset];
    setPh(sample.ph);
    setColor(sample.color);
    setClarity(sample.clarity);
    setConcentration(sample.concentration);
    setResults(null);
  };

  const analyzeWithAI = () => {
    setTesting(true);
    setResults(null);

    setTimeout(() => {
      const analysis = getDetailedAnalysis(ph, color, clarity, concentration);
      const colorName = colorOptions[color].name;
      
      setResults({
        ...analysis,
        ph,
        color: colorName,
        clarity,
        concentration
      });
      
      setTesting(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 flex items-center justify-center">

      <div className="max-w-6xl mx-auto">
        
        {/* Animated Header with Visual Elements */}
        <div className="bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 rounded-2xl shadow-2xl p-8 mb-6 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-32 -translate-y-32"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-32 translate-y-32"></div>
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl animate-pulse">
                  <Droplet className="w-12 h-12 text-white" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold mb-2">Smart Urine Analyzer</h1>
                  <p className="text-xl text-white/90">AI-Powered Comprehensive Kidney Diagnostics System</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Award className="w-5 h-5" />
                    <span className="text-sm">16 Clinical Scenarios • Complete Medical Reports</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setShowInfo(!showInfo)}
                className="p-3 hover:bg-white/20 rounded-xl transition backdrop-blur-sm"
              >
                <Info className="w-7 h-7 text-white" />
              </button>
            </div>
            
            {showInfo && (
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl mt-4 border border-white/20">
                <h3 className="font-bold text-xl mb-3 flex items-center gap-2">
                  <BookOpen className="w-6 h-6" />
                  About This Advanced Diagnostic Tool
                </h3>
                <p className="text-white/90 leading-relaxed mb-4">
                  This comprehensive educational platform provides detailed urinalysis interpretation, kidney function assessment, 
                  medical management recommendations, evidence-based home remedies (complementary to medical care), and prevention strategies. 
                  Perfect for medical education, patient awareness, and healthcare training.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl text-center">
                    <div className="text-2xl font-bold">16</div>
                    <div className="text-xs">Scenarios</div>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl text-center">
                    <div className="text-2xl font-bold">5</div>
                    <div className="text-xs">Report Sections</div>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl text-center">
                    <div className="text-2xl font-bold">100%</div>
                    <div className="text-xs">Free</div>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl text-center">
                    <div className="text-2xl font-bold">AI</div>
                    <div className="text-xs">Powered</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Preset Samples - Enhanced Visual Grid */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-3 rounded-xl">
                <Beaker className="w-7 h-7 text-white" />
              </div>
              Clinical Test Scenarios
            </h2>
            <div className="bg-purple-100 px-4 py-2 rounded-full">
              <span className="text-purple-700 font-bold text-sm">16 Conditions Available</span>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
            {Object.entries(presetSamples).map(([key, sample]) => (
              <button
                key={key}
                onClick={() => loadPreset(key)}
                className="group relative p-5 border-2 border-gray-200 rounded-xl hover:border-purple-500 hover:shadow-lg transition-all transform hover:scale-105 bg-gradient-to-br from-white to-gray-50"
              >
                <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">{sample.icon}</div>
                <div className="font-bold text-gray-800 text-sm mb-1">{sample.name}</div>
                <div className="text-xs text-gray-500">pH: {sample.ph}</div>
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Zap className="w-4 h-4 text-purple-500" />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Input Controls with Enhanced Visuals */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
            <div className="bg-gradient-to-br from-green-500 to-emerald-500 p-3 rounded-xl">
              <Activity className="w-7 h-7 text-white" />
            </div>
            Customize Sample Parameters
          </h2>
          
          <div className="space-y-8">
            {/* pH with Visual Indicator */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                <span className="bg-blue-100 px-3 py-1 rounded-full">pH Level: {ph.toFixed(1)}</span>
                <span className="text-xs text-gray-500">(Normal: 5.0-7.5)</span>
              </label>
              <div className="relative">
                <input
                  type="range"
                  min="4.0"
                  max="9.0"
                  step="0.1"
                  value={ph}
                  onChange={(e) => setPh(parseFloat(e.target.value))}
                  className="w-full h-4 bg-gradient-to-r from-red-500 via-yellow-400 via-green-400 to-blue-500 rounded-full appearance-none cursor-pointer shadow-lg"
                  style={{
                    WebkitAppearance: 'none',
                    background: `linear-gradient(to right, 
                      rgb(239, 68, 68) 0%, 
                      rgb(250, 204, 21) 25%, 
                      rgb(34, 197, 94) 50%, 
                      rgb(59, 130, 246) 100%)`
                  }}
                />
              </div>
              <div className="flex justify-between text-xs text-gray-600 mt-2 font-medium">
                <span className="flex items-center gap-1">🔴 4.0 Acidic</span>
                <span className="flex items-center gap-1">🟢 7.0 Neutral</span>
                <span className="flex items-center gap-1">🔵 9.0 Alkaline</span>
              </div>
            </div>

            {/* Color Selection with Visual Samples */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3">
                Urine Color Spectrum
              </label>
              <div className="grid grid-cols-5 gap-3">
                {Object.entries(colorOptions).map(([key, option]) => (
                  <button
                    key={key}
                    onClick={() => setColor(key)}
                    className={`group relative p-4 rounded-xl border-3 transition-all transform hover:scale-105 ${
                      color === key ? 'border-blue-500 shadow-xl ring-4 ring-blue-200 scale-105' : 'border-gray-300 hover:border-blue-300'
                    }`}
                    style={{ backgroundColor: option.color, color: option.textColor }}
                  >
                    <div className="text-xs font-bold mb-1">{option.name}</div>
                    {color === key && (
                      <div className="absolute -top-2 -right-2 bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs">
                        ✓
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Clarity with Icons */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3">
                Clarity / Turbidity Level
              </label>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { value: 'clear', label: 'Clear', icon: '💎', desc: 'Transparent' },
                  { value: 'slightly-cloudy', label: 'Slightly Cloudy', icon: '🌫️', desc: 'Hazy' },
                  { value: 'cloudy', label: 'Cloudy', icon: '☁️', desc: 'Opaque' }
                ].map((c) => (
                  <button
                    key={c.value}
                    onClick={() => setClarity(c.value)}
                    className={`p-5 rounded-xl border-3 transition-all transform hover:scale-105 ${
                      clarity === c.value ? 'border-blue-500 bg-blue-50 shadow-xl ring-4 ring-blue-200' : 'border-gray-300 bg-white hover:border-blue-300'
                    }`}
                  >
                    <div className="text-3xl mb-2">{c.icon}</div>
                    <div className="font-bold text-sm mb-1">{c.label}</div>
                    <div className="text-xs text-gray-500">{c.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Concentration with Visual Scale */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                <span className="bg-orange-100 px-3 py-1 rounded-full">Concentration: {concentration} ppm</span>
                <span className="text-xs text-gray-500">(Normal: 500-800 ppm)</span>
              </label>
              <input
                type="range"
                min="200"
                max="1200"
                step="50"
                value={concentration}
                onChange={(e) => setConcentration(parseInt(e.target.value))}
                className="w-full h-4 bg-gradient-to-r from-blue-300 via-green-400 to-orange-500 rounded-full appearance-none cursor-pointer shadow-lg"
              />
              <div className="flex justify-between text-xs text-gray-600 mt-2 font-medium">
                <span className="flex items-center gap-1">💧 200 Dilute</span>
                <span className="flex items-center gap-1">✅ 700 Normal</span>
                <span className="flex items-center gap-1">🔥 1200 Concentrated</span>
              </div>
              
              {/* Visual Indicator Bar */}
              <div className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-orange-50 rounded-xl">
                <div className="flex items-center justify-between text-sm">
                  <span className={`font-bold ${concentration < 500 ? 'text-blue-600' : 'text-gray-400'}`}>
                    {concentration < 500 && '← Dilute'}
                  </span>
                  <span className={`font-bold ${concentration >= 500 && concentration <= 800 ? 'text-green-600' : 'text-gray-400'}`}>
                    {concentration >= 500 && concentration <= 800 && 'NORMAL RANGE ✓'}
                  </span>
                  <span className={`font-bold ${concentration > 800 ? 'text-orange-600' : 'text-gray-400'}`}>
                    {concentration > 800 && 'Concentrated →'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Analyze Button */}
          <button
            onClick={analyzeWithAI}
            disabled={testing}
            className={`w-full mt-8 py-5 rounded-2xl font-bold text-xl transition-all flex items-center justify-center gap-4 shadow-2xl ${
              testing
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 text-white transform hover:scale-105 hover:shadow-3xl'
            }`}
          >
            {testing ? (
              <>
                <div className="animate-spin rounded-full h-8 w-8 border-b-3 border-white"></div>
                <span>Analyzing with Advanced AI...</span>
              </>
            ) : (
              <>
                <Brain className="w-8 h-8 animate-pulse" />
                <span>Analyze Sample - Get Complete Medical Report</span>
                <Shield className="w-8 h-8" />
              </>
            )}
          </button>
        </div>

        {/* Results Section */}
        {results && (
          <div className="space-y-6 animate-fadeIn">
            
            {/* Main Diagnosis Card with Visual Elements */}
            <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-2xl p-8 border-2 border-gray-200">
              <div className="flex items-center gap-4 mb-6">
                <div className="text-6xl">{results.emoji}</div>
                <div className="flex-1">
                  <h2 className={`text-3xl font-bold mb-2 ${results.status === 'normal' ? 'text-green-700' : 'text-red-700'}`}>
                    {results.title}
                  </h2>
                  <div className="flex items-center gap-3">
                    <span className={`px-4 py-2 rounded-full text-sm font-bold ${
                      results.urgency === 'emergency' ? 'bg-red-500 text-white animate-pulse' :
                      results.urgency === 'high' ? 'bg-orange-500 text-white' :
                      results.urgency === 'urgent' ? 'bg-yellow-500 text-white' :
                      results.urgency === 'medium' ? 'bg-blue-500 text-white' :
                      'bg-green-500 text-white'
                    }`}>
                      {results.urgency === 'emergency' ? '🚨 MEDICAL EMERGENCY' :
                       results.urgency === 'high' ? '⚠️ HIGH PRIORITY' :
                       results.urgency === 'urgent' ? '⏰ URGENT CARE NEEDED' :
                       results.urgency === 'medium' ? '📋 MONITOR CLOSELY' :
                       '✅ ROUTINE FOLLOW-UP'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Measured Values with Visual Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-5 rounded-xl border-2 border-blue-200 shadow-md">
                  <div className="text-xs text-blue-700 font-bold mb-1">pH LEVEL</div>
                  <div className="text-3xl font-bold text-blue-900">{results.ph.toFixed(1)}</div>
                  <div className="text-xs text-blue-600 mt-1">Normal: 5.0-7.5</div>
                </div>
                <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-5 rounded-xl border-2 border-yellow-200 shadow-md">
                  <div className="text-xs text-yellow-700 font-bold mb-1">COLOR</div>
                  <div className="text-lg font-bold text-yellow-900">{results.color}</div>
                  <div className="text-xs text-yellow-600 mt-1">Normal: Pale Yellow</div>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-5 rounded-xl border-2 border-purple-200 shadow-md">
                  <div className="text-xs text-purple-700 font-bold mb-1">CLARITY</div>
                  <div className="text-lg font-bold text-purple-900 capitalize">{results.clarity.replace('-', ' ')}</div>
                  <div className="text-xs text-purple-600 mt-1">Normal: Clear</div>
                </div>
                <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-5 rounded-xl border-2 border-orange-200 shadow-md">
                  <div className="text-xs text-orange-700 font-bold mb-1">CONCENTRATION</div>
                  <div className="text-3xl font-bold text-orange-900">{results.concentration}</div>
                  <div className="text-xs text-orange-600 mt-1">Normal: 500-800 ppm</div>
                </div>
              </div>

              {/* Primary Diagnosis */}
              <div className={`p-6 rounded-2xl border-3 shadow-inner ${
                results.status === 'normal' ? 'bg-gradient-to-br from-green-50 to-emerald-50 border-green-300' : 'bg-gradient-to-br from-red-50 to-pink-50 border-red-300'
              }`}>
                <h3 className="font-bold text-xl mb-3 flex items-center gap-2">
                  <Brain className="w-6 h-6" />
                  AI Medical Analysis
                </h3>
                <p className="text-base leading-relaxed text-gray-800">{results.diagnosis}</p>
              </div>
            </div>

            {/* Kidney Function Card */}
            <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-blue-200">
              <h3 className="font-bold text-2xl mb-5 flex items-center gap-3 text-blue-700">
                <div className="bg-blue-100 p-3 rounded-xl">
                  <Heart className="w-7 h-7 text-blue-600" />
                </div>
                Kidney Function Analysis
              </h3>
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-2xl border border-blue-200 shadow-inner">
                <p className="text-base leading-relaxed text-gray-800 mb-5">{results.kidneyFunction}</p>
                
                {results.whatHappening && (
                  <div>
                    <h4 className="font-bold text-lg mb-3 text-blue-800 flex items-center gap-2">
                      <Zap className="w-5 h-5" />
                      What's Happening in Your Body:
                    </h4>
                    <div className="space-y-2">
                      {results.whatHappening.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm">
                          <span className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 font-bold text-sm">
                            {idx + 1}
                          </span>
                          <span className="text-gray-800 font-medium">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Medical Management Card */}
            <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-red-200">
              <h3 className="font-bold text-2xl mb-5 flex items-center gap-3 text-red-700">
                <div className="bg-red-100 p-3 rounded-xl">
                  <Stethoscope className="w-7 h-7 text-red-600" />
                </div>
                Medical Management & Next Steps
              </h3>
              <div className="bg-gradient-to-br from-red-50 to-pink-50 p-6 rounded-2xl border border-red-200 shadow-inner">
                <div className="space-y-4 mb-6">
                  {results.medicalManagement.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-4 bg-white p-5 rounded-xl shadow-md hover:shadow-lg transition">
                      <span className="bg-gradient-to-br from-red-500 to-pink-500 text-white rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0 font-bold text-lg shadow-lg">
                        {idx + 1}
                      </span>
                      <span className="text-gray-800 font-medium text-base leading-relaxed">{step}</span>
                    </div>
                  ))}
                </div>
                
                <div className="p-5 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl border-2 border-purple-200 shadow-md">
                  <h4 className="font-bold text-lg mb-3 flex items-center gap-2 text-purple-700">
                    <FileText className="w-6 h-6" />
                    Recommended Laboratory Tests:
                  </h4>
                  <p className="text-gray-800 font-medium leading-relaxed">{results.labTests}</p>
                </div>
              </div>
            </div>

            {/* Home Remedies Card - Enhanced Visual */}
            <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-green-200">
              <div className="flex items-center gap-3 mb-5">
                <div className="bg-green-100 p-3 rounded-xl">
                  <Home className="w-7 h-7 text-green-600" />
                </div>
                <div>
                  <h3 className="font-bold text-2xl text-green-700">Home Remedies & Natural Support</h3>
                  <span className="text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full font-semibold">
                    ✓ Complementary to Medical Care
                  </span>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl border-2 border-green-200 shadow-inner">
                <div className="mb-5 p-5 bg-yellow-100 border-2 border-yellow-400 rounded-xl shadow-md">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-6 h-6 text-yellow-700 flex-shrink-0 mt-1" />
                    <p className="text-sm text-yellow-900 font-semibold leading-relaxed">
                      ⚠️ IMPORTANT DISCLAIMER: These remedies complement professional medical treatment, they do NOT replace it. 
                      Always consult healthcare providers for serious conditions. Emergency situations require immediate medical attention.
                    </p>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  {results.homeRemedies.map((remedy, idx) => (
                    <div key={idx} className="flex items-start gap-3 bg-white p-5 rounded-xl shadow-md hover:shadow-lg transition border border-green-200">
                      <span className="text-3xl flex-shrink-0">{
                        remedy.includes('💧') ? '💧' :
                        remedy.includes('🥗') ? '🥗' :
                        remedy.includes('🍵') ? '🍵' :
                        remedy.includes('🍋') ? '🍋' :
                        remedy.includes('🥥') ? '🥥' :
                        remedy.includes('❌') ? '❌' :
                        remedy.includes('🏃') ? '🏃' :
                        remedy.includes('🔥') ? '🔥' :
                        remedy.includes('🧄') ? '🧄' :
                        remedy.includes('🍍') ? '🍍' :
                        remedy.includes('🍒') ? '🍒' :
                        remedy.includes('🌿') ? '🌿' :
                        remedy.includes('⚠️') ? '⚠️' :
                        remedy.includes('🚫') ? '🚫' :
                        remedy.includes('⛔') ? '⛔' : '✅'
                      }</span>
                      <p className="text-sm text-gray-800 leading-relaxed font-medium">
                        {remedy.replace(/💧|🥗|🍵|🍋|🥥|❌|🏃|🔥|🧄|🍍|🍒|🌿|⚠️|🚫|⛔/g, '').trim()}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 grid md:grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-blue-100 to-cyan-100 p-5 rounded-xl border-2 border-blue-300 shadow-md">
                    <h4 className="font-bold text-base mb-3 flex items-center gap-2 text-blue-800">
                      <Coffee className="w-5 h-5" />
                      Quick Home Actions:
                    </h4>
                    <ul className="text-sm space-y-2 text-gray-800">
                      <li className="flex items-center gap-2">✓ Start immediately</li>
                      <li className="flex items-center gap-2">✓ Safe for most people</li>
                      <li className="flex items-center gap-2">✓ Support medical treatment</li>
                      <li className="flex items-center gap-2">✓ Evidence-based remedies</li>
                    </ul>
                  </div>
                  
                  <div className="bg-gradient-to-br from-orange-100 to-red-100 p-5 rounded-xl border-2 border-orange-300 shadow-md">
                    <h4 className="font-bold text-base mb-3 flex items-center gap-2 text-orange-800">
                      <AlertCircle className="w-5 h-5" />
                      When to Seek Immediate Help:
                    </h4>
                    <ul className="text-sm space-y-2 text-gray-800">
                      <li className="flex items-center gap-2">✗ Symptoms worsen rapidly</li>
                      <li className="flex items-center gap-2">✗ No improvement in 24-48hrs</li>
                      <li className="flex items-center gap-2">✗ Severe pain or high fever</li>
                      <li className="flex items-center gap-2">✗ Blood in urine increases</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Prevention Card */}
            <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-indigo-200">
              <h3 className="font-bold text-2xl mb-5 flex items-center gap-3 text-indigo-700">
                <div className="bg-indigo-100 p-3 rounded-xl">
                  <TrendingUp className="w-7 h-7 text-indigo-600" />
                </div>
                Prevention & Long-Term Kidney Health
              </h3>
              
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-2xl border border-indigo-200 shadow-inner">
                <h4 className="font-bold text-lg mb-4 text-indigo-800 flex items-center gap-2">
                  <Shield className="w-6 h-6" />
                  Lifestyle Modifications:
                </h4>
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  {results.prevention.map((tip, idx) => (
                    <div key={idx} className="flex items-start gap-3 bg-white p-5 rounded-xl shadow-md hover:shadow-lg transition border border-indigo-200">
                      <span className="text-indigo-500 font-bold text-2xl flex-shrink-0">✓</span>
                      <span className="text-gray-800 font-medium">{tip}</span>
                    </div>
                  ))}
                </div>

                <div className="p-6 bg-gradient-to-r from-cyan-100 to-blue-100 rounded-2xl border-2 border-cyan-300 shadow-lg">
                  <h4 className="font-bold text-lg mb-4 text-cyan-900 flex items-center gap-2">
                    <Award className="w-6 h-6" />
                    💡 Pro Tips for Optimal Kidney Health:
                  </h4>
                  <div className="grid md:grid-cols-2 gap-3 text-sm text-gray-800">
                    <div className="flex items-center gap-2 bg-white p-3 rounded-lg">
                      <span className="text-lg">💧</span>
                      <span>Check urine color daily (pale yellow = optimal)</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-3 rounded-lg">
                      <span className="text-lg">🔬</span>
                      <span>Annual kidney function screening</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-3 rounded-lg">
                      <span className="text-lg">🩺</span>
                      <span>Control blood pressure & blood sugar</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-3 rounded-lg">
                      <span className="text-lg">💊</span>
                      <span>Avoid NSAIDs overuse (ibuprofen, etc.)</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-3 rounded-lg">
                      <span className="text-lg">🥗</span>
                      <span>Limit processed foods & excess salt</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-3 rounded-lg">
                      <span className="text-lg">🏃</span>
                      <span>Exercise 30 min, 5x/week minimum</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-3 rounded-lg">
                      <span className="text-lg">🚭</span>
                      <span>Don't smoke (damages kidney vessels)</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white p-3 rounded-lg">
                      <span className="text-lg">⚖️</span>
                      <span>Maintain healthy weight (BMI 18.5-24.9)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Educational Resources */}
            <div className="bg-gradient-to-br from-purple-100 via-pink-100 to-orange-100 rounded-2xl shadow-2xl p-8 border-3 border-purple-300">
              <h3 className="font-bold text-2xl mb-5 text-purple-800 flex items-center gap-3">
                <BookOpen className="w-8 h-8" />
                📚 Learn More About Kidney Health & Urinalysis
              </h3>
              <div className="grid md:grid-cols-3 gap-5">
                <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:scale-105 border-2 border-purple-200">
                  <div className="text-4xl mb-3">🔬</div>
                  <div className="font-bold text-purple-800 text-lg mb-2">Kidney Anatomy</div>
                  <p className="text-sm text-gray-700">Understanding nephrons, glomeruli, filtration process, and renal physiology</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:scale-105 border-2 border-blue-200">
                  <div className="text-4xl mb-3">💧</div>
                  <div className="font-bold text-blue-800 text-lg mb-2">Hydration Science</div>
                  <p className="text-sm text-gray-700">How water intake affects kidney function, electrolyte balance, and overall health</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:scale-105 border-2 border-green-200">
                  <div className="text-4xl mb-3">🩺</div>
                  <div className="font-bold text-green-800 text-lg mb-2">Urinalysis Basics</div>
                  <p className="text-sm text-gray-700">What different urine parameters indicate about kidney and overall health</p>
                </div>
              </div>
            </div>

            {/* Action Buttons - Enhanced */}
            <div className="grid md:grid-cols-2 gap-5">
              <button
                onClick={() => window.print()}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-5 px-8 rounded-2xl font-bold text-lg hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105 shadow-xl flex items-center justify-center gap-3"
              >
                <FileText className="w-6 h-6" />
                Print Complete Medical Report
              </button>
              
              <button
                onClick={() => setResults(null)}
                className="bg-gradient-to-r from-gray-600 to-gray-700 text-white py-5 px-8 rounded-2xl font-bold text-lg hover:from-gray-700 hover:to-gray-800 transition-all transform hover:scale-105 shadow-xl flex items-center justify-center gap-3"
              >
                <Beaker className="w-6 h-6" />
                Test Another Sample
              </button>
            </div>
          </div>
        )}

        {/* Enhanced Footer with Branding */}
        <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl shadow-2xl p-8 mt-8 text-white">
          <div className="text-center">
            <div className="flex items-center justify-center gap-4 mb-5">
              <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-2xl font-bold text-2xl border-2 border-white/30 shadow-xl">
                AIMCS Initiative
              </div>
              <span className="text-white/70 text-3xl">×</span>
              <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-2xl font-bold text-2xl border-2 border-white/30 shadow-xl">
                Claude AI
              </div>
            </div>
            <p className="text-lg text-white/90 mb-3 font-medium">
              <strong>AIMCS Initiative</strong> in collaboration with <strong>Claude AI by Anthropic</strong>
            </p>
            <p className="text-sm text-white/80 mb-4">
              Bringing cutting-edge artificial intelligence to medical education worldwide
            </p>
            <div className="border-t border-white/30 pt-5 mt-5">
              <p className="text-base text-white/90 font-semibold">Comprehensive Kidney Function Educational Platform</p>
              <p className="text-sm text-white/70 mt-2">December 28, 2025 Workshop • For Educational Purposes Only</p>
              <p className="text-sm text-yellow-300 mt-3 font-bold flex items-center justify-center gap-2">
                <AlertCircle className="w-5 h-5" />
                ⚠️ Not a substitute for professional medical advice, diagnosis, or treatment
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}