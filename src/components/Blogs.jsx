import d1 from "../assets/d1.jpg";
import d2 from "../assets/d2.jpg";
import d3 from "../assets/d3.jpg";

const blogs = [
  {
    img: d1,
    title: "Understanding Allergies",
    desc: "Learn causes, symptoms and prevention tips",
  },
  {
    img: d2,
    title: "Healthy Living Tips",
    desc: "Simple habits for a healthier lifestyle",
  },
  {
    img: d3,
    title: "Eye Care Essentials",
    desc: "Protect your vision with expert advice",
  },
  {
    img: d1,
    title: "Immunity Boost Guide",
    desc: "Strengthen your immune system naturally",
  },
];

const Blogs = () => {
  return (
    <div className="bg-gradient-to-b from-lightgreen to-white py-20 px-20">  {/* ✅ added padding only */}

      {/* HEADER */}
      <div className="flex justify-between items-center mb-12">
        <h2 className="text-4xl font-bold text-primary"> {/* ✅ FIX */}
          Blogs Corner
        </h2>

        <button className="border border-primary text-primary px-6 py-2 rounded-full hover:bg-primary hover:text-white transition"> {/* ✅ FIX */}
          View All
        </button>
      </div>

      {/* BLOG CARDS */}
      <div className="grid grid-cols-4 gap-8">

        {blogs.map((blog, index) => (
          <div
            key={index}
            className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-500"
          >

            {/* IMAGE */}
            <img
              src={blog.img}
              className="w-full h-[250px] object-cover group-hover:scale-110 transition duration-500"
            />

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>

            {/* CONTENT */}
            <div className="absolute bottom-0 p-5 text-white">

              <h3 className="text-lg font-semibold mb-2">
                {blog.title}
              </h3>

              <p className="text-sm opacity-80 mb-3">
                {blog.desc}
              </p>

              <button className="text-accentgreen text-sm font-medium group-hover:translate-x-2 transition"> {/* ✅ FIX */}
                Read More →
              </button>
            </div>

          </div>
        ))}

      </div>
    </div>
  );
};

export default Blogs;