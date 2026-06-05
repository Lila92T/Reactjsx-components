import { product } from "../product.jsx";

export default function Name() {
  return (
    <div>
      <p className="text-sm uppercase text-violet-500"> Signature scent </p>
      <h1 className="text-xl font-bold text-slate-500 mb-2">{product.name}</h1>
    </div>
  );
}
