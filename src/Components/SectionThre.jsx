import { useEffect } from "react";
import { NavLink } from "react-router-dom";

function SectionThree() {
  useEffect(() => {
    const cards = document.querySelectorAll(".project-card");
    if (!cards.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("project-visible");
            observer.unobserve(entry.target); // reveal once
          }
        });
      },
      { threshold: 0.15 }
    );

    cards.forEach((card, i) => {
      card.style.transitionDelay = `${i * 100}ms`; // stagger
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div>
      <div className="mb-72 mt-16 px-4">
        {/* Title */}
        <div className="flex justify-between px-10">
        <NavLink to= "/"><p>read</p></NavLink>
        <NavLink to= "/Click" ><p className="text-2xl">Click</p></NavLink>
        </div>
        <h1 className="text-2xl md:text-4xl text-center font-semibold pb-1">
          Our Recent Completed Projects
        </h1>
        <p className="text-center text-sm md:text-base">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor
        </p>

        {/* Grid for projects */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {/* Project Card */}
          <div className="relative project-card opacity-0 translate-y-6 scale-95 transition-all duration-700">
            <img
              className="w-full h-auto object-cover"
              src="https://themewagon.github.io/ronin/img/projects/projects-1.jpg"
              alt=""
            />
            <h1 className="absolute bottom-12 left-6 text-xl md:text-2xl font-semibold">
              3D Helmet Design
            </h1>
            <p className="absolute bottom-4 left-6 text-gray-500 text-[14px]">Client Project</p>
          </div>

          <div className="relative project-card opacity-0 translate-y-6 scale-95 transition-all duration-700">
            <img
              className="w-full h-auto object-cover"
              src="https://themewagon.github.io/ronin/img/projects/projects-2.jpg"
              alt=""
            />
            <h1 className="absolute bottom-12 left-6 text-xl md:text-2xl font-semibold">
              3D Helmet Design
            </h1>
            <p className="absolute bottom-4 left-6 text-gray-500 text-[14px]">Client Project</p>
          </div>

          <div className="relative project-card opacity-0 translate-y-6 scale-95 transition-all duration-700">
            <img
              className="w-full h-auto object-cover"
              src="https://themewagon.github.io/ronin/img/projects/projects-3.jpg"
              alt=""
            />
            <h1 className="absolute bottom-12 left-6 text-xl md:text-2xl font-semibold">
              3D Helmet Design
            </h1>
            <p className="absolute bottom-4 left-6 text-gray-500 text-[14px]">Client Project</p>
          </div>

          <div className="relative project-card opacity-0 translate-y-6 scale-95 transition-all duration-700">
            <img
              className="w-full h-auto object-cover"
              src="https://themewagon.github.io/ronin/img/projects/projects-4.jpg"
              alt=""
            />
            <h1 className="absolute bottom-12 left-6 text-xl md:text-2xl font-semibold">
              3D Helmet Design
            </h1>
            <p className="absolute bottom-4 left-6 text-gray-500 text-[14px]">Client Project</p>
          </div>

          <div className="relative project-card opacity-0 translate-y-6 scale-95 transition-all duration-700">
            <img
              className="w-full h-auto object-cover"
              src="https://themewagon.github.io/ronin/img/projects/projects-5.jpg"
              alt=""
            />
            <h1 className="absolute bottom-12 left-6 text-xl md:text-2xl font-semibold">
              3D Helmet Design
            </h1>
            <p className="absolute bottom-4 left-6 text-gray-500 text-[14px]">Client Project</p>
          </div>

          <div className="relative project-card opacity-0 translate-y-6 scale-95 transition-all duration-700">
            <img
              className="w-full h-auto object-cover"
              src="https://themewagon.github.io/ronin/img/projects/projects-6.jpg"
              alt=""
            />
            <h1 className="absolute bottom-12 left-6 text-xl md:text-2xl font-semibold">
              3D Helmet Design
            </h1>
            <p className="absolute bottom-4 left-6 text-gray-500 text-[14px]">Client Project</p>
          </div>
        </div>
      </div>

      {/* Small inline style for visible state (move to global CSS if you prefer) */}
      <style>{`
        .project-visible {
          opacity: 1 !important;
          transform: translateY(0) scale(1) !important;
        }
      `}</style>
    </div>
  );
}

export default SectionThree;
