
import { useEffect, useRef, useState } from "react";
// import imageOne from "./image/6ad57f2a-9165-4c85-97a5-636f02397a5c_removalai_preview.png"
import image from "./6ad57f2a-9165-4c85-97a5-636f02397a5c_removalai_preview.png"

function SectionOne(){
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.unobserve(el); // reveal once
          }
        });
      },
      { threshold: 0.15 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="flex flex-col-reverse md:flex-row items-start md:items-center mt-8 md:mt-12 ml-4 md:ml-10 mr-4 md:mr-0"
    >
      <div
        className={`left mt-4 md:mt-2 md:ml-10 w-full md:w-[52%] transition-all duration-700 ease-out
          ${visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-6"}`}
      >
          <h2 className="pl-0 md:pl-3 pt-2 md:pt-4 text-xl md:text-2xl text-blue-500">HELLO 👋 </h2>
          <h1 className="text-xl md:text-2xl text-black pt-3 md:pt-4 font-semibold">I'M Eng Muscab Hassan</h1>
          <p className="text-gray-400 pt-4 md:pt-5 text-sm md:text-base leading-relaxed md:leading-7">
            I am a Full-Stack Developer with a long journey behind my skills. What I know today didn’t come overnight — it came from sleepless nights, endless bugs, trial and error, and a deep passion for coding. I’ve built myself from the ground up, learning both front-end and back-end development with real determination. From designing responsive interfaces using HTML, CSS, JavaScript, and Tailwind, to building dynamic, powerful systems with PHP, MySQL, and modern frameworks — I can handle every layer of the web development stack. I understand the full picture: UI/UX design, databases, APIs, server-side logic, and client-side interaction. I’m not just a developer — I’m a problem solver, a learner, and someone who writes every line of code with purpose. My journey is still ongoing, and I’m just getting started. If you're reading this, know that I’m ready to take on any challenge and bring value to any team or project I work on.
          </p>

          <div className="flex gap-4 mt-4">
            <button className="px-5 py-2 rounded-lg text-white bg-red-500 text-sm md:text-base">See Work</button>
            <button className="px-5 py-2 rounded-lg text-white bg-red-500 text-sm md:text-base">Chat me</button>
          </div>
      </div>

      <div
        className={`right w-full md:w-auto flex justify-center md:justify-start transition-all duration-900 ease-out
          ${visible ? "opacity-100 translate-y-0 md:translate-x-0" : "opacity-0 translate-y-6 md:-translate-x-6"}`}
      >
          <img
            className="w-11/12 md:w-[93%] max-w-[520px] md:max-w-[600px] mt-0 md:-mt-28 md:ml-10 rounded-md shadow-sm object-cover transform-gpu"
            src={image}
            alt="Portrait of Muscab Hassan"
          />
      </div>
    </div>
  )
}
export default SectionOne

