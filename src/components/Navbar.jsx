import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  });

  const links = [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav className={`fixed w-full top-0 z-50 transition-all ${
      scrolled
        ? "bg-white/60 backdrop-blur-md border-b border-white/20 shadow-sm"
        : "bg-white/80 backdrop-blur-md"
    }`}>
      {/* Main bar */}
      <div className="flex justify-between items-center p-3 px-6 md:px-16">
        {/* Logo */}
        <div className="bg-black rounded-full p-3 text-white text-xl font-bold font-serif">ED</div>

        {/* Desktop links */}
        <ul className="hidden md:flex space-x-6 items-center font-medium">
          {links.map(link => (
            <a key={link.label} href={link.href} className="hover:text-orange-500">
              {link.label}
            </a>
          ))}
          
            <a href="#contact"
            className="bg-orange-700 hover:bg-orange-800 text-white px-6 py-3 rounded-lg transition"
          >
            Book a Call
          </a>
        </ul>

        {/* Hamburger — mobile only */}
        <button
          className="md:hidden text-gray-800"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 pb-6 flex flex-col space-y-4 font-medium">
          {links.map(link => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-orange-500 text-lg"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-orange-700 hover:bg-orange-800 text-white px-6 py-3 rounded-lg transition text-center"
            onClick={() => setMenuOpen(false)}
          >
            Book a Call
          </a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;