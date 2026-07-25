<template>
  <div class="mfe-ip-address-tracker">
    <v-app>
      <v-main>
        <RouterView />
      </v-main>
    </v-app>
  </div>
</template>

<script setup lang="ts">
import { RouterView } from "vue-router";
</script>

<style lang="scss">
@use "./assets/scss/main";

.mfe-ip-address-tracker {
  min-width: 20rem;
  font-family: "Roboto", sans-serif;
}
</style>
