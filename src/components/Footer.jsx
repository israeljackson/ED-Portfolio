import { FaLinkedinIn, FaTwitter, FaInstagram, FaEnvelope } from "react-icons/fa";

function Footer() {
  return ( 
    <section className="bg-slate-900 pt-12 pb-25 grid grid-cols-3 px-10 gap-1">
      <div>
        <div className="w-14 h-14 flex bg-white rounded-full items-center justify-center text-slate-900 text-xl font-bold font-serif mb-4">ED</div>
        <p className="text-lg text-gray-500 ">Brand Identity Designer helping FMCG & startups look professional and sell more.</p>
      </div>
      <div>
        <h3 className="text-white text-xl mb-3">Quick Links</h3>
        <ul className="text-gray-500 space-y-3 items-center font-medium ">
          <li><a href="#work" className="hover:text-white">Work</a></li>
          <li><a href="#services" className="hover:text-white">Services</a></li>
          <li><a href="#about" className="hover:text-white">About</a></li>
          <li><a href="#contact" className="hover:text-white">Contact</a></li>
        </ul>
      </div>
      <div>
        <h3 className="text-white text-xl mb-3">Connect</h3>
        <div className=" grid grid-cols-1 md:grid-cols-4 space-x-1">
          {/* Instagram */}
          <a href="#" 
          className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 hover:bg-white hover:text-slate-900 transition-colors duration-300">
            <FaInstagram/>
          </a>

          {/* LinkedIn */}
          <a href="#" 
          className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 hover:bg-white hover:text-slate-900 transition-colors duration-300">
            <FaLinkedinIn/>
          </a>

          {/* twitter */}
          <a href="#" 
          className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 hover:bg-white hover:text-slate-900 transition-colors duration-300">
            <FaTwitter/>
          </a>

          {/* Mail */}
          <a href="#" 
          className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 hover:bg-white hover:text-slate-900 transition-colors duration-300">
            <FaEnvelope/>
          </a>
        </div>
      </div>
    </section>
   );
}

export default Footer;