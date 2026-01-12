export type ApiResponse<T> = {
  statusCode?: number;
  message?: string;
  content?: T;
  dateTime?: string;
};

export type Category = {
  id?: number;
  tenLoaiCongViec?: string;
  name?: string;
};

export type SubCategory = {
  id?: number;
  tenChiTiet?: string;
  name?: string;
};

export type Gig = {
  id?: number;
  maCongViec?: number;
  tenCongViec?: string;
  moTa?: string;
  giaTien?: number;
  hinhAnh?: string;
  saoCongViec?: number;
  danhGia?: number;
};

export type User = {
  id?: number;
  name?: string;
  email?: string;
  role?: string;
};
