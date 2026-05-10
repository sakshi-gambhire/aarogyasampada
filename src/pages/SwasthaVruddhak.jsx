import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { swasthaVruddhak } from "../data/swasthaVruddhakData";
import { allPackages } from "../data/allPackagesList";
import Dropdown from "../components/Dropdown";
import PackageSlider from "../components/PackageSlider";
import BookingModal from "../components/BookingModal"; // ✅ added

export default function SwasthaVruddhak() {
  const [showAll, setShowAll] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false); // ✅ added
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#eef8f1] via-[#e6f3ea] to-[#dcefe3]">

      <div className="max-w-6xl mx-auto px-6 py-6">

        {/* BREADCRUMB */}
        <div className="text-sm text-gray-500 mb-5">
          Home &gt;{" "}
          <span className="text-green-600 font-semibold">
            {swasthaVruddhak.name}
          </span>
        </div>

        {/* HERO */}
        <div className="relative bg-gradient-to-r from-[#f8fffb] to-[#edf7f1] border border-green-200 rounded-xl p-6 shadow-md mb-6">

          {/* soft calm glow */}
          <div className="absolute right-0 top-0 w-64 h-64 bg-green-200 opacity-20 rounded-full blur-3xl" />

          <div className="grid md:grid-cols-2 gap-6 items-center">

            {/* LEFT */}
            <div>
              <span className="inline-block bg-green-600 text-white text-xs px-3 py-1 rounded-full mb-3 shadow">
                Senior Citizen Care 👴
              </span>

              <h1 className="text-3xl font-bold text-gray-900 mb-3">
                {swasthaVruddhak.name}
              </h1>

              <p className="text-sm text-gray-600 leading-7 mb-4">
                Comprehensive health package designed for senior citizens,
                focusing on early detection, routine monitoring, and overall
                wellness for a healthier and comfortable life.
              </p>

              <div className="flex flex-wrap gap-2">
                {swasthaVruddhak.includes.map((item, idx) => (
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
              src="https://images.pexels.com/photos/7551674/pexels-photo-7551674.jpeg"
              alt="Senior Health"
              className="rounded-2xl h-[240px] w-full object-cover border border-green-200 shadow-lg"
            />
          </div>
        </div>

        {/* PRICE CARD */}
        <div className="bg-white border-2 border-green-300 rounded-xl p-6 flex justify-between items-center flex-wrap gap-4 shadow-md mb-6 hover:shadow-lg transition">

          <div>
            <p className="text-gray-400 line-through text-sm">
              ₹{swasthaVruddhak.originalPrice}
            </p>

            <h2 className="text-3xl font-bold text-green-700">
              ₹{swasthaVruddhak.price}
            </h2>

            <p className="text-sm text-gray-500">
              No hidden charges • Free consultation
            </p>
          </div>

          {/* ✅ ONLY CHANGE HERE */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 shadow"
          >
            Book Now
          </button>
        </div>

        {/* ABOUT */}
        <div className="bg-white border border-green-200 rounded-xl p-6 shadow-md mb-6">

          <h2 className="text-xl font-bold text-gray-900 mb-3 border-l-4 border-green-600 pl-3">
            About Package
          </h2>

          <p className="text-sm text-gray-600 leading-7 whitespace-pre-line">
            {swasthaVruddhak.description}
          </p>
        </div>

        {/* TESTS */}
        <div className="bg-white border border-green-200 rounded-xl p-6 shadow-md mb-6">

          <h2 className="text-xl font-bold text-gray-900 mb-3 border-l-4 border-green-600 pl-3">
            Tests Included
          </h2>

          <div className="space-y-2">
            {swasthaVruddhak.tests.map((section, i) => (
              <Dropdown key={i} title={section.category}>
                {section.items.map((test, j) => (
                  <Dropdown key={j} title={test.name}>
                    <p className="text-sm text-gray-600 leading-7">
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

      {/* ✅ POPUP ADDED (NO OTHER CHANGE) */}
      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}