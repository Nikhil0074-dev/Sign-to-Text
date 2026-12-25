import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
export default defineConfig({
  plugins: [react({ disableOxcRecommendation: true }), tailwind()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: "tensorflow", test: "node_modules/@tensorflow/", maxSize: 450_000 },
            { name: "tensorflow-backend", test: "node_modules/@tensorflow/tfjs-backend-" },
            { name: "tensorflow-core", test: "node_modules/@tensorflow/tfjs-core" },
            { name: "tensorflow-layers", test: "node_modules/@tensorflow/tfjs-layers" },
            { name: "tensorflow-converter", test: "node_modules/@tensorflow/tfjs-converter" },
            { name: "mediapipe", test: "node_modules/@mediapipe/" },
          ],
        },
      },
    },
  },
});
