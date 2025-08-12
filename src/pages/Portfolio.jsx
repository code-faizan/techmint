import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const portfolioItems = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=400&fit=crop",
    title: "SecureBank Mobile",
    description: "Flutter Banking Application",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?w=500&h=400&fit=crop",
    title: "Brand Identity Design",
    description: "Creative Graphic Work",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=500&h=400&fit=crop",
    title: "Business Cards",
    description: "Corporate Branding",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=400&fit=crop",
    title: "Product Showcase",
    description: "Minimalist Furniture Design",
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=400&fit=crop",
    title: "Web Development",
    description: "Modern Web Applications",
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=500&h=400&fit=crop",
    title: "Mobile Apps",
    description: "iOS & Android Development",
  },
  {
    id: 7,
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=400&fit=crop",
    title: "UI/UX Design",
    description: "User Experience Design",
  },
  {
    id: 8,
    image:
      "https://images.unsplash.com/photo-1557838923-2985c318be48?w=500&h=400&fit=crop",
    title: "Digital Marketing",
    description: "Online Marketing Solutions",
  },
];

const Portfolio = () => {
  return (
    <section className="bg-white py-12 relative">
      {/* Heading */}
      <div className="text-center mb-6 sm:mb-10 px-4">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
          <span className="bg-gradient-to-r from-pink-500 via-blue-500 to-purple-500 text-transparent bg-clip-text">
            Our Technology Solutions & Success
          </span>
        </h2>
        <p className="text-red-400 text-base sm:text-lg font-semibold mt-1">
          Stories
        </p>
        <p className="text-gray-300 text-sm sm:text-base font-medium">
          OUR WORK
        </p>
      </div>

      {/* Swiper Carousel */}
      <div className="max-w-7xl mx-auto px-4">
        <Swiper
          modules={[Autoplay, Navigation, Pagination]}
          slidesPerView={4}
          spaceBetween={20}
          loop={true}
          navigation
          pagination={{ clickable: true }}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          speed={800}
          breakpoints={{
            320: { slidesPerView: 1, spaceBetween: 15 },
            480: { slidesPerView: 1, spaceBetween: 20 },
            640: { slidesPerView: 2, spaceBetween: 20 },
            768: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 20 },
            1280: { slidesPerView: 4, spaceBetween: 20 },
          }}
          className="portfolio-swiper"
        >
          {portfolioItems.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="relative overflow-hidden rounded-2xl shadow-lg transition-transform duration-500 hover:scale-105 group">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px] object-cover"
                />
                <div className="absolute bottom-2 right-2 sm:bottom-4 sm:right-4 bg-gradient-to-b from-orange-300 via-red-400 to-red-600 opacity-0 group-hover:opacity-95 transition-all duration-500 ease-in-out flex flex-col items-center justify-center p-2 sm:p-4 text-white text-center rounded-tl-xl sm:rounded-tl-2xl rounded-br-xl sm:rounded-br-2xl shadow-lg max-w-[150px] sm:max-w-[200px] transform translate-y-2 sm:translate-y-4 group-hover:translate-y-0">
                  <h3 className="font-bold text-sm sm:text-lg mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium">
                    {item.description}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Custom CSS for Swiper */}
      <style jsx>{`
        .portfolio-swiper {
          padding-bottom: 60px;
        }

        /* Navigation Buttons - Soft Red Background with White Chevron */
        .swiper-button-prev,
        .swiper-button-next {
          width: 48px !important;
          height: 48px !important;
          background: #f47676ff !important;
          border-radius: 50% !important;
          color: #ffffff !important;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(239, 68, 68, 0.2);
        }

        .swiper-button-prev:hover,
        .swiper-button-next:hover {
          background: #f76363ff !important;
          transform: scale(1.1);
          box-shadow: 0 6px 16px rgba(239, 68, 68, 0.3);
        }

        .swiper-button-prev::after,
        .swiper-button-next::after {
          font-size: 18px !important;
          font-weight: bold !important;
          color: #ffffff !important;
        }

        /* Pagination Dots - Enhanced Styling */
        .swiper-pagination {
          position: relative !important;
          bottom: 0 !important;
          margin-top: 20px;
        }

        .swiper-pagination-bullet {
          width: 12px !important;
          height: 12px !important;
          background: #fecaca !important;
          opacity: 1 !important;
          transition: all 0.3s ease;
          border-radius: 50% !important;
          margin: 0 6px !important;
        }

        .swiper-pagination-bullet-active {
          background: #ef4444 !important;
          transform: scale(1.3);
          box-shadow: 0 2px 8px rgba(239, 68, 68, 0.4);
        }

        .swiper-pagination-bullet:hover {
          background: #fca5a5 !important;
          transform: scale(1.1);
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
          .swiper-button-prev,
          .swiper-button-next {
            width: 40px !important;
            height: 40px !important;
          }
        }

        @media (max-width: 768px) {
          .swiper-button-prev,
          .swiper-button-next {
            display: none !important;
          }
        }

        @media (max-width: 640px) {
          .portfolio-swiper {
            padding-bottom: 40px;
          }

          .swiper-pagination-bullet {
            width: 8px !important;
            height: 8px !important;
            margin: 0 4px !important;
          }
        }
      `}</style>

      {/* Floating WhatsApp & Phone */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 flex flex-col gap-2 sm:gap-3 z-50">
        <a
          href="https://wa.me/917027944324"
          className="bg-green-500 p-2 sm:p-3 rounded-full text-white shadow-lg hover:bg-green-600 transition-colors"
        >
          <FaWhatsapp className="text-sm sm:text-base" />
        </a>
        <a
          href="tel:+917027944324"
          className="bg-green-700 p-2 sm:p-3 rounded-full text-white shadow-lg hover:bg-green-800 transition-colors"
        >
          <FaPhoneAlt className="text-sm sm:text-base" />
        </a>
      </div>
    </section>
  );
};

export default Portfolio;
