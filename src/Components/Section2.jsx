
import { NavLink } from "react-router-dom";
import { useEffect } from "react";

function SectionTwo() {
  useEffect(() => {
    const cards = document.querySelectorAll(".service-card");
    if (!cards.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // add visible class when in view
            entry.target.classList.add("service-visible");
            observer.unobserve(entry.target); // reveal once
          }
        });
      },
      { threshold: 0.15 }
    );

    // add staggered delay and observe
    cards.forEach((card, i) => {
      card.style.transitionDelay = `${i * 100}ms`; // stagger: 0ms,100ms,200ms...
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div>
      <div className="mt-28 mb-10 bg-slate-900 ml-0 px-4 py-8">
        {/* Top text */}
        <div className="flex flex-col md:flex-row justify-between md:px-16 text-white pt-5 gap-4">
          <p className="border-b-2 w-fit">Lorem, ipsum.</p>
          <NavLink to="/ViewAll"><p className="border-b-2 w-fit">View All</p></NavLink>
        </div>

        {/* Title */}
        <h1 className="text-center text-white pt-8 text-3xl md:text-5xl font-semibold">
          Our Service
        </h1>

        {/* First Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-10 md:px-10">
          <div className="text-white space-y-6 hover:text-red-500 service-card opacity-0 translate-y-6 transition-all duration-700">
            <img
              className="mx-auto"
              src="http://www.themestarz.net/html/selfer/assets/img/icon-brushes.png"
              alt=""
            />
            <h1 className="text-2xl text-center sm:text-left">Web Design</h1>
            <p className="text-sm md:text-base">
              "Web design is the process of creating the visual layout, structure,
              and overall look of a website. It combines creativity and technical
              skills to design user-friendly, attractive, and functional websites
              that work across all devices."
            </p>
            <p className="text-red-500 border-b-2 w-20 text-[15px]">Read More</p>
          </div>

          <div className="text-white space-y-6 hover:text-red-500 service-card opacity-0 translate-y-6 transition-all duration-700">
            <img
              className="mx-auto"
              src="http://www.themestarz.net/html/selfer/assets/img/icon-camera.png"
              alt=""
            />
            <h1 className="text-2xl text-center sm:text-left">Photography</h1>
            <p className="text-sm md:text-base">
              "Web design is the process of creating the visual layout, structure,
              and overall look of a website. It combines creativity and technical
              skills to design user-friendly, attractive, and functional websites
              that work across all devices."
            </p>
            <p className="text-red-500 border-b-2 w-20 text-[15px]">Read More</p>
          </div>

          <div className="text-white space-y-6 hover:text-red-500 service-card opacity-0 translate-y-6 transition-all duration-700">
            <img
              className="mx-auto"
              src="http://www.themestarz.net/html/selfer/assets/img/icon-video.png"
              alt=""
            />
            <h1 className="text-2xl text-center sm:text-left">Video Editing</h1>
            <p className="text-sm md:text-base">
              "Web design is the process of creating the visual layout, structure,
              and overall look of a website. It combines creativity and technical
              skills to design user-friendly, attractive, and functional websites
              that work across all devices."
            </p>
            <p className="text-red-500 border-b-2 w-20 text-[15px]">Read More</p>
          </div>
        </div>

        {/* Second Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-10 md:px-10">
          <div className="text-white space-y-6 hover:text-red-500 service-card opacity-0 translate-y-6 transition-all duration-700">
            <img
              className="mx-auto"
              src="http://www.themestarz.net/html/selfer/assets/img/icon-pencil.png"
              alt=""
            />
            <h1 className="text-2xl text-center sm:text-left">Copy Writing</h1>
            <p className="text-sm md:text-base">
              "Web design is the process of creating the visual layout, structure,
              and overall look of a website. It combines creativity and technical
              skills to design user-friendly, attractive, and functional websites
              that work across all devices."
            </p>
            <p className="text-red-500 border-b-2 w-20 text-[15px]">Read More</p>
          </div>

          <div className="text-white space-y-6 hover:text-red-500 service-card opacity-0 translate-y-6 transition-all duration-700">
            <img
              className="mx-auto"
              src="http://www.themestarz.net/html/selfer/assets/img/icon-lcd.png"
              alt=""
            />
            <h1 className="text-2xl text-center sm:text-left">Coding</h1>
            <p className="text-sm md:text-base">
              "Web design is the process of creating the visual layout, structure,
              and overall look of a website. It combines creativity and technical
              skills to design user-friendly, attractive, and functional websites
              that work across all devices."
            </p>
            <p className="text-red-500 border-b-2 w-20 text-[15px]">Read More</p>
          </div>

          <div className="text-white space-y-6 hover:text-red-500 service-card opacity-0 translate-y-6 transition-all duration-700">
            <img
              className="mx-auto"
              src="http://www.themestarz.net/html/selfer/assets/img/icon-phone.png"
              alt=""
            />
            <h1 className="text-2xl text-center sm:text-left">App Developing</h1>
            <p className="text-sm md:text-base">
              "Web design is the process of creating the visual layout, structure,
              and overall look of a website. It combines creativity and technical
              skills to design user-friendly, attractive, and functional websites
              that work across all devices."
            </p>
            <p className="text-red-500 border-b-2 w-20 text-[15px]">Read More</p>
          </div>
        </div>
      </div>

      {/* Small style block for the visible state (you can keep this or move to global css) */}
      <style>{`
        .service-visible {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </div>
  );
}

export default SectionTwo;

