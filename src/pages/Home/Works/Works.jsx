import delivery from "../../../assets/bookingIcon.png";

const Works = () => {
  const steps = [
    {
      title: "Booking Pick & Drop",
      description:
        "From personal packages to business shipments — we deliver on time, every time.",
    },
    {
      title: "Cash On Delivery",
      description:
        "From personal packages to business shipments — we deliver on time, every time.",
    },
    {
      title: "Delivery Hub",
      description:
        "From personal packages to business shipments — we deliver on time, every time.",
    },
    {
      title: "Booking SME & Corporate",
      description:
        "From personal packages to business shipments — we deliver on time, every time.",
    },
  ];

  return (
    <div>
      <div className="container mx-auto py-24">
        <div className="mb-8">
          <h3 className="text-3xl font-bold text-[#03373D]">How it Works</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div key={index}
            className="bg-white p-8 flex flex-col items-start rounded-3xl shadow-md"
            >
              {/* img */}

              <img src={delivery} alt="delivery" className="w-12 h-12"/>

              {/* title */}
              <h3 className="text-[#03373D] font-semibold text-lg mt-6 mb-4">{step.title}</h3>
              {/* description */}
              <p className="text-[#606060] text-base">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Works;
