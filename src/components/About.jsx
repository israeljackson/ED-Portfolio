function About() {
  return ( 
    <section id="about" className="grid sm:grid-cols-1 md:grid-cols-2 items-center justify-between gap-8 px-10 py-16">

      {/* LEFT TEXT */}
      <div className=" space-y-2">
        <h1 className="text-5xl mb-4">About Teba Creative</h1>

        <p className="mb-4 text-gray-500 text-lg">
          Founded in 2020, Teba Creative Agency has become one of Nigeria's most trusted names in brand identity design for FMCG companies and startups.
        </p>

        <p className="mb-4 text-gray-500 text-lg">
          With over 100+ successful projects and partnerships with major brands across West Africa, we specialize in creating visual identities that don't just look good—they drive business results.
        </p>

        <p className="mb-4 text-gray-500 text-lg">
          Our approach combines strategic thinking with exceptional design execution, ensuring every brand we work with stands out in their market and connects authentically with their audience.
        </p>

        <p className="font-bold text-lg">Let's make your brand unforgettable.</p>
      </div>

      {/* RIGHT STATS GRID */}
      <div className=" grid grid-cols-2 gap-6">

        <div className="bg-gray-50 p-6 rounded-lg text-center">
          <p className="text-4xl font-bold text-orange-700">100+</p>
          <p className="text-gray-500 text-lg">Projects Complete</p>
        </div>

        <div className="bg-gray-50 p-6 rounded-lg text-center">
          <p className="text-4xl font-bold text-orange-700">50+</p>
          <p className="text-gray-500 text-lg">Happy Clients</p>
        </div>

        <div className="bg-gray-50 p-6 rounded-lg text-center">
          <p className="text-4xl font-bold text-orange-700">4+</p>
          <p className="text-gray-500 text-lg">Years of Experience</p>
        </div>

        <div className="bg-gray-50 p-6 rounded-lg text-center">
          <p className="text-4xl font-bold text-orange-700">5+</p>
          <p className="text-gray-500 text-lg">Industry Awards</p>
        </div>

      </div>

    </section>
  );
}

export default About;