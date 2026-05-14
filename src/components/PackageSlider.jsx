// import { useRef, useState } from "react";
// import { Link } from "react-router-dom";
// import BookingModal from "./BookingModal"; // ✅ ADD THIS

// export default function PackageSlider({
//   packages = [],
//   onViewAll,
//   showAll = false,
// }) {
//   const scrollRef = useRef();
//   const [isModalOpen, setIsModalOpen] = useState(false); // ✅ ADD STATE

//   const scroll = (dir) => {
//     if (!scrollRef.current) return;
//     scrollRef.current.scrollBy({
//       left: dir === "left" ? -320 : 320,
//       behavior: "smooth",
//     });
//   };

//   return (
//     <div className="bg-white py-6 rounded-xl border border-gray-300 shadow-md">
//       <div className="max-w-6xl mx-auto px-4 relative">

//         {/* HEADER */}
//         <div className="flex justify-between items-center mb-5">
//           <div>
//             <p className="text-sm text-green-700 font-semibold tracking-wide">
//               HEALTH PACKAGES
//             </p>
//             <h2 className="text-2xl font-bold text-gray-900">
//               Top Booked Packages
//             </h2>
//           </div>

//           <button
//             onClick={() => onViewAll && onViewAll()}
//             className="border border-green-700 text-green-700 px-4 py-1.5 rounded-md text-sm font-medium hover:bg-green-50 transition"
//           >
//             {showAll ? "View Less" : "View All"}
//           </button>
//         </div>

//         {/* ARROWS */}
//         {!showAll && packages.length > 3 && (
//           <>
//             <button
//               onClick={() => scroll("left")}
//               className="absolute left-0 top-1/2 -translate-y-1/2 bg-white border shadow-md rounded-full w-10 h-10 flex items-center justify-center z-10"
//             >
//               ❮
//             </button>
//             <button
//               onClick={() => scroll("right")}
//               className="absolute right-0 top-1/2 -translate-y-1/2 bg-white border shadow-md rounded-full w-10 h-10 flex items-center justify-center z-10"
//             >
//               ❯
//             </button>
//           </>
//         )}

//         {/* CARDS */}
//         <div
//           ref={showAll ? null : scrollRef}
//           className={
//             showAll
//               ? "flex flex-wrap gap-5"
//               : "flex gap-5 overflow-x-hidden"
//           }
//         >
//           {packages.map((p, i) => (
//             <div
//               key={i}
//               className={`${
//                 showAll ? "w-[280px]" : "min-w-[280px]"
//               } bg-white rounded-xl border-2 border-green-200 shadow-md hover:shadow-xl hover:border-green-500 p-5 transition duration-300`}
//             >
//               {/* TITLE */}
//               <h3 className="font-bold text-lg text-gray-900 mb-2 leading-snug">
//                 {p.name}
//               </h3>

//               {/* TAG */}
//               <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">
//                 Home Collection Available
//               </span>

//               {/* DESCRIPTION */}
//               <p className="text-sm text-gray-600 mt-2">
//                 Fast & reliable report delivery
//               </p>

//               {/* PRICE */}
//               <div className="flex items-center gap-2 mt-4">
//                 <span className="text-xl font-bold text-green-700">
//                   ₹{p.price}
//                 </span>
//                 {p.old && (
//                   <span className="line-through text-gray-400 text-sm">
//                     ₹{p.old}
//                   </span>
//                 )}
//                 {p.discount && (
//                   <span className="text-green-600 text-sm font-semibold">
//                     {p.discount}
//                   </span>
//                 )}
//               </div>

//               {/* BUTTONS */}
//               <div className="flex gap-2 mt-5">
//                 <Link
//                   to={p.path}
//                   className="flex-1 border-2 border-green-600 text-green-700 py-2 rounded-md text-sm font-medium text-center hover:bg-green-50"
//                 >
//                   View Details
//                 </Link>

//                 {/* ✅ UPDATED BUTTON */}
//                 <button
//                   onClick={() => setIsModalOpen(true)}
//                   className="flex-1 bg-green-600 text-white py-2 rounded-md text-sm font-medium hover:bg-green-700"
//                 >
//                   Book Now
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* ✅ ADD MODAL HERE */}
//       <BookingModal
//         isOpen={isModalOpen}
//         onClose={() => setIsModalOpen(false)}
//       />
//     </div>
//   );
// }


