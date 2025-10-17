import axios from 'axios';
import { Barang, Pembeli, Transaksi, DashboardStats, CreateBarangData, CreatePembeliData, CreateTransaksiData } from '../types';

const API_BASE_URL = 'http://localhost:5000/api';

// Fallback data untuk demo
const fallbackStats: DashboardStats = {
  total_transaksi: 3,
  total_pendapatan: 9000000,
  barang_terlaris: 'LAPTOP ASUS VIVOBOOK'
};

const fallbackBarang: Barang[] = [
  { id_barang: 1, nama_barang: "LAPTOP ASUS VIVOBOOK", harga: 8000000, stok: 10 },
  { id_barang: 2, nama_barang: "MOUSE LOGITECH", harga: 250000, stok: 50 },
  { id_barang: 3, nama_barang: "KEYBOARD MECHANICAL", harga: 500000, stok: 20 }
];

const fallbackPembeli: Pembeli[] = [
  { id_pembeli: 1, nama_pembeli: "BUDI SANTOSO", alamat: "Jl. Merdeka No. 123, Jakarta" },
  { id_pembeli: 2, nama_pembeli: "SARI DEWI", alamat: "Jl. Sudirman No. 456, Bandung" }
];

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 3000, // 3 second timeout
});

// Simple offline detection
const isBackendOnline = async (): Promise<boolean> => {
  try {
    await axios.get(`${API_BASE_URL}/health`, { timeout: 2000 });
    return true;
  } catch {
    return false;
  }
};

// Enhanced API calls with fallback
const apiWithFallback = {
  get: async (url: string): Promise<any> => {
    try {
      const online = await isBackendOnline();
      if (!online) {
        console.log('🌐 Backend offline, using fallback data for:', url);
        throw new Error('Backend offline');
      }
      
      const response = await api.get(url);
      return response;
    } catch (error: any) {
      console.log('🔄 Using fallback data for:', url);
      
      // Return fallback data based on endpoint
      if (url.includes('/transaksi/stats')) {
        return { data: fallbackStats };
      } else if (url.includes('/barang')) {
        return { data: fallbackBarang };
      } else if (url.includes('/pembeli')) {
        return { data: fallbackPembeli };
      } else if (url.includes('/transaksi')) {
        return { data: [] };
      }
      
      throw error;
    }
  },

  post: async (url: string, data: any): Promise<any> => {
    const online = await isBackendOnline();
    if (!online) {
      throw new Error('Backend offline - cannot save data');
    }
    return api.post(url, data);
  },

  put: async (url: string, data: any): Promise<any> => {
    const online = await isBackendOnline();
    if (!online) {
      throw new Error('Backend offline - cannot update data');
    }
    return api.put(url, data);
  },

  delete: async (url: string): Promise<any> => {
    const online = await isBackendOnline();
    if (!online) {
      throw new Error('Backend offline - cannot delete data');
    }
    return api.delete(url);
  }
};

// Barang API
export const barangAPI = {
  getAll: () => apiWithFallback.get('/barang'),
  getById: (id: number) => apiWithFallback.get(`/barang/${id}`),
  create: (data: CreateBarangData) => apiWithFallback.post('/barang', data),
  update: (id: number, data: Partial<CreateBarangData>) => apiWithFallback.put(`/barang/${id}`, data),
  delete: (id: number) => apiWithFallback.delete(`/barang/${id}`),
};

// Pembeli API
export const pembeliAPI = {
  getAll: () => apiWithFallback.get('/pembeli'),
  getById: (id: number) => apiWithFallback.get(`/pembeli/${id}`),
  search: (nama: string) => apiWithFallback.get(`/pembeli/search?nama=${nama}`),
  create: (data: CreatePembeliData) => apiWithFallback.post('/pembeli', data),
  update: (id: number, data: Partial<CreatePembeliData>) => apiWithFallback.put(`/pembeli/${id}`, data),
  delete: (id: number) => apiWithFallback.delete(`/pembeli/${id}`),
};

// Transaksi API
export const transaksiAPI = {
  getAll: () => apiWithFallback.get('/transaksi'),
  getById: (id: number) => apiWithFallback.get(`/transaksi/${id}`),
  getByDate: (startDate: string, endDate: string) => apiWithFallback.get(`/transaksi/filter?startDate=${startDate}&endDate=${endDate}`),
  create: (data: CreateTransaksiData) => apiWithFallback.post('/transaksi', data),
  update: (id: number, data: Partial<CreateTransaksiData>) => apiWithFallback.put(`/transaksi/${id}`, data),
  delete: (id: number) => apiWithFallback.delete(`/transaksi/${id}`),
  getStats: () => apiWithFallback.get('/transaksi/stats'),
};

// Connection test
export const testConnection = async (): Promise<boolean> => {
  return await isBackendOnline();
};