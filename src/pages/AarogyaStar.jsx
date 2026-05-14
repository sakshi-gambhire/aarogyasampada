import { useState } from "react";
import { aarogyaStart } from "../data/aarogyaStartData";
import { allPackages } from "../data/allPackagesList";
import Dropdown from "../components/Dropdown";
import PackageSlider from "../components/PackageSlider";
import BookingModal from "../components/BookingModal";

import { useParams } from "react-router-dom";


export default function AarogyaStart() {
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
            {aarogyaStart.name}
          </span>
        </div>

        {/* HERO */}
        <div className="relative bg-gradient-to-r from-[#f8fffb] to-[#e8f7ee] border border-green-200 rounded-xl p-6 shadow-md mb-6">

          {/* glow */}
          <div className="absolute right-0 top-0 w-64 h-64 bg-green-200 opacity-20 rounded-full blur-3xl" />

          <div className="grid md:grid-cols-2 gap-6 items-center">

            {/* LEFT */}
            <div>
              <span className="inline-block bg-green-500 text-white text-xs px-3 py-1 rounded-full mb-3 shadow">
                Basic Health Package
              </span>

              <h1 className="text-3xl font-bold text-gray-900 mb-3">
                {aarogyaStart.name}
              </h1>

              <p className="text-sm text-gray-600 leading-6 mb-4">
                {aarogyaStart.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {aarogyaStart.includes.map((item, idx) => (
                  <span
                    key={idx}
                    className="bg-white border border-green-300 text-green-700 px-3 py-1 rounded-full text-xs shadow-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* <button onClick={() => setIsModalOpen(true)} className="bg-green-600 text-white px-6 py-2 rounded-lg shadow hover:bg-green-700 hover:scale-105 transition">
                Book Appointment
              </button> */}
            </div>

            {/* IMAGE */}
            <img
              src="https://images.unsplash.com/photo-1609220136736-443140cffec6"
              alt="Family Health"
              className="rounded-2xl h-[240px] w-full object-cover border border-green-200 shadow-lg"
            />
          </div>
        </div>

        {/* PRICE CARD */}
        <div className="bg-white border border-green-200 rounded-xl p-6 flex justify-between items-center flex-wrap gap-4 shadow-md mb-6 hover:shadow-lg transition">
          <div>
            <p className="text-gray-400 line-through text-sm">
              ₹{aarogyaStart.originalPrice}
            </p>
            <h2 className="text-3xl font-bold text-green-700">
              ₹{aarogyaStart.price}
            </h2>
            <p className="text-sm text-gray-500">
              No hidden charges • Free consultation
            </p>
          </div>

          <button onClick={() => setIsModalOpen(true)} className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700">
            Book Now
          </button>
        </div>

        {/* ABOUT */}
        <div className="bg-white border border-green-100 rounded-xl p-6 shadow-md mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 border-l-4 border-green-500 pl-3">
            About Package
          </h2>

          <p className="text-sm text-gray-600 leading-7 whitespace-pre-line">
            {aarogyaStart.description}
          </p>
        </div>

        {/* TESTS */}
        <div className="bg-white border border-green-100 rounded-xl p-6 shadow-md mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 border-l-4 border-green-500 pl-3">
            Tests Included
          </h2>

          <div className="space-y-2">
            {aarogyaStart.tests.map((section, i) => (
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

      <BookingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} packageId={id}  packageName={aarogyaStart.name}  />
    </div>
  );
}