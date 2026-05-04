import { IoDocumentTextOutline, IoCallOutline } from "react-icons/io5";
import { FaWhatsapp } from "react-icons/fa";
import { IoChevronForward } from "react-icons/io5";

const HelpSection = () => {
  return (
    <div className="max-w-[1350px] mx-auto mt-10 px-4">

      {/* CONTAINER */}
      <div className="bg-lightgreen rounded-2xl p-6">

        {/* TITLE */}
        <h2 className="text-[22px] font-semibold text-primary mb-6">
          Need help?
        </h2>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* CARD 1 */}
          <div className="flex items-center justify-between border border-softgreen rounded-xl px-5 py-4 bg-white hover:shadow-md transition">

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-lightgreen rounded-full flex items-center justify-center">
                <IoDocumentTextOutline className="text-primary text-[22px]" />
              </div>

              <div>
                <p className="font-medium text-gray-800">
                  Have a Prescription?
                </p>
                <p className="text-sm text-gray-500">
                  Upload and book your tests
                </p>
              </div>
            </div>

            <IoChevronForward className="text-gray-400 text-[20px]" />
          </div>

          {/* CARD 2 */}
          <div className="flex items-center justify-between border border-softgreen rounded-xl px-5 py-4 bg-white hover:shadow-md transition">

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-lightgreen rounded-full flex items-center justify-center">
  <IoCallOutline className="text-primary text-[22px]" />
</div>

              <div>
                <p className="font-medium text-gray-800">
                  Call us to book your tests
                </p>
                <p className="text-sm text-gray-500">
                  Our team of experts will guide you
                </p>
              </div>
            </div>

            <IoChevronForward className="text-gray-400 text-[20px]" />
          </div>

          {/* CARD 3 */}
          <div className="flex items-center justify-between border border-softgreen rounded-xl px-5 py-4 bg-white hover:shadow-md transition">

            <div className="flex items-center gap-4">
             <div className="w-12 h-12 bg-lightgreen rounded-full flex items-center justify-center">
  <FaWhatsapp className="text-primary text-[22px]" />
</div>

              <div>
                <p className="font-medium text-gray-800">
                  WhatsApp Booking
                </p>
                <p className="text-sm text-gray-500">
                  Text us on WhatsApp to book a test
                </p>
              </div>
            </div>

            <IoChevronForward className="text-gray-400 text-[20px]" />
          </div>

        </div>
      </div>
    </div>
  );
};

export default HelpSection;