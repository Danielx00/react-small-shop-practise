import babel from '@rolldown/plugin-babel';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // React Compiler: automatic memoization. https://react.dev/learn/react-compiler
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
  ],
});
