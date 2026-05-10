import {
  IoHomeOutline,
  IoFlaskOutline,
  IoDocumentTextOutline,
  IoMedkitOutline,
} from "react-icons/io5";

const features = [
  {
    icon: <IoHomeOutline />,
    title: "Home Sample Collection",
    description: "Convenient doorstep sample collection service",
  },
  {
    icon: <IoFlaskOutline />,
    title: "Certified Diagnostic Labs",
    description: "Accurate reports from trusted lab partners",
  },
  {
    icon: <IoDocumentTextOutline />,
    title: "Fast Digital Reports",
    description: "Access your reports anytime, anywhere",
  },
  {
    icon: <IoMedkitOutline />,
    title: "Expert Health Guidance",
    description: "Professional support for better healthcare decisions",
  },
];

const HelpSection = () => {
  return (
    <section className="px-10 md:px-20 py-16 bg-gradient-to-b from-lightgreen to-white">

      {/* HEADING */}
      <div className="text-center mb-12">

        <h2 className="text-4xl font-bold text-primary">
          Why Patients Choose Aarogyasampada
        </h2>

        <p className="text-gray-600 mt-3 text-lg">
          Trusted healthcare diagnostics with convenience and care
        </p>

      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

        {features.map((item, index) => (
          <div
            key={index}
            className="group bg-white border border-green-100 rounded-3xl p-7 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 cursor-pointer"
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
            <p className="text-gray-500 leading-relaxed text-[15px]">
              {item.description}
            </p>

          </div>
        ))}

      </div>
    </section>
  );
};

export default HelpSection;