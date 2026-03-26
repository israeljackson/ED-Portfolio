import { SparklesIcon, CubeIcon, BoltIcon, LightBulbIcon } from "@heroicons/react/24/outline";

function Process() {
  const steps = [{
    id:1,
    icon: LightBulbIcon,
    title: "Research",
    details:"Deep dive into your market, competitors, and audience"
  },{
    id:2,
    icon: SparklesIcon,
    title: "Concept",
    details:"Develop creative concepts aligned with your vision"
  },{
    id:3,
    icon: BoltIcon,
    title: "Execute",
    details:"Refine designs and create final deliverables"
  },{
    id:4,
    icon: CubeIcon,
    title: "Handoff",
    details:"Complete brand guidelines and asset delivery"
  }]
  return ( 
    <section className="pt-24 pb-30">
      <h1 className="text-5xl mb-2 text-center">How We Work</h1>
      <p className="text-gray-500 text-lg text-center mb-16">A proven process that delivers exceptional results</p>

      <div className=" items-center grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 px-8">
        {steps.map(step => (
          <div key={step.id} className="flex flex-col items-center text-center gap-3">
            <div className="w-14 h-14 flex items-center justify-center rounded-full bg-orange-700 text-white text-xl font-bold">{step.id}</div>
            <step.icon className="h-7 w-7 text-orange-700"/>
            <h2 className="text-xl text-center font-medium">{step.title}</h2>
            <p>{step.details}</p>
          </div>
          
        ))}
      </div>

    </section>
   );
}

export default Process;