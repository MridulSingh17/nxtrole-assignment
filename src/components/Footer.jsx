

const Footer = () => {
  return (
    <footer className="bg-gradient-to-t from-black via-[#0a0a2a] to-black text-gray-300 py-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center px-6">
        <div className="flex space-x-6 mb-4 md:mb-0">
          <img src="/X.png"  alt="Twitter" className="w-6 h-6 opacity-80 hover:opacity-100 hover:scale-110 transition-all duration-300 cursor-pointer"/>
          <img src="/Link.png"  alt="LinkedIn" className="w-6 h-6 opacity-80 hover:opacity-100 hover:scale-110 transition-all duration-300 cursor-pointer"/>
          <img src="/mail.png" alt="mail" className="w-6 h-6 opacity-80 hover:opacity-100 hover:scale-110 transition-all duration-300 cursor-pointer"/>
        </div>
        <p className="text-sm text-gray-400">
          © 2025 <span className="text-blue-400 font-semibold">NxtRole.AI</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
