import women from "../assets/women.jpg";

const HealthBanner = () => {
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
          <button className="mt-5 bg-primary text-white px-6 py-2 rounded-xl hover:bg-accentgreen transition">
            Book Your Test
          </button>

        </div>

      </div>

    </div>
  );
};

export default HealthBanner;