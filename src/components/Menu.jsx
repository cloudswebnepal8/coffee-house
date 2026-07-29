import { useState } from "react";

export default function MenuModal({ item, onClose }) {
  const [size, setSize] = useState("M");
  const [addons, setAddons] = useState([]);

  if (!item) return null;

  const sizes = [
    { id: "S", ml: "200 ml" },
    { id: "M", ml: "300 ml" },
    { id: "L", ml: "400 ml" },
  ];

  const additives = [
    "Sugar",
    "Cinnamon",
    "Syrup",
  ];

  const toggleAddon = (addon) => {
    if (addons.includes(addon)) {
      setAddons(addons.filter((a) => a !== addon));
    } else {
      setAddons([...addons, addon]);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50 p-6">

      <div className="bg-[#f6ece2] rounded-[35px] max-w-5xl w-full flex flex-col lg:flex-row gap-10 p-8">

        {/* Image */}
        <div className="lg:w-1/2">
          <img
            src={item.image}
            alt={item.name}
            className="rounded-3xl w-full h-[430px] object-cover"
          />
        </div>

        {/* Content */}
        <div className="lg:w-1/2 flex flex-col justify-between">

          <div>

            <h1 className="text-4xl font-bold">
              {item.name}
            </h1>

            <p className="text-gray-600 mt-4 leading-7">
              {item.desc}
            </p>

            {/* Size */}

            <div className="mt-8">

              <h3 className="font-semibold mb-4 text-xl">
                Size
              </h3>

              <div className="flex gap-4 flex-wrap">

                {sizes.map((sizeItem) => (

                  <button
                    key={sizeItem.id}
                    onClick={() => setSize(sizeItem.id)}
                    className={`rounded-full border px-6 py-3 duration-300 ${
                      size === sizeItem.id
                        ? "bg-[#6f4e37] text-white"
                        : "bg-white"
                    }`}
                  >
                    <b>{sizeItem.id}</b> {sizeItem.ml}
                  </button>

                ))}

              </div>

            </div>

            {/* Additives */}

            <div className="mt-8">

              <h3 className="font-semibold mb-4 text-xl">
                Additives
              </h3>

              <div className="flex gap-4 flex-wrap">

                {additives.map((addon, index) => (

                  <button
                    key={addon}
                    onClick={() => toggleAddon(addon)}
                    className={`rounded-full border px-6 py-3 duration-300 ${
                      addons.includes(addon)
                        ? "bg-[#6f4e37] text-white"
                        : "bg-white"
                    }`}
                  >
                    {index + 1}. {addon}
                  </button>

                ))}

              </div>

            </div>

          </div>

          <div>

            <div className="flex justify-between items-center mt-10">

              <h2 className="text-3xl font-semibold">
                Total
              </h2>

              <span className="text-4xl font-bold text-[#6f4e37]">
                {item.price}
              </span>

            </div>

            <p className="text-xs text-gray-500 mt-3">
              The cost is not final. Additional toppings may change the
              total price.
            </p>

            <button
              onClick={onClose}
              className="w-full mt-8 border border-[#6f4e37] rounded-full py-4 text-lg hover:bg-[#6f4e37] hover:text-white duration-300"
            >
              Close
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}