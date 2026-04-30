import ServicesCard from "./ServicesCard";
import { RocketLaunchIcon, SparklesIcon, TrophyIcon } from "@heroicons/react/24/outline";



function Services() {
  const services = [{
    id:1, 
    title:"Starter",
    icon: SparklesIcon,
    features:[
      "Logo design (3 concepts)",
      "Business card design",
      "Basic brand guidelines",
      "2 revision rounds"
    ]
  },{
    id:2, 
    title:"Growth",
    icon: RocketLaunchIcon,
    isPopular: true,
    features:[
      "Complete brand identity",
      "Logo suite and variations",
      "Business stationery set",
      "Social media templates",
      "Comprehensive brand guide",
      "4 revision rounds"
    ]
  },{
    id:3, 
    title:"Premium",
    icon: TrophyIcon,
    features:[
      "Full brand strategy",
      "Complete identity system",
      "Packsging design",
      "Marketing collateral",
      "Website design concepts",
      "Brand workshop included",
      "Unlimited revisions"
    ]
  }]
  return ( 
    <section id="services" className="bg-gray-50 pt-24 pb-30">
      <h1 className="text-5xl mb-2 text-center">Services</h1>
      <p className="text-gray-500 text-lg text-center mb-16">Choose the package that fits your needs</p>

      <div className=" grid sm:grid-cols-1 md:grid-cols-3 gap-8 mx-16">
        {services.map(service => (
          <ServicesCard 
           key={service.id}
           title={service.title}
           icon={service.icon}
           features={service.features}
           isPopular={services.isPopular}
          />
        ))}
      </div>
    </section>
   );
}

export default Services;