// import React from "react";
// import { useNavigate } from "react-router-dom";

// const Contact = () => {

//   const navigate = useNavigate();

//   return (
//     <div className="min-h-screen py-10 px-6 relative overflow-hidden bg-gradient-to-br from-[#EAFBE3] via-[#CFF0B5] to-[#A8DB8F]">

//       {/* Glow Effects */}
//       <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-white opacity-40 rounded-full blur-3xl"></div>
//       <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-white opacity-30 rounded-full blur-3xl"></div>

//       {/* Heading */}
//       <h1 className="text-4xl font-bold text-green-700 text-center mb-4 relative z-10">
//         Contact Us
//       </h1>

//       <p className="text-center text-gray-600 mb-10 relative z-10">
//         Book your health checkup easily
//       </p>

//       {/* TWO CARD LAYOUT */}
//       <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-stretch relative z-10">

//         {/* LEFT CARD */}
//         <div className="bg-white/90 backdrop-blur-md p-8 md:p-10 rounded-3xl shadow-xl border border-green-100 flex flex-col justify-between min-h-[480px] hover:shadow-2xl transition duration-300">

//           <div>
//             <h2 className="text-3xl font-semibold text-green-700 mb-8">
//               Get in Touch
//             </h2>

//             <div className="space-y-6 text-gray-700 text-base md:text-lg">

//               <div className="flex items-start gap-3">
//                 <span className="text-green-600 text-xl">📍</span>
//                 <p className="leading-relaxed">
//                   <strong>Address:</strong><br />
//                   Aarogyasampada, B-10, 4th Floor, Pawar Complex,<br />
//                   Near Krushna Leela Hotel, Opp. Suyash Hospital,<br />
//                   Mumbai Naka, Nashik - 422002
//                 </p>
//               </div>

//               <div className="flex items-center gap-3">
//                 <span className="text-green-600 text-xl">📞</span>
//                 <p><strong>Phone:</strong> +91 8390203070</p>
//               </div>

//               <div className="flex items-start gap-3">
//                 <span className="text-green-600 text-xl">🕒</span>
//                 <p>
//                   <strong>Timing:</strong> Morning 8:00 AM – 9:00 PM <br />
//                   <span className="text-sm text-gray-500">
//                     (Appointment Required)
//                   </span>
//                 </p>
//               </div>

//             </div>
//           </div>

//           {/* Bottom Section */}
//           <div>

//             {/* Features */}
//             <div className="mt-8 bg-green-50 p-5 rounded-2xl border">
//               <ul className="text-base md:text-lg text-gray-700 space-y-3">
//                 <li>✔ Preventive Health Packages</li>
//                 <li>✔ Cardiac & Full Body Tests</li>
//                 <li>✔ Expert Doctor Consultation</li>
//                 <li>✔ Advanced Lab Diagnostics</li>
//                 <li>✔ Quick & Hassle-Free Reports</li>
//                 <li>✔ Affordable Health Plans</li>
//                 <li>✔ Personalized Health Guidance</li>
//               </ul>
//             </div>

//             {/* CTA Button */}
//             <button
//               onClick={() => navigate("/book-test")}
//               className="mt-6 w-full bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition shadow-md hover:scale-[1.02] font-semibold text-lg"
//             >
//               Book Your Test Now
//             </button>

//           </div>

//         </div>

//         {/* RIGHT CARD - FULL MAP */}
//         <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-xl border border-green-100 overflow-hidden min-h-[480px] hover:shadow-2xl transition duration-300 relative">

//           {/* Map */}
//           <iframe
//             title="Suyash Hospital Location Map"
//             src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3749.465122044921!2d73.77709277376404!3d19.98898432268038!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddeb0e291dc65d%3A0x14a9117a8e5a17c6!2sSuyash%20Hospital!5e0!3m2!1sen!2sin!4v1777444650044!5m2!1sen!2sin"
//             className="w-full h-full absolute inset-0"
//             style={{ border: 0 }}
//             loading="lazy"
//           ></iframe>

