// import React, { useState } from "react";

// const BookingModal = ({ isOpen, onClose }) => {
//   const [formData, setFormData] = useState({
//     name: "",
//     age: "",
//     gender: "",
//     phone: "",
//     address: "",
//     concern: ""
//   });

//   if (!isOpen) return null;

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = () => {
//     if (!formData.name || !formData.phone) {
//       alert("Please fill Name and Phone Number");
//       return;
//     }

//     const message = `Hello Aarogyasampada,
// I want to book a test.

// Name: ${formData.name}
// Age: ${formData.age}
// Gender: ${formData.gender}
// Phone: ${formData.phone}
// Address: ${formData.address}
// Concern: ${formData.concern}`;

//     const phoneNumber = "918390203070";
//     const url = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;
//     window.location.href = url;
//   };

//   return (
//     <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
//         {/* Header */}
//         <div className="flex justify-between items-center p-5 border-b">
//           <h2 className="text-xl font-bold text-green-700">Book a Test</h2>
//           <button
//             onClick={onClose}
//             className="text-gray-400 hover:text-gray-600 text-2xl"
//           >
//             ×
//           </button>
//         </div>

//         {/* Form */}
//         <div className="p-5 flex flex-col gap-4">
//           <input
//             type="text"
//             name="name"
//             placeholder="Full Name"
//             onChange={handleChange}
//             className="p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
//           />

//           <input
//             type="number"
//             name="age"
//             placeholder="Age"
//             onChange={handleChange}
//             className="p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
//           />

//           <select
//             name="gender"
//             onChange={handleChange}
//             className="p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
//           >
//             <option value="">Gender</option>
//             <option>Male</option>
//             <option>Female</option>
//             <option>Other</option>
//           </select>

//           <input
//             type="tel"
//             name="phone"
//             placeholder="Phone Number"
//             onChange={handleChange}
//             className="p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
//           />

//           <textarea
//             name="address"
//             placeholder="Home Address"
//             onChange={handleChange}
//             className="p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
//           ></textarea>

//           <textarea
//             name="concern"
//             placeholder="Any Health Concern (Optional)"
//             onChange={handleChange}
//             className="p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
//           ></textarea>

//           <button
//             onClick={handleSubmit}
//             className="mt-2 bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition font-semibold"
//           >
//             Book Test
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BookingModal;



import React, { useState } from "react";
import axios from "axios";

const BookingModal = ({ isOpen, onClose, packageId , packageName }) => {

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
    address: "",
    concern: ""
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {

    if (!formData.name || !formData.phone) {
      alert("Please fill Name and Phone Number");
      return;
    }

    try {

      setLoading(true);

      // =====================================
      // Save in Backend
      // =====================================

      await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/order-enquiry`,
        {
          ...formData,
          package_id: packageId
        }
      );

      // =====================================
      // WhatsApp Redirect
      // =====================================

const message = `Hello Team Aarogyasampada,

I want to book a health package.

Package Name: ${packageName}
Package ID: ${packageId}

Name: ${formData.name}
Age: ${formData.age}
Gender: ${formData.gender}
Phone: ${formData.phone}
Address: ${formData.address}
Concern: ${formData.concern}`;

      const phoneNumber = "918390203070";

      const url = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;

      window.location.href = url;

    } catch (error) {

      console.error(error);

      alert("Something went wrong");

    } finally {

      setLoading(false);
    }
  };

  return (
<div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[9999] p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">

        {/* Header */}
        <div className="flex justify-between items-center p-5 border-b">

          <h2 className="text-xl font-bold text-green-700">
            Book a Test
          </h2>

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>

        </div>

        {/* Form */}
        <div className="p-5 flex flex-col gap-4">

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            className="p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
          />

          <input
            type="number"
            name="age"
            placeholder="Age"
            onChange={handleChange}
            className="p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
          />

          <select
            name="gender"
            onChange={handleChange}
            className="p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
          >
            <option value="">Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
            className="p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
          />

          <textarea
            name="address"
            placeholder="Home Address"
            onChange={handleChange}
            className="p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
          />

          <textarea
            name="concern"
            placeholder="Any Health Concern (Optional)"
            onChange={handleChange}
            className="p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
          />

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="mt-2 bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition font-semibold disabled:opacity-50"
          >
            {loading ? "Please wait..." : "Book Test"}
          </button>

        </div>
      </div>
    </div>
  );
};

export default BookingModal;