import { useState } from "react";
import { dilSuraksha } from "../data/dilSurakshaData";
import { allPackages } from "../data/allPackagesList";
import Dropdown from "../components/Dropdown";
import PackageSlider from "../components/PackageSlider";
import BookingModal from "../components/BookingModal";
import { useParams } from "react-router-dom";

export default function DilSuraksha() {
  const [showAll, setShowAll] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
const { id } = useParams();
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#eef8f1] via-[#e3f4ea] to-[#d7efdf]">

      {/* CONTAINER */}
      <div className="max-w-6xl mx-auto px-6 py-6">

        {/* BREADCRUMB */}
        <div className="text-sm text-gray-500 mb-5">
          Home &gt;{" "}
          <span className="text-green-600 font-semibold">
            {dilSuraksha.name}
          </span>
        </div>

        {/* HERO */}
        <div className="relative bg-gradient-to-r from-[#f8fffb] to-[#e8f7ee] border border-green-200 rounded-xl p-6 shadow-md mb-6">

          {/* subtle glow */}
          <div className="absolute right-0 top-0 w-64 h-64 bg-green-200 opacity-20 rounded-full blur-3xl" />

          <div className="grid md:grid-cols-2 gap-6 items-center">

            {/* LEFT */}
            <div>
              <span className="inline-block bg-green-600 text-white text-xs px-3 py-1 rounded-full mb-3 shadow">
                Cardiac Health Package ❤️
              </span>

              <h1 className="text-3xl font-bold text-gray-900 mb-3">
                {dilSuraksha.name}
              </h1>

              <p className="text-sm text-gray-600 leading-6 mb-4">
                Specialized heart health package designed to detect early cardiac risks,
                monitor heart performance, and ensure long-term cardiovascular wellness.
              </p>

              <div className="flex flex-wrap gap-2">
                {dilSuraksha.includes.map((item, idx) => (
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
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef"
              alt="Heart Health"
              className="rounded-2xl h-[240px] w-full object-cover border border-green-200 shadow-lg"
            />
          </div>
        </div>

        {/* PRICE CARD */}
        <div className="bg-white border border-green-200 rounded-xl p-6 flex justify-between items-center flex-wrap gap-4 shadow-md mb-6 hover:shadow-lg transition">
          <div>
            <p className="text-gray-400 line-through text-sm">
              ₹{dilSuraksha.originalPrice}
            </p>
            <h2 className="text-3xl font-bold text-green-700">
              ₹{dilSuraksha.price}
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
        <div className="bg-white border border-green-100 rounded-xl p-6 shadow-md mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 border-l-4 border-green-600 pl-3">
            About Package
          </h2>

          <p className="text-sm text-gray-600 leading-7 whitespace-pre-line">
            {dilSuraksha.description}
          </p>
        </div>

        {/* TESTS */}
        <div className="bg-white border border-green-100 rounded-xl p-6 shadow-md mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 border-l-4 border-green-600 pl-3">
            Tests Included
          </h2>

          <div className="space-y-2">
            {dilSuraksha.tests.map((section, i) => (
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

      <BookingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} packageId={id}  packageName={dilSuraksha.name}  />


        
    </div>
  );
}