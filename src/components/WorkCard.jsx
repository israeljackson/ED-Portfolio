function WorkCard({ work, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl cursor-pointer transition-transform hover:-translate-y-2.5 shadow-xl"
    >
      <div className=" rounded-xl overflow-hidden">
        <img
        src={work.beforeImg}
        alt={work.title}
        className="object-cover w-full h-56 rounded-t-xl transition-transform duration-300 hover:scale-110"
      />
      </div>
      

      <div className="p-4 space-y-3">
        <h1 className="text-2xl">{work.title}</h1>
        <p className="text-md text-gray-400">{work.description}</p>
      </div>
    </div>
  );
}

export default WorkCard;