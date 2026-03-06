<script setup>
import IconLocation from "../icons/IconLocation.vue";
import Button from "./Button.vue";
import { ref } from "vue";
const emit = defineEmits(["selectCity"]);
function citySelect() {
  emit("selectCity", "London");
  isEdited.value = false;
}
let isEdited = ref(false);
function edit() {
  isEdited.value = true;
}
</script>

<template>
  <Button @click="edit()">
    <IconLocation />
    Изменить город
  </Button>
  <div v-if="isEdited">
    <input />

    <Button @click="citySelect()">Сохранить </Button>
  </div>
</template>
