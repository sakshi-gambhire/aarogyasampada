import { IoCall } from "react-icons/io5";

const FloatingCall = () => {
  return (
    <div className="fixed right-6 bottom-24 z-50 group">

      {/* EXPANDED BOX (SHOW ON HOVER) */}
      <div className="absolute right-16 top-1/2 -translate-y-1/2 
                      bg-lightgreen px-6 py-3 rounded-2xl shadow-lg
                      opacity-0 translate-x-4 
                      group-hover:opacity-100 group-hover:translate-x-0
                      transition-all duration-300">

        <p className="text-sm text-primary font-medium">Call Us</p>
<p className="text-lg font-bold text-primary">8929307397</p>
      </div>

      {/* BUTTON */}
      <div className="w-14 h-14 bg-white rounded-full 
                      border border-softgreen
                      shadow-md 
                      flex items-center justify-center
                      transition-all duration-300 
                      hover:scale-110">
<IoCall className="text-primary text-[22px]" />
      </div>

    </div>
  );
};

export default FloatingCall;