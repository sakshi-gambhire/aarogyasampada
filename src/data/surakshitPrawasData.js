export const surakshitPrawas = {
  name: "Surakshit Prawas Aarogya Package",
  price: 2999,
  originalPrice: 4000,
  includes: ["Breakfast Included", "Doctor Consultation", "Reports in 24hrs", "Fasting Required (10–12 hrs)"],
  description: `Surakshit Prawas Aarogya Package is a pre-travel health assessment designed for individuals planning domestic or international travel. This package ensures you are medically fit for travel and identifies any underlying conditions that may require attention before your journey.

The package includes complete blood count, blood grouping, diabetes screening (FBS & HbA1c), advanced liver profile, kidney function, thyroid profile, and essential vitamins (D & B12). Cardiac evaluation with ECG, 2D Echo, and TMT ensures heart health before strenuous travel activities.

Chest X-ray screens for respiratory infections like tuberculosis which is essential for long journeys and international travel requirements. This package is ideal for senior travelers, those with chronic conditions, or anyone seeking peace of mind before travel.`,
  tests: [
    {
      category: "Routine Blood Tests",
      items: [
        { name: "Complete Blood Count (CBC)", details: "Screens for infections, anemia, and blood disorders." },
        { name: "Blood Group + Rh Factor", details: "Essential for emergency preparedness during travel." },
        { name: "Fasting Blood Sugar (FBS)", details: "Diabetes screening before travel." },
        { name: "HbA1c", details: "Long-term glucose control for diabetic travelers." },
        { name: "Lipid Profile - Mini", details: "Basic cholesterol assessment for travel fitness." },
        { name: "Liver Profile - Advanced", details: "Liver health assessment, important for medication metabolism during travel." },
        { name: "Kidney Function - Mini", details: "Renal function for medication safety and hydration needs." },
        { name: "Thyroid Profile", details: "Thyroid assessment for energy regulation during travel." },
        { name: "Vitamin D", details: "Important for immunity during travel." },
        { name: "Vitamin B12", details: "Energy and nerve function during long journeys." },
        { name: "Urine Routine", details: "UTI and kidney infection screening before travel." }
      ]
    },
    {
      category: "Radiology Tests",
      items: [
        { name: "X-Ray Chest", details: "Screens for tuberculosis, pneumonia, and other lung conditions." }
      ]
    },
    {
      category: "Cardiac Tests",
      items: [
        { name: "Electrocardiogram (ECG)", details: "Heart rhythm assessment before physical travel activities." },
        { name: "2D Echocardiography (Echo)", details: "Heart structure evaluation for flight and altitude safety." },
        { name: "Treadmill Test (TMT)", details: "Stress test for cardiac fitness before strenuous travel." }
      ]
    },
    {
      category: "Consultations",
      items: [
        { name: "Dental Consultation", details: "Dental check to avoid emergencies during travel." },
        { name: "Physician Consultation", details: "Travel fitness certificate and medication advice." }
      ]
    }
  ]
};