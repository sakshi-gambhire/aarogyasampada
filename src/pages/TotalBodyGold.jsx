import { useState } from "react";
import { totalBodyGold } from "../data/totalBodyGoldData";
import { allPackages } from "../data/allPackagesList";
import Dropdown from "../components/Dropdown";
import PackageSlider from "../components/PackageSlider";
import BookingModal from "../components/BookingModal";
import { useParams } from "react-router-dom";

export default function TotalBodyGold() {
  const [showAll, setShowAll] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#eef8f1] via-[#e3f4ea] to-[#d7efdf]">

      <div className="max-w-6xl mx-auto px-6 py-6">

        {/* BREADCRUMB */}
        <div className="text-sm text-gray-500 mb-5">
          Home &gt;{" "}
          <span className="text-green-600 font-semibold">
            {totalBodyGold.name}
          </span>
        </div>

        {/* HERO */}
        <div className="relative bg-gradient-to-r from-[#f8fffb] to-[#e8f7ee] border border-green-200 rounded-xl p-6 shadow-md mb-6">

          {/* glow */}
          <div className="absolute right-0 top-0 w-64 h-64 bg-yellow-200 opacity-20 rounded-full blur-3xl" />

          <div className="grid md:grid-cols-2 gap-6 items-center">

            {/* LEFT */}
            <div>
              <span className="inline-block bg-yellow-500 text-white text-xs px-3 py-1 rounded-full mb-3 shadow">
                Premium Full Body Checkup ⭐
              </span>

              <h1 className="text-3xl font-bold text-gray-900 mb-3">
                {totalBodyGold.name}
              </h1>

              <p className="text-sm text-gray-600 leading-6 mb-4">
                Advanced full body health checkup with comprehensive diagnostics,
                lifestyle screening, and expert consultations for complete wellness.
              </p>

              <div className="flex flex-wrap gap-2">
                {totalBodyGold.includes.map((item, idx) => (
                  <span
                    key={idx}
                    className="bg-white border border-green-300 text-green-700 px-3 py-1 rounded-full text-xs shadow-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* IMAGE */}
            <img
              src="https://images.pexels.com/photos/8376293/pexels-photo-8376293.jpeg"
              alt="Full Body Checkup"
              className="rounded-2xl h-[240px] w-full object-cover border border-green-200 shadow-lg"
            />
          </div>
        </div>

        {/* PRICE CARD */}
        <div className="bg-white border-2 border-green-300 rounded-xl p-6 flex justify-between items-center flex-wrap gap-4 shadow-md mb-6 hover:shadow-lg transition">

          <div>
            <p className="text-gray-400 line-through text-sm">
              ₹{totalBodyGold.originalPrice}
            </p>

            <h2 className="text-3xl font-bold text-green-700">
              ₹{totalBodyGold.price}
            </h2>

            <p className="text-sm text-gray-500">
              No hidden charges • Free consultation
            </p>
          </div>

          <button onClick={() => setIsModalOpen(true)} className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 shadow">
            Book Now
          </button>
        </div>

        {/* ABOUT */}
        <div className="bg-white border border-green-200 rounded-xl p-6 shadow-md mb-6">

          <h2 className="text-xl font-bold text-gray-900 mb-3 border-l-4 border-green-600 pl-3">
            About Package
          </h2>

          <p className="text-sm text-gray-600 leading-7 whitespace-pre-line">
            {totalBodyGold.description}
          </p>
        </div>

        {/* TESTS */}
        <div className="bg-white border border-green-200 rounded-xl p-6 shadow-md mb-6">

          <h2 className="text-xl font-bold text-gray-900 mb-3 border-l-4 border-green-600 pl-3">
            Tests Included
          </h2>

          <div className="space-y-2">
            {totalBodyGold.tests.map((section, i) => (
              <Dropdown key={i} title={section.category}>
                {section.items.map((test, j) => (
                  <Dropdown key={j} title={test.name}>
                    <p className="text-sm text-gray-600">
                      {test.details}
                    </p>
                  </Dropdown>
                ))}
              </Dropdown>
            ))}
          </div>
        </div>

        {/* SLIDER */}
        <PackageSlider
          packages={allPackages}
          showAll={showAll}
          onViewAll={() => setShowAll(!showAll)}
        />
      </div>

      <BookingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}  packageId={id}  packageName={totalBodyGold.name}  />
    </div>
  );
}