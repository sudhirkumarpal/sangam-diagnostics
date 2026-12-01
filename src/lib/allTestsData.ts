import { DiagnosticTest } from '@/types';

export const INITIAL_TESTS: DiagnosticTest[] = [
  {
    "id": "test-cbc-esr",
    "slug": "cbc-and-esr",
    "name": "Complete Blood Count (CBC) with ESR",
    "shortCode": "CBC+ESR",
    "category": "haematology",
    "categoryLabel": "Haematology",
    "description": "Quantitative evaluation of red blood cells, white blood cells, platelets, and erythrocyte sedimentation rate to detect infection, anemia, and inflammation.",
    "price": 350,
    "discountedPrice": 200,
    "sampleType": "Blood (EDTA Whole Blood)",
    "tubeColor": "Purple / EDTA",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 24,
    "parameters": [
      "Haemoglobin (Hb)",
      "Total Leucocyte Count (TLC / WBC)",
      "Platelet Count",
      "RBC Count",
      "Packed Cell Volume (PCV / Hematocrit)",
      "Mean Corpuscular Volume (MCV)",
      "Mean Corpuscular Hemoglobin (MCH)",
      "Mean Corpuscular Hemoglobin Concentration (MCHC)",
      "Red Cell Distribution Width (RDW-CV)",
      "Neutrophils %",
      "Lymphocytes %",
      "Monocytes %",
      "Eosinophils %",
      "Basophils %",
      "Absolute Neutrophil Count",
      "Absolute Lymphocyte Count",
      "Absolute Monocyte Count",
      "Absolute Eosinophil Count",
      "Mean Platelet Volume (MPV)",
      "Plateletcrit (PCT)",
      "Platelet Distribution Width (PDW)",
      "Neutrophil-Lymphocyte Ratio (NLR)",
      "Platelet-Lymphocyte Ratio (PLR)",
      "ESR (Westergren Method)"
    ],
    "clinicalSignificance": "Essential baseline investigation for detecting systemic infections, bacterial/viral illness, leukemias, allergic conditions, thrombocytopenia, and inflammatory disorders.",
    "preparationInstructions": [
      "No fasting required.",
      "Stay hydrated with plain water before sample draw."
    ],
    "isPopular": true,
    "isActive": true,
    "categories": [
      "haematology",
      "fever-infection",
      "cancer-screening",
      "child-special",
      "allergy",
      "anaemia"
    ]
  },
  {
    "id": "test-lipid-profile",
    "slug": "lipid-profile",
    "name": "Lipid Profile (Complete Heart & Cholesterol)",
    "shortCode": "LIPID",
    "category": "lipid-profile",
    "categoryLabel": "Cardiac & Lipid Profile",
    "description": "Measures total cholesterol, good HDL cholesterol, bad LDL cholesterol, triglycerides, and VLDL to estimate cardiovascular and coronary artery disease risk.",
    "price": 500,
    "discountedPrice": 300,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": true,
    "fastingHours": 10,
    "reportDeliveryHours": 12,
    "parametersCount": 6,
    "parameters": [
      "Total Cholesterol",
      "Triglycerides",
      "HDL Cholesterol (Good)",
      "LDL Cholesterol (Bad)",
      "VLDL Cholesterol",
      "Cholesterol / HDL Ratio"
    ],
    "clinicalSignificance": "Crucial for assessing atherosclerosis, myocardial infarction risk, hyperlipidemia, and monitoring dietary or statin drug efficacy.",
    "preparationInstructions": [
      "Requires 10-12 hours of overnight fasting.",
      "Water is permitted.",
      "Avoid high-fat meal and alcohol the evening prior to test."
    ],
    "isPopular": true,
    "isActive": true,
    "categories": [
      "lipid-profile",
      "heart-hypertension",
      "alcoholism",
      "smoking",
      "stress"
    ]
  },
  {
    "id": "test-lft",
    "slug": "liver-function-test-lft",
    "name": "Liver Function Test (LFT Complete)",
    "shortCode": "LFT",
    "category": "liver-function",
    "categoryLabel": "Liver Function",
    "description": "Comprehensive biochemical assessment of liver integrity, biliary drainage, and protein synthesis.",
    "price": 600,
    "discountedPrice": 300,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": true,
    "fastingHours": 8,
    "reportDeliveryHours": 12,
    "parametersCount": 10,
    "parameters": [
      "Bilirubin Total",
      "Bilirubin Direct (Conjugated)",
      "Bilirubin Indirect (Unconjugated)",
      "SGOT / AST (Aspartate Aminotransferase)",
      "SGPT / ALT (Alanine Aminotransferase)",
      "Alkaline Phosphatase (ALP)",
      "Total Protein",
      "Serum Albumin",
      "Serum Globulin",
      "Albumin / Globulin (A/G) Ratio"
    ],
    "clinicalSignificance": "Screens for hepatitis, fatty liver disease, cirrhosis, drug-induced hepatotoxicity, alcohol-related damage, and biliary obstruction.",
    "preparationInstructions": [
      "8-10 hours fasting recommended for optimal clarity.",
      "Avoid alcohol for 24 hours."
    ],
    "isPopular": true,
    "isActive": true,
    "categories": [
      "liver-function",
      "alcoholism",
      "senior-male",
      "senior-female"
    ]
  },
  {
    "id": "test-kft-egfr",
    "slug": "kidney-function-test-kft-egfr",
    "name": "Kidney Function Test (KFT with eGFR)",
    "shortCode": "KFT+eGFR",
    "category": "kidney-function",
    "categoryLabel": "Kidney Function",
    "description": "Evaluates glomerular filtration, nitrogenous waste excretion, urea clearance, and serum creatinine balance.",
    "price": 600,
    "discountedPrice": 300,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": true,
    "fastingHours": 8,
    "reportDeliveryHours": 12,
    "parametersCount": 7,
    "parameters": [
      "Blood Urea",
      "Serum Creatinine",
      "Blood Urea Nitrogen (BUN)",
      "Uric Acid",
      "BUN / Creatinine Ratio",
      "Urea / Creatinine Ratio",
      "eGFR (Estimated Glomerular Filtration Rate)"
    ],
    "clinicalSignificance": "Monitors chronic kidney disease (CKD), acute kidney injury, diabetic nephropathy, hypertensive renal damage, and gout.",
    "preparationInstructions": [
      "Fasting of 8 hours is preferred.",
      "Avoid heavy red meat consumption right before test."
    ],
    "isPopular": true,
    "isActive": true,
    "categories": [
      "kidney-function",
      "diabetes-kidney",
      "alcoholism",
      "senior-male",
      "senior-female"
    ]
  },
  {
    "id": "test-thyroid-profile",
    "slug": "thyroid-profile-total",
    "name": "Thyroid Profile Total (T3, T4, TSH)",
    "shortCode": "T3-T4-TSH",
    "category": "thyroid",
    "categoryLabel": "Thyroid Hormones",
    "description": "Simultaneous assessment of Triiodothyronine (T3), Thyroxine (T4), and Ultrasensitive Thyroid Stimulating Hormone (TSH).",
    "price": 500,
    "discountedPrice": 300,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 3,
    "parameters": [
      "Total Triiodothyronine (T3)",
      "Total Thyroxine (T4)",
      "Ultrasensitive TSH (Thyroid Stimulating Hormone)"
    ],
    "clinicalSignificance": "Screens for hypothyroidism, hyperthyroidism, thyroid nodules, Hashimoto thyroiditis, unexplained weight changes, and fatigue.",
    "preparationInstructions": [
      "Early morning sample collection is ideal due to diurnal TSH rhythm.",
      "Inform technician if taking thyroid hormone replacement medication."
    ],
    "isPopular": true,
    "isActive": true,
    "categories": [
      "thyroid",
      "pregnancy-care",
      "infertility",
      "hormonal",
      "female-special",
      "senior-female"
    ]
  },
  {
    "id": "test-hba1c",
    "slug": "hba1c-glycated-hemoglobin",
    "name": "HbA1c (Glycated Hemoglobin) with eAG",
    "shortCode": "HbA1c",
    "category": "diabetes",
    "categoryLabel": "Diabetes",
    "description": "Measures percentage of glycated hemoglobin to establish 3-month average blood glucose control using HPLC method.",
    "price": 500,
    "discountedPrice": 300,
    "sampleType": "Blood (EDTA Whole Blood)",
    "tubeColor": "Purple / EDTA",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 2,
    "parameters": [
      "HbA1c (% of Total Hemoglobin)",
      "Estimated Average Glucose (eAG in mg/dL)"
    ],
    "clinicalSignificance": "Gold standard test for diabetes diagnosis (threshold >= 6.5%), prediabetes detection (5.7 - 6.4%), and ongoing glycemic control.",
    "preparationInstructions": [
      "No fasting required. Can be drawn at any time of day."
    ],
    "isPopular": true,
    "isActive": true,
    "categories": [
      "diabetes",
      "diabetes-kidney",
      "senior-male",
      "senior-female",
      "smoking"
    ]
  },
  {
    "id": "test-sugar-fasting",
    "slug": "blood-glucose-fasting",
    "name": "Blood Glucose (Fasting Blood Sugar / FBS)",
    "shortCode": "FBS",
    "category": "diabetes",
    "categoryLabel": "Diabetes",
    "description": "Enzymatic quantitative measurement of plasma glucose after an overnight fast.",
    "price": 150,
    "discountedPrice": 100,
    "sampleType": "Blood (Fluoride Plasma)",
    "tubeColor": "Grey / Sodium Fluoride",
    "fastingRequired": true,
    "fastingHours": 10,
    "reportDeliveryHours": 8,
    "parametersCount": 1,
    "parameters": [
      "Fasting Plasma Glucose"
    ],
    "clinicalSignificance": "Key diagnostic test for fasting hyperglycemia, impaired fasting glucose, and diabetes mellitus management.",
    "preparationInstructions": [
      "Strict 8-10 hours overnight fasting required. Water is allowed."
    ],
    "isPopular": true,
    "isActive": true,
    "categories": [
      "diabetes",
      "diabetes-kidney",
      "pregnancy-care"
    ]
  },
  {
    "id": "test-vitamin-d",
    "slug": "vitamin-d-25-hydroxy",
    "name": "Vitamin D (25-Hydroxy / 25-OH)",
    "shortCode": "VIT-D",
    "category": "vitamins-minerals",
    "categoryLabel": "Vitamins & Minerals",
    "description": "Total 25-hydroxyvitamin D measurement to assess sunshine vitamin sufficiency for bone and immune health.",
    "price": 1200,
    "discountedPrice": 799,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 14,
    "parametersCount": 1,
    "parameters": [
      "25-OH Vitamin D Total"
    ],
    "clinicalSignificance": "Detects Vitamin D deficiency (<20 ng/mL), insufficiency, osteoporosis, rickets, muscle weakness, and fatigue.",
    "preparationInstructions": [
      "No fasting required."
    ],
    "isPopular": true,
    "isActive": true,
    "categories": [
      "vitamins-minerals",
      "joint-bone",
      "child-special",
      "senior-male",
      "senior-female",
      "female-special"
    ]
  },
  {
    "id": "test-vitamin-b12",
    "slug": "vitamin-b12-cyanocobalamin",
    "name": "Vitamin B12 (Cyanocobalamin)",
    "shortCode": "VIT-B12",
    "category": "vitamins-minerals",
    "categoryLabel": "Vitamins & Minerals",
    "description": "Quantifies serum cobalamin levels essential for nerve conduction, memory, and erythropoiesis.",
    "price": 1100,
    "discountedPrice": 699,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": true,
    "fastingHours": 8,
    "reportDeliveryHours": 14,
    "parametersCount": 1,
    "parameters": [
      "Serum Vitamin B12"
    ],
    "clinicalSignificance": "Investigates megaloblastic anemia, peripheral neuropathy, tingling sensation, memory fog, especially in vegetarians.",
    "preparationInstructions": [
      "Overnight fasting of 8 hours is recommended."
    ],
    "isPopular": true,
    "isActive": true,
    "categories": [
      "vitamins-minerals",
      "alcoholism",
      "anaemia",
      "senior-male",
      "senior-female",
      "stress"
    ]
  },
  {
    "id": "test-urine-routine",
    "slug": "urine-routine-and-microscopy",
    "name": "Urine Routine & Microscopic Examination (R/M)",
    "shortCode": "URINE-RM",
    "category": "urine-tests",
    "categoryLabel": "Urine & Renal",
    "description": "Physical, chemical strip, and sediment microscopy of urine to assess kidneys, urinary tract, and systemic metabolism.",
    "price": 250,
    "discountedPrice": 150,
    "sampleType": "Urine",
    "tubeColor": "Sterile Container",
    "fastingRequired": false,
    "reportDeliveryHours": 8,
    "parametersCount": 15,
    "parameters": [
      "Color & Transparency",
      "Specific Gravity",
      "pH Reaction",
      "Albumin / Protein",
      "Glucose / Sugar",
      "Ketone Bodies",
      "Bile Salt & Bile Pigment",
      "Urobilinogen",
      "Blood / Hemoglobin",
      "Pus Cells (Leukocytes / HPF)",
      "Red Blood Cells (RBCs / HPF)",
      "Epithelial Cells / HPF",
      "Casts",
      "Crystals",
      "Bacteria / Yeast"
    ],
    "clinicalSignificance": "Identifies urinary tract infections (UTI), glomerulonephritis, proteinuria, kidney stones, and glucosuria.",
    "preparationInstructions": [
      "Collect mid-stream clean catch urine in the provided sterile container.",
      "Morning first sample preferred."
    ],
    "isPopular": true,
    "isActive": true,
    "categories": [
      "urine-tests",
      "diabetes-kidney",
      "pregnancy-care",
      "fever-infection"
    ]
  },
  {
    "id": "test-serum-calcium",
    "slug": "serum-calcium-total",
    "name": "Serum Calcium (Total)",
    "shortCode": "S-CAL",
    "category": "vitamins-minerals",
    "categoryLabel": "Vitamins & Minerals",
    "description": "Measures total circulating calcium to evaluate bone metabolism and parathyroid gland activity.",
    "price": 300,
    "discountedPrice": 199,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 10,
    "parametersCount": 1,
    "parameters": [
      "Serum Calcium Total"
    ],
    "clinicalSignificance": "Evaluates hypercalcemia (malignancy, hyperparathyroidism) and hypocalcemia (tetany, vitamin D deficiency, renal disease).",
    "preparationInstructions": [
      "No strict fasting required, but avoid calcium supplements on the morning of test."
    ],
    "isPopular": true,
    "isActive": true,
    "categories": [
      "vitamins-minerals",
      "joint-bone",
      "child-special",
      "female-special",
      "senior-female"
    ]
  },
  {
    "id": "test-crp-quantitative",
    "slug": "c-reactive-protein-crp",
    "name": "C-Reactive Protein (CRP Quantitative)",
    "shortCode": "CRP",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "description": "High sensitivity acute phase reactant produced by the liver during systemic inflammation and bacterial infection.",
    "price": 500,
    "discountedPrice": 300,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 10,
    "parametersCount": 1,
    "parameters": [
      "Serum C-Reactive Protein (mg/L)"
    ],
    "clinicalSignificance": "Rapid indicator of bacterial infections, autoimmune flare-ups (rheumatoid arthritis, lupus), and cardiovascular risk.",
    "preparationInstructions": [
      "No fasting required."
    ],
    "isPopular": false,
    "isActive": true,
    "categories": [
      "fever-infection",
      "joint-bone",
      "heart-hypertension",
      "senior-male",
      "senior-female"
    ]
  },
  {
    "id": "test-sg-1",
    "slug": "tsh-test-thyroid-stimulating-hormone",
    "name": "TSH Test (Thyroid Stimulating Hormone)",
    "shortCode": "TTT",
    "category": "thyroid",
    "categoryLabel": "Thyroid Care",
    "categories": [
      "thyroid",
      "pregnancy-care",
      "infertility",
      "hormonal",
      "female-special"
    ],
    "description": "Primary thyroid screening hormone produced by the pituitary gland to detect hypothyroidism and hyperthyroidism.",
    "price": 410,
    "discountedPrice": 199,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "TSH - Ultrasensitive"
    ],
    "clinicalSignificance": "Primary thyroid screening hormone produced by the pituitary gland to detect hypothyroidism and hyperthyroidism.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-sg-2",
    "slug": "anti-thyroglobulin-antibody-anti-tg-atg",
    "name": "Anti Thyroglobulin Antibody - Anti TG - ATG",
    "shortCode": "ATA",
    "category": "thyroid",
    "categoryLabel": "Thyroid Care",
    "categories": [
      "thyroid"
    ],
    "description": "Evaluates autoimmune thyroid conditions such as Hashimoto's thyroiditis and Graves' disease.",
    "price": 1280,
    "discountedPrice": 640,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Anti Thyroglobulin Antibody - Anti Tg"
    ],
    "clinicalSignificance": "Evaluates autoimmune thyroid conditions such as Hashimoto's thyroiditis and Graves' disease.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-3",
    "slug": "anti-tpo-anti-thyroid-peroxidase-antibody-ama",
    "name": "Anti TPO-Anti Thyroid Peroxidase Antibody-AMA",
    "shortCode": "ATA",
    "category": "thyroid",
    "categoryLabel": "Thyroid Care",
    "categories": [
      "thyroid"
    ],
    "description": "Evaluates autoimmune thyroid conditions such as Hashimoto's thyroiditis and Graves' disease.",
    "price": 1560,
    "discountedPrice": 685,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Anti TPO-Anti Thyroid Peroxidase Antibody-AMA"
    ],
    "clinicalSignificance": "Evaluates autoimmune thyroid conditions such as Hashimoto's thyroiditis and Graves' disease.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-4",
    "slug": "anti-thyroid-antibodies-panel-anti-tg-anti-tpo",
    "name": "Anti Thyroid Antibodies Panel (Anti TG & Anti TPO)",
    "shortCode": "ATA",
    "category": "thyroid",
    "categoryLabel": "Thyroid Care",
    "categories": [
      "thyroid"
    ],
    "description": "Evaluates autoimmune thyroid conditions such as Hashimoto's thyroiditis and Graves' disease.",
    "price": 2999,
    "discountedPrice": 1299,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 2,
    "parameters": [
      "Anti TPO",
      "Anti Tg"
    ],
    "clinicalSignificance": "Evaluates autoimmune thyroid conditions such as Hashimoto's thyroiditis and Graves' disease.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-5",
    "slug": "free-thyroid-profile-ft3-ft4-tsh",
    "name": "Free Thyroid Profile - FT3 FT4 TSH",
    "shortCode": "FTP",
    "category": "thyroid",
    "categoryLabel": "Thyroid Care",
    "categories": [
      "thyroid"
    ],
    "description": "Primary thyroid screening hormone produced by the pituitary gland to detect hypothyroidism and hyperthyroidism.",
    "price": 999,
    "discountedPrice": 430,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 3,
    "parameters": [
      "FT3- Free Triodothyronine",
      "FT4- Free Thyroxine",
      "TSH- Ultrasensitive"
    ],
    "clinicalSignificance": "Primary thyroid screening hormone produced by the pituitary gland to detect hypothyroidism and hyperthyroidism.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-6",
    "slug": "thyroid-profile-advance",
    "name": "Thyroid Profile Advance",
    "shortCode": "TPA",
    "category": "thyroid",
    "categoryLabel": "Thyroid Care",
    "categories": [
      "thyroid"
    ],
    "description": "Accurate laboratory investigation for thyroid care screening, clinical evaluation, and diagnostic clarity.",
    "price": 2899,
    "discountedPrice": 1190,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 4,
    "parameters": [
      "FT3, FT4, TSH",
      "Anti TPO - Anti Thyroid Peroxidase Antibody"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for thyroid care screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-7",
    "slug": "thyroid-profile-comprehensive",
    "name": "Thyroid Profile, Comprehensive",
    "shortCode": "TPC",
    "category": "thyroid",
    "categoryLabel": "Thyroid Care",
    "categories": [
      "thyroid"
    ],
    "description": "Accurate laboratory investigation for thyroid care screening, clinical evaluation, and diagnostic clarity.",
    "price": 3599,
    "discountedPrice": 1690,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 5,
    "parameters": [
      "FT3, FT4, TSH",
      "Anti TPO - Anti Thyroid Peroxidase Antibody",
      "Anti Tg - Anti Thyroglobulin Antibody"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for thyroid care screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-8",
    "slug": "urine-protein-creatinine-ratio",
    "name": "Urine Protein Creatinine Ratio",
    "shortCode": "UPC",
    "category": "diabetes-kidney",
    "categoryLabel": "Diabetes & Kidney Care",
    "categories": [
      "diabetes-kidney"
    ],
    "description": "Accurate laboratory investigation for diabetes & kidney care screening, clinical evaluation, and diagnostic clarity.",
    "price": 450,
    "discountedPrice": 365,
    "sampleType": "Urine",
    "tubeColor": "Sterile Container",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Urine Protein Creatinine Ratio"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for diabetes & kidney care screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-9",
    "slug": "glucose-challenge-test-gct-samples-fasting-and-2-hrs",
    "name": "Glucose Challenge Test GCT Samples (Fasting and 2 hrs)",
    "shortCode": "GCT",
    "category": "diabetes-kidney",
    "categoryLabel": "Diabetes & Kidney Care",
    "categories": [
      "diabetes-kidney",
      "pregnancy-care"
    ],
    "description": "Accurate laboratory investigation for diabetes & kidney care screening, clinical evaluation, and diagnostic clarity.",
    "price": 999,
    "discountedPrice": 599,
    "sampleType": "Blood (Serum & Fluoride Plasma)",
    "tubeColor": "Grey / Sodium Fluoride",
    "fastingRequired": true,
    "fastingHours": 10,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Glucose Challenge Test GCT Fasting and 2 hrs"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for diabetes & kidney care screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "Overnight fasting of 10 hours is recommended prior to sample collection.",
      "Drink plain water to stay hydrated.",
      "Avoid alcohol or heavy meals the night before."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-sg-10",
    "slug": "g6pd-quantitative",
    "name": "G6PD Quantitative",
    "shortCode": "GQ",
    "category": "diabetes-kidney",
    "categoryLabel": "Diabetes & Kidney Care",
    "categories": [
      "diabetes-kidney",
      "pregnancy-care"
    ],
    "description": "Accurate laboratory investigation for diabetes & kidney care screening, clinical evaluation, and diagnostic clarity.",
    "price": 830,
    "discountedPrice": 695,
    "sampleType": "Blood (EDTA Whole Blood)",
    "tubeColor": "Purple / EDTA",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 1,
    "parameters": [
      "G6PD Quantitative"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for diabetes & kidney care screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-sg-11",
    "slug": "procalcitonin",
    "name": "Procalcitonin",
    "shortCode": "P",
    "category": "diabetes-kidney",
    "categoryLabel": "Diabetes & Kidney Care",
    "categories": [
      "diabetes-kidney",
      "pregnancy-care"
    ],
    "description": "Accurate laboratory investigation for diabetes & kidney care screening, clinical evaluation, and diagnostic clarity.",
    "price": 2800,
    "discountedPrice": 1500,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 1,
    "parameters": [
      "Procalcitonin"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for diabetes & kidney care screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-12",
    "slug": "hepatitis-b-core-antigen-total-antibodies-anti-hbc-total",
    "name": "Hepatitis B core antigen-Total Antibodies -Anti HBc-Total",
    "shortCode": "HBC",
    "category": "diabetes-kidney",
    "categoryLabel": "Diabetes & Kidney Care",
    "categories": [
      "diabetes-kidney",
      "liver-function",
      "pregnancy-care"
    ],
    "description": "Measures Immunoglobulin E immune sensitization to dietary, inhalant, or environmental allergens.",
    "price": 1000,
    "discountedPrice": 865,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 1,
    "parameters": [
      "Hepatitis B core antigen-Total Antibodies -Anti HBc-Total"
    ],
    "clinicalSignificance": "Measures Immunoglobulin E immune sensitization to dietary, inhalant, or environmental allergens.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-sg-13",
    "slug": "parietal-cell-antibody-acpa",
    "name": "Parietal Cell Antibody - ACPA",
    "shortCode": "PCA",
    "category": "diabetes-kidney",
    "categoryLabel": "Diabetes & Kidney Care",
    "categories": [
      "diabetes-kidney",
      "pregnancy-care"
    ],
    "description": "Accurate laboratory investigation for diabetes & kidney care screening, clinical evaluation, and diagnostic clarity.",
    "price": 2800,
    "discountedPrice": 1799,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 1,
    "parameters": [
      "Parietal Cell Antibody - ACPA"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for diabetes & kidney care screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-14",
    "slug": "acetyl-choline-receptor-antibody-achr-ab",
    "name": "Acetyl Choline Receptor Antibody - AChR Ab",
    "shortCode": "ACR",
    "category": "diabetes-kidney",
    "categoryLabel": "Diabetes & Kidney Care",
    "categories": [
      "diabetes-kidney",
      "pregnancy-care"
    ],
    "description": "Accurate laboratory investigation for diabetes & kidney care screening, clinical evaluation, and diagnostic clarity.",
    "price": 2800,
    "discountedPrice": 2065,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 1,
    "parameters": [
      "Acetyl Choline Receptor Antibody - AChR Ab"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for diabetes & kidney care screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-15",
    "slug": "24-hour-urine-for-microalbumin",
    "name": "24 Hour Urine for Microalbumin",
    "shortCode": "2HU",
    "category": "diabetes-kidney",
    "categoryLabel": "Diabetes & Kidney Care",
    "categories": [
      "diabetes-kidney"
    ],
    "description": "Accurate laboratory investigation for diabetes & kidney care screening, clinical evaluation, and diagnostic clarity.",
    "price": 550,
    "discountedPrice": 295,
    "sampleType": "Urine",
    "tubeColor": "Sterile Container",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "24 Hour Urine for Microalbumin"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for diabetes & kidney care screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-16",
    "slug": "24-hour-urine-for-metanephrines",
    "name": "24-Hour Urine for Metanephrines",
    "shortCode": "2HU",
    "category": "diabetes-kidney",
    "categoryLabel": "Diabetes & Kidney Care",
    "categories": [
      "diabetes-kidney"
    ],
    "description": "Accurate laboratory investigation for diabetes & kidney care screening, clinical evaluation, and diagnostic clarity.",
    "price": 10500,
    "discountedPrice": 6595,
    "sampleType": "Urine",
    "tubeColor": "Sterile Container",
    "fastingRequired": false,
    "reportDeliveryHours": 96,
    "parametersCount": 1,
    "parameters": [
      "24 HOUR URINE for METANEPHRINES"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for diabetes & kidney care screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-17",
    "slug": "urine-acr-microalbumin-creatinine-ratiourine",
    "name": "Urine ACR-Microalbumin Creatinine Ratio,Urine",
    "shortCode": "UAM",
    "category": "diabetes-kidney",
    "categoryLabel": "Diabetes & Kidney Care",
    "categories": [
      "diabetes-kidney"
    ],
    "description": "Accurate laboratory investigation for diabetes & kidney care screening, clinical evaluation, and diagnostic clarity.",
    "price": 550,
    "discountedPrice": 365,
    "sampleType": "Urine",
    "tubeColor": "Sterile Container",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Urine ACR-Microalbumin Creatinine Ratio,Urine"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for diabetes & kidney care screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-18",
    "slug": "full-body-checkup-panel-2-with-hba1c",
    "name": "Full Body Checkup Panel 2 with HbA1C",
    "shortCode": "FBC",
    "category": "diabetes-kidney",
    "categoryLabel": "Diabetes & Kidney Care",
    "categories": [
      "diabetes-kidney"
    ],
    "description": "Accurate laboratory investigation for diabetes & kidney care screening, clinical evaluation, and diagnostic clarity.",
    "price": 2800,
    "discountedPrice": 999,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": true,
    "fastingHours": 10,
    "reportDeliveryHours": 12,
    "parametersCount": 85,
    "parameters": [
      "HbA1c , FBS, CBC",
      "Calcium, Uric Acid, Protein",
      "Vital Organs Check - Heart, Liver, Kidney",
      "Thyroid Profile- T3 T4 TSH"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for diabetes & kidney care screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "Overnight fasting of 10 hours is recommended prior to sample collection.",
      "Drink plain water to stay hydrated.",
      "Avoid alcohol or heavy meals the night before."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-19",
    "slug": "diabetic-care-health-package-basic",
    "name": "Diabetic Care Health Package - Basic",
    "shortCode": "DCH",
    "category": "diabetes-kidney",
    "categoryLabel": "Diabetes & Kidney Care",
    "categories": [
      "diabetes-kidney"
    ],
    "description": "Accurate laboratory investigation for diabetes & kidney care screening, clinical evaluation, and diagnostic clarity.",
    "price": 1999,
    "discountedPrice": 799,
    "sampleType": "Blood (Serum & Fluoride Plasma)",
    "tubeColor": "Grey / Sodium Fluoride",
    "fastingRequired": true,
    "fastingHours": 10,
    "reportDeliveryHours": 12,
    "parametersCount": 26,
    "parameters": [
      "HbA1C, Sugar (Fasting & PP)",
      "Urea,Creatinine, Urine R/M",
      "Cholesterol & Triglyceride"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for diabetes & kidney care screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "Overnight fasting of 10 hours is recommended prior to sample collection.",
      "Drink plain water to stay hydrated.",
      "Avoid alcohol or heavy meals the night before."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-20",
    "slug": "diabetic-care-health-package-advance",
    "name": "Diabetic Care Health Package- Advance",
    "shortCode": "DCH",
    "category": "diabetes-kidney",
    "categoryLabel": "Diabetes & Kidney Care",
    "categories": [
      "diabetes-kidney"
    ],
    "description": "Accurate laboratory investigation for diabetes & kidney care screening, clinical evaluation, and diagnostic clarity.",
    "price": 3250,
    "discountedPrice": 1299,
    "sampleType": "Blood (Serum & Fluoride Plasma)",
    "tubeColor": "Grey / Sodium Fluoride",
    "fastingRequired": true,
    "fastingHours": 10,
    "reportDeliveryHours": 12,
    "parametersCount": 87,
    "parameters": [
      "HbA1C, Sugar (Fasting & PP)",
      "Insulin-Fasting",
      "Microalbumin Creatinine Ratio",
      "Heart, Liver, Kidney, Thyroid"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for diabetes & kidney care screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "Overnight fasting of 10 hours is recommended prior to sample collection.",
      "Drink plain water to stay hydrated.",
      "Avoid alcohol or heavy meals the night before."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-21",
    "slug": "ldh-lactate-dehydrogenase",
    "name": "LDH (Lactate Dehydrogenase)",
    "shortCode": "LLD",
    "category": "heart-hypertension",
    "categoryLabel": "Heart & Hypertension",
    "categories": [
      "heart-hypertension"
    ],
    "description": "Accurate laboratory investigation for heart & hypertension screening, clinical evaluation, and diagnostic clarity.",
    "price": 415,
    "discountedPrice": 350,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "LDH (Lactate Dehydrogenase)"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for heart & hypertension screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-22",
    "slug": "lipoprotein-a-lpa",
    "name": "Lipoprotein (a) [Lp(a)]",
    "shortCode": "LAA",
    "category": "heart-hypertension",
    "categoryLabel": "Heart & Hypertension",
    "categories": [
      "heart-hypertension"
    ],
    "description": "Accurate laboratory investigation for heart & hypertension screening, clinical evaluation, and diagnostic clarity.",
    "price": 920,
    "discountedPrice": 730,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Lipoprotein (a) [Lp(a)]"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for heart & hypertension screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-23",
    "slug": "sangam-advanced-cardiac-risk-profile",
    "name": "Sangam Advanced Cardiac Risk Profile",
    "shortCode": "SAC",
    "category": "heart-hypertension",
    "categoryLabel": "Heart & Hypertension",
    "categories": [
      "heart-hypertension",
      "smoking",
      "stress"
    ],
    "description": "Accurate laboratory investigation for heart & hypertension screening, clinical evaluation, and diagnostic clarity.",
    "price": 2700,
    "discountedPrice": 1899,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": true,
    "fastingHours": 10,
    "reportDeliveryHours": 12,
    "parametersCount": 5,
    "parameters": [
      "Apolipoprotein A1 ,B",
      "Apolipoprotein A1 and Apolipoprotein B ratio",
      "hsCRP , Lipoprotein"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for heart & hypertension screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "Overnight fasting of 10 hours is recommended prior to sample collection.",
      "Drink plain water to stay hydrated.",
      "Avoid alcohol or heavy meals the night before."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-24",
    "slug": "cpk-mb-mass",
    "name": "CPK MB-Mass",
    "shortCode": "CMM",
    "category": "heart-hypertension",
    "categoryLabel": "Heart & Hypertension",
    "categories": [
      "heart-hypertension"
    ],
    "description": "Accurate laboratory investigation for heart & hypertension screening, clinical evaluation, and diagnostic clarity.",
    "price": 999,
    "discountedPrice": 430,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "CPK MB-Mass"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for heart & hypertension screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-25",
    "slug": "aldolase",
    "name": "Aldolase",
    "shortCode": "A",
    "category": "heart-hypertension",
    "categoryLabel": "Heart & Hypertension",
    "categories": [
      "heart-hypertension"
    ],
    "description": "Accurate laboratory investigation for heart & hypertension screening, clinical evaluation, and diagnostic clarity.",
    "price": 999,
    "discountedPrice": 970,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Aldolase"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for heart & hypertension screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-26",
    "slug": "homocysteine-quantitative-serum",
    "name": "Homocysteine Quantitative, Serum",
    "shortCode": "HQS",
    "category": "heart-hypertension",
    "categoryLabel": "Heart & Hypertension",
    "categories": [
      "heart-hypertension"
    ],
    "description": "Independent amino acid risk marker for endothelial dysfunction, cardiovascular disease, and B-vitamin deficiency.",
    "price": 1299,
    "discountedPrice": 630,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": true,
    "fastingHours": 10,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Homocysteine Quantitative, Serum"
    ],
    "clinicalSignificance": "Independent amino acid risk marker for endothelial dysfunction, cardiovascular disease, and B-vitamin deficiency.",
    "preparationInstructions": [
      "Overnight fasting of 10 hours is recommended prior to sample collection.",
      "Drink plain water to stay hydrated.",
      "Avoid alcohol or heavy meals the night before."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-27",
    "slug": "hscrp-c-reactive-protein-cardio",
    "name": "HsCRP-C-Reactive Protein, Cardio",
    "shortCode": "HCR",
    "category": "heart-hypertension",
    "categoryLabel": "Heart & Hypertension",
    "categories": [
      "heart-hypertension"
    ],
    "description": "High-sensitivity C-reactive protein marker assessing vascular inflammation and cardiovascular risk.",
    "price": 999,
    "discountedPrice": 470,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "HsCRP-C-Reactive Protein, Cardio"
    ],
    "clinicalSignificance": "High-sensitivity C-reactive protein marker assessing vascular inflammation and cardiovascular risk.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-28",
    "slug": "dengue-ns1-antigen-elisa",
    "name": "Dengue NS1 Antigen ELISA",
    "shortCode": "DNA",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "categories": [
      "fever-infection"
    ],
    "description": "Rapid early detection of Dengue viral antigens and antibodies during acute fever episodes.",
    "price": 600,
    "discountedPrice": 449,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Dengue NS1 Antigen ELISA"
    ],
    "clinicalSignificance": "Rapid early detection of Dengue viral antigens and antibodies during acute fever episodes.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-29",
    "slug": "chikungunya-virus-antibody-rapid-igm",
    "name": "Chikungunya Virus Antibody Rapid IgM",
    "shortCode": "CVA",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "categories": [
      "fever-infection"
    ],
    "description": "Accurate laboratory investigation for fever & infection screening, clinical evaluation, and diagnostic clarity.",
    "price": 970,
    "discountedPrice": 470,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Chikungunya Virus Antibody Rapid"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for fever & infection screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-30",
    "slug": "fever-package-1",
    "name": "Fever Package 1",
    "shortCode": "FP1",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "categories": [
      "fever-infection"
    ],
    "description": "Accurate laboratory investigation for fever & infection screening, clinical evaluation, and diagnostic clarity.",
    "price": 1000,
    "discountedPrice": 695,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 47,
    "parameters": [
      "Malaria Parasite , Widal",
      "CBC, ESR & Urine R/M",
      "SGPT, Bilirubin Total"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for fever & infection screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-31",
    "slug": "sangam-fever-package-2",
    "name": "Sangam Fever Package 2",
    "shortCode": "SFP",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "categories": [
      "fever-infection"
    ],
    "description": "Accurate laboratory investigation for fever & infection screening, clinical evaluation, and diagnostic clarity.",
    "price": 1599,
    "discountedPrice": 999,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 46,
    "parameters": [
      "Sangam Fever Package 2"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for fever & infection screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-32",
    "slug": "fever-package-3-with-dengue-ns1-antigen",
    "name": "Fever Package 3 with Dengue NS1 Antigen",
    "shortCode": "FP3",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "categories": [
      "fever-infection"
    ],
    "description": "Rapid early detection of Dengue viral antigens and antibodies during acute fever episodes.",
    "price": 2599,
    "discountedPrice": 1299,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 47,
    "parameters": [
      "Fever Package 3 with Dengue NS1 Antigen"
    ],
    "clinicalSignificance": "Rapid early detection of Dengue viral antigens and antibodies during acute fever episodes.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-33",
    "slug": "fever-package-complete-care",
    "name": "Fever Package - Complete Care",
    "shortCode": "FPC",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "categories": [
      "fever-infection"
    ],
    "description": "Accurate laboratory investigation for fever & infection screening, clinical evaluation, and diagnostic clarity.",
    "price": 3999,
    "discountedPrice": 1899,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 64,
    "parameters": [
      "Fever Package - Complete Care"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for fever & infection screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-34",
    "slug": "typhi-dot-salmonella-typhi-igg-and-igm",
    "name": "Typhi Dot (Salmonella Typhi-IgG and IgM)",
    "shortCode": "TDS",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "categories": [
      "fever-infection"
    ],
    "description": "Accurate laboratory investigation for fever & infection screening, clinical evaluation, and diagnostic clarity.",
    "price": 700,
    "discountedPrice": 335,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 2,
    "parameters": [
      "Typhi Dot ( IgG and IgM)"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for fever & infection screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-35",
    "slug": "esr-erythrocyte-sedimentation-rate",
    "name": "ESR- Erythrocyte Sedimentation Rate",
    "shortCode": "EES",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "categories": [
      "fever-infection",
      "joint-bone"
    ],
    "description": "Accurate laboratory investigation for fever & infection screening, clinical evaluation, and diagnostic clarity.",
    "price": 130,
    "discountedPrice": 60,
    "sampleType": "Blood (EDTA Whole Blood)",
    "tubeColor": "Purple / EDTA",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "ESR- Westergren"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for fever & infection screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-sg-36",
    "slug": "peripheral-blood-smear-examination-by-pathologist",
    "name": "Peripheral Blood Smear Examination by Pathologist",
    "shortCode": "PBS",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "categories": [
      "fever-infection"
    ],
    "description": "Accurate laboratory investigation for fever & infection screening, clinical evaluation, and diagnostic clarity.",
    "price": 140,
    "discountedPrice": 95,
    "sampleType": "Blood (EDTA Whole Blood)",
    "tubeColor": "Purple / EDTA",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Peripheral Blood Smear- PBS"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for fever & infection screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-37",
    "slug": "microfilaria-detection",
    "name": "Microfilaria Detection",
    "shortCode": "MD",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "categories": [
      "fever-infection"
    ],
    "description": "Accurate laboratory investigation for fever & infection screening, clinical evaluation, and diagnostic clarity.",
    "price": 500,
    "discountedPrice": 450,
    "sampleType": "Blood (EDTA Whole Blood)",
    "tubeColor": "Purple / EDTA",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 1,
    "parameters": [
      "Microfilaria Detection"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for fever & infection screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-38",
    "slug": "koh-preparation-for-fungus-sputum-koh-stain",
    "name": "KOH Preparation for Fungus - Sputum KOH Stain",
    "shortCode": "KPF",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "categories": [
      "fever-infection"
    ],
    "description": "Accurate laboratory investigation for fever & infection screening, clinical evaluation, and diagnostic clarity.",
    "price": 500,
    "discountedPrice": 290,
    "sampleType": "Swab",
    "tubeColor": "Sterile Container",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 1,
    "parameters": [
      "KOH for Fungus"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for fever & infection screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-39",
    "slug": "monospot-test",
    "name": "Monospot Test",
    "shortCode": "MT",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "categories": [
      "fever-infection"
    ],
    "description": "Accurate laboratory investigation for fever & infection screening, clinical evaluation, and diagnostic clarity.",
    "price": 1990,
    "discountedPrice": 1290,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 72,
    "parametersCount": 1,
    "parameters": [
      "Monospot Test"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for fever & infection screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-40",
    "slug": "dengue-fever-profile-complete",
    "name": "Dengue Fever Profile- Complete",
    "shortCode": "DFP",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "categories": [
      "fever-infection"
    ],
    "description": "Rapid early detection of Dengue viral antigens and antibodies during acute fever episodes.",
    "price": 1798,
    "discountedPrice": 899,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 3,
    "parameters": [
      "Dengue NS1 Antigen",
      "Dengue IgG Antibodies",
      "Dengue IgM Antibodies"
    ],
    "clinicalSignificance": "Rapid early detection of Dengue viral antigens and antibodies during acute fever episodes.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-41",
    "slug": "dengue-fever-profile-with-platelet-count",
    "name": "Dengue Fever Profile with Platelet count",
    "shortCode": "DFP",
    "category": "fever-infection",
    "categoryLabel": "Fever & Infection",
    "categories": [
      "fever-infection"
    ],
    "description": "Rapid early detection of Dengue viral antigens and antibodies during acute fever episodes.",
    "price": 1850,
    "discountedPrice": 949,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 4,
    "parameters": [
      "Dengue NS1 Antigen",
      "Dengue IgG and IgM",
      "Platelet Count"
    ],
    "clinicalSignificance": "Rapid early detection of Dengue viral antigens and antibodies during acute fever episodes.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-42",
    "slug": "healthy-india-package-with-vitamin-d-and-b12-85-tests",
    "name": "Healthy India Package with Vitamin D and B12 @ 85 Tests",
    "shortCode": "HIP",
    "category": "vitamins-minerals",
    "categoryLabel": "Vitamins & Minerals",
    "categories": [
      "vitamins-minerals",
      "joint-bone",
      "smoking",
      "stress"
    ],
    "description": "Accurate laboratory investigation for vitamins & minerals screening, clinical evaluation, and diagnostic clarity.",
    "price": 4800,
    "discountedPrice": 1399,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 85,
    "parameters": [
      "Vitamin D3 25(OH) Total and Vitamin B12",
      "Calcium, Uric Acid & Protein",
      "Vital Organs -Thyroid, Heart, Liver, Kidney"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for vitamins & minerals screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-43",
    "slug": "full-body-with-immunity-check-comprehensive",
    "name": "Full Body with Immunity Check - Comprehensive",
    "shortCode": "FBW",
    "category": "vitamins-minerals",
    "categoryLabel": "Vitamins & Minerals",
    "categories": [
      "vitamins-minerals",
      "joint-bone",
      "smoking",
      "stress"
    ],
    "description": "Accurate laboratory investigation for vitamins & minerals screening, clinical evaluation, and diagnostic clarity.",
    "price": 5999,
    "discountedPrice": 2499,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": true,
    "fastingHours": 10,
    "reportDeliveryHours": 12,
    "parametersCount": 89,
    "parameters": [
      "Vitamin D, B12, Immunoglobulin & Iron Profile",
      "Calcium, Uric Acid & Protein",
      "Vital Organs -Thyroid, Heart, Liver, Kidney"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for vitamins & minerals screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "Overnight fasting of 10 hours is recommended prior to sample collection.",
      "Drink plain water to stay hydrated.",
      "Avoid alcohol or heavy meals the night before."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-44",
    "slug": "full-body-check-with-immunity-markers-advanced",
    "name": "Full Body Check with Immunity Markers- Advanced",
    "shortCode": "FBC",
    "category": "vitamins-minerals",
    "categoryLabel": "Vitamins & Minerals",
    "categories": [
      "vitamins-minerals",
      "joint-bone",
      "smoking",
      "stress"
    ],
    "description": "Accurate laboratory investigation for vitamins & minerals screening, clinical evaluation, and diagnostic clarity.",
    "price": 4999,
    "discountedPrice": 1999,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": true,
    "fastingHours": 10,
    "reportDeliveryHours": 12,
    "parametersCount": 73,
    "parameters": [
      "Vitamin D, Immunoglobulin IgG, IgM & IgA",
      "Iron Profile, Liver, Kidney",
      "Calcium, Uric Acid & Protein"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for vitamins & minerals screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "Overnight fasting of 10 hours is recommended prior to sample collection.",
      "Drink plain water to stay hydrated.",
      "Avoid alcohol or heavy meals the night before."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-45",
    "slug": "sangam-full-body-checkup-kids-special",
    "name": "Sangam Full Body Checkup - Kids Special",
    "shortCode": "SFB",
    "category": "vitamins-minerals",
    "categoryLabel": "Vitamins & Minerals",
    "categories": [
      "vitamins-minerals",
      "child-special"
    ],
    "description": "Accurate laboratory investigation for vitamins & minerals screening, clinical evaluation, and diagnostic clarity.",
    "price": 4500,
    "discountedPrice": 1599,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": true,
    "fastingHours": 10,
    "reportDeliveryHours": 12,
    "parametersCount": 88,
    "parameters": [
      "Vitamin D, B12, & Iron Profile",
      "Calcium ,PBS, & Ferritin",
      "Vital Organs -Thyroid, Heart, Liver, Kidney"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for vitamins & minerals screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "Overnight fasting of 10 hours is recommended prior to sample collection.",
      "Drink plain water to stay hydrated.",
      "Avoid alcohol or heavy meals the night before."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-46",
    "slug": "serum-folic-acid-folate-vitamin-b9",
    "name": "Serum Folic Acid - Folate ( Vitamin B9 )",
    "shortCode": "SFA",
    "category": "vitamins-minerals",
    "categoryLabel": "Vitamins & Minerals",
    "categories": [
      "vitamins-minerals"
    ],
    "description": "Accurate laboratory investigation for vitamins & minerals screening, clinical evaluation, and diagnostic clarity.",
    "price": 1299,
    "discountedPrice": 395,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Serum Folic Acid - Folate ( Vitamin B9 )"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for vitamins & minerals screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-47",
    "slug": "vitamin-d3-25-oh-and-b12-vitamin-profile",
    "name": "Vitamin D3 25 OH and B12 - Vitamin Profile",
    "shortCode": "VD2",
    "category": "vitamins-minerals",
    "categoryLabel": "Vitamins & Minerals",
    "categories": [
      "vitamins-minerals",
      "joint-bone"
    ],
    "description": "Accurate laboratory investigation for vitamins & minerals screening, clinical evaluation, and diagnostic clarity.",
    "price": 2500,
    "discountedPrice": 799,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 2,
    "parameters": [
      "Vitamin D3 25 OH",
      "Vitamin B12 Cyanocobalamin"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for vitamins & minerals screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-sg-48",
    "slug": "vitamin-e-tocopherol",
    "name": "Vitamin E-Tocopherol",
    "shortCode": "VET",
    "category": "vitamins-minerals",
    "categoryLabel": "Vitamins & Minerals",
    "categories": [
      "vitamins-minerals"
    ],
    "description": "Accurate laboratory investigation for vitamins & minerals screening, clinical evaluation, and diagnostic clarity.",
    "price": 6999,
    "discountedPrice": 3890,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 120,
    "parametersCount": 1,
    "parameters": [
      "Vitamin E-Tocopherol"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for vitamins & minerals screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-49",
    "slug": "1-25-dihydroxy-vitamin-d3",
    "name": "1-25-Dihydroxy Vitamin D3",
    "shortCode": "12D",
    "category": "vitamins-minerals",
    "categoryLabel": "Vitamins & Minerals",
    "categories": [
      "vitamins-minerals"
    ],
    "description": "Accurate laboratory investigation for vitamins & minerals screening, clinical evaluation, and diagnostic clarity.",
    "price": 3000,
    "discountedPrice": 2970,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 1,
    "parameters": [
      "1-25-Dihydroxy Vitamin D3"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for vitamins & minerals screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-50",
    "slug": "sangam-full-body-screening-package-basic",
    "name": "Sangam Full Body Screening Package - Basic",
    "shortCode": "SFB",
    "category": "liver-function",
    "categoryLabel": "Liver, Jaundice & Hepatitis",
    "categories": [
      "liver-function",
      "alcoholism"
    ],
    "description": "Accurate laboratory investigation for liver, jaundice & hepatitis screening, clinical evaluation, and diagnostic clarity.",
    "price": 1350,
    "discountedPrice": 699,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": true,
    "fastingHours": 10,
    "reportDeliveryHours": 12,
    "parametersCount": 65,
    "parameters": [
      "Kidney Function Tests",
      "Complete Blood Count",
      "Calcium, Uric Acid & Protein",
      "Liver Function Tests",
      "Electrolytes Profile"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for liver, jaundice & hepatitis screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "Overnight fasting of 10 hours is recommended prior to sample collection.",
      "Drink plain water to stay hydrated.",
      "Avoid alcohol or heavy meals the night before."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-sg-51",
    "slug": "advanced-liver-and-stomach-care",
    "name": "Advanced Liver and Stomach care",
    "shortCode": "ALA",
    "category": "liver-function",
    "categoryLabel": "Liver, Jaundice & Hepatitis",
    "categories": [
      "liver-function"
    ],
    "description": "Accurate laboratory investigation for liver, jaundice & hepatitis screening, clinical evaluation, and diagnostic clarity.",
    "price": 1299,
    "discountedPrice": 699,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 14,
    "parameters": [
      "Advanced Liver and Stomach care"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for liver, jaundice & hepatitis screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-52",
    "slug": "hbsag-hepatitis-b-surface-antigen",
    "name": "HBsAg-Hepatitis B Surface Antigen",
    "shortCode": "HHB",
    "category": "liver-function",
    "categoryLabel": "Liver, Jaundice & Hepatitis",
    "categories": [
      "liver-function"
    ],
    "description": "Measures Immunoglobulin E immune sensitization to dietary, inhalant, or environmental allergens.",
    "price": 495,
    "discountedPrice": 299,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "HBsAg-Hepatitis B Surface Antigen"
    ],
    "clinicalSignificance": "Measures Immunoglobulin E immune sensitization to dietary, inhalant, or environmental allergens.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-53",
    "slug": "hbsag-hepatitis-b-surface-antigen-clia-method",
    "name": "HBsAg-Hepatitis B Surface Antigen CLIA Method",
    "shortCode": "HHB",
    "category": "liver-function",
    "categoryLabel": "Liver, Jaundice & Hepatitis",
    "categories": [
      "liver-function"
    ],
    "description": "Measures Immunoglobulin E immune sensitization to dietary, inhalant, or environmental allergens.",
    "price": 695,
    "discountedPrice": 395,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "HBsAg-Hepatitis B Surface Antigen CLIA Method"
    ],
    "clinicalSignificance": "Measures Immunoglobulin E immune sensitization to dietary, inhalant, or environmental allergens.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-54",
    "slug": "hepatitis-c-virus-total-antibodies-by-clia",
    "name": "Hepatitis C virus-Total Antibodies by CLIA",
    "shortCode": "HCV",
    "category": "liver-function",
    "categoryLabel": "Liver, Jaundice & Hepatitis",
    "categories": [
      "liver-function"
    ],
    "description": "Accurate laboratory investigation for liver, jaundice & hepatitis screening, clinical evaluation, and diagnostic clarity.",
    "price": 650,
    "discountedPrice": 345,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Hepatitis C virus-Total Antibodies by CLIA"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for liver, jaundice & hepatitis screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-55",
    "slug": "anti-hepatitis-a-virus-anti-hav-igm",
    "name": "Anti Hepatitis A Virus -Anti Hav-IgM",
    "shortCode": "AHA",
    "category": "liver-function",
    "categoryLabel": "Liver, Jaundice & Hepatitis",
    "categories": [
      "liver-function"
    ],
    "description": "Accurate laboratory investigation for liver, jaundice & hepatitis screening, clinical evaluation, and diagnostic clarity.",
    "price": 1500,
    "discountedPrice": 630,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Anti Hepatitis A Virus -Anti Hav-IgM"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for liver, jaundice & hepatitis screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-56",
    "slug": "anti-hbc-anti-hepatitis-b-core-antigen-total",
    "name": "Anti HBc / Anti Hepatitis B Core Antigen - Total",
    "shortCode": "AHA",
    "category": "liver-function",
    "categoryLabel": "Liver, Jaundice & Hepatitis",
    "categories": [
      "liver-function"
    ],
    "description": "Measures Immunoglobulin E immune sensitization to dietary, inhalant, or environmental allergens.",
    "price": 1100,
    "discountedPrice": 730,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Anti HBc / Anti Hepatitis B Core Antigen - Total"
    ],
    "clinicalSignificance": "Measures Immunoglobulin E immune sensitization to dietary, inhalant, or environmental allergens.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-57",
    "slug": "anti-hepatitis-e-virus-anti-hev-igm",
    "name": "Anti Hepatitis E Virus-Anti HEV - IgM",
    "shortCode": "AHE",
    "category": "liver-function",
    "categoryLabel": "Liver, Jaundice & Hepatitis",
    "categories": [
      "liver-function"
    ],
    "description": "Accurate laboratory investigation for liver, jaundice & hepatitis screening, clinical evaluation, and diagnostic clarity.",
    "price": 1600,
    "discountedPrice": 730,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Anti Hepatitis E Virus-Anti HEV - IgM"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for liver, jaundice & hepatitis screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-58",
    "slug": "full-body-checkup-with-arthritis-care",
    "name": "Full Body Checkup with Arthritis Care",
    "shortCode": "FBC",
    "category": "joint-bone",
    "categoryLabel": "Joint Pain & Bone Health",
    "categories": [
      "joint-bone",
      "senior-male",
      "senior-female"
    ],
    "description": "Accurate laboratory investigation for joint pain & bone health screening, clinical evaluation, and diagnostic clarity.",
    "price": 2350,
    "discountedPrice": 1099,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": true,
    "fastingHours": 10,
    "reportDeliveryHours": 12,
    "parametersCount": 84,
    "parameters": [
      "RA Factor, Calcium, Uric Acid, ALP & Phosphorous",
      "CBC with ESR",
      "Vital Organs -Thyroid, Heart, Liver, Kidney"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for joint pain & bone health screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "Overnight fasting of 10 hours is recommended prior to sample collection.",
      "Drink plain water to stay hydrated.",
      "Avoid alcohol or heavy meals the night before."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-sg-59",
    "slug": "ra-factor-qualitative-rheumatoid-factor",
    "name": "RA Factor Qualitative (Rheumatoid Factor)",
    "shortCode": "RFQ",
    "category": "joint-bone",
    "categoryLabel": "Joint Pain & Bone Health",
    "categories": [
      "joint-bone",
      "senior-male",
      "senior-female"
    ],
    "description": "Detects rheumatoid factor autoantibodies to aid diagnosis of rheumatoid arthritis and autoimmune joint pain.",
    "price": 540,
    "discountedPrice": 349,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "RA Factor Qualitative (Rheumatoid Factor)"
    ],
    "clinicalSignificance": "Detects rheumatoid factor autoantibodies to aid diagnosis of rheumatoid arthritis and autoimmune joint pain.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-sg-60",
    "slug": "ra-factor-quantitative-rheumatoid-factor",
    "name": "RA Factor Quantitative (Rheumatoid Factor)",
    "shortCode": "RFQ",
    "category": "joint-bone",
    "categoryLabel": "Joint Pain & Bone Health",
    "categories": [
      "joint-bone",
      "senior-male",
      "senior-female"
    ],
    "description": "Detects rheumatoid factor autoantibodies to aid diagnosis of rheumatoid arthritis and autoimmune joint pain.",
    "price": 490,
    "discountedPrice": 349,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "RA Factor Quantitative (Rheumatoid Factor)"
    ],
    "clinicalSignificance": "Detects rheumatoid factor autoantibodies to aid diagnosis of rheumatoid arthritis and autoimmune joint pain.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-sg-61",
    "slug": "full-body-checkup-panel-3",
    "name": "Full Body Checkup Panel 3",
    "shortCode": "FBC",
    "category": "joint-bone",
    "categoryLabel": "Joint Pain & Bone Health",
    "categories": [
      "joint-bone"
    ],
    "description": "Accurate laboratory investigation for joint pain & bone health screening, clinical evaluation, and diagnostic clarity.",
    "price": 4800,
    "discountedPrice": 1599,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": true,
    "fastingHours": 10,
    "reportDeliveryHours": 12,
    "parametersCount": 91,
    "parameters": [
      "Vitamin D3 25 OH Total",
      "Vitamin B12 Cyanocobalamin",
      "Iron Profile & HbA1C"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for joint pain & bone health screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "Overnight fasting of 10 hours is recommended prior to sample collection.",
      "Drink plain water to stay hydrated.",
      "Avoid alcohol or heavy meals the night before."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-62",
    "slug": "stool-examinationoccult-blood",
    "name": "Stool Examination,Occult Blood",
    "shortCode": "SEB",
    "category": "cancer-screening",
    "categoryLabel": "Cancer Screening",
    "categories": [
      "cancer-screening"
    ],
    "description": "Accurate laboratory investigation for cancer screening screening, clinical evaluation, and diagnostic clarity.",
    "price": 190,
    "discountedPrice": 90,
    "sampleType": "Stool",
    "tubeColor": "Sterile Container",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Occult Blood , Stool"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for cancer screening screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-63",
    "slug": "stool-routine-and-microscopic",
    "name": "Stool Routine and Microscopic",
    "shortCode": "SRA",
    "category": "cancer-screening",
    "categoryLabel": "Cancer Screening",
    "categories": [
      "cancer-screening"
    ],
    "description": "Accurate laboratory investigation for cancer screening screening, clinical evaluation, and diagnostic clarity.",
    "price": 140,
    "discountedPrice": 89,
    "sampleType": "Stool",
    "tubeColor": "Sterile Container",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 11,
    "parameters": [
      "Stool Routine and Microscopic"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for cancer screening screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-64",
    "slug": "psa-total-prostate-specific-antigen-total",
    "name": "PSA Total- Prostate Specific Antigen, Total",
    "shortCode": "PTP",
    "category": "cancer-screening",
    "categoryLabel": "Cancer Screening",
    "categories": [
      "cancer-screening",
      "senior-male"
    ],
    "description": "Prostate-specific antigen screening marker for benign prostatic hyperplasia (BPH) and prostate cancer detection.",
    "price": 750,
    "discountedPrice": 299,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "PSA Total- Prostate Specific Antigen, Total"
    ],
    "clinicalSignificance": "Prostate-specific antigen screening marker for benign prostatic hyperplasia (BPH) and prostate cancer detection.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-sg-65",
    "slug": "psa-free-prostate-specific-antigen-free",
    "name": "PSA Free - Prostate Specific Antigen, Free",
    "shortCode": "PFP",
    "category": "cancer-screening",
    "categoryLabel": "Cancer Screening",
    "categories": [
      "cancer-screening"
    ],
    "description": "Prostate-specific antigen screening marker for benign prostatic hyperplasia (BPH) and prostate cancer detection.",
    "price": 1050,
    "discountedPrice": 630,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "PSA Free - Prostate Specific Antigen, Free"
    ],
    "clinicalSignificance": "Prostate-specific antigen screening marker for benign prostatic hyperplasia (BPH) and prostate cancer detection.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-66",
    "slug": "afp-alpha-fetoprotein-tumor-marker",
    "name": "AFP (Alpha Fetoprotein), Tumor Marker",
    "shortCode": "AAF",
    "category": "cancer-screening",
    "categoryLabel": "Cancer Screening",
    "categories": [
      "cancer-screening"
    ],
    "description": "Oncological tumor biomarker panel aiding clinical screening, prognosis, and treatment follow-up.",
    "price": 990,
    "discountedPrice": 490,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 2,
    "parameters": [
      "Cancer Screening: Liver, Ovaries or Testicles",
      "Non-cancerous: Cirrhosis and Hepatitis"
    ],
    "clinicalSignificance": "Oncological tumor biomarker panel aiding clinical screening, prognosis, and treatment follow-up.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-67",
    "slug": "ca-125-ovarian-cancer-markerserum",
    "name": "CA 125 - Ovarian Cancer Marker,Serum",
    "shortCode": "C1O",
    "category": "cancer-screening",
    "categoryLabel": "Cancer Screening",
    "categories": [
      "cancer-screening",
      "senior-female"
    ],
    "description": "Oncological tumor biomarker panel aiding clinical screening, prognosis, and treatment follow-up.",
    "price": 1600,
    "discountedPrice": 740,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "CA 125 - Ovarian Cancer Marker"
    ],
    "clinicalSignificance": "Oncological tumor biomarker panel aiding clinical screening, prognosis, and treatment follow-up.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-sg-68",
    "slug": "inhibin-b",
    "name": "Inhibin B",
    "shortCode": "IB",
    "category": "cancer-screening",
    "categoryLabel": "Cancer Screening",
    "categories": [
      "cancer-screening",
      "senior-female"
    ],
    "description": "Accurate laboratory investigation for cancer screening screening, clinical evaluation, and diagnostic clarity.",
    "price": 2600,
    "discountedPrice": 1970,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Inhibin B"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for cancer screening screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-69",
    "slug": "cea-carcino-embryonic-antigen-serum",
    "name": "CEA - Carcino Embryonic Antigen, Serum",
    "shortCode": "CCE",
    "category": "cancer-screening",
    "categoryLabel": "Cancer Screening",
    "categories": [
      "cancer-screening"
    ],
    "description": "Oncological tumor biomarker panel aiding clinical screening, prognosis, and treatment follow-up.",
    "price": 960,
    "discountedPrice": 490,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "CEA-CARCINO EMBRYONIC ANTIGEN"
    ],
    "clinicalSignificance": "Oncological tumor biomarker panel aiding clinical screening, prognosis, and treatment follow-up.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-70",
    "slug": "ca-153-breast-cancer-markerserum",
    "name": "CA 15.3- Breast Cancer Marker,Serum",
    "shortCode": "C1B",
    "category": "cancer-screening",
    "categoryLabel": "Cancer Screening",
    "categories": [
      "cancer-screening"
    ],
    "description": "Oncological tumor biomarker panel aiding clinical screening, prognosis, and treatment follow-up.",
    "price": 1560,
    "discountedPrice": 670,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 1,
    "parameters": [
      "CA 15.3 - Breast Cancer Marker"
    ],
    "clinicalSignificance": "Oncological tumor biomarker panel aiding clinical screening, prognosis, and treatment follow-up.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-71",
    "slug": "ca-199-pancreatic-cancer-markerserum",
    "name": "CA 19.9 - Pancreatic Cancer Marker,Serum",
    "shortCode": "C1P",
    "category": "cancer-screening",
    "categoryLabel": "Cancer Screening",
    "categories": [
      "cancer-screening"
    ],
    "description": "Oncological tumor biomarker panel aiding clinical screening, prognosis, and treatment follow-up.",
    "price": 1400,
    "discountedPrice": 730,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 1,
    "parameters": [
      "CA 19.9 - Pancreatic Cancer Marker"
    ],
    "clinicalSignificance": "Oncological tumor biomarker panel aiding clinical screening, prognosis, and treatment follow-up.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-72",
    "slug": "ca-724-gastric-cancer-markerserum",
    "name": "CA 72.4- Gastric Cancer Marker,Serum",
    "shortCode": "C7G",
    "category": "cancer-screening",
    "categoryLabel": "Cancer Screening",
    "categories": [
      "cancer-screening"
    ],
    "description": "Oncological tumor biomarker panel aiding clinical screening, prognosis, and treatment follow-up.",
    "price": 1900,
    "discountedPrice": 1190,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 96,
    "parametersCount": 1,
    "parameters": [
      "CA 72.4 GASTRIC CANCER MARKER"
    ],
    "clinicalSignificance": "Oncological tumor biomarker panel aiding clinical screening, prognosis, and treatment follow-up.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-73",
    "slug": "aspergillus-igg",
    "name": "Aspergillus IgG",
    "shortCode": "AI",
    "category": "pregnancy-care",
    "categoryLabel": "Pregnancy Care",
    "categories": [
      "pregnancy-care",
      "allergy"
    ],
    "description": "Accurate laboratory investigation for pregnancy care screening, clinical evaluation, and diagnostic clarity.",
    "price": 1600,
    "discountedPrice": 1590,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 1,
    "parameters": [
      "Aspergillus IgG"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for pregnancy care screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-74",
    "slug": "serum-ferritin",
    "name": "Serum Ferritin",
    "shortCode": "SF",
    "category": "pregnancy-care",
    "categoryLabel": "Pregnancy Care",
    "categories": [
      "pregnancy-care",
      "child-special",
      "female-special",
      "anaemia"
    ],
    "description": "Evaluates iron stores, serum iron availability, and deficiency anemia vs overload disorders.",
    "price": 1399,
    "discountedPrice": 300,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Serum Ferritin"
    ],
    "clinicalSignificance": "Evaluates iron stores, serum iron availability, and deficiency anemia vs overload disorders.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-sg-75",
    "slug": "rubella-virus-german-measles-igm-avidity",
    "name": "Rubella Virus-German Measles -IgM Avidity",
    "shortCode": "RVG",
    "category": "pregnancy-care",
    "categoryLabel": "Pregnancy Care",
    "categories": [
      "pregnancy-care",
      "infertility"
    ],
    "description": "Accurate laboratory investigation for pregnancy care screening, clinical evaluation, and diagnostic clarity.",
    "price": 1569,
    "discountedPrice": 549,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Rubella Virus-German Measles -IgM Avidity"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for pregnancy care screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-sg-76",
    "slug": "urine-culture-sensitivity",
    "name": "Urine Culture & Sensitivity",
    "shortCode": "UCS",
    "category": "pregnancy-care",
    "categoryLabel": "Pregnancy Care",
    "categories": [
      "pregnancy-care",
      "female-special",
      "senior-female"
    ],
    "description": "Accurate laboratory investigation for pregnancy care screening, clinical evaluation, and diagnostic clarity.",
    "price": 700,
    "discountedPrice": 390,
    "sampleType": "Urine",
    "tubeColor": "Sterile Container",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Urine Culture & Sensitivity"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for pregnancy care screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-sg-77",
    "slug": "pregnancy-test-or-urine-pregnancy-test-upt",
    "name": "Pregnancy Test or Urine Pregnancy Test -UPT",
    "shortCode": "PTO",
    "category": "pregnancy-care",
    "categoryLabel": "Pregnancy Care",
    "categories": [
      "pregnancy-care"
    ],
    "description": "Accurate laboratory investigation for pregnancy care screening, clinical evaluation, and diagnostic clarity.",
    "price": 360,
    "discountedPrice": 145,
    "sampleType": "Urine",
    "tubeColor": "Sterile Container",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Pregnancy Test or Urine Pregnancy Test -UPT"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for pregnancy care screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-78",
    "slug": "progesterone-serum",
    "name": "Progesterone, Serum",
    "shortCode": "PS",
    "category": "pregnancy-care",
    "categoryLabel": "Pregnancy Care",
    "categories": [
      "pregnancy-care"
    ],
    "description": "Accurate laboratory investigation for pregnancy care screening, clinical evaluation, and diagnostic clarity.",
    "price": 799,
    "discountedPrice": 395,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Progesterone, Serum"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for pregnancy care screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-79",
    "slug": "beta-hcg-total-quantitativematernal",
    "name": "Beta HCG Total- Quantitative,Maternal",
    "shortCode": "BHT",
    "category": "pregnancy-care",
    "categoryLabel": "Pregnancy Care",
    "categories": [
      "pregnancy-care",
      "infertility"
    ],
    "description": "Quantitative measurement of human chorionic gonadotropin for early pregnancy confirmation and monitoring.",
    "price": 650,
    "discountedPrice": 450,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Beta HCG Total- Quantitative,Maternal"
    ],
    "clinicalSignificance": "Quantitative measurement of human chorionic gonadotropin for early pregnancy confirmation and monitoring.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-sg-80",
    "slug": "rubella-virus-german-measles-igg-antibodies",
    "name": "Rubella Virus-German Measles -IgG Antibodies",
    "shortCode": "RVG",
    "category": "pregnancy-care",
    "categoryLabel": "Pregnancy Care",
    "categories": [
      "pregnancy-care",
      "infertility"
    ],
    "description": "Accurate laboratory investigation for pregnancy care screening, clinical evaluation, and diagnostic clarity.",
    "price": 1260,
    "discountedPrice": 340,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Rubella Virus-German Measles -IgG Antibodies"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for pregnancy care screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-sg-81",
    "slug": "beta-2-glycoprotein-iga",
    "name": "Beta 2 Glycoprotein IgA",
    "shortCode": "B2G",
    "category": "infertility",
    "categoryLabel": "Infertility & Reproductive",
    "categories": [
      "infertility"
    ],
    "description": "Accurate laboratory investigation for infertility & reproductive screening, clinical evaluation, and diagnostic clarity.",
    "price": 1000,
    "discountedPrice": 990,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 1,
    "parameters": [
      "Beta 2 Glycoprotein IgA"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for infertility & reproductive screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-82",
    "slug": "beta-2-glycoprotein-igg",
    "name": "Beta 2 Glycoprotein IgG",
    "shortCode": "B2G",
    "category": "infertility",
    "categoryLabel": "Infertility & Reproductive",
    "categories": [
      "infertility",
      "female-special"
    ],
    "description": "Accurate laboratory investigation for infertility & reproductive screening, clinical evaluation, and diagnostic clarity.",
    "price": 1000,
    "discountedPrice": 990,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 1,
    "parameters": [
      "Beta 2 Glycoprotein IgG"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for infertility & reproductive screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-sg-83",
    "slug": "beta-2-glycoprotein-igm",
    "name": "Beta 2 Glycoprotein IgM",
    "shortCode": "B2G",
    "category": "infertility",
    "categoryLabel": "Infertility & Reproductive",
    "categories": [
      "infertility",
      "female-special"
    ],
    "description": "Accurate laboratory investigation for infertility & reproductive screening, clinical evaluation, and diagnostic clarity.",
    "price": 1000,
    "discountedPrice": 990,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 1,
    "parameters": [
      "Beta 2 Glycoprotein IgM"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for infertility & reproductive screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-sg-84",
    "slug": "beta-2-glycoprotein-1-panel-igg-igm-iga",
    "name": "Beta-2 Glycoprotein 1 Panel (IgG, IgM, IgA)",
    "shortCode": "B2G",
    "category": "infertility",
    "categoryLabel": "Infertility & Reproductive",
    "categories": [
      "infertility",
      "female-special"
    ],
    "description": "Accurate laboratory investigation for infertility & reproductive screening, clinical evaluation, and diagnostic clarity.",
    "price": 2600,
    "discountedPrice": 2395,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 1,
    "parameters": [
      "BETA 2 GLYCOPROTEIN 1 PANEL, IgG, IgM, IgA"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for infertility & reproductive screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-85",
    "slug": "premium-full-body-checkup-with-hormone-panel-female",
    "name": "Premium Full Body Checkup with Hormone Panel - Female",
    "shortCode": "PFB",
    "category": "infertility",
    "categoryLabel": "Infertility & Reproductive",
    "categories": [
      "infertility",
      "hormonal",
      "female-special",
      "stress"
    ],
    "description": "Accurate laboratory investigation for infertility & reproductive screening, clinical evaluation, and diagnostic clarity.",
    "price": 4600,
    "discountedPrice": 2199,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": true,
    "fastingHours": 10,
    "reportDeliveryHours": 12,
    "parametersCount": 94,
    "parameters": [
      "LH, FSH and Prolactin",
      "Vitamin D3 25(OH) & Vitamin B12",
      "Iron Profile & HbA1C",
      "Vital Organs -Thyroid, Heart, Liver, Kidney"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for infertility & reproductive screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "Overnight fasting of 10 hours is recommended prior to sample collection.",
      "Drink plain water to stay hydrated.",
      "Avoid alcohol or heavy meals the night before."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-86",
    "slug": "female-hormones-package",
    "name": "Female Hormones Package",
    "shortCode": "FHP",
    "category": "infertility",
    "categoryLabel": "Infertility & Reproductive",
    "categories": [
      "infertility",
      "hormonal",
      "female-special"
    ],
    "description": "Accurate laboratory investigation for infertility & reproductive screening, clinical evaluation, and diagnostic clarity.",
    "price": 4350,
    "discountedPrice": 1799,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 84,
    "parameters": [
      "LH, FSH and Prolactin",
      "Estradiol-E2 and Testosterone Total",
      "Vital Organs -Thyroid, Heart, Liver, Kidney"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for infertility & reproductive screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-87",
    "slug": "sangam-pcod-pcos-panel",
    "name": "Sangam PCOD ( PCOS ) Panel",
    "shortCode": "SPP",
    "category": "infertility",
    "categoryLabel": "Infertility & Reproductive",
    "categories": [
      "infertility",
      "hormonal"
    ],
    "description": "Accurate laboratory investigation for infertility & reproductive screening, clinical evaluation, and diagnostic clarity.",
    "price": 4500,
    "discountedPrice": 1570,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 31,
    "parameters": [
      "LH, FSH, TSH",
      "PRL, Testosterone Total",
      "CBC, Insulin Fasting"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for infertility & reproductive screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-88",
    "slug": "amh-anti-mullerian-hormone",
    "name": "AMH - Anti Mullerian Hormone",
    "shortCode": "AAM",
    "category": "infertility",
    "categoryLabel": "Infertility & Reproductive",
    "categories": [
      "infertility"
    ],
    "description": "Assesses ovarian reserve and fertility potential in women independently of menstrual cycle phase.",
    "price": 2100,
    "discountedPrice": 1190,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "AMH - Anti Mullerian Hormone"
    ],
    "clinicalSignificance": "Assesses ovarian reserve and fertility potential in women independently of menstrual cycle phase.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-89",
    "slug": "rubella-virus-german-measles-igm",
    "name": "Rubella Virus-German Measles -IgM",
    "shortCode": "RVG",
    "category": "infertility",
    "categoryLabel": "Infertility & Reproductive",
    "categories": [
      "infertility"
    ],
    "description": "Accurate laboratory investigation for infertility & reproductive screening, clinical evaluation, and diagnostic clarity.",
    "price": 899,
    "discountedPrice": 340,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Rubella Virus-German Measles -IgM"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for infertility & reproductive screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-90",
    "slug": "torch-panel-4-igg",
    "name": "TORCH PANEL-4, IgG",
    "shortCode": "TP4",
    "category": "infertility",
    "categoryLabel": "Infertility & Reproductive",
    "categories": [
      "infertility"
    ],
    "description": "Screens maternal antibodies against Toxoplasma, Rubella, CMV, and Herpes Simplex to safeguard pregnancy.",
    "price": 2000,
    "discountedPrice": 790,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 4,
    "parameters": [
      "Toxoplasma IgG",
      "Rubella IgG, HSV 1&2 IgG",
      "Cytomegalovirus (CMV), IgG"
    ],
    "clinicalSignificance": "Screens maternal antibodies against Toxoplasma, Rubella, CMV, and Herpes Simplex to safeguard pregnancy.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-91",
    "slug": "torch-panel-4-igm",
    "name": "TORCH PANEL-4, IgM",
    "shortCode": "TP4",
    "category": "infertility",
    "categoryLabel": "Infertility & Reproductive",
    "categories": [
      "infertility"
    ],
    "description": "Screens maternal antibodies against Toxoplasma, Rubella, CMV, and Herpes Simplex to safeguard pregnancy.",
    "price": 2000,
    "discountedPrice": 790,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 4,
    "parameters": [
      "Toxoplasma IgM",
      "Rubella IgG",
      "HSV 1&2 IgM",
      "Cytomegalovirus (CMV) IgM"
    ],
    "clinicalSignificance": "Screens maternal antibodies against Toxoplasma, Rubella, CMV, and Herpes Simplex to safeguard pregnancy.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-92",
    "slug": "luteinising-hormone-lh",
    "name": "Luteinising Hormone (LH)",
    "shortCode": "LHL",
    "category": "hormonal",
    "categoryLabel": "Hormonal Imbalance",
    "categories": [
      "hormonal",
      "female-special",
      "senior-female"
    ],
    "description": "Accurate laboratory investigation for hormonal imbalance screening, clinical evaluation, and diagnostic clarity.",
    "price": 530,
    "discountedPrice": 290,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Luteinising Hormone (LH)"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for hormonal imbalance screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-sg-93",
    "slug": "follicle-stimulating-hormone-fsh",
    "name": "Follicle Stimulating Hormone (FSH)",
    "shortCode": "FSH",
    "category": "hormonal",
    "categoryLabel": "Hormonal Imbalance",
    "categories": [
      "hormonal",
      "female-special",
      "senior-female"
    ],
    "description": "Accurate laboratory investigation for hormonal imbalance screening, clinical evaluation, and diagnostic clarity.",
    "price": 530,
    "discountedPrice": 290,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Follicle Stimulating Hormone (FSH)"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for hormonal imbalance screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-sg-94",
    "slug": "erythropoietin",
    "name": "Erythropoietin",
    "shortCode": "E",
    "category": "hormonal",
    "categoryLabel": "Hormonal Imbalance",
    "categories": [
      "hormonal",
      "female-special",
      "senior-female"
    ],
    "description": "Accurate laboratory investigation for hormonal imbalance screening, clinical evaluation, and diagnostic clarity.",
    "price": 1799,
    "discountedPrice": 1599,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 1,
    "parameters": [
      "Erythropoietin"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for hormonal imbalance screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-95",
    "slug": "weil-felix-test",
    "name": "Weil Felix Test",
    "shortCode": "WFT",
    "category": "hormonal",
    "categoryLabel": "Hormonal Imbalance",
    "categories": [
      "hormonal",
      "female-special",
      "senior-female"
    ],
    "description": "Accurate laboratory investigation for hormonal imbalance screening, clinical evaluation, and diagnostic clarity.",
    "price": 1090,
    "discountedPrice": 790,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 48,
    "parametersCount": 1,
    "parameters": [
      "Weil Felix Test"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for hormonal imbalance screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-sg-96",
    "slug": "serum-prolactin-prl",
    "name": "Serum Prolactin - PRL",
    "shortCode": "SPP",
    "category": "hormonal",
    "categoryLabel": "Hormonal Imbalance",
    "categories": [
      "hormonal",
      "female-special",
      "senior-female"
    ],
    "description": "Accurate laboratory investigation for hormonal imbalance screening, clinical evaluation, and diagnostic clarity.",
    "price": 530,
    "discountedPrice": 290,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Serum Prolactin - PRL"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for hormonal imbalance screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-sg-97",
    "slug": "basic-hormones-female-lh-fsh-prl",
    "name": "Basic Hormones-Female LH FSH PRL",
    "shortCode": "BHF",
    "category": "hormonal",
    "categoryLabel": "Hormonal Imbalance",
    "categories": [
      "hormonal",
      "female-special",
      "senior-female"
    ],
    "description": "Accurate laboratory investigation for hormonal imbalance screening, clinical evaluation, and diagnostic clarity.",
    "price": 1580,
    "discountedPrice": 795,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 3,
    "parameters": [
      "LH FSH PRL"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for hormonal imbalance screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-sg-98",
    "slug": "testosterone-total",
    "name": "Testosterone Total",
    "shortCode": "TT",
    "category": "hormonal",
    "categoryLabel": "Hormonal Imbalance",
    "categories": [
      "hormonal",
      "male-special",
      "smoking"
    ],
    "description": "Accurate laboratory investigation for hormonal imbalance screening, clinical evaluation, and diagnostic clarity.",
    "price": 975,
    "discountedPrice": 440,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Testosterone Total"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for hormonal imbalance screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-sg-99",
    "slug": "estradiol-o-estrogen-e2-test",
    "name": "Estradiol / O Estrogen - E2 Test",
    "shortCode": "EOE",
    "category": "hormonal",
    "categoryLabel": "Hormonal Imbalance",
    "categories": [
      "hormonal"
    ],
    "description": "Accurate laboratory investigation for hormonal imbalance screening, clinical evaluation, and diagnostic clarity.",
    "price": 850,
    "discountedPrice": 425,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Estradiol / O Estrogen - E2 Test"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for hormonal imbalance screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-100",
    "slug": "male-hormone-test-profile",
    "name": "Male Hormone Test Profile",
    "shortCode": "MHT",
    "category": "hormonal",
    "categoryLabel": "Hormonal Imbalance",
    "categories": [
      "hormonal",
      "male-special",
      "stress"
    ],
    "description": "Accurate laboratory investigation for hormonal imbalance screening, clinical evaluation, and diagnostic clarity.",
    "price": 3300,
    "discountedPrice": 1099,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 85,
    "parameters": [
      "Testosterone Total",
      "Thyroid, Heart, Liver,Kidney",
      "Calcium,Uric Acid & Protein",
      "CBC, ESR , Urine RM"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for hormonal imbalance screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-sg-101",
    "slug": "pth-parathyroid-hormoneintact",
    "name": "PTH (Parathyroid Hormone),Intact",
    "shortCode": "PPH",
    "category": "hormonal",
    "categoryLabel": "Hormonal Imbalance",
    "categories": [
      "hormonal"
    ],
    "description": "Accurate laboratory investigation for hormonal imbalance screening, clinical evaluation, and diagnostic clarity.",
    "price": 1999,
    "discountedPrice": 695,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "PTH (Parathyroid Hormone),Intact"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for hormonal imbalance screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-102",
    "slug": "acth-adreno-cortico-tropic-hormone",
    "name": "ACTH (Adreno Cortico Tropic Hormone)",
    "shortCode": "AAC",
    "category": "hormonal",
    "categoryLabel": "Hormonal Imbalance",
    "categories": [
      "hormonal"
    ],
    "description": "Accurate laboratory investigation for hormonal imbalance screening, clinical evaluation, and diagnostic clarity.",
    "price": 2499,
    "discountedPrice": 1265,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "ACTH (Adreno Cortico Tropic Hormone)"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for hormonal imbalance screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-103",
    "slug": "full-body-checkup-complete-care-gold",
    "name": "Full Body Checkup- Complete Care Gold",
    "shortCode": "FBC",
    "category": "child-special",
    "categoryLabel": "Child Special",
    "categories": [
      "child-special"
    ],
    "description": "Accurate laboratory investigation for child special screening, clinical evaluation, and diagnostic clarity.",
    "price": 2300,
    "discountedPrice": 1099,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": true,
    "fastingHours": 10,
    "reportDeliveryHours": 12,
    "parametersCount": 87,
    "parameters": [
      "Iron Profile, Calcium, Uric Acid & Protein",
      "Complete Blood Count with ESR",
      "Vital Organs -Thyroid, Heart, Liver, Kidney"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for child special screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "Overnight fasting of 10 hours is recommended prior to sample collection.",
      "Drink plain water to stay hydrated.",
      "Avoid alcohol or heavy meals the night before."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-104",
    "slug": "full-body-checkup-panel-1-83-tests",
    "name": "Full Body Checkup Panel 1 @ 83 Tests",
    "shortCode": "FBC",
    "category": "child-special",
    "categoryLabel": "Child Special",
    "categories": [
      "child-special"
    ],
    "description": "Accurate laboratory investigation for child special screening, clinical evaluation, and diagnostic clarity.",
    "price": 2100,
    "discountedPrice": 799,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": true,
    "fastingHours": 10,
    "reportDeliveryHours": 12,
    "parametersCount": 80,
    "parameters": [
      "Calcium, Uric Acid & Protein",
      "Thyroid Profile Complete – T3 T4 TSH",
      "Lipid/Cholesterol Extended Profile"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for child special screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "Overnight fasting of 10 hours is recommended prior to sample collection.",
      "Drink plain water to stay hydrated.",
      "Avoid alcohol or heavy meals the night before."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-105",
    "slug": "premium-full-body-checkup-with-hormone-panel-male",
    "name": "Premium Full Body Checkup with Hormone Panel - Male",
    "shortCode": "PFB",
    "category": "male-special",
    "categoryLabel": "Male Special",
    "categories": [
      "male-special"
    ],
    "description": "Accurate laboratory investigation for male special screening, clinical evaluation, and diagnostic clarity.",
    "price": 4100,
    "discountedPrice": 1999,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": true,
    "fastingHours": 10,
    "reportDeliveryHours": 12,
    "parametersCount": 92,
    "parameters": [
      "Testosterone Total",
      "Vitamin D3 25(OH) & Vit. B12",
      "Iron Profile & HbA1C",
      "Thyroid, Heart, Liver, Kidney"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for male special screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "Overnight fasting of 10 hours is recommended prior to sample collection.",
      "Drink plain water to stay hydrated.",
      "Avoid alcohol or heavy meals the night before."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-106",
    "slug": "testosterone-free",
    "name": "Testosterone Free",
    "shortCode": "TF",
    "category": "male-special",
    "categoryLabel": "Male Special",
    "categories": [
      "male-special",
      "smoking"
    ],
    "description": "Accurate laboratory investigation for male special screening, clinical evaluation, and diagnostic clarity.",
    "price": 1900,
    "discountedPrice": 770,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Testosterone Free"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for male special screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": true,
    "isActive": true
  },
  {
    "id": "test-sg-107",
    "slug": "premium-full-body-checkup-senior-male",
    "name": "Premium Full Body Checkup - Senior Male",
    "shortCode": "PFB",
    "category": "senior-male",
    "categoryLabel": "Senior Male Special",
    "categories": [
      "senior-male",
      "stress"
    ],
    "description": "Accurate laboratory investigation for senior male special screening, clinical evaluation, and diagnostic clarity.",
    "price": 5600,
    "discountedPrice": 2499,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": true,
    "fastingHours": 10,
    "reportDeliveryHours": 12,
    "parametersCount": 96,
    "parameters": [
      "PSA - Cancer Marker",
      "Amylase, Lipase, HsCRP - Advanced Cardiac Markers",
      "RA Factor, Vitamin D3 25OH, Vitamin B12"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for senior male special screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "Overnight fasting of 10 hours is recommended prior to sample collection.",
      "Drink plain water to stay hydrated.",
      "Avoid alcohol or heavy meals the night before."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-108",
    "slug": "premium-full-body-checkup-senior-female",
    "name": "Premium Full Body Checkup - Senior Female",
    "shortCode": "PFB",
    "category": "senior-female",
    "categoryLabel": "Senior Female Special",
    "categories": [
      "senior-female"
    ],
    "description": "Accurate laboratory investigation for senior female special screening, clinical evaluation, and diagnostic clarity.",
    "price": 5600,
    "discountedPrice": 2499,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": true,
    "fastingHours": 10,
    "reportDeliveryHours": 12,
    "parametersCount": 96,
    "parameters": [
      "CA 125- Cancer Marker",
      "Amylase, Lipase, HsCRP - Advanced Cardiac Markers",
      "RA Factor, Vitamin D3 25OH, Vitamin B12"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for senior female special screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "Overnight fasting of 10 hours is recommended prior to sample collection.",
      "Drink plain water to stay hydrated.",
      "Avoid alcohol or heavy meals the night before."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-109",
    "slug": "aspergillus-igm",
    "name": "Aspergillus IgM",
    "shortCode": "AI",
    "category": "allergy",
    "categoryLabel": "Allergy Screening",
    "categories": [
      "allergy"
    ],
    "description": "Accurate laboratory investigation for allergy screening screening, clinical evaluation, and diagnostic clarity.",
    "price": 1600,
    "discountedPrice": 1590,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 1,
    "parameters": [
      "Aspergillus IgM"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for allergy screening screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-110",
    "slug": "allergy-screening-package",
    "name": "Allergy Screening Package",
    "shortCode": "ASP",
    "category": "allergy",
    "categoryLabel": "Allergy Screening",
    "categories": [
      "allergy"
    ],
    "description": "Measures Immunoglobulin E immune sensitization to dietary, inhalant, or environmental allergens.",
    "price": 1999,
    "discountedPrice": 699,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Allergy Package 26 Parameters"
    ],
    "clinicalSignificance": "Measures Immunoglobulin E immune sensitization to dietary, inhalant, or environmental allergens.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-111",
    "slug": "serum-ige-total-immunoglobulin-ige",
    "name": "Serum IgE Total - Immunoglobulin IgE",
    "shortCode": "SIT",
    "category": "allergy",
    "categoryLabel": "Allergy Screening",
    "categories": [
      "allergy"
    ],
    "description": "Measures Immunoglobulin E immune sensitization to dietary, inhalant, or environmental allergens.",
    "price": 1250,
    "discountedPrice": 499,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 1,
    "parameters": [
      "Serum IgE Total - Immunoglobulin IgE"
    ],
    "clinicalSignificance": "Measures Immunoglobulin E immune sensitization to dietary, inhalant, or environmental allergens.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-112",
    "slug": "tissue-transglutaminase-iga-ttg-iga",
    "name": "Tissue Transglutaminase IgA (tTG-IgA)",
    "shortCode": "TTI",
    "category": "allergy",
    "categoryLabel": "Allergy Screening",
    "categories": [
      "allergy"
    ],
    "description": "Accurate laboratory investigation for allergy screening screening, clinical evaluation, and diagnostic clarity.",
    "price": 1599,
    "discountedPrice": 695,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Tissue Transglutaminase IgA (tTG-IgA)"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for allergy screening screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-113",
    "slug": "tissue-transglutaminase-igg-ttg-igg",
    "name": "Tissue Transglutaminase IgG (tTG-IgG)",
    "shortCode": "TTI",
    "category": "allergy",
    "categoryLabel": "Allergy Screening",
    "categories": [
      "allergy"
    ],
    "description": "Accurate laboratory investigation for allergy screening screening, clinical evaluation, and diagnostic clarity.",
    "price": 1599,
    "discountedPrice": 695,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 24,
    "parametersCount": 1,
    "parameters": [
      "TISSUE TRANSGLUTAMINASE - IgG-TTG IgG"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for allergy screening screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-114",
    "slug": "milk-allergy-test-ige-specific",
    "name": "Milk Allergy Test (IgE Specific)",
    "shortCode": "MAT",
    "category": "allergy",
    "categoryLabel": "Allergy Screening",
    "categories": [
      "allergy"
    ],
    "description": "Measures Immunoglobulin E immune sensitization to dietary, inhalant, or environmental allergens.",
    "price": 2999,
    "discountedPrice": 1099,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Milk Allergy"
    ],
    "clinicalSignificance": "Measures Immunoglobulin E immune sensitization to dietary, inhalant, or environmental allergens.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-115",
    "slug": "aspergillus-fumigatus-allergy-ige-specific",
    "name": "Aspergillus Fumigatus Allergy (IgE Specific)",
    "shortCode": "AFA",
    "category": "allergy",
    "categoryLabel": "Allergy Screening",
    "categories": [
      "allergy"
    ],
    "description": "Measures Immunoglobulin E immune sensitization to dietary, inhalant, or environmental allergens.",
    "price": 2399,
    "discountedPrice": 980,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Allergy Package"
    ],
    "clinicalSignificance": "Measures Immunoglobulin E immune sensitization to dietary, inhalant, or environmental allergens.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-116",
    "slug": "allergy-panel-i-vegetarian-non-vegetarian-inhalants-drugs",
    "name": "Allergy Panel I (Vegetarian + Non-Vegetarian + Inhalants+ Drugs)",
    "shortCode": "API",
    "category": "allergy",
    "categoryLabel": "Allergy Screening",
    "categories": [
      "allergy"
    ],
    "description": "Measures Immunoglobulin E immune sensitization to dietary, inhalant, or environmental allergens.",
    "price": 10000,
    "discountedPrice": 4900,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 144,
    "parametersCount": 1,
    "parameters": [
      "Allergy Package"
    ],
    "clinicalSignificance": "Measures Immunoglobulin E immune sensitization to dietary, inhalant, or environmental allergens.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-117",
    "slug": "aec-absolute-eosinophil-count",
    "name": "AEC-Absolute Eosinophil Count",
    "shortCode": "AAE",
    "category": "allergy",
    "categoryLabel": "Allergy Screening",
    "categories": [
      "allergy"
    ],
    "description": "Accurate laboratory investigation for allergy screening screening, clinical evaluation, and diagnostic clarity.",
    "price": 250,
    "discountedPrice": 140,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "AEC-Absolute Eosinophil Count"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for allergy screening screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-118",
    "slug": "amylase-blood-test",
    "name": "Amylase Blood Test",
    "shortCode": "ABT",
    "category": "alcoholism",
    "categoryLabel": "Alcohol & Lifestyle Risk",
    "categories": [
      "alcoholism"
    ],
    "description": "Accurate laboratory investigation for alcohol & lifestyle risk screening, clinical evaluation, and diagnostic clarity.",
    "price": 680,
    "discountedPrice": 345,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Amylase Blood Test"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for alcohol & lifestyle risk screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-119",
    "slug": "iron-profile",
    "name": "Iron Profile",
    "shortCode": "IP",
    "category": "anaemia",
    "categoryLabel": "Anaemia & Iron Deficiency",
    "categories": [
      "anaemia"
    ],
    "description": "Evaluates iron stores, serum iron availability, and deficiency anemia vs overload disorders.",
    "price": 580,
    "discountedPrice": 349,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": true,
    "fastingHours": 10,
    "reportDeliveryHours": 12,
    "parametersCount": 4,
    "parameters": [
      "Iron Profile"
    ],
    "clinicalSignificance": "Evaluates iron stores, serum iron availability, and deficiency anemia vs overload disorders.",
    "preparationInstructions": [
      "Overnight fasting of 10 hours is recommended prior to sample collection.",
      "Drink plain water to stay hydrated.",
      "Avoid alcohol or heavy meals the night before."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-120",
    "slug": "serum-iron",
    "name": "Serum Iron",
    "shortCode": "SI",
    "category": "anaemia",
    "categoryLabel": "Anaemia & Iron Deficiency",
    "categories": [
      "anaemia"
    ],
    "description": "Evaluates iron stores, serum iron availability, and deficiency anemia vs overload disorders.",
    "price": 425,
    "discountedPrice": 199,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": true,
    "fastingHours": 10,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Serum Iron"
    ],
    "clinicalSignificance": "Evaluates iron stores, serum iron availability, and deficiency anemia vs overload disorders.",
    "preparationInstructions": [
      "Overnight fasting of 10 hours is recommended prior to sample collection.",
      "Drink plain water to stay hydrated.",
      "Avoid alcohol or heavy meals the night before."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-121",
    "slug": "thalassemia-profile",
    "name": "Thalassemia Profile",
    "shortCode": "TP",
    "category": "anaemia",
    "categoryLabel": "Anaemia & Iron Deficiency",
    "categories": [
      "anaemia"
    ],
    "description": "Accurate laboratory investigation for anaemia & iron deficiency screening, clinical evaluation, and diagnostic clarity.",
    "price": 1999,
    "discountedPrice": 1070,
    "sampleType": "Blood (EDTA Whole Blood)",
    "tubeColor": "Purple / EDTA",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 29,
    "parameters": [
      "HB Electrophoresis, Iron Profile, CBC"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for anaemia & iron deficiency screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-122",
    "slug": "reticulocyte-count",
    "name": "Reticulocyte Count",
    "shortCode": "RC",
    "category": "anaemia",
    "categoryLabel": "Anaemia & Iron Deficiency",
    "categories": [
      "anaemia"
    ],
    "description": "Accurate laboratory investigation for anaemia & iron deficiency screening, clinical evaluation, and diagnostic clarity.",
    "price": 699,
    "discountedPrice": 265,
    "sampleType": "Blood (EDTA Whole Blood)",
    "tubeColor": "Purple / EDTA",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Reticulocyte Count"
    ],
    "clinicalSignificance": "Accurate laboratory investigation for anaemia & iron deficiency screening, clinical evaluation, and diagnostic clarity.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-123",
    "slug": "sangam-std-viral-infection",
    "name": "Sangam STD (Viral Infection)",
    "shortCode": "SSV",
    "category": "std",
    "categoryLabel": "STD & Sexual Health",
    "categories": [
      "std"
    ],
    "description": "Confidential, high-specificity serological screening for viral and sexually transmitted infections.",
    "price": 610,
    "discountedPrice": 290,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "Sangam STD (Viral Infection)"
    ],
    "clinicalSignificance": "Confidential, high-specificity serological screening for viral and sexually transmitted infections.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-124",
    "slug": "tpha-treponema-pallidum-hemagglutination",
    "name": "TPHA (Treponema Pallidum Hemagglutination)",
    "shortCode": "TTP",
    "category": "std",
    "categoryLabel": "STD & Sexual Health",
    "categories": [
      "std"
    ],
    "description": "Confidential, high-specificity serological screening for viral and sexually transmitted infections.",
    "price": 999,
    "discountedPrice": 495,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "TPHA (Treponema Pallidum Hemagglutination)"
    ],
    "clinicalSignificance": "Confidential, high-specificity serological screening for viral and sexually transmitted infections.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  },
  {
    "id": "test-sg-125",
    "slug": "hiv-1-and-2-antibodies",
    "name": "HIV 1 and 2 - Antibodies",
    "shortCode": "H1A",
    "category": "std",
    "categoryLabel": "STD & Sexual Health",
    "categories": [
      "std"
    ],
    "description": "Confidential, high-specificity serological screening for viral and sexually transmitted infections.",
    "price": 610,
    "discountedPrice": 290,
    "sampleType": "Blood (Serum)",
    "tubeColor": "Yellow / SST",
    "fastingRequired": false,
    "reportDeliveryHours": 12,
    "parametersCount": 1,
    "parameters": [
      "HIV 1 and 2 - Antibodies"
    ],
    "clinicalSignificance": "Confidential, high-specificity serological screening for viral and sexually transmitted infections.",
    "preparationInstructions": [
      "No special fasting required; sample can be collected anytime.",
      "Inform our phlebotomist about any ongoing daily medications."
    ],
    "isPopular": false,
    "isActive": true
  }
];
