export const dilSuraksha = {
  name: "Dil Suraksha - Heart Health Package",
  price: 3999,
  originalPrice: 7000,

  includes: [
    "Breakfast Included",
    "Doctor Consultation",
    "Reports in 24hrs",
    "Fasting Required (10–12 hrs)"
  ],

  description: `Dil Suraksha is a specialized cardiac health package designed for early detection and prevention of heart-related conditions. It includes advanced cardiac risk markers along with essential metabolic and cholesterol tests.

The package also provides cardiac evaluation through ECG, 2D Echo, and Treadmill Test to assess heart function and detect underlying issues.

Regular screening with Dil Suraksha helps identify cardiovascular risks early and supports better heart health management.`,

  tests: [
    {
      category: "Routine Tests",
      items: [
        {
          name: "High-Sensitivity CRP (hs-CRP)",
          details: "Measures inflammation and helps assess risk of heart disease."
        },
        {
          name: "Lipoprotein (a)",
          details: "Genetic marker associated with increased risk of cardiovascular disease."
        },
        {
          name: "Homocysteine",
          details: "High levels indicate increased risk of heart disease and stroke."
        },
        {
          name: "Lipid Profile - Advanced",
          details: "Comprehensive cholesterol panel including HDL, LDL, and triglycerides."
        },
        {
          name: "HbA1c",
          details: "Average blood sugar levels over the past 2–3 months."
        },
        {
          name: "Kidney Function Test (Mini)",
          details: "Evaluates kidney health, which is closely linked to heart health."
        }
      ]
    },

    {
      category: "Radiology Tests",
      items: [
        {
          name: "Electrocardiogram (ECG)",
          details: "Records electrical activity of the heart."
        },
        {
          name: "2D Echocardiography",
          details: "Ultrasound imaging to evaluate heart structure and function."
        },
        {
          name: "Treadmill Test (TMT)",
          details: "Stress test to assess heart performance during exercise."
        }
      ]
    },

    {
      category: "Consultations",
      items: [
        {
          name: "Dental Consultation",
          details: "Basic oral health check-up."
        },
        {
          name: "Physician Consultation",
          details: "Doctor evaluation and report review."
        },
        {
          name: "Dietician Consultation",
          details: "Diet and lifestyle guidance."
        }
      ]
    }
  ]
};