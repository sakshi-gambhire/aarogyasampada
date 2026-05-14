import heart from "../assets/preventivecare/heart.jpg";
import diabetes from "../assets/preventivecare/diabetes.jpg";
import women from "../assets/preventivecare/women.jpg";
import fullbody from "../assets/preventivecare/full_body.jpg";

const cards = [
  {
    image: heart,
    title: "Heart Care",
    description: "Advanced cardiac screening and preventive heart health packages.",
  },

  {
    image: diabetes,
    title: "Diabetes Care",
    description: "Monitor blood sugar levels with comprehensive diabetes testing.",
  },

  {
    image: women,
    title: "Women Wellness",
    description: "Specialized health checkups designed for women’s wellness.",
  },

  {
    image: fullbody,
    title: "Full Body Checkup",
    description: "Complete preventive health screening for overall wellbeing.",
  },
];

const PreventiveCare = () => {
  return (
    <section className="px-10 md:px-20 py-20 bg-gradient-to-b from-white to-lightgreen">

      {/* HEADING */}
      <div className="text-center mb-14">

        <h2 className="text-4xl font-bold text-primary">
          Smart Preventive Care
        </h2>

        <p className="text-gray-600 mt-4 text-lg">
          Prioritize your health with specialized diagnostic care solutions.
        </p>

      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

        {cards.map((card, index) => (
          <div
            key={index}
className="group relative overflow-hidden rounded-[28px] h-[250px] cursor-pointer shadow-lg hover:shadow-2xl transition duration-500"          >

            {/* IMAGE */}
            <img
              src={card.image}
              alt={card.title}
              className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
            />

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

            {/* CONTENT */}
            <div className="absolute bottom-0 p-6 text-white">

              <h3 className="text-2xl font-bold mb-3 group-hover:translate-y-[-4px] transition duration-500">
                {card.title}
              </h3>

              <p className="text-white/90 text-[15px] leading-relaxed mb-5 max-w-[90%]">
                {card.description}
              </p>

            

            </div>

          </div>
        ))}

      </div>
    </section>
  );
};

export default PreventiveCare;