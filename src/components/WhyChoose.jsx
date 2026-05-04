import { useEffect, useState } from "react";

const stats = [
  { value: 10, suffix: "Mn", label: "Tests Conducted Yearly" },
  { value: 40, suffix: "Mn", label: "Happy Customers" },
  { value: 99, suffix: "%", label: "Satisfaction Rate" },
  { value: 140, suffix: "+", label: "Diagnostic Labs" },
  { value: 12000, suffix: "+", label: "Pickup Points" },
];

const WhyChoose = () => {
  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    const interval = setInterval(() => {
      setCounts((prev) =>
        prev.map((num, i) =>
          num < stats[i].value
            ? num + Math.ceil(stats[i].value / 35)
            : stats[i].value
        )
      );
    }, 40);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative py-24 px-10 bg-gradient-to-br from-primary via-accentgreen to-softgreen overflow-hidden">

      {/* SOFT RADIAL LIGHT */}
      <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-primary/20 blur-3xl rounded-full -translate-x-1/2 -translate-y-1/2"></div>

      {/* HEADING */}
      <h2 className="text-center text-4xl font-bold text-white mb-20">
        Why Choose Aarogyasampada?
      </h2>

      {/* GRID */}
      <div className="max-w-6xl mx-auto grid grid-cols-3 gap-10">

        {stats.map((item, index) => (
          <div
            key={index}
            className={`group relative p-8 rounded-2xl backdrop-blur-md bg-white/10 border border-white/20 shadow-lg 
            transition duration-500 hover:-translate-y-2 hover:shadow-2xl`}
          >
            {/* GLOW EFFECT */}
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 bg-primary/10 blur-xl transition"></div>

            {/* CONTENT */}
            <div className="relative z-10 text-center">

              <h3 className="text-5xl font-bold text-white mb-3 tracking-wide">
                {counts[index]}{item.suffix}
              </h3>

              <p className="text-white/80 text-sm tracking-wide">
                {item.label}
              </p>

            </div>
          </div>
        ))}

      </div>

    </div>
  );
};

export default WhyChoose;