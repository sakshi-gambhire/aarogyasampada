import { useState, useEffect } from "react";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";

const testimonials = [
  {
    text: "The service was smooth and very hygienic. I felt completely comfortable during the entire process.",
    name: "Rahul Sharma",
    city: "Mumbai",
  },
  {
    text: "Booking was easy and the home sample collection was right on time. Highly recommended!",
    name: "Priya Verma",
    city: "Delhi",
  },
  {
    text: "Very professional staff and quick report delivery. Great experience overall.",
    name: "Amit Joshi",
    city: "Pune",
  },
];

const Testimonials = () => {
  const [index, setIndex] = useState(0);

  // AUTO SLIDE
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <div className="bg-softgreen py-20 text-center relative">

      {/* TITLE */}
      <h2 className="text-4xl font-bold mb-12">
        What People Say!
      </h2>

      {/* CONTENT */}
      <div className="max-w-4xl mx-auto">

        <p className="text-2xl italic text-gray-700 leading-relaxed mb-8 transition duration-500">
          "{testimonials[index].text}"
        </p>

        <h4 className="font-semibold text-lg">
          {testimonials[index].name}
        </h4>

        <p className="text-gray-500 text-sm">
          {testimonials[index].city}
        </p>
      </div>

      {/* LEFT ARROW */}
      <button
        onClick={prevSlide}
className="absolute left-10 top-1/2 -translate-y-1/2 bg-softgreen text-primary p-3 rounded-full hover:bg-softgreen transition"      >
        <IoChevronBack />
      </button>

      {/* RIGHT ARROW */}
      <button
        onClick={nextSlide}
className="absolute right-10 top-1/2 -translate-y-1/2 bg-softgreen text-primary p-3 rounded-full hover:bg-softgreen transition"      >
        <IoChevronForward />
      </button>

      {/* DOTS */}
      <div className="flex justify-center mt-8 gap-2">
        {testimonials.map((_, i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded-full transition duration-300 ${
  i === index ? "bg-primary" : "bg-gradient-to-b from-lightgreen to-white"
}`}
          />
        ))}
      </div>

    </div>
  );
};

export default Testimonials;