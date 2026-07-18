export default function MenuModal({ item, onClose }) {
  if (!item) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-white p-10 rounded-xl w-[500px]">

        <img
          src={item.image}
          alt={item.name}
          className="w-full h-72 object-cover rounded-lg"
        />

        <h1 className="text-3xl font-bold mt-5">
          {item.name}
        </h1>

        <p className="mt-3">
          {item.desc}
        </p>

        <p className="text-2xl mt-5 font-bold">
          {item.price}
        </p>

        <button
          onClick={onClose}
          className="mt-6 bg-[#6f4e37] text-white px-6 py-3 rounded-full"
        >
          Close
        </button>

      </div>
    </div>
  );
}