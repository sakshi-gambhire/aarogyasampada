export const aarogyaStart = {
  name: "Aarogya Start Health Package",
  price: 1499,
  originalPrice: 3000,
  includes: [
    "Reports in 24hrs",
    "Fasting Required (10–12 hrs)",
    "Doctor Consultation",
    "ECG Included",
  ],

  description: `Aarogya Start is an essential preventive health checkup package designed for individuals looking for a basic yet comprehensive health assessment. It covers fundamental blood tests along with cardiac screening and basic health assessments.

This package includes Complete Blood Count (CBC), Random Blood Sugar (RBS), Lipid Profile, Liver & Kidney function tests, and Urine Routine. It also includes ECG for basic heart screening and automated health kiosk-based assessments like body measurements, hearing, and eye checkup.

Ideal for first-time health checkups, Aarogya Start gives a strong baseline of your overall health.`,

  tests: [
    {
      category: "Routine Blood & Urine Tests",
      items: [
        {
          name: "Complete Blood Count (CBC)",
          details:
            "Analyzes red blood cells, white blood cells, and platelets to detect anemia, infection, and blood disorders.",
        },
        {
          name: "Random Blood Sugar (RBS)",
          details:
            "Measures blood glucose levels at any time to screen for diabetes.",
        },
        {
          name: "Lipid Profile - Basic",
          details:
            "Checks cholesterol levels including HDL, LDL, and triglycerides.",
        },
        {
          name: "Liver Function Test (Mini)",
          details:
            "Evaluates liver enzymes and bilirubin levels.",
        },
        {
          name: "Kidney Function Test (Mini)",
          details:
            "Checks kidney health using creatinine, urea, and uric acid.",
        },
        {
          name: "Urine Routine",
          details:
            "Detects infections and kidney-related abnormalities.",
        },
      ],
    },

    {
      category: "Cardiac Test",
      items: [
        {
          name: "Electrocardiogram (ECG)",
          details:
            "Records heart activity to detect irregular heartbeat and heart conditions.",
        },
      ],
    },

    {
      category: "Automated Health Kiosk Tests",
      items: [
        {
          name: "General Body Measurement",
          details:
            "Measures BMI, weight, height, and body composition.",
        },
        {
          name: "Audiometry Assessment",
          details:
            "Basic hearing test to detect hearing issues.",
        },
        {
          name: "Eye Check-up",
          details:
            "Vision screening and eye health evaluation.",
        },
      ],
    },

    {
      category: "Consultations",
      items: [
        {
          name: "Physician Consultation",
          details:
            "Doctor reviews reports and provides medical advice.",
        },
        {
          name: "Dietician Consultation",
          details:
            "Basic diet and nutrition guidance based on results.",
        },
        {
          name: "Dental Consultation",
          details:
            "Basic oral health check-up.",
        },
      ],
    },
  ],
};