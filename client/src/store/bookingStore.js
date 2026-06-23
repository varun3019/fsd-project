import { create } from 'zustand';
import api from '../utils/api';

const useBookingStore = create((set) => ({
  searchResults: [],
  selectedBus: null,
  selectedSeats: [],
  passengers: [],
  booking: null,
  loading: false,

  setSearchResults: (results) => set({ searchResults: results }),
  setSelectedBus: (bus) => set({ selectedBus: bus, selectedSeats: [], passengers: [] }),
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

  fetchCities: async () => {
    const { data } = await api.get('/buses/cities');
    return data.cities;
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
    selectedBus: null,
    selectedSeats: [],
    passengers: [],
    booking: null,
  }),
}));

export default useBookingStore;