import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import BookingModal from "./BookingModal";

export default function PackageSlider({
  packages = [],
  onViewAll,
  showAll = false,
}) {

  const scrollRef = useRef();

  const [isModalOpen, setIsModalOpen] = useState(false);

  // ✅ SELECTED PACKAGE
  const [selectedPackageId, setSelectedPackageId] = useState(null);

  const scroll = (dir) => {

    if (!scrollRef.current) return;

    scrollRef.current.scrollBy({
      left: dir === "left" ? -320 : 320,
      behavior: "smooth",
    });
  };

  return (

    <div className="bg-white py-6 rounded-xl border border-gray-300 shadow-md">

      <div className="max-w-6xl mx-auto px-4 relative">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-5">

          <div>
            <p className="text-sm text-green-700 font-semibold tracking-wide">
              HEALTH PACKAGES
            </p>

            <h2 className="text-2xl font-bold text-gray-900">
              Top Booked Packages
            </h2>
          </div>

          <button
            onClick={() => onViewAll && onViewAll()}
            className="border border-green-700 text-green-700 px-4 py-1.5 rounded-md text-sm font-medium hover:bg-green-50 transition"
          >
            {showAll ? "View Less" : "View All"}
          </button>

        </div>

        {/* ARROWS */}
        {!showAll && packages.length > 3 && (
          <>
            <button
              onClick={() => scroll("left")}
              className="absolute left-0 top-1/2 -translate-y-1/2 bg-white border shadow-md rounded-full w-10 h-10 flex items-center justify-center z-10"
            >
              ❮
            </button>

            <button
              onClick={() => scroll("right")}
              className="absolute right-0 top-1/2 -translate-y-1/2 bg-white border shadow-md rounded-full w-10 h-10 flex items-center justify-center z-10"
            >
              ❯
            </button>
          </>
        )}

        {/* CARDS */}
        <div
          ref={showAll ? null : scrollRef}
          className={
            showAll
              ? "flex flex-wrap gap-5"
              : "flex gap-5 overflow-x-hidden"
          }
        >

          {packages.map((p, i) => (

            <div
              key={i}
              className={`${
                showAll ? "w-[280px]" : "min-w-[280px]"
              } bg-white rounded-xl border-2 border-green-200 shadow-md hover:shadow-xl hover:border-green-500 p-5 transition duration-300`}
            >

              {/* TITLE */}
              <h3 className="font-bold text-lg text-gray-900 mb-2 leading-snug">
                {p.name}
              </h3>

              {/* TAG */}
              <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">
                Home Collection Available
              </span>

              {/* DESCRIPTION */}
              <p className="text-sm text-gray-600 mt-2">
                Fast & reliable report delivery
              </p>

              {/* PRICE */}
              <div className="flex items-center gap-2 mt-4">

                <span className="text-xl font-bold text-green-700">
                  ₹{p.price}
                </span>

                {p.old && (
                  <span className="line-through text-gray-400 text-sm">
                    ₹{p.old}
                  </span>
                )}

                {p.discount && (
                  <span className="text-green-600 text-sm font-semibold">
                    {p.discount}
                  </span>
                )}

              </div>

              {/* BUTTONS */}
              <div className="flex gap-2 mt-5">

                <Link
                  to={`${p.path}/${p.id}`}
                  className="flex-1 border-2 border-green-600 text-green-700 py-2 rounded-md text-sm font-medium text-center hover:bg-green-50"
                >
                  View Details
                </Link>

                <button
                  onClick={() => {
                    setSelectedPackageId(p.id);
                    setIsModalOpen(true);
                  }}
                  className="flex-1 bg-green-600 text-white py-2 rounded-md text-sm font-medium hover:bg-green-700"
                >
                  Book Now
                </button>

              </div>
            </div>

          ))}

        </div>
      </div>

      {/* MODAL */}
      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        packageId={selectedPackageId}
      />

    </div>
  );
}