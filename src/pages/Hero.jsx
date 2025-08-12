import { useState, useEffect } from "react";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Carousel data
  const slides = [
    {
      id: 1,
      subtitle: "WELCOME TO TECHMINTLAB",
      title: {
        part1: "Build",
        part2: "your digital",
        part3: "presence with",
        part4: "cutting-edge solutions",
      },
      description:
        "TechMintLab is a premier IT company specializing in mobile apps, website development, and desktop software solutions using modern technologies.",
      button1: "Get Free Consultation",
      button2: "+91-7027944324",
    },
    {
      id: 2,
      subtitle: "CUSTOM SOFTWARE DEVELOPMENT",
      title: {
        part1: "Transform",
        part2: "your ideas",
        part3: "into powerful",
        part4: "software",
      },
      description:
        "We develop premium, scalable software solutions tailored to your business needs using React, Angular, Node.js, Python, and other modern frameworks.",
      button1: "Explore Our Services",
      button2: "+91-7027944324",
    },
    {
      id: 3,
      subtitle: "MOBILE APP DEVELOPMENT",
      title: {
        part1: "Build",
        part2: "amazing apps",
        part3: "for every",
        part4: "platform",
      },
      description:
        "Create stunning mobile applications for iOS and Android with cutting-edge technologies and seamless user experiences.",
      button1: "View Our Apps",
      button2: "+91-7027944324",
    },
    {
      id: 4,
      subtitle: "WEB DESIGN & DEVELOPMENT",
      title: {
        part1: "Design",
        part2: "beautiful websites",
        part3: "that convert",
        part4: "visitors",
      },
      description:
        "We create responsive, modern websites that not only look great but also drive results for your business.",
      button1: "See Our Work",
      button2: "+91-7027944324",
    },
  ];

  // Auto-advance carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [slides.length]);

  // Manual navigation
  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section className="bg-white relative overflow-hidden min-h-screen flex flex-col lg:flex-row">
      {/* Left Content */}
      <div className="w-full lg:w-2/5 relative flex items-center min-h-[60vh] lg:min-h-screen">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/baner-dec-left.png"
            alt="Left decoration background"
            className="h-full object-cover"
          />
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 px-6 sm:px-8 md:px-12 lg:px-20 space-y-4 lg:space-y-6">
          {/* Carousel Content */}
          <div className="relative">
            {slides.map((slide, index) => (
              <div
                key={slide.id}
                className={`transition-all duration-700 ease-in-out ${
                  index === currentSlide
                    ? "opacity-100 transform translate-x-0"
                    : "opacity-0 transform translate-x-8 absolute top-0 left-0"
                }`}
              >
                <p className="text-xs sm:text-sm tracking-widest text-red-400 font-bold mb-4 lg:mb-6">
                  {slide.subtitle}
                </p>
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black leading-tight mb-6 lg:mb-8">
                  <span className="text-gray-900">{slide.title.part1}</span>{" "}
                  <span className="text-blue-600 font-black">
                    {slide.title.part2}
                  </span>{" "}
                  <span className="text-gray-900">{slide.title.part3}</span>{" "}
                  <span className="text-red-500 font-black">
                    {slide.title.part4}
                  </span>
                </h1>
                <p className="text-gray-800 max-w-lg text-sm sm:text-base lg:text-lg leading-relaxed mb-8 lg:mb-10 font-medium">
                  {slide.description}
                </p>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row flex-wrap gap-3 lg:gap-4 mb-6 lg:mb-8">
                  <a
                    href="#"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full font-bold shadow-lg text-sm sm:text-base text-center"
                  >
                    {slide.button1}
                  </a>
                  <a
                    href="tel:+917027944324"
                    className="flex items-center justify-center sm:justify-start gap-2 text-red-500 font-bold text-sm sm:text-base"
                  >
                    <FaPhoneAlt /> {slide.button2}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fixed Slider dots */}
        <div className="absolute bottom-4 sm:bottom-8 left-4 sm:left-8 mb-8 sm:mb-16 lg:left-24 lg:bottom-16 flex items-center gap-4 sm:gap-6 z-20">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`text-sm sm:text-lg font-medium transition-all duration-300 ${
                index === currentSlide
                  ? "text-red-400 "
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Right Image */}
      <div className="w-full lg:w-3/5 relative h-[40vh] lg:h-full">
        <img
          src="/banner-right-image.png"
          alt="Office team"
          className="w-full h-full object-contain"
        />
      </div>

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

export default Hero;
