import { CheckIcon } from "@heroicons/react/16/solid";


function ServicesCard({title, icon : Icon, features, isPopular}) {
  return ( 
    <>
      <div className="bg-white rounded-xl shadow-xl p-6 transition-transform hover:-translate-y-1 ">

        {isPopular && (
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-orange-700 text-white text-xs font-bold px-4 py-1 rounded-full">
            Most Popular
          </span>
        )}

        <div className="flex items-center gap-3 mb-4">
          {Icon && <Icon className="h-8 w-8 text-orange-700"/>}
          <h3 className="text-3xl">{title}</h3>
        </div>
        

        <ul>
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2 space-y-6">
              <CheckIcon className="h-6 w-6 text-orange-700" />
              <span className="text-lg">{feature}</span>
            </li>
          ))}
        </ul>

      </div>
    </>
   );
}

export default ServicesCard;