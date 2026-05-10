export const swasthaVruddhak = {
  name: "Swastha Vruddhak - Senior Citizen Health Package",
  price: 2799,
  originalPrice: 4000,

  includes: [
    "Breakfast Included",
    "Doctor Consultation",
    "Reports in 24hrs",
    "Fasting Required (10–12 hrs)"
  ],

  description: `Swastha Vruddhak is a health package specially designed for senior citizens. It focuses on age-related conditions such as diabetes, heart health, kidney function, and respiratory health.

The package includes routine blood tests, cardiac evaluation, and special tests to assess lung function and nerve health. Regular health monitoring helps seniors maintain a healthy and active lifestyle.`,

  tests: [
    {
      category: "Routine Tests",
      items: [
        { name: "Complete Blood Count (CBC)", details: "Evaluates overall blood health." },
        { name: "Fasting Blood Sugar (FBS)", details: "Measures blood sugar after fasting." },
        { name: "HbA1c", details: "Average blood sugar over the past 2–3 months." },
        { name: "Kidney Function Test (Mini)", details: "Assesses kidney health." },
        { name: "Liver Profile", details: "Evaluates liver function." },
        { name: "Thyroid Profile", details: "Checks thyroid hormone levels." },
        { name: "Vitamin D", details: "Important for bone health." },
        { name: "Urine Routine", details: "Detects infections and kidney issues." }
      ]
    },

    {
      category: "Cardiac Tests",
      items: [
        { name: "Electrocardiogram (ECG)", details: "Records heart electrical activity." },
        { name: "2D Echo", details: "Ultrasound imaging of heart function." },
        { name: "Treadmill Test (TMT)", details: "Stress test to assess heart performance." }
      ]
    },

    {
      category: "Special Tests",
      items: [
        { name: "Spirometry", details: "Lung function test." },
        { name: "Vibra Sense", details: "Detects nerve damage." },
        { name: "Vaso Sense", details: "Evaluates autonomic nerve function." }
      ]
    },

    {
      category: "Consultations",
      items: [
        { name: "Dental Consultation", details: "Oral health check." },
        { name: "Physician Consultation", details: "Doctor evaluation and report review." },
        { name: "Dietician Consultation", details: "Nutrition guidance for seniors." }
      ]
    }
  ]
};