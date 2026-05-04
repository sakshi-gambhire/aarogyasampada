import { motion } from "framer-motion";
import doc from "../assets/doc1.jpg";

const SampleCollectionBanner = () => {
  return (
    <div className="px-24 py-16">

      <div className="relative bg-gradient-to-r from-lightgreen to-white rounded-3xl overflow-hidden flex items-center justify-between p-12">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-[50%]"
        >
          <h2 className="text-4xl font-bold text-gray-800 leading-snug">
            Safe Sample Collection <br />
            <span className="text-primary">At Your Doorstep</span>
          </h2>

          <p className="mt-4 text-gray-600">
            Experience hygienic, painless and accurate testing with certified professionals.
          </p>

          {/* FEATURES */}
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="bg-white px-4 py-2 rounded-full shadow text-sm">
              No Infection
            </span>
            <span className="bg-white px-4 py-2 rounded-full shadow text-sm">
              Painless Process
            </span>
            <span className="bg-white px-4 py-2 rounded-full shadow text-sm">
              Accurate Reports
            </span>
          </div>

          {/* CTA */}
          <button className="mt-6 bg-primary text-white px-6 py-3 rounded-xl hover:bg-accentgreen transition shadow-lg">
            Book Home Collection
          </button>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative w-[40%] flex justify-center"
        >
          <img
            src={doc}
            alt="doctor"
            className="h-[320px] object-contain"
          />

          {/* FLOATING BADGE */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute top-10 right-10 bg-white px-4 py-2 rounded-full shadow text-sm"
          >
            ✔ Certified Staff
          </motion.div>
        </motion.div>

      </div>
    </div>
  );
};

export default SampleCollectionBanner;