export interface Barang {
  id_barang: number;
  nama_barang: string;
  harga: number;
  stok: number;
}

export interface Pembeli {
  id_pembeli: number;
  nama_pembeli: string;
  alamat: string;
}

export interface Transaksi {
  id_transaksi: number;
  id_pembeli: number;
  id_barang: number;
  jumlah: number;
  total_harga: number;
  tanggal: string;
  nama_pembeli?: string;
  nama_barang?: string;
  harga?: number;
}

export interface DashboardStats {
  total_transaksi: number;
  total_pendapatan: number;
  barang_terlaris: string;
}

export interface CreateBarangData {
  nama_barang: string;
  harga: number;
  stok: number;
}

export interface CreatePembeliData {
  nama_pembeli: string;
  alamat: string;
}

export interface CreateTransaksiData {
  id_pembeli: number;
  id_barang: number;
  jumlah: number;
}