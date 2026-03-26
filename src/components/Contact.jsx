import { useState } from "react";
import BookCall from "./BookCallModal";
function Contact() {

   const [isModalOpen, setIsModalOpen] = useState(false)
  
    const handleBookButtonClick =() =>{
      setIsModalOpen(true)
     }

  return (
    <section id="contact" className=" grid md:grid-cols-2 sm:grid-cols-1 pt-24 pb-24 bg-gray-50 gap-12 items-start justify-between px-10">
      {/* Left Side */}
      <div className=" space-y-6">
        <h1 className="text-5xl font-bold text-left">Let's Work Together</h1>
        <p className="text-lg text-gray-600 text-left max-w-lg">
          Ready to elevate your brand? Get in touch and let's discuss your project.
        </p>

        <div className="space-y-4 mt-8">
          <div>
            <p className="text-orange-700 font-bold text-xl">Email</p>
            <p className="text-xl text-gray-800">hello@tebacreative.com</p>
          </div>
          <div>
            <p className="text-orange-700 font-bold text-xl">Phone</p>
            <p className="text-xl text-gray-800">+234 801 234 5678</p>
          </div>
        </div>

        {/* Book a Call Button */}
        <button onClick={handleBookButtonClick} className="mt-6 bg-orange-700 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-md text-lg transition">
          Book a Call
        </button>
      </div>

      {/* Right Side - Form */}
      <div className=" bg-white rounded-lg p-8 shadow-md">
        <h2 className="text-3xl font-bold mb-6">Send a Message</h2>
        <form className="space-y-6">
          <div>
            <label className="block font-bold text-gray-700 text-lg mb-1">Name</label>
            <input
              type="text"
              className="w-full border-0 border-b-2 border-gray-300 focus:border-orange-600 outline-none py-2 bg-transparent"
            />
          </div>
          <div>
            <label className="block font-bold text-gray-700 text-lg mb-1">Email</label>
            <input
              type="email"
              className="w-full border-0 border-b-2 border-gray-300 focus:border-orange-600 outline-none py-2 bg-transparent"
            />
          </div>
          <div>
            <label className="block font-bold text-gray-700 text-lg mb-1">Company</label>
            <input
              type="text"
              className="w-full border-0 border-b-2 border-gray-300 focus:border-orange-600 outline-none py-2 bg-transparent"
            />
          </div>
          <div>
            <label className="block font-bold text-gray-700 text-lg mb-1">Message</label>
            <textarea
              rows="4"
              className="w-full border-0 border-b-2 border-gray-300 focus:border-orange-600 outline-none py-2 bg-transparent resize-none"
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full bg-orange-700 hover:bg-orange-600 text-white font-semibold py-3 rounded-md text-lg transition"
          >
            Send Message
          </button>
        </form>
      </div>

      <BookCall 
      onOpen={isModalOpen}
      onClose={()=>setIsModalOpen(false)}
      />
    </section>
  );
}

export default Contact;