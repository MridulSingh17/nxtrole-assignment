import React from "react";

const Contact = () => {
  return (
    <div className="bg-gradient-to-b from-blue-900 to-black text-white py-20 px-6">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-300">
          Get in Touch
        </h2>
        <p className="text-white text-base"> 
          Drop us a message — we'd love to hear from you.
        </p>
      </div>

      {/* Form */}
      <form className="max-w-3xl mx-auto bg-blue-50 p-10 rounded-3xl shadow-sm border border-blue-100">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-4 rounded-xl border border-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-700 text-gray-800 placeholder-gray-400"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-4 rounded-xl border border-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-700 text-gray-800 placeholder-gray-400"
          />
        </div>
        <textarea
          placeholder="Your Message"
          rows="5"
          className="w-full p-4 rounded-xl border border-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-700 text-gray-800 placeholder-gray-400 mb-6"
        ></textarea>
        <button
          type="submit"
          className="w-full bg-blue-700 text-white font-semibold py-3 rounded-xl hover:bg-blue-800 transition-colors duration-300"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;
