import { useState } from "react";
import Footer from "../components/Footer";
import MenuModal from "../components/MenuModal";

// Coffee Images
import coffee1 from "../assets/image/coffee/coffee (1).webp";
import coffee2 from "../assets/image/coffee/coffee (2).webp";
import coffee3 from "../assets/image/coffee/coffee (3).webp";
import coffee4 from "../assets/image/coffee/coffee (4).webp";
import coffee5 from "../assets/image/coffee/coffee (5).webp";
import coffee6 from "../assets/image/coffee/coffee (6).webp";

// Tea Images
import tea1 from "../assets/image/tea/tea (1).webp";
import tea2 from "../assets/image/tea/tea (2).webp";
import tea3 from "../assets/image/tea/tea (3).webp";
import tea4 from "../assets/image/tea/tea (4).webp";
import tea5 from "../assets/image/tea/tea (5).webp";
import tea6 from "../assets/image/tea/tea (6).webp";

// Dessert Images
import dessert1 from "../assets/image/dessert/dessert (1).webp";
import dessert2 from "../assets/image/dessert/dessert (2).webp";
import dessert3 from "../assets/image/dessert/dessert (3).webp";
import dessert4 from "../assets/image/dessert/dessert (4).webp";
import dessert5 from "../assets/image/dessert/dessert (5).webp";
import dessert6 from "../assets/image/dessert/dessert (6).webp";

const menuItems = {
  coffee: [
    {
      image: coffee1,
      name: "Espresso",
      desc: "Rich and bold espresso.",
      price: "$4.50",
    },
    {
      image: coffee2,
      name: "Latte",
      desc: "Creamy latte.",
      price: "$5.20",
    },
    {
      image: coffee3,
      name: "Cappuccino",
      desc: "Italian favourite.",
      price: "$4.80",
    },
    {
      image: coffee4,
      name: "Americano",
      desc: "Smooth black coffee.",
      price: "$4.20",
    },
    {
      image: coffee5,
      name: "Black Coffee",
      desc: "Chocolate espresso.",
      price: "$5.90",
    },
    {
      image: coffee6,
      name: "Flat White",
      desc: "Silky milk coffee.",
      price: "$5.00",
    },
  ],

  tea: [
    {
      image: tea1,
      name: "Milk Tea",
      desc: "Fresh organic green tea.",
      price: "$3.20",
    },
    {
      image: tea2,
      name: "Lemon Tea",
      desc: "Classic milk tea.",
      price: "$3.80",
    },
    {
      image: tea3,
      name: "Black Tea",
      desc: "Strong black tea.",
      price: "$2.90",
    },
    {
      image: tea4,
      name: "Masala Tea",
      desc: "Refreshing mint tea.",
      price: "$3.40",
    },
    {
      image: tea5,
      name: "Green Tea",
      desc: "Fresh lemon tea.",
      price: "$3.70",
    },
    {
      image: tea6,
      name: "Mint Tea",
      desc: "Traditional masala tea.",
      price: "$4.00",
    },
  ],

  dessert: [
    {
      image: dessert1,
      name: "Cheesecake",
      desc: "Creamy cheesecake.",
      price: "$6.50",
    },
    {
      image: dessert2,
      name: "Choclate Muffin",
      desc: "Chocolate brownie.",
      price: "$5.20",
    },
    {
      image: dessert3,
      name: "Strawberry Cake",
      desc: "Rich chocolate cake.",
      price: "$7.00",
    },
    {
      image: dessert4,
      name: " Venela Cake",
      desc: "Fresh croissant.",
      price: "$4.20",
    },
    {
      image: dessert5,
      name: "Kitkat Cake",
      desc: "Soft glazed donut.",
      price: "$3.80",
    },
    {
      image: dessert6,
      name: "Milk Icecream",
      desc: "French macaron.",
      price: "$4.90",
    },
  ],
};

export default function MenuPage() {
  const [category, setCategory] = useState("coffee");
const [selectedItem, setSelectedItem] = useState(null);
  return (
    <>
      <section className="min-h-screen bg-[#efe0d1] pt-32 pb-20 px-6">
        <h1 className="text-5xl md:text-6xl font-bold text-center text-[#4b2e2e]">
          Our Menu
        </h1>

        <div className="flex flex-wrap justify-center gap-4 mt-10">
          {["coffee", "tea", "dessert"].map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`px-6 py-3 rounded-full transition ${
                category === item
                  ? "bg-[#6f4e37] text-white"
                  : "bg-white text-[#6f4e37]"
              }`}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-14 max-w-6xl mx-auto">
          {menuItems[category].map((item) => (
           <div
  key={item.name}
  onClick={() => setSelectedItem(item)}
  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition cursor-pointer"
>
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                className="w-full h-72 object-cover"
              />

              <div className="p-6">
                <h2 className="text-2xl font-bold text-[#4b2e2e]">
                  {item.name}
                </h2>

                <p className="text-gray-600 mt-2">
                  {item.desc}
                </p>

                <p className="text-2xl font-bold text-[#6f4e37] mt-4">
                  {item.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
<MenuModal
  item={selectedItem}
  onClose={() => setSelectedItem(null)}
/>
      <Footer />
    </>
  );
}