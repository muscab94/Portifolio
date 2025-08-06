
function Footer() {
  return <>
    <footer className="bg-gray-900 text-white py-10 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        
        {/* Links */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Quick Links</h2>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-gray-400">Home</a></li>
            <li><a href="#" className="hover:text-gray-400">About</a></li>
            <li><a href="#" className="hover:text-gray-400">Contact</a></li>
          </ul>
        </div>

        {/* Form */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Subscribe</h2>
          <form className="flex flex-col space-y-3">
            <input
              type="text"
              placeholder="Enter your name"
              className="px-3 py-2 rounded text-black w-full"
            />
            <button
              type="submit"
              className="bg-teal-500 hover:bg-teal-600 text-white px-3 py-2 rounded"
            >
              Submit
            </button>
          </form>
        </div>

        {/* About */}
        <div>
          <h2 className="text-lg font-semibold mb-4">About Me</h2>
          <p className="text-gray-400 text-sm sm:text-base">
            This website is built by{" "}
            <span className="text-teal-400 font-semibold">Muscab Hassan</span>.  
            Passionate about web development and creative design.
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="text-center text-gray-500 text-sm mt-8 border-t border-gray-700 pt-4">
        &copy; 2025 Muscab Hassan. All rights reserved.
      </div>
    </footer>
  </>
}

export default Footer;

