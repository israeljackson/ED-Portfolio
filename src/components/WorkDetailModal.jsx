function WorkDetailModal({ project, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">

      <div className="bg-white max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-xl p-8 relative">

        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-xl"
        >
          ✕
        </button>

        <p className="text-sm text-gray-500">{project.client}</p>
        <h2 className="text-3xl font-bold mb-4">{project.title}</h2>
        <p className="mb-6">{project.description}</p>

        <h3 className="font-semibold mt-6">Challenge</h3>
        <p>{project.challenge}</p>

        <h3 className="font-semibold mt-6">Solution</h3>
        <p>{project.solution}</p>

        <h3 className="font-semibold mt-6">Results</h3>
        <p>{project.results}</p>

        <div className="grid md:grid-cols-2 gap-8 mt-4">
          <div>
          <p className="text-sm text-gray-500 mb-3">Before</p>
          <div className="rounded-xl overflow-hidden shadow-md">
            <img
              src={project.beforeImg}
              alt={`${project.title} before`}
              className="w-full h-64 object-cover"
            />
          </div>
        </div>

        <div>
          <p className="text-sm text-gray-500 mb-3">After</p>
          <div className="rounded-xl overflow-hidden shadow-md">
            <img
              src={project.afterImg}
              alt={`${project.title} after`}
              className="w-full h-64 object-cover"
            />
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}

export default WorkDetailModal;