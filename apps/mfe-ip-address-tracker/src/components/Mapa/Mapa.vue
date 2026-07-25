<template>
  <l-map
    :center="center"
    :use-global-leaflet="false"
    :zoom="zoom"
    style="height: calc(100vh - 320px); min-height: 420px; width: 100%"
  >
    <l-tile-layer :attribution="attribution" :url="url" />
    <l-marker :lat-lng="center" />
  </l-map>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { LMap, LMarker, LTileLayer } from "@vue-leaflet/vue-leaflet";

const props = defineProps<{
  center: [number, number];
}>();

const zoom = 15;
const url = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
const attribution =
  '&copy; <a target="_blank" href="https://osm.org/copyright">OpenStreetMap</a> contributors';

const center = computed(() => props.center);
</script>
