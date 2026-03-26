import Modal from "./Modal";
import { XMarkIcon } from "@heroicons/react/16/solid";
import { CalendarIcon, ClockIcon } from "@heroicons/react/24/outline";

function BookCall({onOpen, onClose}) {
  return ( 
    <Modal isOpen={onOpen} onClose={onClose}>
       <button
          onClick={onClose}
          className="absolute top-7 right-12 "
        >
          <XMarkIcon className="h-7 w-7"/>
        </button>

      <div className="w-180 max-h-[90vh] bg-white rounded-2xl p-6 overflow-y-auto">
        <div className="flex justify-center p-4">
          <CalendarIcon className="w-18 h-18 text-orange-700 "/>
        </div>
        <h1 className="font-serif text-4xl text-center">Book a Call</h1>
        <p  className="text-xl text-center text-gray-400 mb-12">Choose a time that works for you</p>

        <div className="m-4">
          <p className="flex items-center gap-2 mb-3 text-xl">
            <ClockIcon className="h-6 w-6 text-gray-500"/>
            30-minute consultation
          </p>

          <div className="grid grid-cols-2 gap-3 p-4 bg-gray-50">
            <div className=" text-lg text-center border border-gray-200 rounded-xl hover:border-orange-400 hover:bg-orange-50 transition-transform duration-200 p-3">9:00 AM</div>
            <div className=" text-lg text-center border border-gray-200 rounded-xl hover:border-orange-400 hover:bg-orange-50 transition-transform duration-200 p-3">10:00 AM</div>
            <div className=" text-lg text-center border border-gray-200 rounded-xl hover:border-orange-400 hover:bg-orange-50 transition-transform duration-200 p-3">11:00 AM</div>
            <div className=" text-lg text-center border border-gray-200 rounded-xl hover:border-orange-400 hover:bg-orange-50 transition-transform duration-200 p-3">1:00 PM</div>
            <div className=" text-lg text-center border border-gray-200 rounded-xl hover:border-orange-400 hover:bg-orange-50 transition-transform duration-200 p-3">2:00 PM</div>
            <div className=" text-lg text-center border border-gray-200 rounded-xl hover:border-orange-400 hover:bg-orange-50 transition-transform duration-200 p-3">3:00 PM</div>
          </div>

          <p className="text-center mt-6">For immediate booking, email: <a href="hello@tebacreative.com" className="text-orange-600">hello@tebacreative.com</a></p>
        </div>
      </div>
    </Modal>
   );
}

export default BookCall;