import { product } from "../product";

export default function Description() {
  return (
    <p className="text-sm leading-7 text-slate-500">{product.description}</p>
  );
}
