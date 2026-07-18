import { FaApple, FaGooglePlay } from "react-icons/fa";
import phone from "../assets/image/app/phone.png";

export default function Testimonials() {
  return (
    <section
      id="app"
      className="bg-[#efe2d6] py-24 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 items-center gap-20">

        {/* Left Side */}
        <div>

          <h2 className="text-5xl md:text-7xl font-bold leading-tight text-[#2e2e2e]">
            <span className="italic text-[#b58c6b]">
              Download
            </span>{" "}
            our apps to
            <br />
            start ordering
          </h2>

          <p className="mt-10 text-xl text-gray-700 max-w-xl leading-9">
            Download the Resource app today and experience the comfort
            of ordering your favorite coffee from wherever you are.
          </p>

          <div className="flex flex-wrap gap-6 mt-12">

            <button className="flex items-center gap-4 border border-gray-500 rounded-full px-8 py-4 hover:bg-white transition">

              <FaApple className="text-4xl" />

              <div className="text-left">
                <p className="text-sm">Available on the</p>
                <h3 className="text-2xl font-semibold">
                  App Store
                </h3>
              </div>

            </button>

            <button className="flex items-center gap-4 border border-gray-500 rounded-full px-8 py-4 hover:bg-white transition">

              <FaGooglePlay className="text-3xl" />

              <div className="text-left">
                <p className="text-sm">Available on</p>
                <h3 className="text-2xl font-semibold">
                  Google Play
                </h3>
              </div>

            </button>

          </div>

        </div>

        {/* Right Side */}

        <div className="flex justify-center">
          <img
            src={phone}
            alt="Coffee App"
            className="w-full max-w-xl object-contain"
          />
        </div>

      </div>
    </section>
  );
}