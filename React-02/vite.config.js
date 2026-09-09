import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})
//package.json shows the dependencies and devDependencies for the project, including React and Vite.
//package-lock.json shows the sub dependecies and manages by npm
//vite-confug.js is the configuration file for Vite,shows how files are built and served
//eslint.config.js checks the code for errors
//dist me jo hai vo deploy time pe jayega joki vite ne diya hai