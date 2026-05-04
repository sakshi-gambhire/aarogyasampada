import React from "react";

const About = () => {
  return (
    <div className="min-h-screen py-10 px-6 relative overflow-hidden bg-gradient-to-br from-[#EAFBE3] via-[#CFF0B5] to-[#A8DB8F]">

      {/* Glow Effects */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-white opacity-40 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-white opacity-30 rounded-full blur-3xl"></div>

      {/* Heading */}
      <h1 className="text-4xl font-bold text-green-700 text-center mb-4 relative z-10">
        About Aarogyasampada
      </h1>

      <p className="text-center text-gray-600 max-w-3xl mx-auto mb-10 relative z-10">
        “Nirogi Jeevanachi Navi Suruvat” – Your trusted partner for preventive healthcare.
      </p>

      {/* Intro Section */}
      <div className="max-w-5xl mx-auto bg-white/90 backdrop-blur-md shadow-xl rounded-3xl p-8 mb-10 border border-green-100 hover:shadow-2xl transition relative z-10">
        <p className="text-gray-700 text-lg leading-relaxed">
          Aarogyasampada is a premium preventive healthcare center located in Nashik,
          dedicated to providing comprehensive health checkup packages for individuals 
          and families. Our focus is on early detection, accurate diagnosis, and complete 
          wellness through advanced medical technology and expert consultations.
          <br /><br />
          We offer a wide range of health packages including cardiac tests, blood tests, 
          radiology, and specialized screenings tailored for different age groups and 
          health conditions.
        </p>
      </div>

      {/* Mission Vision Values */}
      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12 relative z-10">

        {[
          {
            title: "Our Mission",
            text: "To provide affordable, accessible, and high-quality preventive healthcare services to every individual."
          },
          {
            title: "Our Vision",
            text: "To become the most trusted healthcare partner by promoting early diagnosis and healthy lifestyles."
          },
          {
            title: "Our Values",
            text: "Care, Accuracy, Trust, Transparency, and Patient Satisfaction are at the heart of everything we do."
          }
        ].map((item, index) => (
          <div key={index} className="bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-xl border border-green-100 text-center hover:shadow-2xl hover:-translate-y-1 transition duration-300">
            <h2 className="text-xl font-semibold text-green-600 mb-3">{item.title}</h2>
            <p className="text-gray-600">{item.text}</p>
          </div>
        ))}

      </div>

      {/* Services Section */}
      <div className="max-w-6xl mx-auto mb-12 relative z-10">
        <h2 className="text-3xl font-bold text-green-700 text-center mb-8">
          Our Services
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            "Full Body Health Checkups",
            "Cardiac Tests (ECG, 2D Echo, TMT)",
            "Blood & Diagnostic Tests",
            "Radiology & Imaging",
            "Dietician & Physician Consultation",
            "Mental & Skin Assessment",
            "Women & Child Health Packages",
            "Senior Citizen Health Packages",
            "Pre-Marital & Fertility Packages"
          ].map((service, index) => (
            <div key={index} className="bg-white/90 backdrop-blur-md p-5 rounded-2xl shadow-lg border border-green-100 text-center hover:shadow-2xl hover:scale-[1.03] transition duration-300">
              <p className="text-gray-700 font-medium">{service}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="max-w-6xl mx-auto mb-12 relative z-10">
        <h2 className="text-3xl font-bold text-green-700 text-center mb-8">
          Why Choose Us?
        </h2>

        <div className="grid md:grid-cols-4 gap-6 text-center">
          {[
            "Advanced Health Kiosk Technology",
            "Experienced Medical Experts",
            "Affordable Health Packages",
            "Quick & Accurate Reports"
          ].map((item, index) => (
            <div key={index} className="bg-white/90 backdrop-blur-md p-5 rounded-2xl shadow-lg border border-green-100 hover:shadow-2xl hover:-translate-y-1 transition duration-300">
              <p className="text-gray-700">{item}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Closing */}
      <div className="text-center max-w-3xl mx-auto relative z-10">
        <p className="text-gray-700 text-lg">
          We believe that prevention is better than cure. Start your journey towards 
          a healthier life with Aarogyasampada today.
        </p>
      </div>

    </div>
  );
};

export default About;