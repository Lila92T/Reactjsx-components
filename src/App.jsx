import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";

// Define name here
// Set to empty string "" to test "Hello, there!" message
const firstName = "Lila";

export default function App() {
  const hasFirstName = !!firstName.trim();

  return (
    // Main page container
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-10 font-sans">
      {/* Product Card */}
      <div className="max-w-xl w-full mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border-violet-100 transform transition-all duration-300 hover:shadow-2xl hover:scale-105">
        {/* Image Section */}
        {hasFirstName && <Image />}

        {/* Content Section */}
        <div className="p-8 sm:p-10">
          <div className="space-y-4">
            <Name />
            <Price />
            <Description />
          </div>
        </div>
      </div>

      {/* Greeting Message Section */}
      <div className="mt-8 text-center">
        <div className="mt-8 rounded-3xl bg-violet-50 p-6 text-center text-slate-700 shadow-sm">
          {/* Conditional greeting based on whether a name exists */}
          {hasFirstName ? (
            <p className="text-lg font-semibold text-gray-700">
              Hello,{" "}
              <span className="text-purple-600 font-bold">{firstName}</span>!
            </p>
          ) : (
            <p className="text-lg font-semibold text-gray-700">Hello, there!</p>
          )}
          {/* Additional product-related message */}
          <p className="mt-2 text-sm text-slate-500">
            Enjoy the energizing aura of Valentino Bonna Born In Roma Purple
            Melancholia.
          </p>
        </div>
      </div>
    </div>
  );
}