//         </div>

//       </div>

//     </div>
//   );
// };

// export default Contact;
import React, { useState } from "react";
import BookingModal from "../components/BookingModal";

const Contact = () => {

  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen py-10 px-6 relative overflow-hidden bg-gradient-to-br from-[#EAFBE3] via-[#CFF0B5] to-[#A8DB8F]">

      {/* Glow Effects */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-white opacity-40 rounded-full blur-3xl"></div>

      <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-white opacity-30 rounded-full blur-3xl"></div>

      {/* Heading */}
      <h1 className="text-4xl font-bold text-green-700 text-center mb-4 relative z-10">
        Contact Us
      </h1>

      <p className="text-center text-gray-600 mb-10 relative z-10">
        Book your health checkup easily
      </p>

      {/* TWO CARD LAYOUT */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-stretch relative z-10">

        {/* LEFT CARD */}
        <div className="bg-white/90 backdrop-blur-md p-8 md:p-10 rounded-3xl shadow-xl border border-green-100 flex flex-col justify-between min-h-[480px] hover:shadow-2xl transition duration-300">

          <div>

            <h2 className="text-3xl font-semibold text-green-700 mb-8">
              Get in Touch
            </h2>

            <div className="space-y-6 text-gray-700 text-base md:text-lg">

              <div className="flex items-start gap-3">

                <span className="text-green-600 text-xl">📍</span>

                <p className="leading-relaxed">
                  <strong>Address:</strong><br />

                  Aarogyasampada, B-10, 4th Floor, Pawar Complex,<br />
                  Near Krushna Leela Hotel, Opp. Suyash Hospital,<br />
                  Mumbai Naka, Nashik - 422002
                </p>

              </div>

              <div className="flex items-center gap-3">

                <span className="text-green-600 text-xl">📞</span>

                <p>
                  <strong>Phone:</strong> +91 8390203070
                </p>

              </div>

              <div className="flex items-start gap-3">

                <span className="text-green-600 text-xl">🕒</span>

                <p>
                  <strong>Timing:</strong> Morning 8:00 AM – 9:00 PM <br />

                  <span className="text-sm text-gray-500">
                    (Appointment Required)
                  </span>
                </p>

              </div>

            </div>
          </div>

          {/* Bottom Section */}
          <div>

            {/* Features */}
            <div className="mt-8 bg-green-50 p-5 rounded-2xl border">

              <ul className="text-base md:text-lg text-gray-700 space-y-3">

                <li>✔ Preventive Health Packages</li>
                <li>✔ Cardiac & Full Body Tests</li>
                <li>✔ Expert Doctor Consultation</li>
                <li>✔ Advanced Lab Diagnostics</li>
                <li>✔ Quick & Hassle-Free Reports</li>
                <li>✔ Affordable Health Plans</li>
                <li>✔ Personalized Health Guidance</li>

              </ul>
            </div>

            {/* CTA Button */}
            <button
              onClick={() => setIsModalOpen(true)}
              className="mt-6 w-full bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition shadow-md hover:scale-[1.02] font-semibold text-lg"
            >
              Book Your Test Now
            </button>

          </div>

        </div>

        {/* RIGHT CARD - FULL MAP */}
        <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-xl border border-green-100 overflow-hidden min-h-[480px] hover:shadow-2xl transition duration-300 relative">

          {/* Map */}
          <iframe
            title="Suyash Hospital Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3749.465122044921!2d73.77709277376404!3d19.98898432268038!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddeb0e291dc65d%3A0x14a9117a8e5a17c6!2sSuyash%20Hospital!5e0!3m2!1sen!2sin!4v1777444650044!5m2!1sen!2sin"
            className="w-full h-full absolute inset-0"
            style={{ border: 0 }}
            loading="lazy"
          ></iframe>

        </div>

      </div>

      {/* BOOKING MODAL */}
      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

    </div>
  );
};

export default Contact;