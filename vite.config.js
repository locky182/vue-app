import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vueJsx from "@vitejs/plugin-vue-jsx"; // 1. Проверьте правильность написания здесь

export default defineConfig({
  plugins: [
    vue(),
    vueJsx(), // 2. И здесь (без точек, строго как в импорте)
  ],
});
