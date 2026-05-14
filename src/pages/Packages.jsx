import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import pic1 from "../assets/packages/pic1.jpg";
import pic2 from "../assets/packages/pic2.jpg";
import pic3 from "../assets/packages/pic3.jpg";
import pic4 from "../assets/packages/pic4.avif";
import pic5 from "../assets/packages/pic5.jpg";
import pic6 from "../assets/packages/pic6.avif";

import pic7 from "../assets/packages/aarogyastar.avif";
import pic8 from "../assets/packages/garbhadharan.avif";
import pic9 from "../assets/packages/kishor.avif";
import pic10 from "../assets/packages/mulshashtrakriya.avif";
import pic11 from "../assets/packages/sudhrudsansar.avif";

const packages = [
  {
    title: "Aarogya Start",
    img: pic1,
    tag: "Basic Care",
    path: "/aarogyaplus/1",
  },

  {
    title: "Aarogya Plus",
    img: pic2,
    tag: "Advanced",
    path: "/aarogyaplus/1",
  },

  {
    title: "Dil Suraksha",
    img: pic3,
    tag: "Cardiac",
    path: "/dilsuraksha/1",
  },

  {
    title: "Sugar Control",
    img: pic4,
    tag: "Diabetes",
    path: "/sugarcontrol/1",
  },

  {
    title: "Total Body Gold",
    img: pic5,
    tag: "Premium",
    path: "/totalbodygold/1",
  },

  {
    title: "Stree Aarogya",
    img: pic6,
    tag: "Women",
    path: "/streearogya/1",
  },

  {
    title: "Aarogya Star",
    img: pic7,
    tag: "Premium Care",
    path: "/aarogyastar/1",
  },

  {
    title: "Garbha Dharan",
    img: pic8,
    tag: "Maternity",
    path: "/garbhadharan/1"
,
  },

  {
    title: "Kishor Aarogya",
    img: pic9,
    tag: "Teen Health",
    path: "/kishorarogya/1"
,
  },

  {
    title: "MulShashtrakriya",
    img: pic10,
    tag: "Surgical",
    path: "/mulshastrakriya/1"
,
  },

  {
    title: "Sudhrudh Sansar",
    img: pic11,
    tag: "Family Care",
    path: "/sudhrudhsansar/1",
  },
];
const Packages = () => {
    const navigate = useNavigate();
  return (
    <div className="px-10 md:px-20 py-20 bg-gradient-to-b from-white to-lightgreen min-h-screen">

      {/* TITLE */}
      <div className="text-center mb-16">

        <p className="text-xs bg-lightgreen text-primary px-4 py-1 rounded-full inline-block">
          HEALTH PACKAGES
        </p>

        <h1 className="text-5xl font-bold mt-5 text-primary">
          Explore All Packages
        </h1>

        <p className="text-gray-600 mt-4 text-lg">
          Comprehensive preventive healthcare packages designed for every need.
        </p>

      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">

        {packages.map((item, index) => (

          <motion.div
  key={index}
  onClick={() => navigate(item.path)}
  whileHover={{
    scale: 1.03,
    y: -10,
    transition: { duration: 0.3 },
  }}
  className="relative rounded-[32px] overflow-hidden shadow-xl hover:shadow-2xl cursor-pointer group"
>

            {/* IMAGE */}
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-[280px] object-cover group-hover:scale-110 transition duration-700"
            />

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

            {/* CONTENT */}
            <div className="absolute bottom-6 left-6 right-6 text-white">

              {/* TAG */}
              <span className="text-xs bg-white/20 backdrop-blur px-3 py-1 rounded-full">
                {item.tag}
              </span>

              {/* TITLE */}
              <h3 className="text-2xl font-bold mt-3">
                {item.title}
              </h3>

            </div>

          </motion.div>

        ))}

      </div>

    </div>
  );
};

export default Packages;