import w1 from "../assets/pr1.jpg";
import w2 from "../assets/pr2.jpg";
import w3 from "../assets/pr3.jpg";
import w4 from "../assets/pr4.jpg";

const data = [
  {
    title: "PCOD Care",
    subtitle: "Hormonal balance & cycle care",
    img: w1,
  },
  {
    title: "PCOS Screening",
    subtitle: "Early detection & monitoring",
    img: w2,
  },
  {
    title: "Pregnancy Care",
    subtitle: "Safe motherhood packages",
    img: w3,
  },
  {
    title: "Full Body Check",
    subtitle: "Complete health overview",
    img: w4,
  },
];

const WomenPackages = () => {
  return (
    <div className="px-20 py-16 bg-gradient-to-b from-lightgreen to-white">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-10">
        <div>
          <p className="text-sm text-primary bg-lightgreen inline-block px-4 py-1 rounded-full mb-3">
            PACKAGES
          </p>
          <h2 className="text-4xl font-semibold text-primary">
            Women Health Packages
          </h2>
        </div>

        <button className="px-6 py-2 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition">
          View All
        </button>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-4 gap-8">

        {data.map((item, index) => (
          <div
            key={index}
            className="relative group rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition duration-500"
          >

            {/* IMAGE */}
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-[400px] object-contain bg-lightgreen"
            />

            {/* DARK OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>

            {/* CONTENT */}
            <div className="absolute bottom-0 p-5 text-white">

              <h3 className="text-xl font-semibold">
                {item.title}
              </h3>

              <p className="text-sm text-gray-200 mt-1">
                {item.subtitle}
              </p>

              {/* BUTTON */}
              <button className="mt-3 px-4 py-1.5 bg-white text-primary rounded-full text-sm font-medium  hover:bg-primary hover:text-white transition">
                Explore →
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
};

export default WomenPackages;