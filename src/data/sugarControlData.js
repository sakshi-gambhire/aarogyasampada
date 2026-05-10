export const sugarControl = {
  name: "Sugar Control Package",
  price: 3199,
  originalPrice: 4500,

  includes: [
    "Breakfast Included",
    "Doctor Consultation",
    "Reports in 24hrs",
    "Fasting Required (10–12 hrs)"
  ],

  description: `Sugar Control Package is specifically designed for diabetes management and prevention. This package monitors blood glucose levels through HbA1c and combined fasting and post-meal sugar testing.

It also includes kidney and cholesterol evaluation to detect complications early. Specialized tests like Vibra Sense and Vaso Sense help identify nerve-related complications of diabetes.

Cardiac evaluation through ECG, 2D Echo, and Treadmill Test ensures complete assessment, as diabetes significantly increases heart disease risk.`,

  tests: [
    {
      category: "Routine Tests",
      items: [
        {
          name: "HbA1c",
          details: "Average blood sugar level over the past 2–3 months."
        },
        {
          name: "Fasting Blood Sugar + Post Lunch Blood Sugar (FBS + PLBS)",
          details: "Measures blood glucose before and after meals to assess sugar control."
        },
        {
          name: "Lipid Profile - Mini",
          details: "Basic cholesterol test including triglycerides and total cholesterol."
        },
        {
          name: "Urine Microalbumin",
          details: "Detects early kidney damage due to diabetes."
        },
        {
          name: "Kidney Function Test (Mini)",
          details: "Evaluates kidney health affected by long-term diabetes."
        }
      ]
    },

    {
      category: "Cardiac Tests",
      items: [
        {
          name: "Electrocardiogram (ECG)",
          details: "Records electrical activity of the heart."
        },
        {
          name: "2D Echo",
          details: "Ultrasound imaging to evaluate heart structure and function."
        },
        {
          name: "Treadmill Test (TMT)",
          details: "Stress test to assess heart performance during exercise."
        }
      ]
    },

    {
      category: "Special Tests",
      items: [
        {
          name: "Vibra Sense",
          details: "Detects diabetic neuropathy (nerve damage in feet)."
        },
        {
          name: "Vaso Sense",
          details: "Evaluates autonomic nerve function affected by diabetes."
        }
      ]
    },

    {
      category: "Consultations",
      items: [
        {
          name: "Dental Consultation",
          details: "Oral health check (diabetes increases gum disease risk)."
        },
        {
          name: "Physician Consultation",
          details: "Doctor evaluation and report review."
        },
        {
          name: "Ophthalmic Consultation",
          details: "Eye check-up for diabetic retinopathy."
        },
        {
          name: "Dietician Consultation",
          details: "Personalized diet plan for diabetes management."
        }
      ]
    }
  ]
};