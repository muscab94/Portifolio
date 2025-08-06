
function Testinomal() {
  return (
    <div>
      {/* Heading */}
      <div className="text-center mt-72 px-4">
        <h1 className="font-semibold text-2xl md:text-3xl">Testimonials</h1>
        <p className="text-sm md:text-base">
          If you are looking at blank cassettes on the web, you may be very confused at
          <br className="hidden md:block" /> the difference in price. You may see some for as low as $.17 each.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10 px-6 md:px-10">
        {/* Card 1 */}
        <div className="border-2 shadow-2xl p-4 mb-10">
          <img
            className="mx-auto mb-3"
            src="https://ex-coders.com/html/xiomi/assets/img/testimonials/1.png"
            alt=""
          />
          <p className="text-center text-sm md:text-base">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus tempore ab fugit
            commodi perspiciatis corrupti!
          </p>
          <h2 className="text-center mt-3 font-semibold">Denial Smith</h2>
          <div className="text-yellow-300 flex justify-center mt-2 space-x-1">
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
          </div>
        </div>

        {/* Card 2 */}
        <div className="border-2 shadow-2xl p-4 mb-10">
          <img
            className="mx-auto mb-3"
            src="https://ex-coders.com/html/xiomi/assets/img/testimonials/1.png"
            alt=""
          />
          <p className="text-center text-sm md:text-base">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus tempore ab fugit
            commodi perspiciatis corrupti!
          </p>
          <h2 className="text-center mt-3 font-semibold">Denial Smith</h2>
          <div className="text-yellow-300 flex justify-center mt-2 space-x-1">
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
          </div>
        </div>

        {/* Card 3 */}
        <div className="border-2 shadow-2xl p-4 mb-10">
          <img
            className="mx-auto mb-3"
            src="https://ex-coders.com/html/xiomi/assets/img/testimonials/1.png"
            alt=""
          />
          <p className="text-center text-sm md:text-base">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus tempore ab fugit
            commodi perspiciatis corrupti!
          </p>
          <h2 className="text-center mt-3 font-semibold">Denial Smith</h2>
          <div className="text-yellow-300 flex justify-center mt-2 space-x-1">
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
          </div>
        </div>
      </div>

      {/* Dots */}
      <div className="text-[10px] text-red-400 space-x-2 mt-10 mb-10 text-center">
        <i className="fa-solid fa-circle"></i>
        <i className="fa-solid fa-circle text-gray-300"></i>
        <i className="fa-solid fa-circle text-gray-300"></i>
      </div>
    </div>
  );
}

export default Testinomal;
