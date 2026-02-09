import React from "react";
import {
  Truck,
  RefreshCcw,
  Lock,
  PhoneCall,
} from "lucide-react";

const values = [
  {
    icon: Truck,
    title: "Free Shipping",
    desc: "Order above $200",
  },
  {
    icon: RefreshCcw,
    title: "Money-back",
    desc: "30 days guarantee",
  },
  {
    icon: Lock,
    title: "Secure Payments",
    desc: "Secured by Stripe",
  },
  {
    icon: PhoneCall,
    title: "24/7 Support",
    desc: "Phone and Email support",
  },
];

const Values = () => {
  return (
    <section className=" mt-16 px-4 sm:px-6 lg:px-20">
      <div className="min-h-50 max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {values.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="bg-[#F5F5F5] p-6 flex flex-col gap-3"
            >
              <Icon size={28} />
              <h4 className="font-medium">{item.title}</h4>
              <p className="text-sm text-gray-600">
                {item.desc}
              </p>
            </div>
          );
        })}

      </div>
    </section>
  );
};

export default Values;
