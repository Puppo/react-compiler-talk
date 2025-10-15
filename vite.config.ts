import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [
          // ['babel-plugin-react-compiler', {
          //   compilationMode: 'annotation',
          // }]
        ],
        overrides: [
          {
            test: './src/components/ProductList.tsx',
            // test: './src/components/*.tsx',
            plugins: ['babel-plugin-react-compiler'],
          }
        ]
      },
    }),
  ],
})
