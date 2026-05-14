import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import pic1 from "../assets/packages/pic1.jpg";
import pic2 from "../assets/packages/pic2.jpg";
import pic3 from "../assets/packages/pic3.jpg";
import pic4 from "../assets/packages/pic4.avif";
import pic5 from "../assets/packages/pic5.jpg";
import pic6 from "../assets/packages/pic6.avif";
const packages = [
  {
    title: "Aarogya Start",
    img: pic1,
    tag: "Basic Care",
    path: "/aarogyastar/101",
  },

  {
    title: "Aarogya Plus",
    img: pic2,
    tag: "Advanced",
    path: "/aarogyaplus/102",
  },

  {
    title: "Dil Suraksha",
    img: pic3,
    tag: "Cardiac",
    path: "/dilsuraksha/103",
  },

  {
    title: "Sugar Control",
    img: pic4,
    tag: "Diabetes",
    path: "/sugarcontrol/104",
  },

  {
    title: "Total Body Gold",
    img: pic5,
    tag: "Premium",
    path: "/totalbodygold/105",
  },

  {
    title: "Stree Aarogya",
    img: pic6,
    tag: "Women",
    path: "/streearogya/106",
  },
];
const LifestylePackages = () => {
  const navigate = useNavigate();
  return (
    <div className="px-24 py-16 bg-gradient-to-b from-lightgreen to-white">

      {/* TITLE */}
      <div className="text-center mb-12">
        <p className="text-xs bg-lightgreen text-primary px-4 py-1 rounded-full inline-block">
          PACKAGES
        </p>
        <h2 className="text-4xl font-bold mt-4 text-primary">
          Lifestyle Packages
        </h2>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

        {packages.map((item, index) => (
          <motion.div
  key={index}
  onClick={() => navigate(item.path)}
  whileHover={{
    scale: 1.03,
    y: -10,
    transition: { duration: 0.3 },
  }}
  className="relative rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl cursor-pointer group transition duration-500"
>

            {/* IMAGE */}
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-[240px] object-cover group-hover:scale-110 transition duration-500"
            />

            {/* DARK OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

            {/* CONTENT */}
            <div className="absolute bottom-5 left-5 right-5 text-white">

              {/* TAG */}
              <span className="text-xs bg-white/20 backdrop-blur px-3 py-1 rounded-full">
                {item.tag}
              </span>

              {/* TITLE */}
              <h3 className="text-lg font-semibold mt-2">
                {item.title}
              </h3>

            </div>

          </motion.div>
        ))}

      </div>

     {/* BUTTON */}
<div className="text-center mt-14">

  <button
    onClick={() => navigate("/packages")}
    className="border border-primary text-primary px-8 py-3 rounded-xl hover:bg-primary hover:text-white transition duration-300 hover:scale-105"
  >
    Explore All Packages
  </button>

</div>

    </div>
  );
};

export default LifestylePackages;