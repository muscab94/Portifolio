import Footer from "../Components/Footer";
import Header from "../Components/Header"

function Contact() {
  return  <>
  <div>
    <Header/>
    <div className="bg-gray-100 py-16 px-6">
      <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-lg p-8">
        {/* Title */}
        <h2 className="text-3xl font-bold text-center text-teal-600 mb-4">
          Get in Touch
        </h2>
        <p className="text-center text-gray-500 mb-8">
          Fill out the form below and I’ll get back to you as soon as possible.
        </p>

        {/* Form */}
        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Name */}
          <input
            type="text"
            placeholder="Your Name"
            className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-400"
          />

          {/* Email */}
          <input
            type="email"
            placeholder="Your Email"
            className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-400"
          />

          {/* Subject */}
          <input
            type="text"
            placeholder="Subject"
            className="md:col-span-2 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-400"
          />

          {/* Message */}
          <textarea
            rows="5"
            placeholder="Your Message"
            className="md:col-span-2 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-400"
          ></textarea>

          {/* Submit Button */}
          <button
            type="submit"
            className="md:col-span-2 bg-teal-500 hover:bg-teal-600 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition duration-300"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>

   <Footer/>
     
</div>    
</>
  
}

export default Contact;
