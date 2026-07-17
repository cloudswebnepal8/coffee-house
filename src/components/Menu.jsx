import { useState, useEffect } from "react";

import coffee1 from "../assets/image/coffee1 (1).jpg";
import coffee2 from "../assets/image/coffee1 (2).jpg";
import coffee3 from "../assets/image/coffee1 (3).jpg";
import coffee4 from "../assets/image/coffee1 (4).jpg";
import coffee5 from "../assets/image/coffee1 (5).jpg";
import coffee6 from "../assets/image/coffee1 (6).jpg";

const coffees = [
  {
    image: coffee1,
    name: "Ice Coffee",
    description:
      "A popular summer drink that tones and invigorates. Prepared from coffee, milk and ice.",
    price: "$4.50",
  },
  {
    image: coffee2,
    name: "Latte",
    description: "Fresh espresso with creamy steamed milk.",
    price: "$5.20",
  },
  {
    image: coffee3,
    name: "Espresso",
    description: "Strong espresso made from premium beans.",
    price: "$3.80",
  },
  {
    image: coffee4,
    name: "Cappuccino",
    description: "Espresso topped with silky milk foam.",
    price: "$4.80",
  },
  {
    image: coffee5,
    name: "Mocha",
    description: "Chocolate and espresso combined perfectly.",
    price: "$5.60",
  },
  {
    image: coffee6,
    name: "Americano",
    description: "Smooth black coffee with rich aroma.",
    price: "$3.50",
  },
];

export default function Menu() {
  const [current, setCurrent] = useState(0);

  const nextCoffee = () => {
    setCurrent((prev) => (prev + 1) % coffees.length);
  };

  const prevCoffee = () => {
    setCurrent((prev) =>
      prev === 0 ? coffees.length - 1 : prev - 1
    );
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextCoffee();
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="menu"
      className="relative bg-[#efe0d1] min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Left Button */}
      <button
        onClick={prevCoffee}
        className="absolute left-6 md:left-20 top-1/2 -translate-y-1/2 w-20 h-20 rounded-full border border-gray-500 hover:bg-white duration-300 text-3xl"
      >
        ←
      </button>

      {/* Right Button */}
      <button
        onClick={nextCoffee}
        className="absolute right-6 md:right-20 top-1/2 -translate-y-1/2 w-20 h-20 rounded-full border border-gray-500 hover:bg-white duration-300 text-3xl"
      >
        →
      </button>

      <div className="max-w-7xl mx-auto px-8 flex flex-col items-center text-center">

        <h1 className="text-5xl md:text-7xl font-bold text-[#3d3028] mb-8">
          Choose your{" "}
          <span className="italic text-[#b48a6a] font-light">
            favorite
          </span>{" "}
          coffee
        </h1>

        <img
          key={current}
          src={coffees[current].image}
          alt={coffees[current].name}
          className="w-[280px] md:w-[450px] h-[450px] object-contain transition-all duration-700 hover:scale-105"
        />

        <h2 className="text-4xl font-bold text-[#3d3028] mt-6">
          {coffees[current].name}
        </h2>

        <p className="max-w-xl mt-4 text-lg text-gray-700 leading-8">
          {coffees[current].description}
        </p>

        <h3 className="text-4xl font-bold text-[#3d3028] mt-3">
          {coffees[current].price}
        </h3>

      </div>
    </section>
  );
}