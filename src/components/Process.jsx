import { IoFlaskOutline, IoCalendarOutline, IoHomeOutline } from "react-icons/io5";
import t1 from "../assets/t1.png";

const Process = () => {
  return (
    <div className="bg-lightgreen py-20 px-20">

      {/* TITLE */}
      <div className="mb-16">
        <p className="text-sm text-primary bg-lightgreen inline-block py-1 rounded-full">
          OUR PROCESS
        </p>

        <h2 className="text-4xl font-bold mt-4">
          Easy ordering in 3 Steps
        </h2>
      </div>

      {/* MAIN CONTAINER */}
      <div className="flex justify-between items-center max-w-6xl mx-auto">

        {/* LEFT SIDE */}
        <div className="flex gap-6">

          {/* ICON COLUMN */}
          <div className="flex flex-col items-center">

            <div className="w-12 h-12 flex items-center justify-center bg-lightgreen rounded-full text-primary text-xl hover:scale-110 transition">
              <IoFlaskOutline />
            </div>

            <div className="w-[2px] h-16 bg-softgreen"></div>

            <div className="w-12 h-12 flex items-center justify-center bg-lightgreen rounded-full text-primary text-xl hover:scale-110 transition">
              <IoCalendarOutline />
            </div>

            <div className="w-[2px] h-16 bg-softgreen"></div>

            <div className="w-12 h-12 flex items-center justify-center bg-lightgreen rounded-full text-primary text-xl hover:scale-110 transition">
              <IoHomeOutline />
            </div>

          </div>

          {/* TEXT */}
          <div className="flex flex-col justify-between py-1">

            <p className="text-lg text-gray-700">
              Select Test/Package
            </p>

            <p className="text-lg text-gray-700">
              Choose Date & Time for Home Sample Collection
            </p>

            <p className="text-lg text-gray-700">
              Phlebotomist will visit as per the chosen Date/Time
            </p>

          </div>

        </div>

        {/* RIGHT SIDE (ONLY ONE IMAGE) */}
        <div className="flex justify-end w-[40%]">
  <div className="w-[320px] h-[320px] rounded-3xl overflow-hidden shadow-lg">
    <img
      src={t1}
      className="w-full h-full object-cover"
    />
  </div>
</div>
      </div>

    </div>
  );
};

export default Process;