import { useState } from "react";

export default function MenuModal({ item, onClose }) {
  const [size, setSize] = useState("M");
  const [additives, setAdditives] = useState([]);

  if (!item) return null;

  const sizes = [
    { id: "S", volume: "200 ml" },
    { id: "M", volume: "300 ml" },
    { id: "L", volume: "400 ml" },
  ];

  const extras = [
    "Sugar",
    "Cinnamon",
    "Syrup",
  ];

  const toggleAdditive = (name) => {
    if (additives.includes(name)) {
      setAdditives(additives.filter((a) => a !== name));
    } else {
      setAdditives([...additives, name]);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-5">

      <div className="bg-[#F4E7DB] rounded-[34px] w-full max-w-[1050px] p-7 shadow-2xl">

        <div className="flex flex-col lg:flex-row gap-8">

          {/* LEFT IMAGE */}

          <div className="lg:w-[43%]">

            <img
              src={item.image}
              alt={item.name}
              className="w-full h-[470px] object-cover rounded-[28px]"
            />

          </div>

          {/* RIGHT SIDE */}

          <div className="flex-1 flex flex-col justify-between">

            <div>

              <h1 className="text-[42px] font-bold text-[#2D2723] leading-none">
                {item.name}
              </h1>

              <p className="mt-4 text-[18px] leading-8 text-[#5D5852]">
                {item.desc}
              </p>

              {/* SIZE */}

              <div className="mt-9">

                <h3 className="font-semibold text-[24px] text-[#2D2723] mb-5">
                  Size
                </h3>

                <div className="flex gap-4 flex-wrap">

                  {sizes.map((itemSize) => (

                    <button
                      key={itemSize.id}
                      onClick={() => setSize(itemSize.id)}
                      className={`flex items-center gap-3 rounded-full border px-5 py-3 transition duration-300

                      ${
                        size === itemSize.id
                          ? "bg-[#2D2723] text-white border-[#2D2723]"
                          : "bg-transparent border-[#D2C3B5]"
                      }`}
                    >
                      <span
                        className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold

                        ${
                          size === itemSize.id
                            ? "bg-white text-[#2D2723]"
                            : "bg-[#E6D7CA]"
                        }`}
                      >
                        {itemSize.id}
                      </span>

                      <span className="font-medium">
                        {itemSize.volume}
                      </span>

                    </button>

                  ))}

                </div>

              </div>
                            {/* ADDITIVES */}

              <div className="mt-10">

                <h3 className="font-semibold text-[24px] text-[#2D2723] mb-5">
                  Additives
                </h3>

                <div className="flex gap-4 flex-wrap">

                  {extras.map((extra, index) => (

                    <button
                      key={extra}
                      onClick={() => toggleAdditive(extra)}
                      className={`flex items-center gap-3 rounded-full border px-5 py-3 transition duration-300

                      ${
                        additives.includes(extra)
                          ? "bg-[#2D2723] text-white border-[#2D2723]"
                          : "bg-transparent border-[#D2C3B5]"
                      }`}
                    >
                      <span
                        className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold

                        ${
                          additives.includes(extra)
                            ? "bg-white text-[#2D2723]"
                            : "bg-[#E6D7CA]"
                        }`}
                      >
                        {index + 1}
                      </span>

                      <span className="font-medium">
                        {extra}
                      </span>

                    </button>

                  ))}

                </div>

              </div>

            </div>

            {/* Bottom Section */}

            <div className="mt-10 border-t border-[#D8C9BB] pt-6">

              <div className="flex justify-between items-center">

                <h2 className="text-3xl font-semibold text-[#2D2723]">
                  Total:
                </h2>

                <span className="text-5xl font-bold text-[#2D2723]">
                  {item.price}
                </span>

              </div>

              <div className="flex items-start gap-3 mt-6 text-[#6B655F]">

                <div className="w-6 h-6 rounded-full border border-[#8A8178] flex items-center justify-center text-xs mt-1">
                  i
                </div>

                <p className="text-sm leading-6">
                  The cost is not final. Download our mobile app to see the
                  final price and place your order. Earn loyalty points and
                  enjoy your favorite coffee with special discounts.
                </p>

              </div>

              <button
                onClick={onClose}
                className="mt-8 w-full border border-[#7D7267] rounded-full py-4 text-xl font-medium text-[#2D2723] hover:bg-[#2D2723] hover:text-white transition-all duration-300"
              >
                Close
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}