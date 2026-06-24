import { create } from 'zustand';
import api from '../utils/api';

const useBookingStore = create((set) => ({
  searchResults: [],
  trainSearchResults: [],
  selectedBus: null,
  selectedTrain: null,
  selectedSeats: [],
  passengers: [],
  booking: null,
  loading: false,

  setSearchResults: (results) => set({ searchResults: results }),
  setTrainSearchResults: (results) => set({ trainSearchResults: results }),
  setSelectedBus: (bus) => set({ selectedBus: bus, selectedTrain: null, selectedSeats: [], passengers: [] }),
  setSelectedTrain: (train) => set({ selectedTrain: train, selectedBus: null, selectedSeats: [], passengers: [] }),
  setSelectedSeats: (seats) => set({ selectedSeats: seats }),
  setPassengers: (passengers) => set({ passengers }),

  searchBuses: async (from, to, date, filters = {}) => {
    set({ loading: true });
    try {
      const params = { from, to, date, ...filters };
      const { data } = await api.get('/buses/search', { params });
      set({ searchResults: data.buses, loading: false });
      return data;
    } catch (err) {
      set({ loading: false });
      throw err;
    }
  },

  searchTrains: async (from, to, date, filters = {}) => {
    set({ loading: true });
    try {
      const params = { from, to, date, ...filters };
      const { data } = await api.get('/trains/search', { params });
      set({ trainSearchResults: data.trains, loading: false });
      return data;
    } catch (err) {
      set({ loading: false });
      throw err;
    }
  },

  fetchCities: async () => {
    const { data } = await api.get('/buses/cities');
    return data.cities;
  },

  fetchStations: async () => {
    const { data } = await api.get('/trains/stations');
    return data.stations;
  },

  createBooking: async (bookingData) => {
    set({ loading: true });
    try {
      const { data } = await api.post('/bookings/create', bookingData);
      set({ booking: data.booking, loading: false });
      return data;
    } catch (err) {
      set({ loading: false });
      throw err;
    }
  },

  verifyPayment: async (paymentData) => {
    const { data } = await api.post('/bookings/verify', paymentData);
    return data;
  },

  reset: () => set({
    searchResults: [],
    trainSearchResults: [],
    selectedBus: null,
    selectedTrain: null,
    selectedSeats: [],
    passengers: [],
    booking: null,
  }),
}));

export default useBookingStore;
