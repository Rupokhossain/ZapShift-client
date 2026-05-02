import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from "react-responsive-carousel";

import bannerImg1 from "../../../assets/banner/banner1.png";
import bannerImg2 from "../../../assets/banner/banner2.png";
import bannerImg3 from "../../../assets/banner/banner3.png";
import { FiArrowUpRight } from "react-icons/fi";

const Banner = () => {
  return (
    <div className="pt-8 relative">
      <Carousel
        // autoPlay={true}
        infiniteLoop={true}
        showArrows={false}
        showThumbs={false}
        showStatus={false}
      >
        <div>
          <img src={bannerImg1} />

          <div className="flex items-center pt-2 absolute bottom-26 left-22">
            <div className="bg-[#CAEB66] py-3 px-8 rounded-full">
              <p className="text-lg font-bold text-[#1F1F1F]">
                Track Your Parcel
              </p>
            </div>

            <div className="bg-[#1F1F1F] w-11 h-11 flex items-center justify-center rounded-full mr-4">
              <FiArrowUpRight className="text-[#CAEB66] text-2xl" />
            </div>

            <div className="border border-[#DADADA] py-3 px-7 rounded-xl">
              <p className="text-[#1F1F1F] font-bold text-lg">Be A Rider</p>
            </div>
          </div>
        </div>
        <div>
          <img src={bannerImg2} />
        </div>
        <div>
          <img src={bannerImg3} />
        </div>
      </Carousel>
    </div>
  );
};

export default Banner;
