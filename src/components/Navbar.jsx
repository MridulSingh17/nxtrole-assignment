import React from 'react'

const Navbar = () => {
  return (
 <div className="w-full flex justify-between items-center px-4  shadow-md">
    {/* Logo  */}
     <div className="flex items-center">
     <img src="/nxtrole.png" alt="logo" className="w-28 h-auto object-contain cursor-pointer"/>

 </div>

      {/* Navbar buttons and all*/}
      <div className="flex items-center gap-8">
        <p className="cursor-pointer text-gray-700 hover:text-blue-600">Home</p>
        <p className="cursor-pointer text-gray-700 hover:text-blue-600">About</p>
        <p className="cursor-pointer text-gray-700 hover:text-blue-600">Features</p>
        <p className="cursor-pointer text-gray-700 hover:text-blue-600">Contact</p>
        <button className="bg-blue-900 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition">
          Get Started
        </button>
      </div>
    </div>
  ) 
}

export default Navbar
