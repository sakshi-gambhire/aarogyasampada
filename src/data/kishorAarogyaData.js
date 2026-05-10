export const kishorAarogya = {
  name: "Kishor Aarogya Package (Boy)",
  price: 3199,
  originalPrice: 4500,

  includes: [
    "Breakfast Included",
    "Doctor Consultation",
    "Reports in 24hrs",
    "Fasting Required (10–12 hrs)"
  ],

  description: `Kishor Aarogya is a health package designed for adolescent boys, focusing on growth, nutrition, and hormonal development.

It includes essential blood tests, hormone screening, and health assessments to monitor physical and mental well-being during teenage years.`,

  tests: [
    {
      category: "Routine Tests",
      items: [
        { name: "Complete Blood Count (CBC)", details: "Evaluates overall blood health." },
        { name: "Vitamin D Assay", details: "Important for bone growth and immunity." },
        { name: "Vitamin B12 Assay", details: "Supports nerve and energy levels." },
        { name: "Thyroid Profile", details: "Checks metabolic and hormonal balance." },
        { name: "Growth Hormone Screening", details: "Assesses growth development." },
        { name: "Testosterone (Total)", details: "Evaluates male hormone levels." },
        { name: "Urine Routine", details: "Detects infections and kidney issues." }
      ]
    },

    {
      category: "Automated Tests Using Health Kiosk",
      items: [
        { name: "General Body Measurement", details: "Height, weight, and BMI." },
        { name: "Mental Health Assessment", details: "Screening for stress and well-being." },
        { name: "Eye Check-up", details: "Vision screening." },
        { name: "Skin Assessment", details: "Skin health evaluation." }
      ]
    },

    {
      category: "Consultations",
      items: [
        { name: "Dental Consultation", details: "Oral health check." },
        { name: "Dietician Consultation", details: "Nutrition guidance." },
        { name: "Pediatrician Consultation", details: "Growth and development evaluation." }
      ]
    }
  ]
};