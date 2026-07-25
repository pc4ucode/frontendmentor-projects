import { defineStore } from "pinia";

export interface IpAddressDetails {
  query: string;
  location: string;
  timezone: string;
  isp: string;
  coordinates: [number, number];
}

const defaultIpDetails: IpAddressDetails = {
  query: "192.212.174.101",
  location: "Brooklyn, NY 10001",
  timezone: "UTC-05:00",
  isp: "SpaceX Starlink",
  coordinates: [51.505, -0.159],
};

export const useIpTrackerStore = defineStore("ip-tracker", {
  state: () => ({
    searchInput: "",
    details: defaultIpDetails,
  }),
  getters: {
    mapCenter: (state) => state.details.coordinates,
  },
  actions: {
    searchIpAddress() {
      const normalizedInput = this.searchInput.trim();

      if (!normalizedInput) {
        this.details = defaultIpDetails;
        return;
      }

      this.details = {
        ...defaultIpDetails,
        query: normalizedInput,
      };
    },
  },
});
