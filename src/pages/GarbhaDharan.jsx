import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { garbhaDharan } from "../data/garbhaDharanData";
import { allPackages } from "../data/allPackagesList";
import Dropdown from "../components/Dropdown";
import PackageSlider from "../components/PackageSlider";
import BookingModal from "../components/BookingModal"; // ✅ added
import { useParams } from "react-router-dom";

export default function GarbhaDharan() {
  const [showAll, setShowAll] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false); // ✅ added
  const [selectedPackage, setSelectedPackage] = useState(null); // ✅ added
  const navigate = useNavigate();
const { id } = useParams();
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#eef8f1] via-[#e3f4ea] to-[#d7efdf]">

      {/* HERO */}
      <div className="relative border-b border-green-200 bg-gradient-to-r from-[#f8fffb] to-[#e8f7ee]">

        {/* Glow */}
        <div className="absolute right-0 top-0 w-72 h-72 bg-green-200 opacity-20 rounded-full blur-3xl" />

        <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-2 gap-8 items-center">

          {/* LEFT */}
          <div>
            <span className="inline-block bg-green-600 text-white text-xs px-3 py-1 rounded-full mb-3 shadow">
              Maternity Care Package
            </span>

            <h1 className="text-4xl font-extrabold text-gray-900 mb-3 leading-tight">
              {garbhaDharan.name}
            </h1>

            <p className="text-gray-600 text-sm leading-6 mb-4">
              Complete care package designed for pregnancy planning,
              maternal health monitoring, and safe motherhood journey.
            </p>

            <div className="flex flex-wrap gap-2">
              {garbhaDharan.includes.map((item, idx) => (
                <span
                  key={idx}
                  className="bg-white border border-green-300 text-green-700 px-3 py-1 rounded-full text-xs font-medium shadow-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* IMAGE */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=800&q=80"
              alt="Maternity Care"
              className="rounded-2xl h-[260px] w-full object-cover border border-green-200 shadow-lg"
            />
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="max-w-6xl mx-auto px-6 py-8 space-y-6">

        {/* PRICE CARD */}
        <div className="bg-white border border-green-200 rounded-xl p-6 flex justify-between items-center flex-wrap gap-4 shadow-md hover:shadow-lg transition">
          <div>
            <p className="text-gray-400 line-through text-sm">
              ₹{garbhaDharan.originalPrice}
            </p>
            <h2 className="text-3xl font-bold text-green-700">
              ₹{garbhaDharan.price}
            </h2>
            <p className="text-sm text-gray-500">
              No hidden charges • Free consultation
            </p>
          </div>

          {/* ✅ UPDATED BUTTON */}
          <button
            onClick={() => {
              setSelectedPackage(garbhaDharan); // ✅ pass correct package
              setIsModalOpen(true);
            }}
            className="bg-green-600 text-white px-6 py-2 rounded-lg shadow hover:bg-green-700 hover:scale-105 transition"
          >
            Book Now
          </button>
        </div>

        {/* ABOUT */}
        <div className="bg-white border border-green-100 rounded-xl p-6 shadow-md">
          <h2 className="text-xl font-bold text-gray-900 mb-3 border-l-4 border-green-600 pl-3">
            About Package
          </h2>
          <p className="text-sm text-gray-600 leading-7 whitespace-pre-line">
            {garbhaDharan.description}
          </p>
        </div>

        {/* TESTS */}
        <div className="bg-white border border-green-100 rounded-xl p-6 shadow-md">
          <h2 className="text-xl font-bold text-gray-900 mb-3 border-l-4 border-green-600 pl-3">
            Tests Included
          </h2>

          <div className="space-y-2">
            {garbhaDharan.tests.map((section, i) => (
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

      {/* ✅ MODAL */}
      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        packageData={selectedPackage}
        packageId={id}  
        packageName={garbhaDharan.name} 
      />
    </div>
  );
}