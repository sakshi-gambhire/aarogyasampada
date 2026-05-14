import women from "../assets/women.jpg";
import { useState } from "react";
import BookingModal from "./BookingModal";
const HealthBanner = () => {
  const [openModal, setOpenModal] = useState(false);
  return (
    <div className="px-24 mt-10">
      
      <div className="bg-gradient-to-r from-lightgreen to-white rounded-3xl flex items-center justify-between p-10 overflow-hidden">

        {/* LEFT IMAGE */}
        <div className="w-[45%]">
          <img
            src={women}
            alt="health"
            className="w-full h-[280px] object-contain"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div className="w-[50%]">

          <p className="text-sm text-primary font-medium mb-2">
            HEALTH CHECK
          </p>

          <h2 className="text-3xl font-bold text-gray-800 leading-snug">
            Take Charge of Your Health Before It Speaks
          </h2>

          <p className="mt-3 text-gray-600">
            Early detection and regular health checkups can help you stay one step ahead.
          </p>

          {/* BUTTON */}
          <button
  onClick={() => setOpenModal(true)}
  className="bg-primary text-white px-8 py-4 rounded-2xl hover:scale-105 transition duration-300 shadow-lg hover:shadow-xl"
>
  Book Your Test
</button>
 {/* ADD THIS HERE */}
    <BookingModal
      isOpen={openModal}
      onClose={() => setOpenModal(false)}
      packageId={1}
      packageName="Health Checkup"
    />
        </div>

      </div>
{openModal && (
  <BookingModal closeModal={() => setOpenModal(false)} />
)}
    </div>
  );
};

export default HealthBanner;