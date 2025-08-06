
import Footer from "../Components/Footer";
import Header from "../Components/Header";
import Imag from "./6ad57f2a-9165-4c85-97a5-636f02397a5c_removalai_preview.png" // ✅ bedel path-kan haddii sawirka uu meel kale yaallo

function About() {
  return (
    <div>
      <Header />
      

      {/* About Section */}
      <section className="bg-white py-16 px-6 md:px-12">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          
          {/* LEFT: Text */}
          <div>
            <h2 className="text-sm text-teal-500 font-semibold uppercase mb-2">About</h2>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Eng Muscab Hassan
            </h1>

            <p className="text-gray-700 leading-relaxed mb-4">
              I’m <span className="font-semibold">Eng Muscab Hassan</span>, a passionate developer
              specializing in <span className="font-semibold">React</span>. I build clean,
              responsive interfaces and interactive web apps using modern tools and best practices.
              My work focuses on performance, maintainable code, and excellent user experience.
            </p>

            <p className="text-gray-600 leading-relaxed mb-6">
              I handle front-end development with React, Tailwind CSS, and modern JavaScript.
              I can also integrate back-end services and APIs to deliver full, production-ready features.
            </p>

            {/* Quick facts */}
            <div className="flex flex-wrap gap-4 mb-6">
              <div className="bg-gray-50 border rounded-lg px-4 py-3">
                <p className="text-sm text-gray-500">Role</p>
                <p className="font-semibold">React Developer</p>
              </div>
              <div className="bg-gray-50 border rounded-lg px-4 py-3">
                <p className="text-sm text-gray-500">Expertise</p>
                <p className="font-semibold">Frontend · UI · UX</p>
              </div>
              <div className="bg-gray-50 border rounded-lg px-4 py-3">
                <p className="text-sm text-gray-500">Availability</p>
                <p className="font-semibold">Open to projects</p>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 flex-wrap">
              <a
                href="#contact"
                className="inline-block bg-teal-600 hover:bg-teal-700 text-white px-5 py-2 rounded shadow"
              >
                Hire Me
              </a>
              <a
                href="#projects"
                className="inline-block border border-teal-600 text-teal-600 px-5 py-2 rounded hover:bg-teal-50"
              >
                View Projects
              </a>
            </div>
          </div>

          {/* RIGHT: Image & skills */}
          <div className="flex flex-col items-center md:items-end gap-6">
            <div className="w-56 h-56 md:w-64 md:h-64 bg-gray-100 rounded-xl overflow-hidden shadow-lg">
              <img
                src={Imag}
                alt="Eng Muscab Hassan"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="w-full md:w-72 bg-gray-50 border rounded-lg p-4">
              <h3 className="text-sm text-gray-500 mb-3 font-semibold">Key Skills</h3>
              <ul className="grid grid-cols-2 gap-2 text-gray-700">
                <li className="text-sm">React</li>
                <li className="text-sm">JavaScript (ES6+)</li>
                <li className="text-sm">Tailwind CSS</li>
                <li className="text-sm">HTML & CSS</li>
                <li className="text-sm">API Integration</li>
                <li className="text-sm">Responsive Design</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer/>
    </div>
  );
}

export default About;
