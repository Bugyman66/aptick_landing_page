# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

# Aptick Landing Page

A modern, responsive React + Tailwind CSS landing page for Aptick - Fair Billing on Chain.

## 🚀 Features

- **Modern Design**: Clean, minimal, and eye-catching design with smooth animations
- **Fully Responsive**: Mobile-first approach that looks amazing on all devices
- **Web3 Ready**: Built for blockchain and Web3 projects
- **High Performance**: Powered by Vite for lightning-fast development and builds
- **Smooth Animations**: Beautiful Framer Motion animations throughout
- **Component Library**: Built with shadcn/ui components for consistency
- **Type Safe**: Full TypeScript support

## 🛠️ Tech Stack

- **Frontend**: React 19 + TypeScript
- **Styling**: Tailwind CSS + shadcn/ui components
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Deployment**: Ready for any hosting platform

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd aptick-landing
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## 🏗️ Build

To build for production:

```bash
npm run build
```

To preview the build:

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/                 # shadcn/ui components
│   │   ├── button.tsx
│   │   └── card.tsx
│   ├── sections/           # Landing page sections
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Features.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── Resources.tsx
│   │   ├── CallToAction.tsx
│   │   └── Footer.tsx
│   └── Navigation.tsx
├── lib/
│   └── utils.ts           # Utility functions
├── App.tsx                # Main app component
├── main.tsx              # App entry point
└── index.css             # Global styles with Tailwind
```

## 🎨 Customization

### Colors
The color scheme can be customized in `tailwind.config.js` and `src/index.css` using CSS custom properties.

### Content
All text content is easily customizable within each component in the `src/components/sections/` directory.

### Animation
Framer Motion animations can be modified in each component. All animations are optimized for performance.

## 🌐 Sections

1. **Hero Section**: Eye-catching headline with CTA buttons
2. **About Section**: Brief explanation of Aptick and its benefits
3. **Features Section**: Three key features with icons and descriptions
4. **How It Works**: 3-step process explanation
5. **Resources Section**: Links to GitHub, npm, and whitepaper
6. **Call to Action**: Encourages early access signup
7. **Footer**: Social links and additional navigation

## 📱 Responsive Design

- **Mobile**: Optimized for phones (320px+)
- **Tablet**: Great experience on tablets (768px+)
- **Desktop**: Full-featured desktop experience (1024px+)
- **Large Screens**: Scales beautifully on large displays (1440px+)

## 🚀 Deployment

This project can be deployed to any static hosting service:

- **Vercel**: `vercel --prod`
- **Netlify**: Drag and drop the `dist` folder
- **GitHub Pages**: Use GitHub Actions with the build output
- **AWS S3**: Upload the `dist` folder to S3 bucket

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

Built with ❤️ for the Web3 community

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
