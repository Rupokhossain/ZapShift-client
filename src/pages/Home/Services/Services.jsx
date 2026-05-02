import serviceImg from "../../../assets/service.png";
const Services = () => {
  const services = [
    {
      title: "Express  & Standard Delivery",
      description:
        "We deliver parcels within 24–72 hours in Dhaka, Chittagong, Sylhet, Khulna, and Rajshahi. Express delivery available in Dhaka within 4–6 hours from pick-up to drop-off.",
    },
    {
      title: "Nationwide Delivery",
      description:
        "We deliver parcels nationwide with home delivery in every district, ensuring your products reach customers within 48–72 hours.   ",
    },
    {
      title: "Fulfillment Solution",
      description:
        "We also offer customized service with inventory management support, online order processing, packaging, and after sales support.",
    },

    {
      title: "Cash on Home Delivery",
      description:
        "100% cash on delivery anywhere in Bangladesh with guaranteed safety of your product.",
    },
    {
      title: "Corporate Service / Contract In Logistics",
      description:
        "Customized corporate services which includes warehouse and inventory management support.",
    },
    {
      title: "Parcel Return",
      description:
        "Through our reverse logistics facility we allow end customers to return or exchange their products with online business merchants.",
    },
  ];

  return (
    <div className="bg-[#03373D] text-white md:p-24 p-8 rounded-4xl">
      <div>
        {/* top section */}
        <div className="flex flex-col items-center">
          <h2 className="md:text-[40px] text-3xl font-bold mb-2 md:mb-0 ">Our Services</h2>
          <p className="text-[#DADADA] text-sm md:text-base md:w-3xl md:leading-relaxed text-center">
            Enjoy fast, reliable parcel delivery with real-time tracking and
            zero hassle. From personal packages to business shipments — we
            deliver on time, every time.
          </p>
        </div>

        {/* service cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {services.map((service, index) => (
            <div key={index}>
              <div className="bg-white text-black py-8 px-8 flex flex-col items-center text-center rounded-3xl w-full h-[450px] lg:h-[350px] cursor-pointer hover:bg-[#CAEB66] transition duration-300 hover:shadow-md ">
                <div className="bg-[#efeffc]/60 p-6 flex items-center justify-center rounded-full">
                  <img src={serviceImg} alt="" className="w-10 h-10" />
                </div>
                <h3 className="text-[#03373D] text-xl font-semibold my-4 px-1.5">
                  {service.title}
                </h3>
                <p className="text-[#666]">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
