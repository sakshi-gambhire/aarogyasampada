import heart from "../assets/heart.png";
import thyroid from "../assets/thyroid.png";
import liver from "../assets/liver.png";
import lungs from "../assets/lungs.png";
import infertility from "../assets/infertility.png";
import kidney from "../assets/kidney.png";

const organs = [
  { name: "Heart", img: heart },
  { name: "Thyroid", img: thyroid },
  { name: "Liver", img: liver },
  { name: "Lungs", img: lungs },
  { name: "Infertility", img: infertility },
  { name: "Kidney", img: kidney },
];

const BodyOrgans = () => {
  return (
<div className="bg-gradient-to-b from-lightgreen to-white py-20 text-center px-20">
      {/* TAG */}
      <p className="text-sm text-primary bg-lightgreen inline-block px-4 py-1 rounded-full mb-4 tracking-wide">
        TEST
      </p>

      {/* HEADING */}
<h2 className="text-4xl font-semibold text-primary mb-12">        Tests by Body Organs
      </h2>

      {/* GRID */}
      <div className="flex justify-center flex-wrap gap-12">

        {organs.map((item, index) => (
          <div key={index} className="flex flex-col items-center cursor-pointer">

            {/* CIRCLE */}
            <div className="w-32 h-32 rounded-full bg-softgreen hover:bg-accentgreen/30 flex items-center justify-center shadow-sm hover:shadow-md transition duration-300">

              <img
                src={item.img}
                alt={item.name}
                className="w-20 h-20 object-contain"
              />

            </div>

            {/* TEXT */}
<p className="mt-4 text-gray-700 font-medium text-lg">
                {item.name}
            </p>

          </div>
        ))}

      </div>

      {/* BUTTON */}
      <div className="mt-12">
<button className="px-8 py-3 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition duration-300 shadow-sm hover:shadow-md">          View All
        </button>
      </div>

    </div>
  );
};

export default BodyOrgans;