export const garbhaDharan = {
  name: "Garbha Dharan Purv Aarogya Package (Preconception Health Package)",
  price: 10999,
  originalPrice: 16000,
  includes: ["Breakfast Included", "Doctor Consultation", "Reports in 24hrs", "Fasting Required (10–12 hrs)"],
  description: `Garbha Dharan Purv Aarogya is a comprehensive preconception health package for couples planning pregnancy. This package evaluates both partners' fertility status, screens for genetic disorders, and assesses overall health to ensure the best possible start for your baby.

For females, the package includes complete blood count, blood grouping, thyroid profile, blood sugar, HbA1c, Vitamin D & B12, Rubella IgG (immunity screening), AMH (ovarian reserve), and hormonal panel (LH/FSH/Prolactin). USG abdomen/pelvis evaluates uterine and ovarian health.

For males, the package includes CBC, blood sugar, HbA1c, thyroid profile, Vitamin D & B12, semen analysis, and testosterone levels. Both partners receive consultations with gynecologist and dietician for preconception planning and nutrition optimization.`,
  tests: [
    {
      category: "Routine Tests - Female",
      items: [
        { name: "Complete Blood Count (CBC)", details: "Anemia and blood health screening before pregnancy." },
        { name: "Blood Group & Rh Factor", details: "Essential to detect Rh incompatibility risks." },
        { name: "Thyroid Profile", details: "Thyroid disorders affect fertility and pregnancy outcomes." },
        { name: "Random Blood Sugar", details: "Diabetes screening before conception." },
        { name: "HbA1c", details: "Long-term glucose control assessment." },
        { name: "Vitamin D Assay", details: "Critical for fertility and fetal bone development." },
        { name: "Vitamin B12 Assay", details: "Essential for neural tube development." },
        { name: "Rubella (IgG)", details: "Rubella immunity screening to prevent congenital rubella syndrome." },
        { name: "Urine Routine", details: "Urinary tract infection screening." },
        { name: "AMH (Anti-Mullerian Hormone)", details: "Ovarian reserve assessment for fertility planning." },
        { name: "Hormonal Panel: LH/FSH/Prolactin", details: "Reproductive hormone assessment for ovulation and cycle regulation." }
      ]
    },
    {
      category: "Routine Tests - Male",
      items: [
        { name: "Complete Blood Count (CBC)", details: "General health and anemia screening." },
        { name: "Random Blood Sugar", details: "Diabetes screening for male fertility." },
        { name: "HbA1c", details: "Long-term glucose control." },
        { name: "Thyroid Profile", details: "Thyroid affects sperm quality." },
        { name: "Vitamin D Assay", details: "Vitamin D deficiency affects testosterone and sperm quality." },
        { name: "Vitamin B12 Assay", details: "Essential for sperm production." },
        { name: "Semen Analysis", details: "Comprehensive sperm count, motility, morphology assessment." },
        { name: "Testosterone Total", details: "Male hormone level assessment for fertility." }
      ]
    },
    {
      category: "Automated Health Kiosk Tests (Shared)",
      items: [
        { name: "General Body Measurement", details: "BMI, body composition for both partners." },
        { name: "Mental Health Assessment", details: "Stress and anxiety screening for fertility." },
        { name: "Eye Checkup", details: "General health assessment." },
        { name: "Skin Assessment", details: "Overall health evaluation." }
      ]
    },
    {
      category: "Radiology Tests",
      items: [
        { name: "USG (Abdomen + Pelvis)", details: "Uterus, ovaries, and follicle assessment for females." }
      ]
    },
    {
      category: "Consultations",
      items: [
        { name: "Gynecologist Consultation", details: "Female reproductive health and fertility planning." },
        { name: "Dietician Consultation", details: "Preconception nutrition for both partners." }
      ]
    }
  ]
};