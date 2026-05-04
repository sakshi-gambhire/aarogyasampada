import { useState } from "react";
import { motion } from "framer-motion";
// IMPORT YOUR IMAGES
import m1 from "../assets/man1.png";
import m2 from "../assets/man2.png";
import m3 from "../assets/man3.png";
import m4 from "../assets/man4.png";

import w1 from "../assets/women1.png";
import w2 from "../assets/women2.png";
import w3 from "../assets/women3.png";
import w4 from "../assets/women4.png";

const HealthCategories = () => {
  const [active, setActive] = useState("men");

  const menData = [
    { img: m1, title: "Young Care (18-30)" },
    { img: m2, title: "Active Health (30-45)" },
    { img: m3, title: "Preventive Care (45-60)" },
    { img: m4, title: "Senior Wellness (60+)" },
  ];

  const womenData = [
    { img: w1, title: "Young Care (18-30)" },
    { img: w2, title: "Active Health (30-45)" },
    { img: w3, title: "Preventive Care (45-60)" },
    { img: w4, title: "Senior Wellness (60+)" },
  ];

  const data = active === "men" ? menData : womenData;

  return (
    <div className="px-24 py-16 bg-lightgreen">

      {/* TITLE */}
      <h2 className="text-3xl font-bold text-center mb-6">
        Personalized Health Programs
      </h2>

      {/* TOGGLE BUTTON */}
      <div className="flex justify-center mb-10 gap-4">
        <button
          onClick={() => setActive("men")}
          className={`px-6 py-2 rounded-full transition duration-300 ${
  active === "men"
    ? "bg-primary text-white shadow-md"
    : "bg-lightgreen text-gray-700 hover:bg-softgreen"
}`}
        >
          Men's Health
        </button>

        <button
          onClick={() => setActive("women")}
          className={`px-6 py-2 rounded-full transition duration-300 ${
  active === "women"
    ? "bg-primary text-black shadow-md"
    : "bg-lightgreen text-gray-700 hover:bg-softgreen"
}`}
        >
          Women's Health
        </button>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-4 gap-8">
  {data.map((item, index) => (
    <motion.div
      key={index}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.2, duration: 0.6 }}
      className="relative rounded-2xl overflow-hidden group cursor-pointer"
    >
      <img
        src={item.img}
        className="w-full h-[260px] object-cover group-hover:scale-105 transition duration-500"
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

      {/* TEXT */}
      <div className="absolute bottom-4 left-4 text-white">
        <h3 className="text-lg font-semibold">{item.title}</h3>

<button className="mt-2 text-sm bg-white text-primary px-3 py-1 rounded-lg hover:bg-primary hover:text-white transition">          Explore
        </button>
      </div>
    </motion.div>
  ))}
</div>
    </div>
  );
};

export default HealthCategories;