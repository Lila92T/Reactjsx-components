# React JSX Components - Product Display Card

A modern, responsive product display card built with **React**, **Vite**, and **Tailwind CSS**. This project showcases component-based architecture with dynamic content rendering and personalized greeting messages.

## Features

✨ **Modular Components**

- Separated concerns with dedicated components for Name, Price, Description, and Image
- Clean, reusable component structure

🎨 **Responsive Design**

- Mobile-first approach using Tailwind CSS
- Beautiful gradient background and smooth animations
- Hover effects with scale and shadow transitions

🔤 **Personalized Greeting**

- Displays a custom greeting based on user's first name
- Fallback message when no name is provided
- Conditional rendering of product image

⚡ **Fast Development**

- Vite for instant HMR (Hot Module Replacement)
- ESLint configuration for code quality

## Project Structure

```
src/
├── App.jsx                 # Main app component with layout & greeting logic
├── main.jsx               # React DOM entry point
├── index.css              # Global styles & Tailwind imports
├── product.jsx            # Product data object
└── components/
    ├── Name.jsx           # Product name display
    ├── Price.jsx          # Product price display
    ├── Description.jsx    # Product description display
    └── Image.jsx          # Product image section with gradient overlay
```

## Getting Started

### Prerequisites

- Node.js (v14+)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm preview

# Run ESLint
npm run lint
```

The app will be available at `http://localhost:5173` (or the port shown in your terminal).

## Customization

### Change the Greeting Name

Edit `src/App.jsx` line 7:

```jsx
const firstName = "Lila"; // Change to your desired name
```

Set to an empty string `""` to show the default "Hello, there!" message.

### Update Product Information

Edit `src/product.jsx`:

```jsx
export const product = {
  name: "Your Product Name",
  price: "$199",
  description: "Your product description...",
  image: "/path-to-image.jpg", // Place images in public/ folder
};
```

### Modify Styling

- **Colors & spacing**: Edit Tailwind classes in component files
- **Font family**: Update `src/index.css` (currently using Inter from Google Fonts)
- **Layout**: Adjust width, padding, and grid in `src/App.jsx`

## Tech Stack

- **React 19** - UI library
- **Vite 8** - Build tool & dev server
- **Tailwind CSS 4.3** - Utility-first CSS framework
- **ESLint 10** - Code linting
- **Google Fonts (Inter)** - Soft, modern typography

## Available Scripts

| Command           | Description                      |
| ----------------- | -------------------------------- |
| `npm run dev`     | Start Vite dev server            |
| `npm run build`   | Build for production             |
| `npm run preview` | Preview production build locally |
| `npm run lint`    | Run ESLint to check code quality |

## Notes

⚠️ **Important**: Make sure product exports in `src/product.jsx` match the imports in components. Ensure consistency between exports and imports for proper module resolution.

## License

This project is open source and available under the MIT License.

## Author

Created with ❤️ as a React component demonstration.
