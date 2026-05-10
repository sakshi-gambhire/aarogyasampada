export const totalBodyGold = {
  name: "Total Body Gold Package",
  price: 7999,
  originalPrice: 15000,

  includes: [
    "Breakfast Included",
    "Doctor Consultation",
    "Reports in 24hrs",
    "Fasting Required (10–12 hrs)"
  ],

  description: `Total Body Gold is a premium full-body health checkup package designed for complete health evaluation. It covers blood tests, cardiac screening, pulmonary function, radiology imaging, and specialized assessments.

This package includes comprehensive blood work such as CBC, thyroid profile, HbA1c, lipid profile, liver and kidney function tests, and vitamin assays. It also includes PSA test for men and cervical screening for women.

Advanced evaluations include ECG, Echo + TMT, pulmonary function testing, and radiology tests like mammogram and X-ray. Additional assessments through health kiosk and special tests ensure a complete preventive health analysis.`,

  tests: [
    {
      category: "Routine Tests",
      items: [
        { name: "Complete Blood Count (CBC)", details: "Evaluates overall blood health." },
        { name: "Thyroid Profile", details: "Assesses thyroid hormone levels." },
        { name: "HbA1c", details: "Average blood sugar over 2–3 months." },
        { name: "Lipid Profile", details: "Cholesterol and triglyceride levels." },
        { name: "Liver Function Test", details: "Evaluates liver enzymes and function." },
        { name: "Kidney Function Test", details: "Assesses kidney health." },
        { name: "Vitamin D Assay", details: "Measures Vitamin D levels." },
        { name: "Vitamin B12 Assay", details: "Evaluates B12 levels for nerve health." },
        { name: "PSA Test (For Men)", details: "Screens for prostate health." }
      ]
    },

    {
      category: "Automated Tests Using Health Kiosk",
      items: [
        { name: "General Body Measurement", details: "BMI, weight, and body composition." },
        { name: "Audiometry Assessment", details: "Hearing ability test." },
        { name: "Mental Health Assessment", details: "Stress and wellness screening." },
        { name: "Eye Check-up", details: "Vision screening." },
        { name: "Skin Assessment", details: "Skin health evaluation." }
      ]
    },

    {
      category: "Special Tests",
      items: [
        { name: "Spirometry", details: "Lung function test." },
        { name: "Vibra Sense", details: "Detects diabetic neuropathy." },
        { name: "Vaso Sense", details: "Evaluates autonomic nerve function." },
        { name: "Cervical Pap Smear (For Women)", details: "Screens for cervical cancer." }
      ]
    },

    {
      category: "Radiology Tests",
      items: [
        { name: "Mammogram", details: "Breast screening test (women)." },
        { name: "X-Ray Chest", details: "Chest imaging for lungs and heart." }
      ]
    },

    {
      category: "Cardiac & Pulmonary Tests",
      items: [
        { name: "ECG", details: "Heart electrical activity test." },
        { name: "Echo + TMT", details: "Heart structure and stress test." },
        { name: "Pulmonary Function Test - Advanced", details: "Advanced lung capacity evaluation." }
      ]
    },

    {
      category: "Consultations",
      items: [
        { name: "Dental Consultation", details: "Oral health check." },
        { name: "Physician Consultation", details: "Doctor evaluation and report review." },
        { name: "Ophthalmic Consultation", details: "Eye specialist consultation." },
        { name: "Gynecologist Consultation", details: "Women’s health consultation." },
        { name: "Dietician Consultation", details: "Nutrition and lifestyle guidance." }
      ]
    }
  ]
};