export const kishoriAarogya = {
  name: "Kishori Aarogya Package (Girl)",
  price: 3599,
  originalPrice: 5000,
  includes: ["Breakfast Included", "Doctor Consultation", "Reports in 24hrs", "Fasting Required (10–12 hrs)"],
  description: `Kishori Aarogya is a specialized health package for adolescent girls (ages 12-18) focusing on growth, hormonal balance, and reproductive health awareness. This package is particularly important for early detection of PCOD and other hormonal disorders common in teenage girls.

The package includes complete blood count, Vitamin D & B12 assessment, thyroid profile, and PCOD screening through LH/FSH ratio. Urine routine checks for urinary health. Radiology includes USG (Abdomen + Pelvis) for evaluating ovarian and uterine health.

Automated health kiosk tests measure body composition, mental health (stress, body image concerns), eye checkup for vision problems, and skin assessment for acne and hormonal skin changes. Consultations with paediatrician and dietician provide teenage-specific health guidance.`,
  tests: [
    {
      category: "Routine Blood Tests",
      items: [
        { name: "Complete Blood Count (CBC)", details: "Anemia screening (common in teenage girls due to menstruation)." },
        { name: "Vitamin D Assay", details: "Essential for bone health and hormonal regulation." },
        { name: "Vitamin B12 Assay", details: "Important for energy, mood, and nerve function." },
        { name: "Thyroid Profile", details: "Thyroid disorders often emerge during adolescence." },
        { name: "PCOD Screening (LH/FSH)", details: "LH:FSH ratio assessment for Polycystic Ovary Syndrome detection." },
        { name: "Urine Routine", details: "Urinary tract health screening." }
      ]
    },
    {
      category: "Radiology Tests",
      items: [
        { name: "USG (Abdomen + Pelvis)", details: "Ultrasound to assess ovarian size, cysts, and uterine development." }
      ]
    },
    {
      category: "Automated Health Kiosk Tests",
      items: [
        { name: "General Body Measurement", details: "Height, weight, BMI, and body composition analysis." },
        { name: "Mental Health Assessment", details: "Screening for stress, anxiety, and body image issues." },
        { name: "Eye Checkup", details: "Vision screening for school-going teens." },
        { name: "Skin Assessment", details: "Acne, oiliness, and hormonal skin changes evaluation." }
      ]
    },
    {
      category: "Consultations",
      items: [
        { name: "Dental Consultation", details: "Oral health and orthodontic assessment." },
        { name: "Dietician Consultation", details: "Nutrition guidance for menstrual health and PCOS prevention." },
        { name: "Paediatrician Consultation", details: "Growth, development, and puberty education." }
      ]
    }
  ]
};