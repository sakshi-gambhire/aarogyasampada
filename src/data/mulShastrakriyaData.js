export const mulShastrakriya = {
  name: "Mul Shastrakriya Purv Tapasani Package (Pre-Surgical Assessment)",
  price: 1100,
  originalPrice: 2100,
  includes: ["Doctor Consultation", "Reports in 24hrs", "Fasting Required (10–12 hrs)"],
  description: `Mul Shastrakriya Purv Tapasani is a pre-anesthesia and pre-surgical fitness assessment package designed to evaluate a patient's readiness for any surgical procedure. This package ensures that underlying medical conditions are identified and managed before surgery to minimize complications.

The package includes blood investigations: complete blood count (anemia screening), blood grouping (for transfusion readiness), fasting blood sugar (diabetes control), kidney function, mini liver function, and serum electrolytes (essential for anesthesia safety).

Infection screening includes HIV, HBsAg (Hepatitis B), HCV (Hepatitis C), and urine routine. Cardiac assessment with ECG and chest X-ray screens for heart and lung conditions that may increase surgical risk.`,
  tests: [
    {
      category: "Blood Investigations",
      items: [
        { name: "Complete Blood Count (CBC)", details: "Screens for anemia, infection, and platelet count for bleeding risk." },
        { name: "Blood Group + Rh Factor", details: "Essential for blood transfusion preparedness during surgery." },
        { name: "Fasting Blood Sugar (FBS)", details: "Blood sugar control assessment for safe anesthesia." },
        { name: "Kidney Function Test", details: "Renal function for medication dosing and anesthesia safety." },
        { name: "Liver Function - Mini", details: "Liver health for anesthesia metabolism assessment." },
        { name: "Serum Electrolytes", details: "Sodium, potassium levels for cardiac and neurological safety." }
      ]
    },
    {
      category: "Infection Screening",
      items: [
        { name: "HIV I & II", details: "Mandatory screening for blood-borne infection before surgery." },
        { name: "HBsAg", details: "Hepatitis B screening for infection control." },
        { name: "HCV", details: "Hepatitis C screening." },
        { name: "Urine Routine", details: "Urinary tract infection screening." }
      ]
    },
    {
      category: "Cardiac Tests",
      items: [
        { name: "Electrocardiogram (ECG)", details: "Heart rhythm assessment for anesthesia safety." }
      ]
    },
    {
      category: "Radiology Tests",
      items: [
        { name: "X-Ray Chest", details: "Lung and heart evaluation for respiratory fitness." }
      ]
    },
    {
      category: "Consultations",
      items: [
        { name: "Physician Fitness Consultation", details: "Pre-anesthesia fitness assessment and surgical risk evaluation." }
      ]
    }
  ]
};