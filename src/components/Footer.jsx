import { FaInstagram, FaLinkedin, FaFacebook, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="bg-gradient-to-r from-primary to-accentgreen text-white px-24 py-16">

      <div className="grid grid-cols-4 gap-12">

        {/* LEFT SECTION */}
        <div>
          <h2 className="text-2xl font-bold mb-4">
            Aarogyasampada
          </h2>

          <p className="text-sm text-gray-200 mb-6 leading-relaxed">
            Your trusted healthcare partner providing accurate diagnostics,
            home sample collection, and fast reports with expert care.
          </p>

<button className="bg-white text-primary px-5 py-2 rounded-full hover:bg-lightgreen transition duration-300">
              Book Test →
          </button>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="font-semibold mb-4">Quick Links</h3>

          <ul className="space-y-2 text-sm text-gray-200">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">Packages</li>
            <li className="hover:text-white cursor-pointer">Reports</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* SERVICES */}
        <div>
          <h3 className="font-semibold mb-4">Services</h3>

          <ul className="space-y-2 text-sm text-gray-200">
            <li className="hover:text-white cursor-pointer">Blood Tests</li>
            <li className="hover:text-white cursor-pointer">Full Body Checkup</li>
            <li className="hover:text-white cursor-pointer">Home Collection</li>
            <li className="hover:text-white cursor-pointer">Health Packages</li>
          </ul>
        </div>

        {/* SOCIAL */}
        <div>
          <h3 className="font-semibold mb-4">Connect With Us</h3>

          <div className="flex gap-4 text-xl mb-6">
            <FaInstagram className="cursor-pointer hover:text-softgreen" />
<FaLinkedin className="cursor-pointer hover:text-softgreen" />
<FaFacebook className="cursor-pointer hover:text-softgreen" />
<FaYoutube className="cursor-pointer hover:text-softgreen" />
          </div>

          <p className="text-sm text-white/80">
            support@aarogyasampada.com
          </p>
        </div>

      </div>

      {/* BOTTOM LINE */}
      <div className="border-t border-white/20 mt-12 pt-6 text-center text-sm text-gray-300">
        © 2026 Aarogyasampada. All rights reserved.
      </div>

    </div>
  );
};

export default Footer;