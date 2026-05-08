import React from "react";
import { LogOut, Sun } from "lucide-react"; // Optional: Add icons for a pro look

const Navbar = () => {
  const handleLogout = () => {
    localStorage.setItem("isAdmin", "false");
    window.location.href = "/generate_pdf";
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-8 py-4 shadow-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* Brand Logo Section */}
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="bg-yellow-400 p-2 rounded-lg group-hover:rotate-12 transition-transform duration-300">
            <Sun size={24} className="text-white fill-current" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black text-gray-800 tracking-tighter leading-none">
              Bheema
            </span>
            <span className="text-[10px] text-green-700 font-bold uppercase tracking-wider">
              Solar Solutions
            </span>
          </div>
        </div>

        {/* Action Section */}
        <div className="flex items-center gap-6">
          
          
          <div className="h-6 w-[1px] bg-gray-200 hidden md:block"></div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 px-5 py-2 rounded-full text-sm font-bold transition-all duration-200 active:scale-95 border border-red-100"
          >
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;