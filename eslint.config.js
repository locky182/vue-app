import js from "@eslint/js";
import pluginVue from "eslint-plugin-vue";
import prettier from "eslint-config-prettier";
import vueParser from "vue-eslint-parser";

export default [
  // Базовый JS
  js.configs.recommended,
  // Конфиг для Vue 3 (важно использовать spread ...)
  ...pluginVue.configs["flat/recommended"],

  {
    files: ["**/*.vue", "**/*.js"],
    languageOptions: {
      parser: vueParser,
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        defineProps: "readonly",
        defineEmits: "readonly",
        defineExpose: "readonly",
        withDefaults: "readonly",
      },
    },
    parserOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      ecmaFeatures: {
        jsx: true, // <--- Добавляем сюда для поддержки JSX в JS файлах
      },
    },
    rules: {
      // Это правило подсветит 'a' в <script setup>, если она не используется в <template>
      "no-unused-vars": "error",
      // Правило специально для переменных внутри Vue
      "vue/no-unused-vars": "error",

      "vue/multi-word-component-names": "off",
      "vue/require-default-prop": "off",
    },
  },
  // Всегда последний
  prettier,
];
