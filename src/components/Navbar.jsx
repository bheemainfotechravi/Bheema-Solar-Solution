import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Sun, Menu, X, ChevronRight } from "lucide-react"; // Modern Lucide icons

const NAV_ITEMS = [
  { label: "Home", id: "home", route: "/" },
  { label: "About", id: "about", route: "/" },
  { label: "Service", id: "services", route: "/" },
  { label: "Quote", id: "quote", route: "/" },
  { label: "Blogs", route: "/blogs" },
  { label: "Contact", id: "contact", route: "/" },
];

export default function Navbar({ isSticky }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Handle body scroll lock when sidebar is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [menuOpen]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 75;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  const handleNavClick = (e, item) => {
    e.preventDefault();
    if (item.route !== "/") {
      navigate(item.route);
    } else if (location.pathname === "/") {
      scrollToSection(item.id);
    } else {
      navigate("/");
      setTimeout(() => scrollToSection(item.id), 200);
    }
    setMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-all duration-300 ${
        isSticky ? "shadow-md" : ""
      }`}
    >
      <div className="mx-auto flex h-[75px] max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <button
          onClick={(e) => handleNavClick(e, { id: "home", route: "/" })}
          className="flex items-center gap-3"
        >
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="bg-yellow-400 p-2 rounded-lg group-hover:rotate-12 transition-transform duration-300">
              <Sun size={24} className="text-white fill-current" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-xl font-black text-gray-800 tracking-tighter leading-none">
                Bheema
              </span>
              <span className="text-[10px] text-green-700 font-bold uppercase tracking-wider">
                Solar Solutions
              </span>
            </div>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-10">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              onClick={(e) => handleNavClick(e, item)}
              className="text-sm font-bold uppercase tracking-widest text-gray-600 hover:text-orange-500 transition-colors"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Mobile Toggle Button */}
        <button
          className="lg:hidden p-2 text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
          onClick={() => setMenuOpen(true)}
        >
          <Menu size={28} />
        </button>
      </div>

    {/* --- MOBILE SIDEBAR --- */}

{/* Overlay */}
<div
  className={`fixed inset-0 z-[60] bg-black/50 backdrop-blur-[3px] transition-all duration-300 lg:hidden ${
    menuOpen
      ? "opacity-100 visible"
      : "opacity-0 invisible"
  }`}
  onClick={() => setMenuOpen(false)}
/>

{/* Sidebar */}
<aside
  className={`fixed top-0 right-0 z-[70] h-full w-[320px] overflow-hidden bg-white/95 backdrop-blur-xl border-l border-gray-200 shadow-[0_10px_60px_rgba(0,0,0,0.18)] transform transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
    menuOpen ? "translate-x-0" : "translate-x-full"
  }`}
>
  {/* Decorative Gradient */}
  <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-orange-100 pointer-events-none" />

  <div className="relative flex flex-col h-full">
    
    {/* Header */}
    <div className="flex items-center justify-between px-6 h-[78px] border-b border-gray-100 bg-white/70 backdrop-blur-md">
      
      {/* Logo / Brand */}
      <div className="flex items-center gap-3">
       

        <div>
         
         
        </div>
      </div>

      {/* Close Button */}
      <button
        onClick={() => setMenuOpen(false)}
        className="group flex items-center justify-center w-11 h-11 rounded-2xl bg-gray-100 hover:bg-orange-100 transition-all duration-300"
      >
        <X
          size={22}
          className="text-gray-700 group-hover:text-orange-600 transition-colors"
        />
      </button>
    </div>

    {/* Navigation */}
    <nav className="flex-1 px-4 py-6 overflow-y-auto">
      <div className="space-y-2">
        {NAV_ITEMS.map((item, index) => (
          <button
            key={item.label}
            onClick={(e) => handleNavClick(e, item)}
            className="group relative flex items-center justify-between w-full px-5 py-4 rounded-2xl bg-white/80 hover:bg-gradient-to-r hover:from-orange-500 hover:to-orange-600 border border-gray-100 hover:border-orange-500 shadow-sm hover:shadow-xl hover:shadow-orange-100 transition-all duration-300 hover:-translate-y-[2px]"
          >
            {/* Left Content */}
            <div className="flex items-center gap-4">
              
              {/* Number Badge */}
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-orange-100 group-hover:bg-white/20 transition-colors">
                <span className="text-sm font-bold text-orange-600 group-hover:text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Label */}
              <span className="text-[16px] font-bold text-gray-800 group-hover:text-white transition-colors">
                {item.label}
              </span>
            </div>

            {/* Arrow */}
            <ChevronRight
              size={18}
              className="text-gray-400 group-hover:text-white transition-all duration-300 group-hover:translate-x-1"
            />
          </button>
        ))}
      </div>
    </nav>

    {/* Footer */}
    
   
  </div>
</aside>
    </header>
  );
}