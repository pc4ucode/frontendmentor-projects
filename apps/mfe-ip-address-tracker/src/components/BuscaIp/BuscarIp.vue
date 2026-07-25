<template>
  <v-container fluid class="pa-0 hero-section">
    <v-img cover height="320" src="@/assets/pattern-bg.png">
      <div class="hero-overlay">
        <v-container class="py-10">
          <h1 class="text-h4 text-sm-h3 font-weight-bold text-center text-white mb-8">
            IP Address Tracker
          </h1>
          <v-row justify="center">
            <v-col cols="12" sm="10" md="8" lg="6">
              <v-text-field
                v-model="store.searchInput"
                bg-color="white"
                class="search-field"
                clearable
                density="comfortable"
                hide-details
                label="Search for any IP address or domain"
                variant="solo"
                append-inner-icon="mdi-arrow-right-bold-box"
                @click:append-inner="store.searchIpAddress"
                @keydown.enter="store.searchIpAddress"
              />
            </v-col>
          </v-row>
          <v-card class="info-card mx-auto" max-width="1100" rounded="xl" elevation="8">
            <v-row no-gutters>
              <v-col cols="12" md="3" class="info-column">
                <div class="info-label">IP ADDRESS</div>
                <div class="info-value">{{ store.details.query }}</div>
              </v-col>
              <v-col cols="12" md="3" class="info-column info-column--bordered">
                <div class="info-label">LOCATION</div>
                <div class="info-value">{{ store.details.location }}</div>
              </v-col>
              <v-col cols="12" md="3" class="info-column info-column--bordered">
                <div class="info-label">TIMEZONE</div>
                <div class="info-value">{{ store.details.timezone }}</div>
              </v-col>
              <v-col cols="12" md="3" class="info-column info-column--bordered">
                <div class="info-label">ISP</div>
                <div class="info-value">{{ store.details.isp }}</div>
              </v-col>
            </v-row>
          </v-card>
        </v-container>
      </div>
    </v-img>
  </v-container>
</template>

<script setup lang="ts">
import { useIpTrackerStore } from "@/store";

const store = useIpTrackerStore();
</script>

<style scoped lang="scss">
.hero-section {
  position: relative;
  z-index: 2;
}

.hero-overlay {
  min-height: 320px;
}

.search-field {
  :deep(.v-field) {
    border-radius: 14px;
  }
}

.info-card {
  margin-top: 1.5rem;
  position: relative;
  z-index: 3;
}

.info-column {
  padding: 1.75rem;
}

.info-column--bordered {
  border-left: 1px solid #e0e0e0;
}

.info-label {
  color: #6b7280;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  margin-bottom: 0.75rem;
}

.info-value {
  color: #111827;
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.3;
}

@media (max-width: 959px) {
  .info-column--bordered {
    border-left: 0;
    border-top: 1px solid #e0e0e0;
  }

  .info-value {
    font-size: 1.25rem;
  }
}
</style>
