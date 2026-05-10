export const streeAarogya = {
  name: "Stree Aarogya - Women's Health Package",
  price: 5999,
  originalPrice: 10000,

  includes: [
    "Breakfast Included",
    "Doctor Consultation",
    "Reports in 24hrs",
    "Fasting Required (10–12 hrs)"
  ],

  description: `Stree Aarogya is a specialized women's health package designed to address the unique healthcare needs of women. It includes comprehensive blood tests, hormonal screening, and preventive cancer screening.

The package covers CBC, blood sugar (fasting and post-meal), HbA1c, lipid profile, thyroid profile, and essential vitamins. It also includes Cervical Pap Smear for cervical cancer screening.

Radiology tests such as mammogram and ultrasound (abdomen + pelvis) help assess reproductive health. The package also includes consultations for complete wellness support.`,

  tests: [
    {
      category: "Routine Tests",
      items: [
        { name: "Complete Blood Count (CBC)", details: "Evaluates overall blood health." },
        { name: "Blood Sugar - Fasting and P.P.", details: "Measures blood glucose before and after meals." },
        { name: "HbA1c", details: "Average blood sugar over the past 2–3 months." },
        { name: "Lipid Profile - Advanced", details: "Detailed cholesterol analysis." },
        { name: "Thyroid Profile", details: "Assesses thyroid hormone levels." },
        { name: "Vitamin D Assay", details: "Important for bone and immune health." },
        { name: "Vitamin B12 Assay", details: "Supports nerve and blood health." },
        { name: "Cervical Pap Smear", details: "Screens for cervical cancer." }
      ]
    },

    {
      category: "Radiology Tests",
      items: [
        { name: "Mammogram", details: "Breast cancer screening test." },
        { name: "USG (Abdomen + Pelvis)", details: "Ultrasound of abdominal and pelvic organs." }
      ]
    },

    {
      category: "Consultations",
      items: [
        { name: "Dental Consultation", details: "Basic oral health check." },
        { name: "Gynecologist Consultation", details: "Women's reproductive health evaluation." },
        { name: "Dietician Consultation", details: "Nutrition and lifestyle guidance." }
      ]
    }
  ]
};