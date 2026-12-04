import { DiagnosticTest } from '@/types';

export const INITIAL_TESTS: DiagnosticTest[] = [
  {
    "id": "test-cbc-esr",
    "slug": "cbc-and-esr",
    "name": "CBC",
    "shortCode": "Complete Blood Count (CBC)",
    "category": "haematology",
    "categoryLabel": "Haematology",
    "categories": [
      "haematology",
      "fever-infection",
      "anaemia",
      "child-special",
      "allergy",
      "cancer-screening"
    ],
    "rateListPage": 1,
    "rateListOrder": 1,
    "description": "Complete Blood Count (CBC) — Essential baseline investigation for detecting systemic infections, anemia, leukemias, allergies, platelet disorders, and inflammatory conditions.",
    "price": 300,
    "discountedPrice": 300,
    "sampleType": "Blood (EDTA Whole Blood)",
    "tubeColor": "Purple / EDTA",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 15,
    "parameters": [
      "Haemoglobin (Hb)",
      "Total Leucocyte Count (TLC / WBC)",
      "RBC Count",
      "Platelet Count",
      "PCV / Hematocrit",
      "MCV",
      "MCH",
      "MCHC",
      "RDW-CV",
      "Neutrophils %",
      "Lymphocytes %",
      "Monocytes %",
      "Eosinophils %",
      "Basophils %",
      "Absolute Counts"
    ],
    "clinicalSignificance": "Essential baseline investigation for detecting systemic infections, anemia, leukemias, allergies, platelet disorders, and inflammatory conditions.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-lft",
    "slug": "liver-function-test-lft",
    "name": "LFT",
    "shortCode": "Liver Function Test (LFT)",
    "category": "liver-function",
    "categoryLabel": "Liver, Jaundice & Hepatitis",
    "categories": [
      "liver-function",
      "alcoholism",
      "senior-male",
      "senior-female"
    ],
    "rateListPage": 1,
    "rateListOrder": 2,
    "description": "Liver Function Test (LFT) — Assesses hepatic enzyme integrity, jaundice, fatty liver, cirrhosis, biliary tract function, and drug toxicity.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": true,
    "fastingHours": 8,
    "reportDeliveryHours": 12,
    "parametersCount": 10,
    "parameters": [
      "Bilirubin Total",
      "Bilirubin Direct",
      "Bilirubin Indirect",
      "SGOT / AST",
      "SGPT / ALT",
      "Alkaline Phosphatase (ALP)",
      "Total Protein",
      "Serum Albumin",
      "Serum Globulin",
      "A:G Ratio"
    ],
    "clinicalSignificance": "Assesses hepatic enzyme integrity, jaundice, fatty liver, cirrhosis, biliary tract function, and drug toxicity.",
    "preparationInstructions": [
      "Overnight fasting of 8 hours is required before sample collection.",
      "Plain drinking water is permitted.",
      "Avoid heavy fatty meals or alcohol the night before testing."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-kft-egfr",
    "slug": "kidney-function-test-kft-egfr",
    "name": "KFT",
    "shortCode": "Kidney Function Test (KFT)",
    "category": "diabetes-kidney",
    "categoryLabel": "Diabetes & Kidney Care",
    "categories": [
      "diabetes-kidney",
      "kidney-function",
      "alcoholism",
      "senior-male",
      "senior-female"
    ],
    "rateListPage": 1,
    "rateListOrder": 3,
    "description": "Kidney Function Test (KFT) — Evaluates renal filtration function, acute or chronic kidney disease, electrolyte/waste retention, and diabetic nephropathy.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 7,
    "parameters": [
      "Blood Urea",
      "Serum Creatinine",
      "Blood Urea Nitrogen (BUN)",
      "Uric Acid",
      "BUN / Creatinine Ratio",
      "Urea / Creatinine Ratio",
      "eGFR Level"
    ],
    "clinicalSignificance": "Evaluates renal filtration function, acute or chronic kidney disease, electrolyte/waste retention, and diabetic nephropathy.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-lipid-profile",
    "slug": "lipid-profile",
    "name": "Lipid Profile",
    "shortCode": "Complete Cholesterol & Lipids",
    "category": "heart-hypertension",
    "categoryLabel": "Heart & Hypertension",
    "categories": [
      "heart-hypertension",
      "lipid-profile",
      "alcoholism",
      "smoking",
      "stress"
    ],
    "rateListPage": 1,
    "rateListOrder": 4,
    "description": "Complete Cholesterol & Lipids — Measures blood lipids and cholesterol fractions to evaluate atherosclerosis, hypertension, and coronary artery risk.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": true,
    "fastingHours": 10,
    "reportDeliveryHours": 12,
    "parametersCount": 7,
    "parameters": [
      "Total Cholesterol",
      "Triglycerides",
      "HDL Cholesterol (Good)",
      "LDL Cholesterol (Bad)",
      "VLDL Cholesterol",
      "Cholesterol / HDL Ratio",
      "LDL / HDL Ratio"
    ],
    "clinicalSignificance": "Measures blood lipids and cholesterol fractions to evaluate atherosclerosis, hypertension, and coronary artery risk.",
    "preparationInstructions": [
      "Overnight fasting of 10 hours is required before sample collection.",
      "Plain drinking water is permitted.",
      "Avoid heavy fatty meals or alcohol the night before testing."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-thyroid-profile",
    "slug": "thyroid-profile-total",
    "name": "Thyroid Profile",
    "shortCode": "Total T3, T4 & TSH",
    "category": "thyroid",
    "categoryLabel": "Thyroid Care",
    "categories": [
      "thyroid",
      "pregnancy-care",
      "infertility",
      "hormonal",
      "female-special",
      "senior-female"
    ],
    "rateListPage": 1,
    "rateListOrder": 5,
    "description": "Total T3, T4 & TSH — Screens and monitors hypothyroidism, hyperthyroidism, metabolic disorders, fatigue, and endocrine balance.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 3,
    "parameters": [
      "Total Triiodothyronine (T3)",
      "Total Thyroxine (T4)",
      "Thyroid Stimulating Hormone (TSH)"
    ],
    "clinicalSignificance": "Screens and monitors hypothyroidism, hyperthyroidism, metabolic disorders, fatigue, and endocrine balance.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-vitamin-d",
    "slug": "vitamin-d-25-hydroxy",
    "name": "Vitamin D3",
    "shortCode": "25-Hydroxy Vitamin D3",
    "category": "vitamins-minerals",
    "categoryLabel": "Vitamins & Minerals",
    "categories": [
      "vitamins-minerals",
      "joint-bone",
      "child-special",
      "female-special",
      "senior-male",
      "senior-female"
    ],
    "rateListPage": 1,
    "rateListOrder": 6,
    "description": "25-Hydroxy Vitamin D3 — Assesses Vitamin D3 stores essential for bone calcium absorption, muscle strength, immunity, and hair follicle cycling.",
    "price": 599,
    "discountedPrice": 599,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "25-OH Vitamin D3 Total"
    ],
    "clinicalSignificance": "Assesses Vitamin D3 stores essential for bone calcium absorption, muscle strength, immunity, and hair follicle cycling.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-vitamin-b12",
    "slug": "vitamin-b12-cyanocobalamin",
    "name": "Vitamin B12",
    "shortCode": "Cyanocobalamin",
    "category": "vitamins-minerals",
    "categoryLabel": "Vitamins & Minerals",
    "categories": [
      "vitamins-minerals",
      "anaemia",
      "alcoholism",
      "stress",
      "senior-male",
      "senior-female"
    ],
    "rateListPage": 1,
    "rateListOrder": 7,
    "description": "Cyanocobalamin — Evaluates nerve conduction health, memory, red blood cell maturation, tingling sensations, and B12 deficiency anemia.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Serum Vitamin B12"
    ],
    "clinicalSignificance": "Evaluates nerve conduction health, memory, red blood cell maturation, tingling sensations, and B12 deficiency anemia.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-pdf-iron-studies",
    "slug": "iron-studies",
    "name": "Iron Studies",
    "shortCode": "Complete Iron, TIBC & Ferritin",
    "category": "anaemia",
    "categoryLabel": "Anaemia & Iron Deficiency",
    "categories": [
      "anaemia",
      "vitamins-minerals",
      "female-special",
      "pregnancy-care"
    ],
    "rateListPage": 1,
    "rateListOrder": 8,
    "description": "Complete Iron, TIBC & Ferritin — Comprehensive panel assessing circulating iron, transport capacity, and cellular iron stores to diagnose iron-deficiency or overload disorders.",
    "price": 799,
    "discountedPrice": 799,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": true,
    "fastingHours": 10,
    "reportDeliveryHours": 12,
    "parametersCount": 5,
    "parameters": [
      "Serum Iron",
      "Total Iron Binding Capacity (TIBC)",
      "UIBC",
      "Transferrin Saturation %",
      "Serum Ferritin"
    ],
    "clinicalSignificance": "Comprehensive panel assessing circulating iron, transport capacity, and cellular iron stores to diagnose iron-deficiency or overload disorders.",
    "preparationInstructions": [
      "Overnight fasting of 10 hours is required before sample collection.",
      "Plain drinking water is permitted.",
      "Avoid heavy fatty meals or alcohol the night before testing."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-hba1c",
    "slug": "hba1c-glycated-hemoglobin",
    "name": "HBA1C",
    "shortCode": "Glycated Hemoglobin (3-Month Sugar)",
    "category": "diabetes-kidney",
    "categoryLabel": "Diabetes & Kidney Care",
    "categories": [
      "diabetes-kidney",
      "diabetes",
      "senior-male",
      "senior-female",
      "smoking"
    ],
    "rateListPage": 1,
    "rateListOrder": 9,
    "description": "Glycated Hemoglobin (3-Month Sugar) — Gold-standard test reflecting average blood glucose levels over the past 2–3 months for diabetes diagnosis and glycemic monitoring.",
    "price": 299,
    "discountedPrice": 299,
    "sampleType": "Blood (EDTA Whole Blood)",
    "tubeColor": "Purple / EDTA",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 2,
    "parameters": [
      "HbA1c (% Glycated Hemoglobin)",
      "Estimated Average Glucose (eAG)"
    ],
    "clinicalSignificance": "Gold-standard test reflecting average blood glucose levels over the past 2–3 months for diabetes diagnosis and glycemic monitoring.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-pdf-urine-culture",
    "slug": "urine-culture",
    "name": "Urine Culture",
    "shortCode": "Urine Culture & Sensitivity",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "categories": [
      "fever-infection",
      "pregnancy-care",
      "female-special",
      "diabetes-kidney"
    ],
    "rateListPage": 1,
    "rateListOrder": 10,
    "description": "Urine Culture & Sensitivity — Identifies urinary tract bacterial pathogens and determines exact antibiotic sensitivity for targeted UTI treatment.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Urine",
    "tubeColor": "Sterile Container",
    "fastingRequired": false,
    "reportDeliveryHours": 48,
    "parametersCount": 3,
    "parameters": [
      "Bacterial / Fungal Organism Isolation",
      "Colony Count (CFU/mL)",
      "Antibiotic Susceptibility (MIC) Panel"
    ],
    "clinicalSignificance": "Identifies urinary tract bacterial pathogens and determines exact antibiotic sensitivity for targeted UTI treatment.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-pdf-blood-culture",
    "slug": "blood-culture",
    "name": "Blood Culture",
    "shortCode": "Blood Culture & Sensitivity",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "categories": [
      "fever-infection"
    ],
    "rateListPage": 1,
    "rateListOrder": 11,
    "description": "Blood Culture & Sensitivity — Detects bacteremia, enteric fever, and bloodstream infections with targeted antimicrobial sensitivity.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Blood (Culture Broth)",
    "tubeColor": "Sterile Container",
    "fastingRequired": false,
    "reportDeliveryHours": 72,
    "parametersCount": 3,
    "parameters": [
      "Aerobic Bacterial Growth Screening",
      "Organism Identification",
      "Antibiotic Sensitivity Panel"
    ],
    "clinicalSignificance": "Detects bacteremia, enteric fever, and bloodstream infections with targeted antimicrobial sensitivity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-pdf-semen-culture",
    "slug": "semen-culture",
    "name": "Semen Culture",
    "shortCode": "Semen Culture & Sensitivity",
    "category": "infertility",
    "categoryLabel": "Infertility & Reproductive",
    "categories": [
      "infertility",
      "male-special",
      "std"
    ],
    "rateListPage": 1,
    "rateListOrder": 12,
    "description": "Semen Culture & Sensitivity — Detects bacterial infections in male reproductive tract contributing to infertility, prostatitis, or leukocytospermia.",
    "price": 499,
    "discountedPrice": 499,
    "sampleType": "Swab",
    "tubeColor": "Sterile Container",
    "fastingRequired": false,
    "reportDeliveryHours": 48,
    "parametersCount": 3,
    "parameters": [
      "Pathogen Culture Isolation",
      "Pus Cells / Microscopy",
      "Antibiotic Sensitivity Panel"
    ],
    "clinicalSignificance": "Detects bacterial infections in male reproductive tract contributing to infertility, prostatitis, or leukocytospermia.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-crp-quantitative",
    "slug": "c-reactive-protein-crp",
    "name": "CRP Quantitative",
    "shortCode": "C-Reactive Protein (Quantitative)",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "categories": [
      "fever-infection",
      "joint-bone",
      "senior-male",
      "senior-female"
    ],
    "rateListPage": 1,
    "rateListOrder": 13,
    "description": "C-Reactive Protein (Quantitative) — Quantitative inflammatory biomarker detecting acute bacterial infections, post-operative inflammation, and autoimmune flares.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Serum C-Reactive Protein (mg/L)"
    ],
    "clinicalSignificance": "Quantitative inflammatory biomarker detecting acute bacterial infections, post-operative inflammation, and autoimmune flares.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-pdf-hscrp",
    "slug": "hscrp",
    "name": "HsCRP",
    "shortCode": "High-Sensitivity CRP (Cardiac)",
    "category": "heart-hypertension",
    "categoryLabel": "Heart & Hypertension",
    "categories": [
      "heart-hypertension",
      "smoking",
      "stress",
      "senior-male",
      "senior-female"
    ],
    "rateListPage": 1,
    "rateListOrder": 14,
    "description": "High-Sensitivity CRP (Cardiac) — Evaluates low-grade vascular and arterial wall inflammation to stratify coronary heart disease and stroke risk.",
    "price": 499,
    "discountedPrice": 499,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "High-Sensitivity C-Reactive Protein (mg/L)"
    ],
    "clinicalSignificance": "Evaluates low-grade vascular and arterial wall inflammation to stratify coronary heart disease and stroke risk.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-pdf-tsh",
    "slug": "tsh",
    "name": "TSH",
    "shortCode": "Thyroid Stimulating Hormone (Ultrasensitive)",
    "category": "thyroid",
    "categoryLabel": "Thyroid Care",
    "categories": [
      "thyroid",
      "pregnancy-care",
      "infertility",
      "hormonal",
      "female-special"
    ],
    "rateListPage": 1,
    "rateListOrder": 15,
    "description": "Thyroid Stimulating Hormone (Ultrasensitive) — First-line ultrasensitive screening test for hyperthyroidism, hypothyroidism, and thyroid therapy titration.",
    "price": 250,
    "discountedPrice": 250,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Ultrasensitive TSH (µIU/mL)"
    ],
    "clinicalSignificance": "First-line ultrasensitive screening test for hyperthyroidism, hypothyroidism, and thyroid therapy titration.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-pdf-anti-ccp",
    "slug": "anti-ccp",
    "name": "Anti CCP",
    "shortCode": "Anti-Cyclic Citrullinated Peptide",
    "category": "joint-bone",
    "categoryLabel": "Joint Pain & Bone Health",
    "categories": [
      "joint-bone",
      "senior-male",
      "senior-female"
    ],
    "rateListPage": 1,
    "rateListOrder": 16,
    "description": "Anti-Cyclic Citrullinated Peptide — Highly specific autoimmune antibody marker for early diagnosis and prognosis of Rheumatoid Arthritis (RA).",
    "price": 699,
    "discountedPrice": 699,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 1,
    "parameters": [
      "Anti-CCP IgG Antibody (U/mL)"
    ],
    "clinicalSignificance": "Highly specific autoimmune antibody marker for early diagnosis and prognosis of Rheumatoid Arthritis (RA).",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-ra-factor",
    "slug": "ra-factor",
    "name": "RA Factor",
    "shortCode": "Rheumatoid Factor",
    "category": "joint-bone",
    "categoryLabel": "Joint Pain & Bone Health",
    "categories": [
      "joint-bone",
      "senior-male",
      "senior-female"
    ],
    "rateListPage": 1,
    "rateListOrder": 17,
    "description": "Rheumatoid Factor — Evaluates joint swelling, stiffness, and rheumatoid arthritis alongside Anti-CCP and inflammatory markers.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Rheumatoid Factor (RF)"
    ],
    "clinicalSignificance": "Evaluates joint swelling, stiffness, and rheumatoid arthritis alongside Anti-CCP and inflammatory markers.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-uric-acid",
    "slug": "uric-acid",
    "name": "Uric Acid",
    "shortCode": "Serum Uric Acid",
    "category": "joint-bone",
    "categoryLabel": "Joint Pain & Bone Health",
    "categories": [
      "joint-bone",
      "diabetes-kidney",
      "alcoholism"
    ],
    "rateListPage": 1,
    "rateListOrder": 18,
    "description": "Serum Uric Acid — Screens for hyperuricemia, painful gout crystal arthritis, uric acid kidney stones, and metabolic turnover.",
    "price": 150,
    "discountedPrice": 150,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Serum Uric Acid (mg/dL)"
    ],
    "clinicalSignificance": "Screens for hyperuricemia, painful gout crystal arthritis, uric acid kidney stones, and metabolic turnover.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-ca125",
    "slug": "ca125",
    "name": "CA125",
    "shortCode": "CA-125 Ovarian Tumor Marker",
    "category": "cancer-screening",
    "categoryLabel": "Cancer Screening",
    "categories": [
      "cancer-screening",
      "female-special",
      "senior-female"
    ],
    "rateListPage": 1,
    "rateListOrder": 19,
    "description": "CA-125 Ovarian Tumor Marker — Glycoprotein biomarker utilized in ovarian evaluation, endometriosis monitoring, and gynecological oncology follow-up.",
    "price": 699,
    "discountedPrice": 699,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "CA-125 Antigen (U/mL)"
    ],
    "clinicalSignificance": "Glycoprotein biomarker utilized in ovarian evaluation, endometriosis monitoring, and gynecological oncology follow-up.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-hla-b27",
    "slug": "hla-b27",
    "name": "HLA B-27",
    "shortCode": "HLA-B27 (Flow Cytometry)",
    "category": "joint-bone",
    "categoryLabel": "Joint Pain & Bone Health",
    "categories": [
      "joint-bone"
    ],
    "rateListPage": 1,
    "rateListOrder": 20,
    "description": "HLA-B27 (Flow Cytometry) — Screens for genetic predisposition to Ankylosing Spondylitis, reactive arthritis, and anterior uveitis.",
    "price": 1299,
    "discountedPrice": 1299,
    "sampleType": "Blood (EDTA Whole Blood)",
    "tubeColor": "Purple / EDTA",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 1,
    "parameters": [
      "HLA-B27 Antigen Surface Expression"
    ],
    "clinicalSignificance": "Screens for genetic predisposition to Ankylosing Spondylitis, reactive arthritis, and anterior uveitis.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-hla-b27-pcr",
    "slug": "hla-b27-pcr",
    "name": "HLA B-27 PCR",
    "shortCode": "HLA-B27 Real-Time PCR",
    "category": "joint-bone",
    "categoryLabel": "Joint Pain & Bone Health",
    "categories": [
      "joint-bone"
    ],
    "rateListPage": 1,
    "rateListOrder": 21,
    "description": "HLA-B27 Real-Time PCR — Gold-standard molecular DNA detection of HLA-B27 allele for confirmatory spondyloarthropathy workup.",
    "price": 1599,
    "discountedPrice": 1599,
    "sampleType": "Blood (EDTA Whole Blood)",
    "tubeColor": "Purple / EDTA",
    "fastingRequired": false,
    "reportDeliveryHours": 48,
    "parametersCount": 1,
    "parameters": [
      "HLA-B27 DNA Allele Detection (RT-PCR)"
    ],
    "clinicalSignificance": "Gold-standard molecular DNA detection of HLA-B27 allele for confirmatory spondyloarthropathy workup.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-s-ana",
    "slug": "s-ana",
    "name": "S. ANA",
    "shortCode": "Serum Antinuclear Antibody (ELISA)",
    "category": "joint-bone",
    "categoryLabel": "Joint Pain & Bone Health",
    "categories": [
      "joint-bone",
      "female-special"
    ],
    "rateListPage": 1,
    "rateListOrder": 22,
    "description": "Serum Antinuclear Antibody (ELISA) — Initial autoimmune screening test for Systemic Lupus Erythematosus (SLE), connective tissue disorders, and vasculitis.",
    "price": 499,
    "discountedPrice": 499,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 1,
    "parameters": [
      "Antinuclear Antibody (ANA) Screen"
    ],
    "clinicalSignificance": "Initial autoimmune screening test for Systemic Lupus Erythematosus (SLE), connective tissue disorders, and vasculitis.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-ana-by-ifa",
    "slug": "ana-by-ifa",
    "name": "ANA by IFA",
    "shortCode": "ANA by Indirect Immunofluorescence",
    "category": "joint-bone",
    "categoryLabel": "Joint Pain & Bone Health",
    "categories": [
      "joint-bone",
      "female-special"
    ],
    "rateListPage": 1,
    "rateListOrder": 23,
    "description": "ANA by Indirect Immunofluorescence — Confirmatory gold-standard IFA method providing titer and staining pattern for autoimmune rheumatic diseases.",
    "price": 699,
    "discountedPrice": 699,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 2,
    "parameters": [
      "ANA Titer",
      "Fluorescence Pattern (Homogeneous / Speckled / Nucleolar / Centromere)"
    ],
    "clinicalSignificance": "Confirmatory gold-standard IFA method providing titer and staining pattern for autoimmune rheumatic diseases.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-pt-inr",
    "slug": "pt-inr",
    "name": "PT / INR",
    "shortCode": "Prothrombin Time & INR",
    "category": "haematology",
    "categoryLabel": "Haematology",
    "categories": [
      "haematology",
      "heart-hypertension",
      "liver-function"
    ],
    "rateListPage": 1,
    "rateListOrder": 24,
    "description": "Prothrombin Time & INR — Monitors extrinsic coagulation pathway, pre-surgical bleeding risk, liver synthetic capacity, and warfarin anticoagulant therapy.",
    "price": 299,
    "discountedPrice": 299,
    "sampleType": "Blood (Citrated Plasma)",
    "tubeColor": "Light Blue / Citrate",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 3,
    "parameters": [
      "Prothrombin Time (Seconds)",
      "Control Time",
      "International Normalized Ratio (INR)"
    ],
    "clinicalSignificance": "Monitors extrinsic coagulation pathway, pre-surgical bleeding risk, liver synthetic capacity, and warfarin anticoagulant therapy.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-aptt",
    "slug": "aptt",
    "name": "APTT",
    "shortCode": "Activated Partial Thromboplastin Time",
    "category": "haematology",
    "categoryLabel": "Haematology",
    "categories": [
      "haematology",
      "heart-hypertension"
    ],
    "rateListPage": 1,
    "rateListOrder": 25,
    "description": "Activated Partial Thromboplastin Time — Evaluates intrinsic blood clotting factors, heparin monitoring, and unexplained bruising or prolonged bleeding.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Blood (Citrated Plasma)",
    "tubeColor": "Light Blue / Citrate",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 2,
    "parameters": [
      "APTT Test Time (Seconds)",
      "Mean Normal Control Time"
    ],
    "clinicalSignificance": "Evaluates intrinsic blood clotting factors, heparin monitoring, and unexplained bruising or prolonged bleeding.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-amylase",
    "slug": "amylase",
    "name": "Amylase",
    "shortCode": "Serum Amylase",
    "category": "liver-function",
    "categoryLabel": "Liver, Jaundice & Hepatitis",
    "categories": [
      "liver-function",
      "alcoholism"
    ],
    "rateListPage": 1,
    "rateListOrder": 26,
    "description": "Serum Amylase — Digestive enzyme marker primarily raised in acute pancreatitis, salivary gland inflammation, and abdominal pain.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Serum Amylase (U/L)"
    ],
    "clinicalSignificance": "Digestive enzyme marker primarily raised in acute pancreatitis, salivary gland inflammation, and abdominal pain.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-lipase",
    "slug": "lipase",
    "name": "Lipase",
    "shortCode": "Serum Lipase",
    "category": "liver-function",
    "categoryLabel": "Liver, Jaundice & Hepatitis",
    "categories": [
      "liver-function",
      "alcoholism"
    ],
    "rateListPage": 1,
    "rateListOrder": 27,
    "description": "Serum Lipase — Highly specific pancreatic enzyme indicator for diagnosing acute or chronic pancreatitis and biliary disease.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Serum Lipase (U/L)"
    ],
    "clinicalSignificance": "Highly specific pancreatic enzyme indicator for diagnosing acute or chronic pancreatitis and biliary disease.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-iron-profile-basic",
    "slug": "iron-profile-basic",
    "name": "Iron Profile Basic",
    "shortCode": "Serum Iron, TIBC & Transferrin",
    "category": "anaemia",
    "categoryLabel": "Anaemia & Iron Deficiency",
    "categories": [
      "anaemia",
      "vitamins-minerals",
      "female-special"
    ],
    "rateListPage": 2,
    "rateListOrder": 2,
    "description": "Serum Iron, TIBC & Transferrin — Core iron profile evaluating iron depletion, transport capacity, fatigue, pallor, and hair thinning.",
    "price": 499,
    "discountedPrice": 499,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": true,
    "fastingHours": 10,
    "reportDeliveryHours": 12,
    "parametersCount": 4,
    "parameters": [
      "Serum Iron",
      "TIBC (Total Iron Binding Capacity)",
      "UIBC",
      "Transferrin Saturation %"
    ],
    "clinicalSignificance": "Core iron profile evaluating iron depletion, transport capacity, fatigue, pallor, and hair thinning.",
    "preparationInstructions": [
      "Overnight fasting of 10 hours is required before sample collection.",
      "Plain drinking water is permitted.",
      "Avoid heavy fatty meals or alcohol the night before testing."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-fever-profile-basic",
    "slug": "fever-profile-basic",
    "name": "Fever Profile Basic",
    "shortCode": "CBC, Malaria, Typhidot & Urine R/M",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "categories": [
      "fever-infection",
      "child-special"
    ],
    "rateListPage": 2,
    "rateListOrder": 3,
    "description": "CBC, Malaria, Typhidot & Urine R/M — Cost-effective acute fever panel screening for common bacterial, protozoal, and viral causes of persistent fever.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Blood & Urine",
    "tubeColor": "Purple / EDTA & Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 4,
    "parameters": [
      "CBC Complete Blood Count",
      "Malaria Antigen",
      "TyphiDot Screening",
      "Urine Routine Examination"
    ],
    "clinicalSignificance": "Cost-effective acute fever panel screening for common bacterial, protozoal, and viral causes of persistent fever.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-dual-marker",
    "slug": "dual-marker",
    "name": "Dual Marker",
    "shortCode": "First Trimester Screening (Free β-hCG + PAPP-A)",
    "category": "pregnancy-care",
    "categoryLabel": "Pregnancy Time?",
    "categories": [
      "pregnancy-care",
      "female-special"
    ],
    "rateListPage": 2,
    "rateListOrder": 4,
    "description": "First Trimester Screening (Free β-hCG + PAPP-A) — First-trimester prenatal screening (11–13+6 weeks) assessing chromosomal risk including Down Syndrome and Edwards Syndrome.",
    "price": 1350,
    "discountedPrice": 1350,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 3,
    "parameters": [
      "Free Beta-hCG",
      "PAPP-A (Pregnancy Associated Plasma Protein A)",
      "Trisomy 21 / 18 / 13 Risk Calculation"
    ],
    "clinicalSignificance": "First-trimester prenatal screening (11–13+6 weeks) assessing chromosomal risk including Down Syndrome and Edwards Syndrome.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-triple-marker",
    "slug": "triple-marker",
    "name": "Triple Marker",
    "shortCode": "Second Trimester Screen (AFP, β-hCG, uE3)",
    "category": "pregnancy-care",
    "categoryLabel": "Pregnancy Time?",
    "categories": [
      "pregnancy-care",
      "female-special"
    ],
    "rateListPage": 2,
    "rateListOrder": 5,
    "description": "Second Trimester Screen (AFP, β-hCG, uE3) — Second-trimester maternal screening (15–20 weeks) estimating risk for open neural tube defects and chromosomal anomalies.",
    "price": 1250,
    "discountedPrice": 1250,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 4,
    "parameters": [
      "Alpha-Fetoprotein (AFP)",
      "Beta-hCG",
      "Unconjugated Estriol (uE3)",
      "Neural Tube & Trisomy Risk Graph"
    ],
    "clinicalSignificance": "Second-trimester maternal screening (15–20 weeks) estimating risk for open neural tube defects and chromosomal anomalies.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-quadruple-marker",
    "slug": "quadruple-marker",
    "name": "Quadruple Marker",
    "shortCode": "Second Trimester Screen (AFP, β-hCG, uE3, Inhibin A)",
    "category": "pregnancy-care",
    "categoryLabel": "Pregnancy Time?",
    "categories": [
      "pregnancy-care",
      "female-special"
    ],
    "rateListPage": 2,
    "rateListOrder": 6,
    "description": "Second Trimester Screen (AFP, β-hCG, uE3, Inhibin A) — Higher-sensitivity second trimester maternal blood screen incorporating Inhibin-A for enhanced fetal anomaly screening.",
    "price": 1850,
    "discountedPrice": 1850,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 4,
    "parameters": [
      "Alpha-Fetoprotein (AFP)",
      "Beta-hCG",
      "Unconjugated Estriol (uE3)",
      "Dimeric Inhibin-A"
    ],
    "clinicalSignificance": "Higher-sensitivity second trimester maternal blood screen incorporating Inhibin-A for enhanced fetal anomaly screening.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-dengue-ns1",
    "slug": "dengue-ns1-antigen",
    "name": "Dengue NS1 Antigen",
    "shortCode": "Dengue NS1 ELISA / Antigen",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "categories": [
      "fever-infection",
      "child-special"
    ],
    "rateListPage": 2,
    "rateListOrder": 7,
    "description": "Dengue NS1 ELISA / Antigen — Early Day 1–5 detection of Dengue virus infection before antibody seroconversion occurs.",
    "price": 499,
    "discountedPrice": 499,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Dengue NS1 Viral Antigen"
    ],
    "clinicalSignificance": "Early Day 1–5 detection of Dengue virus infection before antibody seroconversion occurs.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-dengue-serology",
    "slug": "dengue-serology",
    "name": "Dengue Serology",
    "shortCode": "Complete Dengue NS1, IgG & IgM",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "categories": [
      "fever-infection",
      "child-special"
    ],
    "rateListPage": 2,
    "rateListOrder": 8,
    "description": "Complete Dengue NS1, IgG & IgM — Complete serological profile differentiating primary, secondary, early-phase, and late-phase dengue fever.",
    "price": 999,
    "discountedPrice": 999,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 3,
    "parameters": [
      "Dengue NS1 Antigen",
      "Dengue IgG Antibody",
      "Dengue IgM Antibody"
    ],
    "clinicalSignificance": "Complete serological profile differentiating primary, secondary, early-phase, and late-phase dengue fever.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-dengue-igg",
    "slug": "dengue-igg",
    "name": "Dengue IgG",
    "shortCode": "Dengue IgG Antibody",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "categories": [
      "fever-infection"
    ],
    "rateListPage": 2,
    "rateListOrder": 9,
    "description": "Dengue IgG Antibody — Detects past dengue exposure or secondary dengue infection phase.",
    "price": 499,
    "discountedPrice": 499,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Dengue Virus IgG Antibody"
    ],
    "clinicalSignificance": "Detects past dengue exposure or secondary dengue infection phase.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-dengue-igm",
    "slug": "dengue-igm",
    "name": "Dengue IgM",
    "shortCode": "Dengue IgM Antibody",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "categories": [
      "fever-infection"
    ],
    "rateListPage": 2,
    "rateListOrder": 10,
    "description": "Dengue IgM Antibody — Identifies recent/acute primary dengue infection typically detectable from Day 4–5 of fever.",
    "price": 499,
    "discountedPrice": 499,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Dengue Virus IgM Antibody"
    ],
    "clinicalSignificance": "Identifies recent/acute primary dengue infection typically detectable from Day 4–5 of fever.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-typhidot-igm",
    "slug": "typhidot-igm",
    "name": "Typhidot IgM",
    "shortCode": "Salmonella Typhi IgM",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "categories": [
      "fever-infection",
      "child-special"
    ],
    "rateListPage": 2,
    "rateListOrder": 11,
    "description": "Salmonella Typhi IgM — Rapid detection of acute Salmonella Typhi (typhoid fever) within days of symptom onset.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Salmonella Typhi IgM Antibody"
    ],
    "clinicalSignificance": "Rapid detection of acute Salmonella Typhi (typhoid fever) within days of symptom onset.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-typhidot-igg",
    "slug": "typhidot-igg",
    "name": "Typhidot IgG",
    "shortCode": "Salmonella Typhi IgG",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "categories": [
      "fever-infection"
    ],
    "rateListPage": 2,
    "rateListOrder": 12,
    "description": "Salmonella Typhi IgG — Detects sub-acute or past Salmonella Typhi infection alongside IgM.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Salmonella Typhi IgG Antibody"
    ],
    "clinicalSignificance": "Detects sub-acute or past Salmonella Typhi infection alongside IgM.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-malaria-antigen",
    "slug": "malaria-antigen",
    "name": "Malaria Antigen",
    "shortCode": "P. falciparum & P. vivax Rapid Antigen",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "categories": [
      "fever-infection",
      "child-special"
    ],
    "rateListPage": 2,
    "rateListOrder": 13,
    "description": "P. falciparum & P. vivax Rapid Antigen — Rapid detection of malarial parasites (P. vivax and P. falciparum) in patients with chills and high fever.",
    "price": 599,
    "discountedPrice": 599,
    "sampleType": "Blood (EDTA Whole Blood)",
    "tubeColor": "Purple / EDTA",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 2,
    "parameters": [
      "Plasmodium falciparum HRP-II Antigen",
      "Plasmodium vivax / pan-LDH Antigen"
    ],
    "clinicalSignificance": "Rapid detection of malarial parasites (P. vivax and P. falciparum) in patients with chills and high fever.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-chikungunya",
    "slug": "chikungunya",
    "name": "Chikungunya",
    "shortCode": "Chikungunya IgM Antibody",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "categories": [
      "fever-infection",
      "joint-bone"
    ],
    "rateListPage": 2,
    "rateListOrder": 14,
    "description": "Chikungunya IgM Antibody — Confirms viral etiology in acute fever accompanied by severe arthralgia / joint pain.",
    "price": 599,
    "discountedPrice": 599,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Chikungunya Virus IgM Antibody"
    ],
    "clinicalSignificance": "Confirms viral etiology in acute fever accompanied by severe arthralgia / joint pain.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-igg",
    "slug": "immunoglobulin-igg",
    "name": "Immunoglobulin IgG",
    "shortCode": "Serum Total IgG",
    "category": "allergy",
    "categoryLabel": "Allergy",
    "categories": [
      "allergy",
      "fever-infection"
    ],
    "rateListPage": 2,
    "rateListOrder": 15,
    "description": "Serum Total IgG — Evaluates humoral immunity, recurrent infections, immune deficiency, and chronic inflammatory disorders.",
    "price": 599,
    "discountedPrice": 599,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 1,
    "parameters": [
      "Serum Immunoglobulin G (IgG mg/dL)"
    ],
    "clinicalSignificance": "Evaluates humoral immunity, recurrent infections, immune deficiency, and chronic inflammatory disorders.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-cortisol-morning",
    "slug": "s-cortisol-morning",
    "name": "S. Cortisol Morning",
    "shortCode": "8 AM Basal Serum Cortisol",
    "category": "hormonal",
    "categoryLabel": "Hormonal Imbalance?",
    "categories": [
      "hormonal",
      "stress"
    ],
    "rateListPage": 2,
    "rateListOrder": 16,
    "description": "8 AM Basal Serum Cortisol — Measured between 7–9 AM to assess adrenal axis peak activity, Cushing syndrome, Addison disease, and chronic stress.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Morning Basal Cortisol (µg/dL)"
    ],
    "clinicalSignificance": "Measured between 7–9 AM to assess adrenal axis peak activity, Cushing syndrome, Addison disease, and chronic stress.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-cortisol-evening",
    "slug": "s-cortisol-evening",
    "name": "S. Cortisol Evening",
    "shortCode": "4 PM Evening Serum Cortisol",
    "category": "hormonal",
    "categoryLabel": "Hormonal Imbalance?",
    "categories": [
      "hormonal",
      "stress"
    ],
    "rateListPage": 2,
    "rateListOrder": 17,
    "description": "4 PM Evening Serum Cortisol — Evaluates loss of diurnal cortisol nadir in hypercortisolism and stress axis dysregulation.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Evening Diurnal Cortisol (µg/dL)"
    ],
    "clinicalSignificance": "Evaluates loss of diurnal cortisol nadir in hypercortisolism and stress axis dysregulation.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-insulin-fasting",
    "slug": "s-insulin-fasting",
    "name": "S. Insulin Fasting",
    "shortCode": "Fasting Serum Insulin",
    "category": "diabetes-kidney",
    "categoryLabel": "Diabetes & Kidney Care",
    "categories": [
      "diabetes-kidney",
      "hormonal",
      "infertility"
    ],
    "rateListPage": 2,
    "rateListOrder": 18,
    "description": "Fasting Serum Insulin — Assesses insulin resistance (HOMA-IR), PCOS metabolic status, pre-diabetes, and fasting hypoglycemia.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": true,
    "fastingHours": 10,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Fasting Serum Insulin (µU/mL)"
    ],
    "clinicalSignificance": "Assesses insulin resistance (HOMA-IR), PCOS metabolic status, pre-diabetes, and fasting hypoglycemia.",
    "preparationInstructions": [
      "Overnight fasting of 10 hours is required before sample collection.",
      "Plain drinking water is permitted.",
      "Avoid heavy fatty meals or alcohol the night before testing."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-insulin-pp",
    "slug": "insulin-pp",
    "name": "Insulin P.P.",
    "shortCode": "Post-Prandial Serum Insulin",
    "category": "diabetes-kidney",
    "categoryLabel": "Diabetes & Kidney Care",
    "categories": [
      "diabetes-kidney",
      "hormonal"
    ],
    "rateListPage": 2,
    "rateListOrder": 19,
    "description": "Post-Prandial Serum Insulin — Measures post-meal pancreatic beta-cell insulin response and post-prandial hyperinsulinemia.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "2-Hour Post-Meal Serum Insulin (µU/mL)"
    ],
    "clinicalSignificance": "Measures post-meal pancreatic beta-cell insulin response and post-prandial hyperinsulinemia.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-complete-allergy-profile",
    "slug": "complete-allergy-profile",
    "name": "Complete Allergy Profile",
    "shortCode": "Comprehensive Allergy Panel (Food + Inhalant)",
    "category": "allergy",
    "categoryLabel": "Allergy",
    "categories": [
      "allergy"
    ],
    "rateListPage": 2,
    "rateListOrder": 20,
    "description": "Comprehensive Allergy Panel (Food + Inhalant) — Comprehensive allergen-specific IgE panel identifying triggers for asthma, hives, allergic rhinitis, and food reactions.",
    "price": 3500,
    "discountedPrice": 3500,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 72,
    "parametersCount": 3,
    "parameters": [
      "Food Allergens (Dairy, Nuts, Wheat, Non-Veg)",
      "Inhalant Allergens (Dust Mites, Pollen, Mold, Dander)",
      "Total IgE Correlation"
    ],
    "clinicalSignificance": "Comprehensive allergen-specific IgE panel identifying triggers for asthma, hives, allergic rhinitis, and food reactions.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-bactee-blood-cs",
    "slug": "bactee-blood-cs",
    "name": "Bactee Blood C/S",
    "shortCode": "Automated BacT/ALERT Blood Culture & Sensitivity",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "categories": [
      "fever-infection"
    ],
    "rateListPage": 2,
    "rateListOrder": 21,
    "description": "Automated BacT/ALERT Blood Culture & Sensitivity — Rapid continuous-monitoring automated blood culture system for higher-sensitivity detection of sepsis and occult bacteremia.",
    "price": 899,
    "discountedPrice": 899,
    "sampleType": "Blood (Automated Culture Bottle)",
    "tubeColor": "Sterile Container",
    "fastingRequired": false,
    "reportDeliveryHours": 72,
    "parametersCount": 3,
    "parameters": [
      "Automated Continuous Blood Culture Incubation",
      "Organism Identification",
      "MIC Antibiotic Sensitivity"
    ],
    "clinicalSignificance": "Rapid continuous-monitoring automated blood culture system for higher-sensitivity detection of sepsis and occult bacteremia.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-anti-hcv",
    "slug": "anti-hcv-antibody",
    "name": "Anti HCV Antibody",
    "shortCode": "Hepatitis C Virus Antibody",
    "category": "liver-function",
    "categoryLabel": "Liver, Jaundice & Hepatitis",
    "categories": [
      "liver-function",
      "std"
    ],
    "rateListPage": 2,
    "rateListOrder": 22,
    "description": "Hepatitis C Virus Antibody — Screens for Hepatitis C viral infection in pre-operative checks, liver enzyme elevation, and blood-borne safety panels.",
    "price": 599,
    "discountedPrice": 599,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Anti-HCV Total Antibody (CLIA)"
    ],
    "clinicalSignificance": "Screens for Hepatitis C viral infection in pre-operative checks, liver enzyme elevation, and blood-borne safety panels.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-hiv-1-2",
    "slug": "hiv-1-and-2nd",
    "name": "HIV 1 & 2nd",
    "shortCode": "HIV 1 & 2 Antigen/Antibody Screen",
    "category": "std",
    "categoryLabel": "STD",
    "categories": [
      "std",
      "pregnancy-care"
    ],
    "rateListPage": 2,
    "rateListOrder": 23,
    "description": "HIV 1 & 2 Antigen/Antibody Screen — Confidential high-sensitivity immunological screen for HIV-1 and HIV-2 antibodies and p24 antigen.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "HIV-1 & HIV-2 Antibody / p24 Antigen (4th Gen CLIA)"
    ],
    "clinicalSignificance": "Confidential high-sensitivity immunological screen for HIV-1 and HIV-2 antibodies and p24 antigen.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-estradiol",
    "slug": "s-estradiol-e2",
    "name": "S. Estradiol (E2)",
    "shortCode": "Serum Estradiol (Estrogen E2)",
    "category": "hormonal",
    "categoryLabel": "Hormonal Imbalance?",
    "categories": [
      "hormonal",
      "infertility",
      "female-special"
    ],
    "rateListPage": 2,
    "rateListOrder": 24,
    "description": "Serum Estradiol (Estrogen E2) — Evaluates ovarian follicular development, menstrual irregularities, menopause, IVF monitoring, and estrogen excess.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Serum Estradiol E2 (pg/mL)"
    ],
    "clinicalSignificance": "Evaluates ovarian follicular development, menstrual irregularities, menopause, IVF monitoring, and estrogen excess.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-torch-igg-igm",
    "slug": "torch-igg-and-igm",
    "name": "TORCH IgG & IgM",
    "shortCode": "TORCH Complete 8-Parameter Panel",
    "category": "pregnancy-care",
    "categoryLabel": "Pregnancy Time?",
    "categories": [
      "pregnancy-care",
      "infertility",
      "female-special"
    ],
    "rateListPage": 2,
    "rateListOrder": 25,
    "description": "TORCH Complete 8-Parameter Panel — Antenatal and fertility panel detecting perinatal pathogens that can cause recurrent pregnancy loss or fetal risk.",
    "price": 1200,
    "discountedPrice": 1200,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 4,
    "parameters": [
      "Toxoplasma IgG & IgM",
      "Rubella IgG & IgM",
      "Cytomegalovirus (CMV) IgG & IgM",
      "HSV 1 & 2 IgG & IgM"
    ],
    "clinicalSignificance": "Antenatal and fertility panel detecting perinatal pathogens that can cause recurrent pregnancy loss or fetal risk.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-testosterone-total",
    "slug": "testosterone-total",
    "name": "Testosterone Total",
    "shortCode": "Serum Total Testosterone",
    "category": "hormonal",
    "categoryLabel": "Hormonal Imbalance?",
    "categories": [
      "hormonal",
      "male-special",
      "infertility",
      "female-special"
    ],
    "rateListPage": 2,
    "rateListOrder": 26,
    "description": "Serum Total Testosterone — Morning sample assessing hypogonadism, fertility, alopecia, muscle loss in men, or PCOS hyperandrogenism in women.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Total Testosterone (ng/dL)"
    ],
    "clinicalSignificance": "Morning sample assessing hypogonadism, fertility, alopecia, muscle loss in men, or PCOS hyperandrogenism in women.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-testosterone-free",
    "slug": "testosterone-free",
    "name": "Testosterone Free",
    "shortCode": "Free Biologically Active Testosterone",
    "category": "hormonal",
    "categoryLabel": "Hormonal Imbalance?",
    "categories": [
      "hormonal",
      "male-special",
      "infertility"
    ],
    "rateListPage": 2,
    "rateListOrder": 27,
    "description": "Free Biologically Active Testosterone — Measures unbound active testosterone independent of SHBG fluctuations for endocrine and fertility clarity.",
    "price": 899,
    "discountedPrice": 899,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 1,
    "parameters": [
      "Free Testosterone (pg/mL)"
    ],
    "clinicalSignificance": "Measures unbound active testosterone independent of SHBG fluctuations for endocrine and fertility clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-nt-pro-bnp",
    "slug": "nt-pro-bnp",
    "name": "NT PRO BNP",
    "shortCode": "NT-proBNP Heart Failure Marker",
    "category": "heart-hypertension",
    "categoryLabel": "Heart & Hypertension",
    "categories": [
      "heart-hypertension",
      "senior-male",
      "senior-female"
    ],
    "rateListPage": 2,
    "rateListOrder": 28,
    "description": "NT-proBNP Heart Failure Marker — Gold-standard quantitative cardiac biomarker for diagnosing acute or chronic congestive heart failure and dyspnea evaluation.",
    "price": 1699,
    "discountedPrice": 1699,
    "sampleType": "Blood (Serum / EDTA)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "NT-proBNP (pg/mL)"
    ],
    "clinicalSignificance": "Gold-standard quantitative cardiac biomarker for diagnosing acute or chronic congestive heart failure and dyspnea evaluation.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-procalcitonin",
    "slug": "procalcitonin",
    "name": "Procalcitonin",
    "shortCode": "Serum Procalcitonin (PCT)",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "categories": [
      "fever-infection",
      "diabetes-kidney"
    ],
    "rateListPage": 2,
    "rateListOrder": 29,
    "description": "Serum Procalcitonin (PCT) — Rapid quantitative marker distinguishing systemic bacterial infection and sepsis from viral fever to guide antibiotic stewardship.",
    "price": 1699,
    "discountedPrice": 1699,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Serum Procalcitonin (ng/mL)"
    ],
    "clinicalSignificance": "Rapid quantitative marker distinguishing systemic bacterial infection and sepsis from viral fever to guide antibiotic stewardship.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-free-thyroid",
    "slug": "free-thyroid-profile",
    "name": "Free Thyroid Profile",
    "shortCode": "FT3, FT4 & TSH",
    "category": "thyroid",
    "categoryLabel": "Thyroid Care",
    "categories": [
      "thyroid",
      "pregnancy-care",
      "hormonal"
    ],
    "rateListPage": 3,
    "rateListOrder": 1,
    "description": "FT3, FT4 & TSH — Directly evaluates biologically unbound active thyroid hormones without protein-binding bias during pregnancy or illness.",
    "price": 499,
    "discountedPrice": 499,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 3,
    "parameters": [
      "Free Triiodothyronine (FT3)",
      "Free Thyroxine (FT4)",
      "Ultrasensitive TSH"
    ],
    "clinicalSignificance": "Directly evaluates biologically unbound active thyroid hormones without protein-binding bias during pregnancy or illness.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-viral-marker",
    "slug": "viral-marker",
    "name": "Viral Marker",
    "shortCode": "HIV 1&2, HBsAg & Anti-HCV Panel",
    "category": "std",
    "categoryLabel": "STD",
    "categories": [
      "std",
      "liver-function",
      "pregnancy-care"
    ],
    "rateListPage": 3,
    "rateListOrder": 2,
    "description": "HIV 1&2, HBsAg & Anti-HCV Panel — Standard pre-operative, hemodialysis, and antenatal triple viral safety screening panel.",
    "price": 799,
    "discountedPrice": 799,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 3,
    "parameters": [
      "HIV 1 & 2 Screen",
      "HBsAg (Hepatitis B Surface Antigen)",
      "Anti-HCV (Hepatitis C Antibody)"
    ],
    "clinicalSignificance": "Standard pre-operative, hemodialysis, and antenatal triple viral safety screening panel.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-anc-profile",
    "slug": "anc-profile",
    "name": "ANC Profile",
    "shortCode": "Antenatal Care Pregnancy Profile",
    "category": "pregnancy-care",
    "categoryLabel": "Pregnancy Time?",
    "categories": [
      "pregnancy-care",
      "female-special"
    ],
    "rateListPage": 3,
    "rateListOrder": 3,
    "description": "Antenatal Care Pregnancy Profile — Comprehensive first-visit Antenatal Care baseline panel safeguarding maternal and fetal health.",
    "price": 999,
    "discountedPrice": 999,
    "sampleType": "Blood & Urine",
    "tubeColor": "Purple / EDTA & Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 6,
    "parameters": [
      "CBC Complete Blood Count",
      "ABO & Rh Blood Group",
      "Blood Glucose",
      "TSH",
      "HIV / HBsAg / VDRL / HCV",
      "Urine Routine"
    ],
    "clinicalSignificance": "Comprehensive first-visit Antenatal Care baseline panel safeguarding maternal and fetal health.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-total-ige",
    "slug": "s-total-ige",
    "name": "S. Total IgE",
    "shortCode": "Serum Total Immunoglobulin E",
    "category": "allergy",
    "categoryLabel": "Allergy",
    "categories": [
      "allergy",
      "child-special"
    ],
    "rateListPage": 3,
    "rateListOrder": 4,
    "description": "Serum Total Immunoglobulin E — Evaluates atopic tendency, bronchial asthma, eczema, chronic urticaria, and parasitic eosinophilia.",
    "price": 499,
    "discountedPrice": 499,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Serum Total IgE (IU/mL)"
    ],
    "clinicalSignificance": "Evaluates atopic tendency, bronchial asthma, eczema, chronic urticaria, and parasitic eosinophilia.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-cpk-mb",
    "slug": "cpk-mb",
    "name": "CPK-MB",
    "shortCode": "Creatine Kinase MB (Heart Enzyme)",
    "category": "heart-hypertension",
    "categoryLabel": "Heart & Hypertension",
    "categories": [
      "heart-hypertension"
    ],
    "rateListPage": 3,
    "rateListOrder": 5,
    "description": "Creatine Kinase MB (Heart Enzyme) — Cardiac-specific isoenzyme released during myocardial muscle injury and acute chest pain episodes.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "CPK-MB (U/L or ng/mL)"
    ],
    "clinicalSignificance": "Cardiac-specific isoenzyme released during myocardial muscle injury and acute chest pain episodes.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-cpk",
    "slug": "cpk",
    "name": "CPK",
    "shortCode": "Creatine Phosphokinase Total",
    "category": "heart-hypertension",
    "categoryLabel": "Heart & Hypertension",
    "categories": [
      "heart-hypertension",
      "joint-bone"
    ],
    "rateListPage": 3,
    "rateListOrder": 6,
    "description": "Creatine Phosphokinase Total — Evaluates skeletal muscle trauma, myositis, statin-induced myopathy, and cardiac muscle strain.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Total Creatine Kinase (CPK / CK)"
    ],
    "clinicalSignificance": "Evaluates skeletal muscle trauma, myositis, statin-induced myopathy, and cardiac muscle strain.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-prolactin",
    "slug": "prolactin",
    "name": "Prolactin",
    "shortCode": "Serum Prolactin (PRL)",
    "category": "hormonal",
    "categoryLabel": "Hormonal Imbalance?",
    "categories": [
      "hormonal",
      "infertility",
      "female-special"
    ],
    "rateListPage": 3,
    "rateListOrder": 7,
    "description": "Serum Prolactin (PRL) — Evaluates irregular menstruation, galactorrhea, pituitary prolactinoma, PCOS, and subfertility.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Serum Prolactin (ng/mL)"
    ],
    "clinicalSignificance": "Evaluates irregular menstruation, galactorrhea, pituitary prolactinoma, PCOS, and subfertility.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-fsh",
    "slug": "fsh",
    "name": "FSH",
    "shortCode": "Follicle Stimulating Hormone",
    "category": "hormonal",
    "categoryLabel": "Hormonal Imbalance?",
    "categories": [
      "hormonal",
      "infertility",
      "female-special",
      "senior-female"
    ],
    "rateListPage": 3,
    "rateListOrder": 8,
    "description": "Follicle Stimulating Hormone — Assesses ovarian reserve (Day 2/3 cycle), menopause onset, pituitary axis, and male spermatogenesis.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Serum FSH (mIU/mL)"
    ],
    "clinicalSignificance": "Assesses ovarian reserve (Day 2/3 cycle), menopause onset, pituitary axis, and male spermatogenesis.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-lh",
    "slug": "lh",
    "name": "LH",
    "shortCode": "Luteinizing Hormone",
    "category": "hormonal",
    "categoryLabel": "Hormonal Imbalance?",
    "categories": [
      "hormonal",
      "infertility",
      "female-special"
    ],
    "rateListPage": 3,
    "rateListOrder": 9,
    "description": "Luteinizing Hormone — Key ovulation and LH:FSH ratio marker for PCOD/PCOS diagnosis, puberty assessment, and fertility.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Serum LH (mIU/mL)"
    ],
    "clinicalSignificance": "Key ovulation and LH:FSH ratio marker for PCOD/PCOS diagnosis, puberty assessment, and fertility.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-s-amh",
    "slug": "s-amh",
    "name": "S. AMH",
    "shortCode": "Anti-Mullerian Hormone",
    "category": "infertility",
    "categoryLabel": "Infertility & Reproductive",
    "categories": [
      "infertility",
      "hormonal",
      "female-special"
    ],
    "rateListPage": 3,
    "rateListOrder": 10,
    "description": "Anti-Mullerian Hormone — Cycle-independent assessment of ovarian egg reserve, PCOS severity, and IVF stimulation planning.",
    "price": 1199,
    "discountedPrice": 1199,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 1,
    "parameters": [
      "Anti-Mullerian Hormone (ng/mL)"
    ],
    "clinicalSignificance": "Cycle-independent assessment of ovarian egg reserve, PCOS severity, and IVF stimulation planning.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-hpl",
    "slug": "hpl",
    "name": "HPL",
    "shortCode": "Human Placental Lactogen",
    "category": "pregnancy-care",
    "categoryLabel": "Pregnancy Time?",
    "categories": [
      "pregnancy-care"
    ],
    "rateListPage": 3,
    "rateListOrder": 11,
    "description": "Human Placental Lactogen — Monitors placental endocrine function and fetal well-being in high-risk pregnancies.",
    "price": 599,
    "discountedPrice": 599,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 1,
    "parameters": [
      "Human Placental Lactogen (HPL)"
    ],
    "clinicalSignificance": "Monitors placental endocrine function and fetal well-being in high-risk pregnancies.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-ada-fluid",
    "slug": "ada-fluid",
    "name": "ADA Fluid",
    "shortCode": "Adenosine Deaminase (Pleural / Ascitic / CSF Fluid)",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "categories": [
      "fever-infection"
    ],
    "rateListPage": 3,
    "rateListOrder": 12,
    "description": "Adenosine Deaminase (Pleural / Ascitic / CSF Fluid) — Rapid enzymatic aid for diagnosing tuberculous pleurisy, ascites, pericarditis, or tuberculous meningitis.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Swab",
    "tubeColor": "Sterile Container",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Fluid Adenosine Deaminase Activity (U/L)"
    ],
    "clinicalSignificance": "Rapid enzymatic aid for diagnosing tuberculous pleurisy, ascites, pericarditis, or tuberculous meningitis.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-tb-gold",
    "slug": "tb-gold",
    "name": "T.B. Gold",
    "shortCode": "QuantiFERON-TB Gold Plus",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "categories": [
      "fever-infection"
    ],
    "rateListPage": 3,
    "rateListOrder": 13,
    "description": "QuantiFERON-TB Gold Plus — Interferon-gamma release assay (IGRA) detecting latent or active Mycobacterium tuberculosis without BCG cross-reaction.",
    "price": 1350,
    "discountedPrice": 1350,
    "sampleType": "Blood (Specialized Heparin Tubes)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 48,
    "parametersCount": 2,
    "parameters": [
      "Interferon-Gamma Response (TB1 / TB2 Antigens)",
      "Nil & Mitogen Controls"
    ],
    "clinicalSignificance": "Interferon-gamma release assay (IGRA) detecting latent or active Mycobacterium tuberculosis without BCG cross-reaction.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-genexpert",
    "slug": "genexpert",
    "name": "Genexpert",
    "shortCode": "CBNAAT / GeneXpert MTB-RIF Molecular PCR",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "categories": [
      "fever-infection"
    ],
    "rateListPage": 3,
    "rateListOrder": 14,
    "description": "CBNAAT / GeneXpert MTB-RIF Molecular PCR — WHO-endorsed rapid cartridge PCR diagnosing pulmonary or extrapulmonary TB and Rifampicin drug resistance.",
    "price": 1899,
    "discountedPrice": 1899,
    "sampleType": "Swab",
    "tubeColor": "Sterile Container",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 2,
    "parameters": [
      "Mycobacterium tuberculosis DNA Detection",
      "Rifampicin Resistance Gene (rpoB) Screening"
    ],
    "clinicalSignificance": "WHO-endorsed rapid cartridge PCR diagnosing pulmonary or extrapulmonary TB and Rifampicin drug resistance.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-tb-igra",
    "slug": "tb-igra",
    "name": "TB IGRA",
    "shortCode": "Tuberculosis Interferon Gamma Release Assay",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "categories": [
      "fever-infection"
    ],
    "rateListPage": 3,
    "rateListOrder": 15,
    "description": "Tuberculosis Interferon Gamma Release Assay — High-specificity immune assay evaluating latent or active tuberculosis exposure.",
    "price": 1350,
    "discountedPrice": 1350,
    "sampleType": "Blood (Specialized Heparin Tubes)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 48,
    "parametersCount": 1,
    "parameters": [
      "TB Antigen-Specific Interferon-Gamma Release"
    ],
    "clinicalSignificance": "High-specificity immune assay evaluating latent or active tuberculosis exposure.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-psa-total",
    "slug": "psa-total",
    "name": "PSA Total",
    "shortCode": "Prostate Specific Antigen (Total)",
    "category": "cancer-screening",
    "categoryLabel": "Cancer Screening",
    "categories": [
      "cancer-screening",
      "male-special",
      "senior-male"
    ],
    "rateListPage": 3,
    "rateListOrder": 16,
    "description": "Prostate Specific Antigen (Total) — Key preventive screening biomarker in men over 45 for Benign Prostatic Hyperplasia (BPH), prostatitis, and prostate cancer.",
    "price": 499,
    "discountedPrice": 499,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Total PSA (ng/mL)"
    ],
    "clinicalSignificance": "Key preventive screening biomarker in men over 45 for Benign Prostatic Hyperplasia (BPH), prostatitis, and prostate cancer.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-psa-free",
    "slug": "psa-free",
    "name": "PSA Free",
    "shortCode": "Prostate Specific Antigen (Free Fraction)",
    "category": "cancer-screening",
    "categoryLabel": "Cancer Screening",
    "categories": [
      "cancer-screening",
      "male-special",
      "senior-male"
    ],
    "rateListPage": 3,
    "rateListOrder": 17,
    "description": "Prostate Specific Antigen (Free Fraction) — Enhances diagnostic differentiation between benign prostatic enlargement and malignant risk when Total PSA is borderline.",
    "price": 799,
    "discountedPrice": 799,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 2,
    "parameters": [
      "Free PSA (ng/mL)",
      "Free / Total PSA Percentage Ratio"
    ],
    "clinicalSignificance": "Enhances diagnostic differentiation between benign prostatic enlargement and malignant risk when Total PSA is borderline.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-pth",
    "slug": "pth",
    "name": "PTH",
    "shortCode": "Parathyroid Hormone",
    "category": "hormonal",
    "categoryLabel": "Hormonal Imbalance?",
    "categories": [
      "hormonal",
      "joint-bone",
      "diabetes-kidney"
    ],
    "rateListPage": 3,
    "rateListOrder": 18,
    "description": "Parathyroid Hormone — Evaluates calcium-phosphorus disorders, hyperparathyroidism, unexplained bone loss, and renal mineral bone disease.",
    "price": 699,
    "discountedPrice": 699,
    "sampleType": "Blood (EDTA / Serum)",
    "tubeColor": "Purple / EDTA",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Parathyroid Hormone (pg/mL)"
    ],
    "clinicalSignificance": "Evaluates calcium-phosphorus disorders, hyperparathyroidism, unexplained bone loss, and renal mineral bone disease.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-ipth",
    "slug": "i-pth",
    "name": "I PTH",
    "shortCode": "Intact Parathyroid Hormone (iPTH)",
    "category": "hormonal",
    "categoryLabel": "Hormonal Imbalance?",
    "categories": [
      "hormonal",
      "joint-bone",
      "diabetes-kidney"
    ],
    "rateListPage": 3,
    "rateListOrder": 19,
    "description": "Intact Parathyroid Hormone (iPTH) — Sensitive chemiluminescent assay measuring biologically intact PTH for chronic kidney disease and parathyroid workup.",
    "price": 899,
    "discountedPrice": 899,
    "sampleType": "Blood (EDTA Plasma - Chilled)",
    "tubeColor": "Purple / EDTA",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Intact PTH (1-84 Bioactive Peptide)"
    ],
    "clinicalSignificance": "Sensitive chemiluminescent assay measuring biologically intact PTH for chronic kidney disease and parathyroid workup.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-urine-acr",
    "slug": "urine-acr",
    "name": "Urine ACR",
    "shortCode": "Urine Albumin-to-Creatinine Ratio (Microalbumin)",
    "category": "diabetes-kidney",
    "categoryLabel": "Diabetes & Kidney Care",
    "categories": [
      "diabetes-kidney"
    ],
    "rateListPage": 3,
    "rateListOrder": 20,
    "description": "Urine Albumin-to-Creatinine Ratio (Microalbumin) — Earliest clinical indicator of diabetic kidney disease and hypertensive microvascular renal leak.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Urine",
    "tubeColor": "Sterile Container",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 3,
    "parameters": [
      "Urine Microalbumin",
      "Urine Creatinine",
      "Albumin / Creatinine Ratio (mg/g)"
    ],
    "clinicalSignificance": "Earliest clinical indicator of diabetic kidney disease and hypertensive microvascular renal leak.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-urine-pcr",
    "slug": "urine-pcr",
    "name": "Urine PCR",
    "shortCode": "Urine Protein-to-Creatinine Ratio",
    "category": "diabetes-kidney",
    "categoryLabel": "Diabetes & Kidney Care",
    "categories": [
      "diabetes-kidney",
      "pregnancy-care"
    ],
    "rateListPage": 3,
    "rateListOrder": 21,
    "description": "Urine Protein-to-Creatinine Ratio — Convenient spot urine test estimating 24-hour proteinuria in nephrotic syndrome, glomerulonephritis, and pre-eclampsia.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Urine",
    "tubeColor": "Sterile Container",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 3,
    "parameters": [
      "Spot Urine Total Protein",
      "Spot Urine Creatinine",
      "Protein / Creatinine Ratio"
    ],
    "clinicalSignificance": "Convenient spot urine test estimating 24-hour proteinuria in nephrotic syndrome, glomerulonephritis, and pre-eclampsia.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-s-hbsag",
    "slug": "s-hbsag",
    "name": "S. HBsAg",
    "shortCode": "Hepatitis B Surface Antigen",
    "category": "liver-function",
    "categoryLabel": "Liver, Jaundice & Hepatitis",
    "categories": [
      "liver-function",
      "std",
      "pregnancy-care"
    ],
    "rateListPage": 3,
    "rateListOrder": 22,
    "description": "Hepatitis B Surface Antigen — Screening test diagnosing active acute or chronic Hepatitis B viral infection.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "HBsAg Qualitative / CLIA Screen"
    ],
    "clinicalSignificance": "Screening test diagnosing active acute or chronic Hepatitis B viral infection.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-s-ferritin",
    "slug": "s-ferritin",
    "name": "S. Ferritin",
    "shortCode": "Serum Ferritin (Iron Stores)",
    "category": "anaemia",
    "categoryLabel": "Anaemia & Iron Deficiency",
    "categories": [
      "anaemia",
      "vitamins-minerals",
      "female-special",
      "pregnancy-care"
    ],
    "rateListPage": 3,
    "rateListOrder": 23,
    "description": "Serum Ferritin (Iron Stores) — Most sensitive indicator of total body stored iron, crucial for investigating hair loss, chronic fatigue, and anemia.",
    "price": 499,
    "discountedPrice": 499,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Serum Ferritin (ng/mL)"
    ],
    "clinicalSignificance": "Most sensitive indicator of total body stored iron, crucial for investigating hair loss, chronic fatigue, and anemia.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-s-dheas",
    "slug": "s-dheas",
    "name": "S. DHEAS",
    "shortCode": "Dehydroepiandrosterone Sulfate",
    "category": "hormonal",
    "categoryLabel": "Hormonal Imbalance?",
    "categories": [
      "hormonal",
      "infertility",
      "female-special"
    ],
    "rateListPage": 3,
    "rateListOrder": 24,
    "description": "Dehydroepiandrosterone Sulfate — Adrenal androgen marker assisting evaluation of PCOS, hirsutism, adrenal gland tumors, and precocious adrenarche.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Serum DHEA-Sulfate (µg/dL)"
    ],
    "clinicalSignificance": "Adrenal androgen marker assisting evaluation of PCOS, hirsutism, adrenal gland tumors, and precocious adrenarche.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-s-progesterone",
    "slug": "s-progesterone",
    "name": "S. Progesterone",
    "shortCode": "Serum Progesterone",
    "category": "hormonal",
    "categoryLabel": "Hormonal Imbalance?",
    "categories": [
      "hormonal",
      "pregnancy-care",
      "infertility",
      "female-special"
    ],
    "rateListPage": 3,
    "rateListOrder": 25,
    "description": "Serum Progesterone — Day-21 luteal progesterone verifies successful ovulation and corpus luteum adequacy in early pregnancy.",
    "price": 499,
    "discountedPrice": 499,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Serum Progesterone (ng/mL)"
    ],
    "clinicalSignificance": "Day-21 luteal progesterone verifies successful ovulation and corpus luteum adequacy in early pregnancy.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-s-beta-hcg",
    "slug": "s-beta-hcg",
    "name": "S. β-HCG",
    "shortCode": "Quantitative Serum Beta-hCG",
    "category": "pregnancy-care",
    "categoryLabel": "Pregnancy Time?",
    "categories": [
      "pregnancy-care",
      "infertility",
      "female-special"
    ],
    "rateListPage": 3,
    "rateListOrder": 26,
    "description": "Quantitative Serum Beta-hCG — Precise quantitative pregnancy hormone assay monitoring early gestation doubling, ectopic pregnancy, or trophoblastic conditions.",
    "price": 499,
    "discountedPrice": 499,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Quantitative Beta-hCG (mIU/mL)"
    ],
    "clinicalSignificance": "Precise quantitative pregnancy hormone assay monitoring early gestation doubling, ectopic pregnancy, or trophoblastic conditions.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-s-ttg-iga",
    "slug": "s-ttg-iga",
    "name": "S. TTG IgA",
    "shortCode": "Tissue Transglutaminase IgA (Celiac Screen)",
    "category": "allergy",
    "categoryLabel": "Allergy",
    "categories": [
      "allergy",
      "child-special",
      "anaemia"
    ],
    "rateListPage": 3,
    "rateListOrder": 27,
    "description": "Tissue Transglutaminase IgA (Celiac Screen) — Primary serological screening test for Celiac Disease (gluten enteropathy), chronic malabsorption, and unexplained anemia.",
    "price": 850,
    "discountedPrice": 850,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 1,
    "parameters": [
      "Anti-tTG IgA Antibody (U/mL)"
    ],
    "clinicalSignificance": "Primary serological screening test for Celiac Disease (gluten enteropathy), chronic malabsorption, and unexplained anemia.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-hcv-viral-load",
    "slug": "hcv-viral-load",
    "name": "HCV Viral Load",
    "shortCode": "Hepatitis C Quantitative RNA PCR",
    "category": "liver-function",
    "categoryLabel": "Liver, Jaundice & Hepatitis",
    "categories": [
      "liver-function"
    ],
    "rateListPage": 3,
    "rateListOrder": 28,
    "description": "Hepatitis C Quantitative RNA PCR — Real-time PCR quantifying Hepatitis C active viral replication prior to and after antiviral therapy.",
    "price": 2499,
    "discountedPrice": 2499,
    "sampleType": "Blood (EDTA Plasma)",
    "tubeColor": "Purple / EDTA",
    "fastingRequired": false,
    "reportDeliveryHours": 48,
    "parametersCount": 1,
    "parameters": [
      "HCV RNA Quantitative Viral Load (IU/mL)"
    ],
    "clinicalSignificance": "Real-time PCR quantifying Hepatitis C active viral replication prior to and after antiviral therapy.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-hbsag-viral-load",
    "slug": "hbsag-viral-load",
    "name": "HBsAg Viral Load",
    "shortCode": "HBV DNA Quantitative Viral Load PCR",
    "category": "liver-function",
    "categoryLabel": "Liver, Jaundice & Hepatitis",
    "categories": [
      "liver-function"
    ],
    "rateListPage": 3,
    "rateListOrder": 29,
    "description": "HBV DNA Quantitative Viral Load PCR — Measures Hepatitis B active viral DNA copies to determine infectivity and need for antiviral treatment.",
    "price": 2499,
    "discountedPrice": 2499,
    "sampleType": "Blood (EDTA Plasma)",
    "tubeColor": "Purple / EDTA",
    "fastingRequired": false,
    "reportDeliveryHours": 48,
    "parametersCount": 1,
    "parameters": [
      "HBV DNA Quantitative Viral Load (IU/mL)"
    ],
    "clinicalSignificance": "Measures Hepatitis B active viral DNA copies to determine infectivity and need for antiviral treatment.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-hiv-viral-load",
    "slug": "hiv-viral-load",
    "name": "HIV Viral Load",
    "shortCode": "HIV-1 Quantitative RNA PCR",
    "category": "std",
    "categoryLabel": "STD",
    "categories": [
      "std"
    ],
    "rateListPage": 3,
    "rateListOrder": 30,
    "description": "HIV-1 Quantitative RNA PCR — Molecular monitoring of antiretroviral therapy (ART) efficacy and HIV viral suppression.",
    "price": 2750,
    "discountedPrice": 2750,
    "sampleType": "Blood (EDTA Plasma)",
    "tubeColor": "Purple / EDTA",
    "fastingRequired": false,
    "reportDeliveryHours": 72,
    "parametersCount": 1,
    "parameters": [
      "HIV-1 RNA Quantitative Copy Number (Copies/mL)"
    ],
    "clinicalSignificance": "Molecular monitoring of antiretroviral therapy (ART) efficacy and HIV viral suppression.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-d-dimer",
    "slug": "d-dimer",
    "name": "D-Dimer",
    "shortCode": "D-Dimer Quantitative Fibrin Degradation",
    "category": "heart-hypertension",
    "categoryLabel": "Heart & Hypertension",
    "categories": [
      "heart-hypertension",
      "fever-infection",
      "haematology"
    ],
    "rateListPage": 3,
    "rateListOrder": 31,
    "description": "D-Dimer Quantitative Fibrin Degradation — Clot breakdown biomarker used to rule out Deep Vein Thrombosis (DVT), Pulmonary Embolism (PE), and DIC.",
    "price": 799,
    "discountedPrice": 799,
    "sampleType": "Blood (Citrated Plasma)",
    "tubeColor": "Light Blue / Citrate",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "D-Dimer Quantitative (ng/mL FEU)"
    ],
    "clinicalSignificance": "Clot breakdown biomarker used to rule out Deep Vein Thrombosis (DVT), Pulmonary Embolism (PE), and DIC.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-s-ldh",
    "slug": "s-ldh",
    "name": "S. LDH",
    "shortCode": "Serum Lactate Dehydrogenase",
    "category": "heart-hypertension",
    "categoryLabel": "Heart & Hypertension",
    "categories": [
      "heart-hypertension",
      "liver-function",
      "cancer-screening"
    ],
    "rateListPage": 4,
    "rateListOrder": 1,
    "description": "Serum Lactate Dehydrogenase — Cellular turnover enzyme assessing hemolysis, cardiac or liver tissue injury, and hematological malignancies.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Serum Lactate Dehydrogenase (U/L)"
    ],
    "clinicalSignificance": "Cellular turnover enzyme assessing hemolysis, cardiac or liver tissue injury, and hematological malignancies.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-fluid-ldh",
    "slug": "fluid-ldh",
    "name": "Fluid LDH",
    "shortCode": "Body Fluid Lactate Dehydrogenase",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "categories": [
      "fever-infection"
    ],
    "rateListPage": 4,
    "rateListOrder": 2,
    "description": "Body Fluid Lactate Dehydrogenase — Differentiates exudative from transudative body effusions using Light's criteria.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Swab",
    "tubeColor": "Sterile Container",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Pleural / Ascitic Fluid LDH (U/L)"
    ],
    "clinicalSignificance": "Differentiates exudative from transudative body effusions using Light's criteria.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-cea",
    "slug": "cea-cancer-marker",
    "name": "CEA Cancer Marker",
    "shortCode": "Carcinoembryonic Antigen",
    "category": "cancer-screening",
    "categoryLabel": "Cancer Screening",
    "categories": [
      "cancer-screening",
      "smoking"
    ],
    "rateListPage": 4,
    "rateListOrder": 3,
    "description": "Carcinoembryonic Antigen — Tumor marker used in clinical monitoring of colorectal, gastric, pancreatic, lung, and breast carcinomas.",
    "price": 799,
    "discountedPrice": 799,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Serum CEA (ng/mL)"
    ],
    "clinicalSignificance": "Tumor marker used in clinical monitoring of colorectal, gastric, pancreatic, lung, and breast carcinomas.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-ca19-9",
    "slug": "ca19-9",
    "name": "CA19.9",
    "shortCode": "CA 19-9 GI / Pancreatic Marker",
    "category": "cancer-screening",
    "categoryLabel": "Cancer Screening",
    "categories": [
      "cancer-screening",
      "liver-function"
    ],
    "rateListPage": 4,
    "rateListOrder": 4,
    "description": "CA 19-9 GI / Pancreatic Marker — Associated with pancreatic, hepatobiliary, and gastrointestinal adenocarcinoma monitoring.",
    "price": 1000,
    "discountedPrice": 1000,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 1,
    "parameters": [
      "Serum CA 19-9 Antigen (U/mL)"
    ],
    "clinicalSignificance": "Associated with pancreatic, hepatobiliary, and gastrointestinal adenocarcinoma monitoring.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-afp",
    "slug": "afp",
    "name": "AFP",
    "shortCode": "Alpha-Fetoprotein",
    "category": "cancer-screening",
    "categoryLabel": "Cancer Screening",
    "categories": [
      "cancer-screening",
      "liver-function",
      "pregnancy-care"
    ],
    "rateListPage": 4,
    "rateListOrder": 5,
    "description": "Alpha-Fetoprotein — Dual-utility biomarker for hepatocellular carcinoma / germ cell tumors and maternal second-trimester screening.",
    "price": 599,
    "discountedPrice": 599,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Serum Alpha-Fetoprotein (ng/mL)"
    ],
    "clinicalSignificance": "Dual-utility biomarker for hepatocellular carcinoma / germ cell tumors and maternal second-trimester screening.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-bile-acid",
    "slug": "bile-acid",
    "name": "Bile Acid",
    "shortCode": "Serum Total Bile Acids",
    "category": "liver-function",
    "categoryLabel": "Liver, Jaundice & Hepatitis",
    "categories": [
      "liver-function",
      "pregnancy-care"
    ],
    "rateListPage": 4,
    "rateListOrder": 6,
    "description": "Serum Total Bile Acids — Essential diagnostic test for Intrahepatic Cholestasis of Pregnancy (ICP) in expectant mothers with itching and liver dysfunction.",
    "price": 1000,
    "discountedPrice": 1000,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": true,
    "fastingHours": 8,
    "reportDeliveryHours": 24,
    "parametersCount": 1,
    "parameters": [
      "Total Serum Bile Acids (µmol/L)"
    ],
    "clinicalSignificance": "Essential diagnostic test for Intrahepatic Cholestasis of Pregnancy (ICP) in expectant mothers with itching and liver dysfunction.",
    "preparationInstructions": [
      "Overnight fasting of 8 hours is required before sample collection.",
      "Plain drinking water is permitted.",
      "Avoid heavy fatty meals or alcohol the night before testing."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-folic-acid",
    "slug": "folic-acid",
    "name": "Folic Acid",
    "shortCode": "Serum Folate (Vitamin B9)",
    "category": "vitamins-minerals",
    "categoryLabel": "Vitamins & Minerals",
    "categories": [
      "vitamins-minerals",
      "anaemia",
      "pregnancy-care"
    ],
    "rateListPage": 4,
    "rateListOrder": 7,
    "description": "Serum Folate (Vitamin B9) — Assesses Vitamin B9 levels for megaloblastic anemia, red blood cell production, and neural tube protection in pregnancy.",
    "price": 599,
    "discountedPrice": 599,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": true,
    "fastingHours": 8,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Serum Folic Acid / Folate (ng/mL)"
    ],
    "clinicalSignificance": "Assesses Vitamin B9 levels for megaloblastic anemia, red blood cell production, and neural tube protection in pregnancy.",
    "preparationInstructions": [
      "Overnight fasting of 8 hours is required before sample collection.",
      "Plain drinking water is permitted.",
      "Avoid heavy fatty meals or alcohol the night before testing."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-g6pd",
    "slug": "g6pd",
    "name": "G6PD",
    "shortCode": "Glucose-6-Phosphate Dehydrogenase Quantitative",
    "category": "haematology",
    "categoryLabel": "Haematology",
    "categories": [
      "haematology",
      "anaemia",
      "child-special",
      "diabetes-kidney"
    ],
    "rateListPage": 4,
    "rateListOrder": 8,
    "description": "Glucose-6-Phosphate Dehydrogenase Quantitative — Detects inherited G6PD enzyme deficiency prior to prescribing antimalarials or sulfonamides to prevent hemolytic crisis.",
    "price": 599,
    "discountedPrice": 599,
    "sampleType": "Blood (EDTA Whole Blood)",
    "tubeColor": "Purple / EDTA",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 1,
    "parameters": [
      "G6PD Enzyme Activity (U/g Hb)"
    ],
    "clinicalSignificance": "Detects inherited G6PD enzyme deficiency prior to prescribing antimalarials or sulfonamides to prevent hemolytic crisis.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-quantiferan-gold",
    "slug": "quantiferan-gold",
    "name": "Quantiferan Gold",
    "shortCode": "QuantiFERON-TB Gold ELISA",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "categories": [
      "fever-infection"
    ],
    "rateListPage": 4,
    "rateListOrder": 9,
    "description": "QuantiFERON-TB Gold ELISA — Standardized IGRA blood test for detecting latent and active Mycobacterium tuberculosis infection.",
    "price": 1350,
    "discountedPrice": 1350,
    "sampleType": "Blood (Specialized Heparin Tubes)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 48,
    "parametersCount": 1,
    "parameters": [
      "QuantiFERON-TB Gold Interferon-Gamma Assay"
    ],
    "clinicalSignificance": "Standardized IGRA blood test for detecting latent and active Mycobacterium tuberculosis infection.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-ena-profile",
    "slug": "ena-profile",
    "name": "ENA Profile",
    "shortCode": "Extractable Nuclear Antigen (17-Antigen Panel)",
    "category": "joint-bone",
    "categoryLabel": "Joint Pain & Bone Health",
    "categories": [
      "joint-bone",
      "female-special"
    ],
    "rateListPage": 4,
    "rateListOrder": 10,
    "description": "Extractable Nuclear Antigen (17-Antigen Panel) — Comprehensive 17-autoantibody reflex panel identifying specific systemic autoimmune conditions following a positive ANA.",
    "price": 3500,
    "discountedPrice": 3500,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 48,
    "parametersCount": 10,
    "parameters": [
      "dsDNA",
      "SS-A (Ro)",
      "SS-B (La)",
      "Sm",
      "RNP",
      "Scl-70",
      "Jo-1",
      "CENP-B",
      "PM-Scl",
      "AMA-M2"
    ],
    "clinicalSignificance": "Comprehensive 17-autoantibody reflex panel identifying specific systemic autoimmune conditions following a positive ANA.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-protein-electrophoresis",
    "slug": "protein-electrophoresis",
    "name": "Protein Electrophoresis",
    "shortCode": "Serum Protein Electrophoresis (SPEP)",
    "category": "cancer-screening",
    "categoryLabel": "Cancer Screening",
    "categories": [
      "cancer-screening",
      "senior-male",
      "senior-female"
    ],
    "rateListPage": 4,
    "rateListOrder": 11,
    "description": "Serum Protein Electrophoresis (SPEP) — Separates serum proteins to detect monoclonal gammopathy (M-protein / Multiple Myeloma) and proteinopathies.",
    "price": 899,
    "discountedPrice": 899,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 48,
    "parametersCount": 6,
    "parameters": [
      "Albumin",
      "Alpha-1 Globulin",
      "Alpha-2 Globulin",
      "Beta Globulin",
      "Gamma Globulin",
      "M-Spike Band Scan"
    ],
    "clinicalSignificance": "Separates serum proteins to detect monoclonal gammopathy (M-protein / Multiple Myeloma) and proteinopathies.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-pdf-egfr-level",
    "slug": "egfr-level",
    "name": "EGFR Level",
    "shortCode": "Estimated Glomerular Filtration Rate",
    "category": "diabetes-kidney",
    "categoryLabel": "Diabetes & Kidney Care",
    "categories": [
      "diabetes-kidney",
      "kidney-function",
      "senior-male",
      "senior-female"
    ],
    "rateListPage": 4,
    "rateListOrder": 12,
    "description": "Estimated Glomerular Filtration Rate — Standardized kidney filtration rate index used to stage chronic kidney disease and adjust medication dosages.",
    "price": 399,
    "discountedPrice": 399,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 2,
    "parameters": [
      "Serum Creatinine",
      "eGFR Calculated (CKD-EPI mL/min/1.73m²)"
    ],
    "clinicalSignificance": "Standardized kidney filtration rate index used to stage chronic kidney disease and adjust medication dosages.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected at your convenience.",
      "Inform our phlebotomist regarding any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  }
];
