# React Compiler Talk 🚀

A comprehensive demonstration project showcasing the power and capabilities of the React Compiler, built with React 19, TypeScript, and Vite.

## About This Talk

This repository contains the demo application for a talk about the **React Compiler** - a groundbreaking optimization tool that automatically memoizes React components and hooks, eliminating the need for manual `useMemo`, `useCallback`, and `React.memo` optimizations.

### What You'll Learn

- 🔍 **Understanding React Compiler**: How it works under the hood
- ⚡ **Performance Benefits**: Automatic optimization without manual intervention  
- 🛠️ **Setup & Configuration**: Getting React Compiler running in your projects
- 📊 **Real-world Examples**: See the compiler in action with render counting
- 🎯 **Best Practices**: When and how to use React Compiler effectively

## Demo Features

This interactive demo includes:

### 🎛️ **IncrementButton Component**

- Demonstrates component optimization with the React Compiler
- Visual render counting to show optimization effects
- Interactive counter with beautiful UI animations

### 👋 **SayHello Component**

- Shows how the compiler handles prop-based rendering
- Real-time render tracking
- Dynamic greeting with "React Js Day" theme

### 📈 **Render Tracking**

Both components include render counters that help visualize when and how often components re-render, making it easy to understand the React Compiler's optimization impact.

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/Puppo/react-compiler-talk.git
cd react-compiler-talk

# Install dependencies
npm install

# Start the development server
npm run dev
```

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## React Compiler Setup

This project comes pre-configured with the React Compiler. Here's how it's set up:

### 1. Install the React Compiler Plugin

```bash
npm install babel-plugin-react-compiler
```

### 2. Vite Configuration

The React Compiler is enabled in `vite.config.ts`:

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [
          ["babel-plugin-react-compiler", {}]
        ],
      },
    }),
  ],
})
```

### 3. Key Dependencies

- **React 19.1.1**: Latest React version with full compiler support
- **babel-plugin-react-compiler**: The core compiler plugin
- **TypeScript**: Full type safety throughout the project

## Project Structure

```text
src/
├── components/
│   ├── IncrementButton.tsx    # Interactive counter component
│   ├── IncrementButton.css    # Styles for counter
│   ├── SayHello.tsx          # Greeting component  
│   └── SayHello.css          # Styles for greeting
├── App.tsx                   # Main application component
├── App.css                   # Application styles
├── utils.ts                  # Utility functions
└── main.tsx                  # Application entry point
```

## What Makes This Demo Special

### 🔄 **Automatic Memoization**

The React Compiler automatically optimizes your components without requiring:

- `React.memo()` wrappers
- `useMemo()` for expensive calculations  
- `useCallback()` for function props

### 📊 **Visual Performance Tracking**

Each component includes render counters that make it easy to:

- See when components re-render
- Understand the compiler's optimization effects
- Compare performance with and without the compiler

### 🎨 **Modern React Patterns**

Built using React 19 features and modern development practices:

- Function components with hooks
- TypeScript for type safety
- CSS modules for styling
- Vite for fast development

## Talk Resources

### 📚 **Additional Reading**

- [React Compiler Documentation](https://react.dev/learn/react-compiler)
- [React 19 Release Notes](https://react.dev/blog/2024/12/05/react-19)
- [Vite React Plugin](https://github.com/vitejs/vite-plugin-react)

### 🔗 **Useful Links**

- [React Compiler Playground](https://playground.react.dev/)
- [React DevTools](https://react.dev/learn/react-developer-tools)

## Performance Notes

⚠️ **Development Impact**: The React Compiler may impact Vite development and build performance as it performs additional analysis and transformation of your React components.

✅ **Production Benefits**: In production, the compiler provides significant performance improvements through automatic memoization and optimization.

## License

MIT License - see the LICENSE file for details.

---

Built with ❤️ for the React community
