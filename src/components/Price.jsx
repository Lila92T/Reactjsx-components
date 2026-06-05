import { product } from "../product";

export default function Price() {
  return <p className="text-2xl font-bold text-slate-600 ">{product.price}</p>;
}
