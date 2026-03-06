<script setup>
import { computed, ref } from "vue";
import Stat from "./components/Stat.vue";
import CitySelect from "./components/CitySelect.vue";
import IconAries from "./icons/iconAries.vue";

// let dataModified = ref({
//   label: "Влажность",
//   stat: "100%",
// });

let data = ref({
  //так могут приходить данные с сервера
  humidity: 100,
});
const dataModified = computed(() => {
  //мониторит изменяемые данные, если data изменится то dataModified сразу подхватит
  return {
    label: "Влажность",
    stat: data.value.humidity + "%",
  };
});

let savedCity = ref("Saratov");

async function getCity(city) {
  savedCity.value = city;
  data.value.humidity = 20;
}
</script>

<template>
  <main class="main">
    <IconAries />
    {{ savedCity }}

    <Stat v-bind="dataModified" />
    <CitySelect @select-city="getCity" />
  </main>
</template>

<style scoped>
.main {
  background: var(--color-bg-main);
  padding: 60px 50px;
  border-radius: 25px;
}
</style>
