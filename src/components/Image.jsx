import { product } from "../product";

export default function Image() {
  return (
    <div className="relative overflow-hidden bg-slate-300">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover brightness-95 transition duration-300 hover:scale-105"
      />
      <div className="absolute inset-x-0 bottom-0 h-24 " />
    </div>
  );
}
