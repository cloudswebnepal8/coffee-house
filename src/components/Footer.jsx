import {
  FaTwitter,
  FaInstagram,
  FaFacebookF,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaClock,
} from "react-icons/fa";

export default function Footer() {
  const iconStyle =
    "w-16 h-16 border border-white rounded-full flex items-center justify-center text-white transition-all duration-300 hover:bg-[#d6a36b] hover:border-[#d6a36b] hover:scale-110 hover:shadow-lg";

  return (
    <footer className="bg-[#f3e5d8] py-20 px-6">
      <div className="max-w-7xl mx-auto bg-[#6d655a] rounded-[40px] px-10 md:px-20 py-16 flex flex-col lg:flex-row justify-between items-center lg:items-start gap-16">

        {/* Left Side */}
        <div className="text-center lg:text-left">
          <h2 className="text-5xl md:text-6xl font-extrabold text-white leading-tight">
            Sip, Savor, Smile.
          </h2>

          <h2 className="text-5xl md:text-6xl font-bold italic text-[#d6a36b] mt-2">
            It's coffee time!
          </h2>

          <div className="flex justify-center lg:justify-start gap-5 mt-14">
            <a href="#" className={iconStyle}>
              <FaTwitter size={24} />
            </a>

            <a href="#" className={iconStyle}>
              <FaInstagram size={24} />
            </a>

            <a href="#" className={iconStyle}>
              <FaFacebookF size={24} />
            </a>
          </div>
        </div>

        {/* Right Side */}
        <div className="text-[#f6e6d9]">
          <h3 className="text-4xl font-bold mb-10 text-center lg:text-left">
            Contact Us
          </h3>

          <div className="space-y-8">

            <div className="flex items-center gap-5 text-xl">
              <FaMapMarkerAlt className="text-2xl text-[#d6a36b]" />
              <span>8558 Green Rd., Los Angeles</span>
            </div>

            <div className="flex items-center gap-5 text-xl">
              <FaPhoneAlt className="text-2xl text-[#d6a36b]" />
              <span>+1 (603) 555-0123</span>
            </div>

            <div className="flex items-center gap-5 text-xl">
              <FaClock className="text-2xl text-[#d6a36b]" />
              <span>Mon – Sat : 9:00 AM – 11:00 PM</span>
            </div>

          </div>
        </div>

      </div>

      {/* Bottom Text */}
      <div className="text-center mt-8 text-gray-600">
        © {new Date().getFullYear()} Coffee House. All rights reserved.
      </div>
    </footer>
  );
}