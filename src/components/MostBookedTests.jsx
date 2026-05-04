import { FaFlask } from "react-icons/fa";

const tests = [
  {
    name: "Lipid Profile",
    price: "₹800",
    oldPrice: "₹1067",
    delivery: "Same Day",
  },
  {
    name: "Liver Function Test (LFT)",
    price: "₹800",
    oldPrice: "₹1067",
    delivery: "Same Day",
  },
  {
    name: "SHBG Test",
    price: "₹2900",
    oldPrice: "₹3867",
    delivery: "2 Days",
  },
  {
    name: "Thyroid (TSH)",
    price: "₹340",
    oldPrice: "₹453",
    delivery: "Same Day",
  },
  {
    name: "Vitamin D Test",
    price: "₹999",
    oldPrice: "₹1400",
    delivery: "1 Day",
  },
];

const MostBookedTests = () => {
  return (
    <div className="px-24 py-16 bg-gradient-to-b from-lightgreen to-white">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold">Most Booked Tests</h2>
        <button className="border border-primary text-primary px-6 py-2 rounded-lg hover:bg-primary hover:text-white transition">

          View All
        </button>
      </div>

      {/* SCROLL CONTAINER */}
      <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-4">

        {tests.map((test, index) => (
          <div
            key={index}
            className="min-w-[280px] bg-white/70 backdrop-blur-lg border border-softgreen rounded-2xl p-5 shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300"
          >
            {/* ICON */}
            <div className="w-12 h-12 bg-lightgreen rounded-full flex items-center justify-center mb-4">
              <FaFlask className="text-primary text-xl" />
            </div>

            {/* TITLE */}
            <h3 className="font-semibold text-lg mb-2">
              {test.name}
            </h3>

            {/* DELIVERY */}
            <p className="text-sm text-gray-500 mb-2">
              Report delivery: {test.delivery}
            </p>

            {/* PRICE */}
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xl font-bold">{test.price}</span>
              <span className="line-through text-gray-400 text-sm">
                {test.oldPrice}
              </span>
              <span className="text-green-600 text-sm font-medium">
                25% off
              </span>
            </div>

            {/* BUTTONS */}
            <div className="flex gap-3">
              <button className="flex-1 border border-primary text-primary py-2 rounded-lg hover:bg-primary hover:text-white transition">
  View Details
</button>

              <button className="flex-1 bg-primary text-white py-2 rounded-lg hover:bg-accentgreen transition">
  Book Test
</button>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
};

export default MostBookedTests;