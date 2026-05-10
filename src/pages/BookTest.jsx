import React, { useState } from "react";

const BookTest = () => {

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
    address: "",
    concern: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {

    if (!formData.name || !formData.phone) {
      alert("Please fill Name and Phone Number");
      return;
    }

    const message = `Hello Aarogyasampada,
I want to book a test.

Name: ${formData.name}
Age: ${formData.age}
Gender: ${formData.gender}
Phone: ${formData.phone}
Address: ${formData.address}
Concern: ${formData.concern}`;

    const phoneNumber = "918390203070";

    const url = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;

    window.location.href = url;
  };

  return (
    <div className="min-h-screen py-10 px-6 bg-gradient-to-br from-[#EAFBE3] via-[#CFF0B5] to-[#A8DB8F]">

      {/* Heading */}
      <h1 className="text-4xl font-bold text-green-700 text-center mb-10">
        Book a Test Now
      </h1>

      {/* FORM CARD */}
      <div className="max-w-2xl mx-auto bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-green-100">

        <form className="flex flex-col gap-4">

          {/* Name */}
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            className="p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
          />

          {/* Age */}
          <input
            type="number"
            name="age"
            placeholder="Age"
            onChange={handleChange}
            className="p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
          />

          {/* Gender */}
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

          {/* Phone */}
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
            className="p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
          />

          {/* Address */}
          <textarea
            name="address"
            placeholder="Home Address"
            onChange={handleChange}
            className="p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
          ></textarea>

          {/* Concern */}
          <textarea
            name="concern"
            placeholder="Any Health Concern (Optional)"
            onChange={handleChange}
            className="p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-400 outline-none"
          ></textarea>

        </form>

        {/* BUTTON */}
        <button
          onClick={handleSubmit}
          className="mt-6 w-full bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition shadow-md hover:scale-[1.02] font-semibold text-lg"
        >
          Book Test
        </button>

      </div>

    </div>
  );
};

export default BookTest;