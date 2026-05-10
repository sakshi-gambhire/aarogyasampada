export const aarogyaPlus = {
  name: "Aarogya Plus Health Package",
  price: 3999,
  originalPrice: 7000,

  includes: [
    "Breakfast Included",
    "Doctor Consultation",
    "Reports in 24hrs",
    "Fasting Required (10–12 hrs)",
    "Advanced Cardiac Screening"
  ],

  description: `Aarogya Plus is a comprehensive preventive health checkup package designed to give a complete overview of your internal health condition. It focuses on early detection of chronic diseases such as heart problems, diabetes, thyroid disorders, and vitamin deficiencies.

This package includes advanced cardiac evaluations like ECG, 2D Echo, and Treadmill Test to assess heart health. It also covers a wide range of blood investigations including CBC, sugar levels, lipid profile, liver and kidney function tests.

In addition, the package provides essential vitamin analysis (Vitamin D & B12) and cardiac risk markers that help identify potential cardiovascular risks at an early stage.

The package also includes consultations with experienced physicians, dentists, and dieticians to guide you towards a healthier lifestyle. Automated health kiosk tests further enhance the evaluation by measuring body composition, mental wellness, lung function, and skin health.`,

  tests: [
    {
      category: "Cardiac Tests",
      items: [
        {
          name: "Electrocardiogram (ECG)",
          details: "Measures electrical activity of the heart. Helps detect irregular heart rhythms and cardiac conditions."
        },
        {
          name: "2D Echocardiography",
          details: "Ultrasound imaging of the heart to evaluate structure and pumping efficiency."
        },
        {
          name: "Treadmill Test (TMT)",
          details: "Stress test to monitor heart performance during physical activity."
        }
      ]
    },

    {
      category: "Cardiac Risk Markers",
      items: [
        {
          name: "High-sensitivity CRP (hs-CRP)",
          details: "Detects inflammation and helps assess cardiovascular risk."
        },
        {
          name: "Lipoprotein (a)",
          details: "Genetic marker linked to increased risk of heart disease."
        },
        {
          name: "Homocysteine",
          details: "Elevated levels indicate higher risk of heart disease and stroke."
        }
      ]
    },

    {
      category: "Routine Blood & Urine Tests",
      items: [
        {
          name: "Complete Blood Count (CBC)",
          details: "Analyzes blood components like RBC, WBC, and hemoglobin."
        },
        {
          name: "Fasting Blood Sugar (FBS)",
          details: "Measures blood sugar levels after fasting."
        },
        {
          name: "HbA1c",
          details: "Average blood sugar level over past 3 months."
        },
        {
          name: "Lipid Profile - Advanced",
          details: "Checks cholesterol and triglycerides."
        },
        {
          name: "Liver Function Test (Mini)",
          details: "Evaluates liver health."
        },
        {
          name: "Kidney Function Test (Mini)",
          details: "Assesses kidney performance."
        },
        {
          name: "Urine Routine",
          details: "Detects infections and kidney issues."
        }
      ]
    },

    {
      category: "Hormonal & Vitamin Tests",
      items: [
        {
          name: "Thyroid Stimulating Hormone (TSH)",
          details: "Evaluates thyroid gland function."
        },
        {
          name: "Vitamin D",
          details: "Important for bone and immunity health."
        },
        {
          name: "Vitamin B12",
          details: "Essential for nerve and blood health."
        }
      ]
    },

    {
      category: "Automated Health Kiosk Tests",
      items: [
        {
          name: "General Body Measurement",
          details: "Measures BMI, weight, and body composition."
        },
        {
          name: "Audiometry Assessment",
          details: "Hearing ability test."
        },
        {
          name: "Mental Health Assessment",
          details: "Basic screening for stress and mental wellness."
        },
        {
          name: "Eye Check-up",
          details: "Vision and eye health evaluation."
        },
        {
          name: "Skin Assessment",
          details: "Analyzes skin condition and issues."
        },
        {
          name: "Pulmonary Function Test (Basic)",
          details: "Evaluates lung capacity and breathing."
        }
      ]
    },

    {
      category: "Consultations",
      items: [
        {
          name: "Dental Consultation",
          details: "Basic oral examination for teeth and gum health."
        },
        {
          name: "Physician Consultation",
          details: "General health evaluation and medical advice."
        },
        {
          name: "Dietician Consultation",
          details: "Personalized diet and nutrition guidance."
        }
      ]
    }
  ]
};