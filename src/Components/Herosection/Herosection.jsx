import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay } from "swiper/modules";
import "./Herosection.css";

export default function Herosection() {
  return (
    <section className="hero-section">
      <div className="container">
        <Swiper
          modules={[Navigation, Autoplay]}
          navigation
          loop={true}
          spaceBetween={20}
          autoplay={{
            delay: 6000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            0: { slidesPerView: 1 },
            576: { slidesPerView: 1 },
            992: { slidesPerView: 1 },
          }}
        >
          {/* Card 1 */}
          <SwiperSlide>
            <div className="hero-card d-flex align-items-center p-4 shadow">
              <div className="hero-overlay"></div>
              <div className="hero-content">
                <h5 className="text-uppercase">Lifestyle Collection</h5>
                <h1 className="fw-bold">MEN</h1>
                <h3>
                  SALE UP TO <span className="percent">30% OFF</span>
                </h3>
                <p>Get Free Shipping on orders over $99.00</p>
                <button className="btn btn-light fw-bold">SHOP NOW</button>
              </div>
            </div>
          </SwiperSlide>

          {/* Card 2 */}
          <SwiperSlide>
            <div className="hero-card2 d-flex align-items-center p-4 shadow">
              <div className="hero-overlay"></div>
              <div className="hero-content">
                <h5 className="text-uppercase">Lifestyle Collection</h5>
                <h1 className="fw-bold">WOMEN</h1>
                <h3>
                  SALE UP TO <span className="percent">30% OFF</span>
                </h3>
                <p>Get Free Shipping on orders over $99.00</p>
                <button className="btn btn-light fw-bold">SHOP NOW</button>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>



      </div>
    </section>
  );
}
