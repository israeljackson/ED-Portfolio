function Testimonials() {
  return (  
    <section className=" grid grid-cols-2 sm:grid-cols-1 pt-24 pb-30 bg-gray-50">
      <h1 className="text-5xl mb-7 text-center">What Clients Say</h1>
      
      <div className="grid md:grid-cols-2 sm:grid-cols-1 gap-8 px-8">
        <div className="bg-white rounded-2xl p-8 border-gray-200 border shadow-xl">
          <div className="text-6xl text-orange-500 font-serif -top-4 left-6">“</div>
          <p className="text-xl">Emem transformed our brand from generic to premium. Sales increased 45% in the first quarter after launch. Best investment we've made.</p>
          <div className="mt-5 ">
            <p className="text-gray-800">Chidi Okonkwo</p>
            <p className="text-gray-500">Marketing Director, Crispy Delights Nigeria</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 border-gray-200 border shadow-xl">
          <div className="text-6xl text-orange-500 font-serif -top-4 left-6">“</div>
          <p className="text-xl">Working with Teba Creative was seamless. They understood our vision and delivered a brand that helped us secure our seed round.</p>
          <div className="mt-5 ">
            <p className="text-gray-800">Amaka Johnson</p>
            <p className="text-gray-500">CEO, PayFlow Technologies</p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Testimonials;