export interface PagedResponse<T> {
  items: T[];
  currentPage: number;
  totalPages: number;
  totalCount: number;
  pageSize: number;
  hasMore: boolean;
}

export interface ListResult<T> {
  isSuccess: boolean;
  isFailure: boolean;
  error: string | null;
  value: T[];
}

export enum RoomType {
  Standard = 0,
  Double = 1,
  Suite = 2,
  Deluxe = 3,
  Family = 4,
}

export enum ReservationStatus {
  Pending = 0,
  Confirmed = 1,
  Cancelled = 2,
}

export interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthTokenResponse {
  accessToken?: string;
  token?: string;
  refreshToken?: string;
}

export interface VerifyEmailRequest {
  email: string;
  code: string;
}

export interface ResetPasswordRequest {
  email: string;
  token: string;
  newPassword: string;
}

export interface UserDetails {
  phoneNumber?: string;
  address?: string;
  dob?: string;
  pictureUrl?: string;
}

export interface UserProfile {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  details?: UserDetails;
}

export interface UpdateProfileRequest {
  firstName: string;
  lastName: string;
  details?: UserDetails;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

export interface Hotel {
  id: number;
  name: string;
  city?: string;
  country?: string;
  address?: string;
  description?: string;
  starRating?: number;
  rating?: number;
  featuredImage?: string;
  images?: string[];
}

export interface HotelFilterParams {
  Search?: string;
  City?: string;
  Country?: string;
  MinStarRating?: number;
  MaxStarRating?: number;
  MinRating?: number;
  MaxRating?: number;
  SortBy?: string;
  SortDescending?: boolean;
  Take?: number;
  Page?: number;
}

export interface Room {
  id: number;
  hotelId: number;
  name: string;
  description?: string;
  roomType: RoomType | number;
  pricePerNight: number;
  capacity?: number;
  bedCount?: number;
  isAvailable?: boolean;
  images?: string[];
}

export interface ReservedDateRange {
  id?: number;
  checkInDate: string;
  checkOutDate: string;
}

export interface RoomFilterParams {
  HotelId?: number;
  RoomType?: number;
  MinPrice?: number;
  MaxPrice?: number;
  MinCapacity?: number;
  MaxCapacity?: number;
  MinBedCount?: number;
  MaxBedCount?: number;
  IsAvailable?: boolean;
  Take?: number;
  Page?: number;
}

export interface Reservation {
  id: number;
  roomId: number;
  hotelId?: number;
  checkInDate: string;
  checkOutDate: string;
  numberOfGuests: number;
  specialRequests?: string;
  status?: ReservationStatus | number;
  totalPrice?: number;
}

export interface CreateReservationRequest {
  roomId: number;
  checkInDate: string;
  checkOutDate: string;
  numberOfGuests: number;
  specialRequests?: string;
}

export interface UpdateReservationRequest {
  checkInDate: string;
  checkOutDate: string;
  numberOfGuests: number;
  specialRequests?: string;
}

export interface ReservationFilterParams {
  RoomId?: number;
  HotelId?: number;
  Status?: number;
  FromDate?: string;
  ToDate?: string;
  Take?: number;
  Page?: number;
}

export interface Review {
  id: number;
  hotelId?: number;
  roomId?: number;
  rate: number;
  comment?: string;
}

export interface CreateReviewRequest {
  hotelId?: number;
  roomId?: number;
  rate: number;
  comment?: string;
}

export interface SaveItem {
  id: number;
  hotelId?: number;
  roomId?: number;
}

export interface AddressItem {
  id?: number;
  city?: string;
  country?: string;
  street?: string;
  postalCode?: string;
}
