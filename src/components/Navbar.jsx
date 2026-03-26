import { useEffect, useState } from "react";

function Navbar() {

  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)

    return() => {
      window.removeEventListener("scroll", handleScroll)
    }
  })

  return ( 
    <nav className={`flex justify-between items-center p-3 px-16 backdrop-opacity-50 fixed w-full top-0 z-50 ${
      scrolled ? "bg-white/60 backdrop-blur-md border-b border-white/20 shadow-sm"
      : "bg-white"
    }`}>
      {/* Logo */}
      <div className="bg-black rounded-full p-3 text-white text-xl font-bold font-serif">ED</div>

      {/* Navlinks */}
      <ul className="flex space-x-6 items-center font-medium ">
        <a href="#work" className="hover:text-orange-500">Work</a>
        <a href="#services" className="hover:text-orange-500">Services</a>
        <a href="#about" className="hover:text-orange-500">About</a>
        <a href="#contact" className="hover:text-orange-500">Contact</a>
        
        <a
          href="#contact"
          className="bg-orange-700 hover:bg-orange-800 text-white px-6 py-3 rounded-lg transition"
        >
          Book a Call
        </a>
      </ul>
    </nav>
   );
}

export default Navbar;