import {
  IoWaterOutline,
  IoHeartOutline,
  IoFitnessOutline,
  IoMedkitOutline,
} from "react-icons/io5";

const insights = [
  {
    icon: <IoWaterOutline />,
    title: "Stay Hydrated",
    description:
      "Drinking enough water daily helps maintain energy and overall wellness.",
  },

  {
    icon: <IoHeartOutline />,
    title: "Heart Health",
    description:
      "Regular health screenings can help detect heart-related issues early.",
  },

  {
    icon: <IoFitnessOutline />,
    title: "Active Lifestyle",
    description:
      "Simple physical activities improve immunity and long-term fitness.",
  },

  {
    icon: <IoMedkitOutline />,
    title: "Preventive Care",
    description:
      "Routine health checkups help identify risks before symptoms appear.",
  },
];

const HealthInsights = () => {
  return (
    <section className="px-10 md:px-20 py-20 bg-gradient-to-b from-white to-lightgreen">

      {/* HEADING */}
      <div className="text-center mb-14">

        <h2 className="text-4xl font-bold text-primary">
          Health Insights & Wellness Tips
        </h2>

        <p className="text-gray-600 mt-4 text-lg">
          Small daily habits can lead to healthier living and better wellness.
        </p>

      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

        {insights.map((item, index) => (
          <div
            key={index}
            className="group bg-white border border-green-100 rounded-3xl p-7 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer"
          >

            {/* ICON */}
            <div className="w-16 h-16 rounded-2xl bg-lightgreen flex items-center justify-center text-primary text-3xl mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-500">

              {item.icon}

            </div>

            {/* TITLE */}
            <h3 className="text-xl font-semibold text-gray-800 mb-3 group-hover:text-primary transition duration-300">
              {item.title}
            </h3>

            {/* DESCRIPTION */}
            <p className="text-gray-500 text-[15px] leading-relaxed">
              {item.description}
            </p>

          </div>
        ))}

      </div>
    </section>
  );
};

export default HealthInsights;