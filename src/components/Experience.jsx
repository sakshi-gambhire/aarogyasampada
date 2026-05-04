import { FaPlay } from "react-icons/fa";
import lab from "../assets/lab.jpeg";
import genomics from "../assets/genomics.jpeg";


const videos = [
  {
    title: "Behind the Lab",
    desc: "See how our experts ensure accuracy",
    img: lab,
  },
  {
    title: "Smart Diagnostics",
    desc: "Technology driven testing process",
    img: genomics,
  },
];

const Experience = () => {
  return (
    <div className="py-24 px-24 bg-gradient-to-br from-lightgreen to-white]">

      {/* MAIN GRID */}
      <div className="grid grid-cols-2 gap-16 items-center max-w-7xl mx-auto">

        {/* LEFT SIDE */}
        <div>

          {/* TAG */}
          <p className="inline-block bg-lightgreen text-primary px-4 py-1 rounded-full text-sm mb-6">
            EXPERIENCE AAROGYASAMPADA
          </p>

          {/* HEADING */}
          <h2 className="text-5xl font-bold leading-tight mb-6">
            Smart Diagnostics <br />
            <span className="text-primary">You Can Trust</span>
          </h2>

          {/* DESC */}
          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            At Aarogyasampada, we combine advanced diagnostic technology with
            expert care to deliver fast, accurate, and reliable health results.
            Our process ensures precision, safety, and convenience for every patient.
          </p>

          {/* FEATURES */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md hover:bg-lightgreen transition">
              ✔ NABL Certified Labs
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md hover:bg-lightgreen transition">
              ✔ 100% Accuracy Focus
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md hover:bg-lightgreen transition">
              ✔ Home Sample Collection
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md hover:bg-lightgreen transition">
              ✔ Fast Reports
            </div>
          </div>

          {/* CTA */}
          <button className="bg-primary text-white px-6 py-3 rounded-full hover:bg-accentgreen transition">
            Explore Services →
          </button>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex flex-col gap-6">

          {videos.map((video, index) => (
            <div
              key={index}
              className="relative rounded-2xl overflow-hidden group shadow-lg cursor-pointer"
            >
              {/* IMAGE */}
              <img
                src={video.img}
                className="w-full h-[220px] object-cover group-hover:scale-105 transition duration-500"
              />

              {/* DARK OVERLAY */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition"></div>

              {/* TEXT */}
              <div className="absolute bottom-5 left-5 text-white">
                <h3 className="text-lg font-semibold">{video.title}</h3>
                <p className="text-sm opacity-80">{video.desc}</p>
              </div>

              {/* PLAY BUTTON */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 bg-white/80 rounded-full flex items-center justify-center group-hover:scale-110 transition">
                <FaPlay className="text-primary" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Experience;