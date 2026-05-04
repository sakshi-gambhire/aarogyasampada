import { useRef } from "react";
import {
  IoShieldCheckmark,
  IoChevronForward,
  IoChevronBack,
} from "react-icons/io5";

const packages = [
  { name: "Aarogya Start", price: 1499, desc: "Routine health tests", color: "from-lightgreen to-white" },
  { name: "Aarogya Plus", price: 3999, desc: "Advanced diagnostics", color: "from-lightgreen to-white" },
  { name: "Dil Suraksha", price: 3999, desc: "Heart care package", color: "from-lightgreen to-white" },
  { name: "Sugar Control", price: 3199, desc: "Diabetes monitoring", color: "from-lightgreen to-white" },
  { name: "Total Body Gold", price: 7999, desc: "Full body checkup", color: "from-lightgreen to-white" },
  { name: "Stree Aarogya", price: 5999, desc: "Women health package", color: "from-lightgreen to-white" },
  { name: "Swastha Vruddhak", price: 2799, desc: "Senior citizen care", color: "from-lightgreen to-white" },
  { name: "Sudhrudh Sansar", price: 19999, desc: "Family health plan", color: "from-lightgreen to-white" },
];

const Packages = () => {
  const scrollRef = useRef();

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <div className="max-w-[1400px] mx-auto mt-12 px-4 relative">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-semibold text-gray-800">
          Recommended Packages
        </h2>

        <button className="border border-primary text-primary px-5 py-2 rounded-xl hover:bg-primary hover:text-white transition">
  View All
</button>
      </div>

      {/* LEFT ARROW */}
     <button
  onClick={scrollLeft}
  className="absolute left-[-10px] top-[55%] z-10 w-10 h-10 bg-white rounded-full shadow flex items-center justify-center hover:bg-primary group transition"
>
        <IoChevronBack className="text-gray-600 group-hover:text-white text-lg" />
      </button>

      {/* RIGHT ARROW */}
      <button
  onClick={scrollRight}
  className="absolute right-[-10px] top-[55%] z-10 w-10 h-10 bg-white rounded-full shadow flex items-center justify-center hover:bg-primary group transition"
>
  <IoChevronForward className="text-gray-600 group-hover:text-white text-lg" />
</button>

      {/* SCROLLER */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scroll-smooth pb-4 scrollbar-hide"
      >
        {packages.map((pkg, index) => (
          <div
            key={index}
            className={`min-w-[280px] bg-gradient-to-br ${pkg.color}
  rounded-2xl p-5 shadow-md border border-softgreen
  transition-all duration-300
  hover:-translate-y-3 hover:shadow-2xl hover:scale-[1.02]`}
          >

            {/* TOP */}
            <div className="flex justify-between items-center mb-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow">
                <IoShieldCheckmark className="text-green-600 text-xl" />
              </div>

              <span className="text-xs bg-white px-3 py-1 rounded-full flex items-center gap-1">
                <IoShieldCheckmark className="text-green-500" />
                Safe
              </span>
            </div>

            {/* TITLE */}
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              {pkg.name}
            </h3>

            <p className="text-sm text-gray-600 mb-4">
              {pkg.desc}
            </p>

            {/* PRICE */}
            <div className="text-xl font-bold text-gray-800 mb-4">
              ₹{pkg.price}
            </div>

            {/* BUTTON */}
           <div className="flex gap-3 mt-4">

  {/* View Details */}
  <button className="flex-1 border border-primary text-primary py-2 rounded-xl hover:bg-primary hover:text-white transition">
  View Details
</button>


  {/* Book Test */}
  <button className="flex-1 bg-primary text-white py-2 rounded-xl hover:bg-accentgreen transition shadow">
  Book Test
</button>

</div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default Packages;