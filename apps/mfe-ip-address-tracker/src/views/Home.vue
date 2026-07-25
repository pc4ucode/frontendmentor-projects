<template>
  <v-container fluid class="pa-0 fill-height">
    <BuscarIp />
    <Mapa :center="store.mapCenter" />
  </v-container>
</template>

<script setup lang="ts">
import BuscarIp from "@/components/BuscaIp/BuscarIp.vue";
import Mapa from "@/components/Mapa/Mapa.vue";
import { useIpTrackerStore } from "@/store";

const store = useIpTrackerStore();
</script>
