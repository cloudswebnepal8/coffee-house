import about1 from "../assets/image/about/about1.jpg";
import about2 from "../assets/image/about/about2.jpg";
import about3 from "../assets/image/about/about3.jpg";
import about4 from "../assets/image/about/about4.jpg";

const stats = [
  { value: "2016", label: "Roasting since" },
  { value: "6", label: "Origin countries" },
  { value: "180°", label: "Roast, celsius" },
];

export default function About() {
  return (
    <>
      {/* About Section */}
      <section
        id="about"
        className="bg-[#22130d] text-[#f5ede7] py-24 px-6 md:px-12"
      >
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20">

          {/* Left */}
          <div>
            <p className="uppercase tracking-[0.35em] text-[#d39a5d] text-sm mb-6">
              About Us
            </p>

            <h2 className="text-5xl md:text-7xl font-serif leading-tight">
              We roast small,
              <br />
              so it tastes like{" "}
              <span className="italic text-[#d39a5d]">
                where it's
                <br />
                from.
              </span>
            </h2>

            <p className="mt-10 text-lg leading-9 text-gray-300 max-w-xl">
              Ember & Ash started as a single drum roaster in a converted
              garage. Today we still roast in batches small enough to taste
              every one of them — sourced directly from growers in Ethiopia,
              Colombia and Sumatra, and turned over every two weeks so nothing
              sits on the shelf too long.
            </p>
          </div>

          {/* Right */}
          <div className="grid grid-cols-3 gap-8 self-end">
            {stats.map((item) => (
              <div key={item.label} className="border-t border-gray-600 pt-6">
                <h3 className="text-5xl font-serif text-[#d39a5d]">
                  {item.value}
                </h3>

                <p className="uppercase tracking-[0.25em] text-xs mt-4 text-gray-400">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="bg-[#efe2d6] py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">

          {/* Left Large Image */}
          <div>
            <img
              src={about1}
              alt="Coffee"
              className="w-full h-[780px] object-cover rounded-3xl"
            />
          </div>

          {/* Right */}
          <div className="flex flex-col gap-8">

            <img
              src={about2}
              alt="Coffee"
              className="w-full h-[370px] object-cover rounded-3xl"
            />

            <img
              src={about3}
              alt="Coffee"
              className="w-full h-[370px] object-cover rounded-3xl"
            />

          </div>

        </div>

        {/* Bottom Image */}
        <div className="max-w-7xl mx-auto mt-8">
          <img
            src={about4}
            alt="Coffee Shop"
           loading="lazy"
            className="w-full h-[420px] object-cover rounded-3xl"
          />
        </div>
      </section>
    </>
  );
}